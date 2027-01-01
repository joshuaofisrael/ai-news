import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync, mkdirSync } from "node:fs";

const TRACK = /googletagmanager|google-analytics|gtag\/js|pagead2|adsbygoogle|doubleclick|fundingchoices|googleads|googlesyndication/i;
const LOCAL = process.env.LEGAL_GATE_LOCAL || "http://127.0.0.1:8080";
const LIVE = process.env.LEGAL_GATE_LIVE || "https://aiheadlinehub.com";
const outDir = "/tmp/legal-audit";
mkdirSync(outDir, { recursive: true });

function summarize(reqs, cookies, storage) {
  return {
    trackingRequests: [...new Set(reqs.filter((u) => TRACK.test(u)))],
    allThirdPartySample: [...new Set(reqs.filter((u) => /https?:/.test(u)))].slice(0, 30),
    cookies: cookies.map((c) => ({ name: c.name, domain: c.domain })),
    localStorage: storage,
  };
}

async function runConsentMatrix(base, label, locale, timezoneId, extraHeaders = {}) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    locale,
    timezoneId,
    extraHTTPHeaders: extraHeaders,
  });
  const page = await context.newPage();
  const reqs = [];
  page.on("request", (r) => reqs.push(r.url()));

  const phases = {};
  await page.goto(base + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);
  phases.before = summarize(
    reqs,
    await context.cookies(),
    await page.evaluate(() => ({ ...localStorage })),
  );

  // Reject if banner present
  const reject = page.locator("#mtm-consent .rej");
  if (await reject.count()) {
    reqs.length = 0;
    await reject.click();
    await page.waitForTimeout(1000);
  }
  phases.afterReject = summarize(
    reqs,
    await context.cookies(),
    await page.evaluate(() => ({ ...localStorage })),
  );

  // Withdraw / reopen settings and reject again
  reqs.length = 0;
  const settings = page.locator("[data-consent-open]");
  if (await settings.count()) {
    await settings.first().click();
    await page.waitForTimeout(300);
    if (await page.locator("#mtm-consent .rej").count()) {
      await page.locator("#mtm-consent .rej").click();
      await page.waitForTimeout(800);
    }
  }
  phases.afterWithdraw = summarize(
    reqs,
    await context.cookies(),
    await page.evaluate(() => ({ ...localStorage })),
  );

  // Accept
  reqs.length = 0;
  if (await settings.count()) {
    await settings.first().click();
    await page.waitForTimeout(300);
  } else if (!(await page.locator("#mtm-consent").count())) {
    // force show by clearing and reload in same context after accept path setup
  }
  if (await page.locator("#mtm-consent .acc").count()) {
    await page.locator("#mtm-consent .acc").click();
  } else if (await settings.count()) {
    await settings.first().click();
    await page.locator("#mtm-consent .acc").click();
  }
  await page.waitForTimeout(2000);
  phases.afterAccept = summarize(
    reqs,
    await context.cookies(),
    await page.evaluate(() => ({ ...localStorage })),
  );

  // Equal prominence check on a fresh page
  const page2 = await context.newPage();
  await page2.goto(base + "/", { waitUntil: "domcontentloaded" });
  await page2.evaluate(() => localStorage.removeItem("mtm-analytics-consent"));
  await page2.reload({ waitUntil: "domcontentloaded" });
  await page2.waitForTimeout(500);
  const equal = await page2.evaluate(() => {
    const a = document.querySelector("#mtm-consent .acc");
    const r = document.querySelector("#mtm-consent .rej");
    if (!a || !r) return { present: false };
    const ar = a.getBoundingClientRect();
    const rr = r.getBoundingClientRect();
    return {
      present: true,
      accept: { w: ar.width, h: ar.height, text: a.textContent },
      reject: { w: rr.width, h: rr.height, text: r.textContent },
    };
  });

  await browser.close();
  return { label, locale, timezoneId, headers: extraHeaders, phases, equalProminence: equal };
}

async function runAxe(base, paths) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ locale: "en-US", timezoneId: "America/New_York" });
  const results = [];
  for (const path of paths) {
    const page = await context.newPage();
    await page.goto(base + path, { waitUntil: "networkidle", timeout: 60000 });
    // dismiss banner to avoid dialog noise
    if (await page.locator("#mtm-consent .rej").count()) await page.locator("#mtm-consent .rej").click();
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    results.push({
      path,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        nodes: v.nodes.length,
      })),
      passes: axe.passes.length,
      incomplete: axe.incomplete.length,
    });
    await page.close();
  }
  await browser.close();
  return results;
}

async function legalPages(base) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const paths = ["/privacy/", "/terms/", "/disclaimer/", "/editorial-policy/", "/image-policy/", "/about/", "/contact/"];
  const rows = [];
  for (const path of paths) {
    const res = await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 60000 });
    const title = await page.title();
    const hasLlc = await page.locator("text=Joshua Israel Ventures LLC").count();
    const status = res ? res.status() : 0;
    rows.push({ path, status, title, namesOperator: hasLlc > 0 });
  }
  await browser.close();
  return rows;
}

async function linkCheck(base, paths) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const out = [];
  for (const path of paths) {
    const res = await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 60000 });
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
    const broken = [];
    for (const href of hrefs) {
      if (!href || href.startsWith("mailto:") || href.startsWith("#")) continue;
      let url;
      try { url = new URL(href, base + path).toString(); } catch { continue; }
      if (!url.startsWith(base)) continue; // internal only
      const r = await page.request.get(url, { maxRedirects: 5 });
      if (r.status() >= 400) broken.push({ url, status: r.status() });
    }
    out.push({ path, status: res.status(), brokenInternal: broken });
  }
  await browser.close();
  return out;
}

const report = {
  note: "Real geo-IP cannot be simulated; locale/timezone only approximate US vs EEA/UK/CH contexts.",
  local: {},
  live: {},
};

report.local.us = await runConsentMatrix(LOCAL, "local-US", "en-US", "America/New_York");
report.local.eea = await runConsentMatrix(LOCAL, "local-EEA-like", "de-DE", "Europe/Berlin");
report.local.gpc = await runConsentMatrix(LOCAL, "local-GPC", "en-US", "America/New_York", { "Sec-GPC": "1" });
report.live.us = await runConsentMatrix(LIVE, "live-US", "en-US", "America/New_York");
report.live.eea = await runConsentMatrix(LIVE, "live-EEA-like", "de-DE", "Europe/Berlin");
report.live.gpc = await runConsentMatrix(LIVE, "live-GPC", "en-US", "America/New_York", { "Sec-GPC": "1" });

report.axeLocal = await runAxe(LOCAL, [
  "/",
  "/2026/12/29/uk-fca-warns-consumers-not-share-bank-logins-ai-agents-hsbc/",
  "/privacy/",
]);
report.legalPagesLocal = await legalPages(LOCAL);
report.legalPagesLive = await legalPages(LIVE);
report.linkCheckLocal = await linkCheck(LOCAL, [
  "/2026/12/29/uk-fca-warns-consumers-not-share-bank-logins-ai-agents-hsbc/",
  "/privacy/",
  "/editorial-policy/",
  "/image-policy/",
]);

writeFileSync(`${outDir}/consent-a11y-report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify({
  localBeforeTrack: report.local.us.phases.before.trackingRequests,
  localAfterRejectTrack: report.local.us.phases.afterReject.trackingRequests,
  localAfterAcceptTrack: report.local.us.phases.afterAccept.trackingRequests,
  localGpcBeforeTrack: report.local.gpc.phases.before.trackingRequests,
  liveBeforeTrack: report.live.us.phases.before.trackingRequests,
  equal: report.local.us.equalProminence,
  axe: report.axeLocal.map((a) => ({ path: a.path, violations: a.violations })),
  legalLocal: report.legalPagesLocal,
  links: report.linkCheckLocal,
}, null, 2));
