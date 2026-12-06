import { isThinTopic, postsForTopic } from "./_lib/taxonomy.js";

export default {
  layout: "layouts/base.njk",
  schemaKind: "CollectionPage",
  eleventyComputed: {
    title(data) {
      return data.topic.title;
    },
    description(data) {
      return data.topic.description;
    },
    updated() {
      return "2026-10-27T14:15:00.000Z";
    },
    robots(data) {
      const count = postsForTopic(data.collections?.posts || [], data.topic).length;
      return isThinTopic(data.topic, count) ? "noindex, follow" : undefined;
    },
    breadcrumbs(data) {
      return [
        { name: "Home", url: "/" },
        { name: "Topics", url: "/topics/" },
        { name: data.topic.title, url: `/topics/${data.topic.slug}/` },
      ];
    },
  },
};
