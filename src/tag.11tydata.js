import site from "./_data/site.js";
import { tagLabel } from "./_lib/labels.js";
import { storiesForTag, tagRedirect } from "./_lib/tagTargets.js";

export default {
  layout: "layouts/base.njk",
  schemaKind: "CollectionPage",
  eleventyComputed: {
    title(data) {
      return `Tagged ${tagLabel(data.tag)}`;
    },
    description(data) {
      const label = tagLabel(data.tag);
      const count = storiesForTag(data.collections.posts, data.tag).length;
      const noun = count === 1 ? "story" : "stories";
      return `${count} ${noun} tagged ${label} on ${site.name}. Open one for the reporting and the primary sources named on the page.`;
    },
    redirectTo(data) {
      return tagRedirect(data.tag, data.collections.posts);
    },
    breadcrumbs(data) {
      const label = tagLabel(data.tag);
      const target = tagRedirect(data.tag, data.collections.posts);
      if (target) {
        return [
          { name: "Home", url: "/" },
          { name: label, url: target },
        ];
      }
      return [
        { name: "Home", url: "/" },
        { name: "Tags", url: "/tags/" },
        { name: label, url: `/tag/${data.tag}/` },
      ];
    },
  },
};
