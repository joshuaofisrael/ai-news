// Tag pages only repeat a label and a list of links. One or two stories is too thin to index.
// Topic hubs stay indexed when they have their own introduction, even with few stories.
// A future topic that only repeats a label and one or two links is noindex.

export function isThinListing(count) {
  return Number(count) < 3;
}

export function topicIntroWords(intro) {
  return String(intro || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function postsForTopic(posts, topic) {
  const tags = new Set(topic?.matchTags || []);
  const slugs = topic?.extraSlugs || [];
  return (posts || []).filter((post) => {
    const postTags = post.data?.tags || post.tags || [];
    if (postTags.some((tag) => tags.has(tag))) return true;
    const url = String(post.url || post.slug || "");
    return slugs.some((slug) => url.endsWith(`/${slug}/`) || url.endsWith(`/${slug}`));
  });
}

export function isThinTopic(topic, storyCount) {
  return isThinListing(storyCount) && topicIntroWords(topic?.intro) < 40;
}
