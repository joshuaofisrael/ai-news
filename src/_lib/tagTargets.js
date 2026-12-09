import topicHubs from "../_data/topicHubs.js";

export function storiesForTag(posts, tag) {
  return (posts || []).filter((post) => (post.data.tags || []).includes(tag));
}

// Tags with one or two stories are the same report twice. Send them to the hub
// or section that already explains the theme. Tags with three or more stay.
export function tagRedirect(tag, posts) {
  const stories = storiesForTag(posts, tag);
  if (stories.length >= 3 || stories.length === 0) return null;
  const hub = topicHubs.find((item) => (item.matchTags || []).includes(tag));
  if (hub) return `/topics/${hub.slug}/`;
  const counts = new Map();
  for (const story of stories) {
    const category = story.data.category || "models-research";
    counts.set(category, (counts.get(category) || 0) + 1);
  }
  const [category] = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
  return `/category/${category}/`;
}
