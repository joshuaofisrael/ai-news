import { absoluteUrl } from "./_lib/urls.js";

export const data = {
  permalink: "/llms.txt",
  eleventyExcludeFromCollections: true,
};

export function render(data) {
  const site = data.site;
  const posts = data.collections.posts || [];
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} publishes reported stories and links primary sources. Search crawlers and AI crawlers are explicitly allowed in robots.txt, including GPTBot, ClaudeBot, CCBot, Google-Extended, Bytespider, and PerplexityBot. Pages do not use noai or noimageai tags. That access policy does not assign copyright.`,
    "",
    "Full story text is on each article page and in the RSS and Atom feeds.",
    "",
    "## Stories",
    "",
  ];

  if (posts.length === 0) {
    lines.push("No stories published yet.", "");
  } else {
    for (const post of posts) {
      lines.push(`- [${post.data.title}](${absoluteUrl(post.url, site.url)}): ${post.data.description}`);
    }
    lines.push("");
  }

  lines.push("## Topics", "");
  lines.push(`- [Topic hubs](${absoluteUrl("/topics/", site.url)}): Indexes for OpenAI, Anthropic, Google and DeepMind, agents, safety, policy, work, infrastructure, and open-weight models.`);
  for (const topic of data.topicHubs || []) {
    lines.push(`- [${topic.title}](${absoluteUrl(`/topics/${topic.slug}/`, site.url)}): ${topic.description}`);
  }
  lines.push("");
  lines.push("## Data", "");
  lines.push(
    `- [AI model release tracker](${absoluteUrl("/model-releases/", site.url)}): Dated table of major AI model releases. Maker, date, context window and licence, each cell taken from the lab's own page.`,
  );
  lines.push(
    `- [AI model releases CSV](${absoluteUrl("/data/ai-model-releases.csv", site.url)}): The same rows as a CSV download.`,
  );
  lines.push(
    `- [API cost calculator](${absoluteUrl("/api-cost-calculator/", site.url)}): Workload calculator for current OpenAI, Anthropic, and Gemini API list prices, including cache and batch.`,
  );
  lines.push("");
  lines.push("## Explainers", "");
  lines.push(`- [Explainers](${absoluteUrl("/explainers/", site.url)}): Evergreen definitions with named sources.`);
  for (const guide of data.explainerPages || []) {
    lines.push(`- [${guide.title}](${absoluteUrl(guide.href, site.url)}): ${guide.description}`);
  }
  lines.push("");
  lines.push("## Sections", "");
  for (const category of data.categories) {
    lines.push(
      `- [${category.title}](${absoluteUrl(`/category/${category.slug}/`, site.url)}): ${category.description}`,
    );
  }

  lines.push(
    "",
    "## The desk",
    "",
    `- [About](${absoluteUrl("/about/", site.url)}): Who publishes ${site.name}.`,
    `- [Editorial policy](${absoluteUrl("/editorial-policy/", site.url)}): Sourcing, updates, and corrections.`,
    `- [Contact](${absoluteUrl("/contact/", site.url)}): How to reach the desk.`,
    `- [Archive](${absoluteUrl("/archive/", site.url)}): Every story, newest first.`,
    `- [RSS](${absoluteUrl("/feed.xml", site.url)}): Full-text RSS feed.`,
    `- [Atom](${absoluteUrl("/atom.xml", site.url)}): Full-text Atom feed.`,
    `- [Privacy](${absoluteUrl("/privacy/", site.url)}): What the site collects.`,
    `- [Terms](${absoluteUrl("/terms/", site.url)}): Rules for using the site.`,
    `- [Disclaimer](${absoluteUrl("/disclaimer/", site.url)}): What the reporting is not.`,
    "",
  );

  return `${lines.join("\n")}\n`;
}
