# Legal gate report — aiheadlinehub.com (2027-01-01)

Branch: `legal-gate-2027-01`. Draft PR only. Not merged. Not deployed. Cloudflare not touched.

## Overlapping open PRs (do not assume merged)

| PR | Branch | Title | Overlap |
| --- | --- | --- | --- |
| [#90](https://github.com/joshuaofisrael/ai-news/pull/90) | `cursor/article-indexing-fixes-f7dc` | Make AI Headline Hub articles discoverable and indexable | Indexing/SEO; not the FCA accuracy fix |
| [#89](https://github.com/joshuaofisrael/ai-news/pull/89) | `cursor/api-cost-calculator-cc5f` | Add a sourced API cost calculator | New feature; out of scope here |
| [#88](https://github.com/joshuaofisrael/ai-news/pull/88) | `cursor/deeper-guides-and-pages-b444` | Add sourced guides and deeper pages | Content expansion; out of scope here |
| [#87](https://github.com/joshuaofisrael/ai-news/pull/87) | `cursor/ga4-consent-mode-93aa` | Load GA4 on every page with Consent Mode v2 | Conflicts with this gate’s conservative “no gtag until Accept” approach; live already loads gtag early |
| [#86](https://github.com/joshuaofisrael/ai-news/pull/86) | `cursor/content-quality-sources-4b97` | Lead model/product stories with a company document | Related primary-source quality work; does not fix the live FCA article |

## Live vs repo

Cloudflare Pages for `aiheadlinehub.com` remains ahead of `main` (daily news uploaded outside this git tree). Live-only stories are listed in `_legal_hold/README.md`. The FCA/HSBC correction is ported into this repo so a future approved deploy can replace the live page.

## Issue table

| domain | exact URL | observed issue | priority | current evidence (short quotes, file paths) | fix made | test results | unresolved requirement / owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| aiheadlinehub.com | https://aiheadlinehub.com/2026/12/29/uk-fca-warns-consumers-not-share-bank-logins-ai-agents-hsbc/ | Secondary sources (Reuters X, Al Jazeera) listed under “Primary sources”; unsupported product names and wrong FCA job title | P0 | Live sources block: “Post by @Reuters on X”, “Al Jazeera”; body named “ChatGPT Dots”/“Muse” and “strategy director”; FCA PR does not name those products; FCA titles Clark “director of cross-cutting policy” | Ported corrected story with FCA + HSBC UK primary links, secondary labeled, correction note, unsupported claims removed | Local build page shows Primary×4 + Secondary×1; links to fca.org.uk and hsbc.co.uk/ai-agents; Muse/Dots only in correction note | Live still serves old page until Joshua approves deploy; owner: Joshua |
| aiheadlinehub.com | Sitewide claim “each story links the primary source” | Absolute claim false for several of the 20 newest live stories | P0 | Homepage/meta and FAQ; audit JSON `/tmp/legal-audit/audit20.json` (local): Xcel, Korea, OpenAI/Perplexity/TechCrunch, China law, NVIDIA newswire, payment-hack, chip-export, Perplexity X-only, Antigravity, Mistral Vibe lack clear primary docs | Softened sitewide copy to “named sources”; article heading “Sources” with primary/secondary labels; editorial policy updated; live failures inventoried under `_legal_hold/` | Claim text updated in built home/about/FAQ/editorial pages | Remaining live-only secondary-only stories need port+primary or hold pages on deploy; owner: Joshua / desk |
| aiheadlinehub.com | Live story figure captions | Captions said “Source” instead of clear AI illustration label | P0 | Live figcaptions: “Source”; repo templates previously “AI-generated” | Captions now “AI-generated illustration” linking `/image-policy/`; image policy forbids logo use and “Source”-only captions | Built FCA article and home hero show “AI-generated illustration”; axe clean on those pages | Live still shows “Source” until deploy; owner: Joshua |
| aiheadlinehub.com | Company logos | Risk of unlicensed logos in story art | P0 | No logo asset files under `src/public/images` or `src/assets`; alts/prompts say no logos; live AI images not fully re-audited visually file-by-file | Policy ban documented; license-manifest notes none found in repo tree | Directory check + policy text | Visual QA of every live Dec image for incidental logos still incomplete; owner: Joshua |
| aiheadlinehub.com | Consent / privacy vs behavior | Live loads gtag before Accept; repo privacy previously claimed AdSense while AdSense detached | P1 | Live consent test: gtag+collect before interaction; `ads.txt` empty; main commit removed AdSense; privacy.njk had AdSense sections | Consent: no gtag fetch until Accept; Consent Mode defaults denied; GPC=reject; Accept/Reject equal size; page_location stripped of query; privacy rewritten to match (no AdSense; GA after Accept) | Local US/EEA-like/GPC: 0 tracking before consent / after reject / under GPC; tracking only after Accept; equal 104×34 Accept/Reject; page_location strip verified | Live mismatch until deploy; certified CMP unresolved if personalized ads return; Cloudflare beacon still loads always; owner: Joshua / counsel for CMP |
| aiheadlinehub.com | Legal pages inventory | Need LLC as contracting party on legal pages | P1 | House validate allows LLC name only on designated legal pages | no finding on privacy/terms/disclaimer (LLC + copyright present); contact references publisher; about/image-policy intentionally omit LLC per `scripts/validate.mjs` | Local legal pages HTTP 200; internal links OK | Trademark/DBA counsel review still open; owner: counsel |
| aiheadlinehub.com | Accessibility (automated) | WCAG 2.2 AA target | P1 | axe-core on `/`, FCA story, `/privacy/` | No code changes required for axe findings (none) | axe violations: none on those three local pages | Automation is not a conformance guarantee; manual keyboard/SR pass still needed; owner: qualified engineer |
| aiheadlinehub.com | License / asset rights | Need asset-level manifest | P1 | `images-licences.md` exists; no stock invoices | Added `license-manifest.csv` | File present at repo root | Live-only Dec art masters not all in git; proof incomplete; owner: Joshua |
| aiheadlinehub.com | Hazardous tools / COPPA animal sites / TaxDeedPack / other portfolio P0s | Out of scope for this repo | monitor | This repo is AI news only | no finding for those product classes in this codebase | n/a | Other domains remain on their own gates; owner: Joshua |
| aiheadlinehub.com | CoasterMap/WhichCabin/etc. scraped datasets | Not present | monitor | No RCDB/CruiseMapper/F1 import scripts in tree | no finding | n/a | n/a |
| aiheadlinehub.com | Paid checkout / $149 reports | Not present | monitor | No `/order` checkout in this static site | no finding | Contact uses FormSubmit only | n/a |

## Tests actually run

| Test | Result |
| --- | --- |
| `npm test` (Eleventy production build + `scripts/validate.mjs`) | Pass (372 HTML pages, feeds, sitemaps, discovery; legal-hold gate 3 held / 0 failing) |
| Consent matrix (Playwright) local US + EEA-like + Sec-GPC | Pass vs branch target: no googletagmanager/gtag/ads requests before consent, after Reject, or with GPC; Accept loads gtag; equal Accept/Reject; Cookie settings present |
| Consent matrix live | Fail vs branch target (expected pre-deploy): gtag/collect on first load before interaction |
| Note on geo | Real geo-IP cannot be simulated; used `en-US`/`America/New_York` and `de-DE`/`Europe/Berlin` only |
| axe-core (wcag2a/aa, 2.1, 2.2 aa) on home, FCA article, privacy | No violations |
| Legal pages HTTP + LLC naming (local) | 200s; LLC named on operator pages after fix |
| Internal link check on changed pages | No broken internal links on FCA story, privacy, editorial-policy, image-policy |
| Official source verification | FCA press release + consumer page + agentic AI page; HSBC UK `/ai-agents/` statement fetched 2027-01-01 |

## Unresolved (owners)

1. **Joshua** — Approve deploy of this branch to replace live FCA page and consent/privacy behavior; port or hold remaining live-only secondary-only stories listed in `_legal_hold/README.md`.
2. **Joshua / desk** — Do not restore absolute “every story links a primary source” marketing until the live backlog is cleared or held.
3. **Counsel** — Google-certified CMP if personalized ads return in EEA/UK/CH; trademark/DBA clearance; any rights review of live-only art not in git.
4. **Qualified engineer** — Manual WCAG keyboard/screen-reader pass beyond axe.

This report does not claim zero risk or legal compliance.
