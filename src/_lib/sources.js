// Model and product stories should lead with a company page, repository, paper, or other company document.
// Social posts and later news reports stay in the list after that document.

const SOCIAL_HOSTS = new Set([
  "x.com",
  "twitter.com",
  "mobile.twitter.com",
  "t.co",
  "facebook.com",
  "linkedin.com",
  "threads.net",
  "bsky.app",
  "reddit.com",
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "instagram.com",
]);

const SECONDARY_HOSTS = new Set([
  "theverge.com",
  "techcrunch.com",
  "reuters.com",
  "bloomberg.com",
  "wsj.com",
  "nytimes.com",
  "washingtonpost.com",
  "theinformation.com",
  "wired.com",
  "arstechnica.com",
  "bbc.com",
  "bbc.co.uk",
  "cnn.com",
  "ft.com",
  "economist.com",
  "cnbc.com",
  "theguardian.com",
  "forbes.com",
  "businessinsider.com",
  "venturebeat.com",
  "zdnet.com",
  "engadget.com",
  "axios.com",
  "semafor.com",
  "scmp.com",
  "9to5mac.com",
  "macrumors.com",
  "tomshardware.com",
  "finance.yahoo.com",
  "apnews.com",
  "npr.org",
  "politico.com",
  "testingcatalog.com",
  "digitaltrends.com",
  "searchengineland.com",
  "seroundtable.com",
  "talkandroid.com",
  "unite.ai",
  "technode.com",
  "channelnewsasia.com",
  "investing.com",
  "marketwatch.com",
  "seekingalpha.com",
  "mobihealthnews.com",
]);

export const PRODUCT_CATEGORIES = new Set(["tools-products", "models-research"]);

export function sourceHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

export function sourceKind(url) {
  const host = sourceHost(url);
  if (!host) return "other";
  if (SOCIAL_HOSTS.has(host) || host.endsWith(".twitter.com")) return "social";
  if (SECONDARY_HOSTS.has(host)) return "secondary";
  return "document";
}

export function sourceRank(url) {
  const kind = sourceKind(url);
  if (kind === "document") return 0;
  if (kind === "social") return 2;
  return 1;
}

export function leadDocument(sources) {
  for (const source of sources || []) {
    if (source && sourceKind(source.url) === "document") return source;
  }
  return null;
}
