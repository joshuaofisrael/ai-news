const categories = [
  {
    slug: "models-research",
    title: "Models & Research",
    updated: "2026-12-09",
    description:
      "Model releases, benchmarks, research papers, and evaluations that change what AI systems can do. Each story links the primary source the desk used here.",
    image: {
      src: "/images/stories/model-cards-2019-paper.webp",
      alt: "A closed folder, a stack of blank cards, and a closed notebook on a wood desk, with no people, logos, or readable writing.",
      caption: "A desk still life for this section. The papers linked from each story are the record, not this picture.",
    },
    intro: `This section is for the model itself. A new weight release, a benchmark table, a lab note about training, or a paper about how a system behaves belongs here. A cloud contract or a stock sale does not, even when the company mentions a model in the announcement.

Read a story in this section by asking what kind of document it rests on. A lab blog is the company telling you what it wants you to know. A paper has methods and a date. A benchmark chart is a score on a particular test, and the test has a name. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) walks through two real tests, MMLU and SWE-bench, and why a single average hides the task. [What a context window counts](/explainers/what-a-context-window-counts/) is the page to open when a launch announcement leads with a token number.

The [model release tracker](/model-releases/) keeps maker, date, context window, and licence in a table. The news stories do not try to be that table. They say what changed on a given day and link the post or the paper. If a figure comes from the company that built the model, the story says so. This desk does not re-run the eval.

Start with [what a large language model is](/explainers/what-is-a-large-language-model/), then the [open-weight explainer](/explainers/what-is-an-open-weight-model/) if the headline says the weights are open. Those two pages are definitions. The stories underneath them are the dated claims.`,
  },
  {
    slug: "industry-business",
    title: "Industry & Business",
    updated: "2026-12-09",
    description:
      "Partnerships, cloud deals, and the business moves that take AI systems to customers. Each story links the company post or the filing the desk cites here.",
    image: {
      src: "/images/hero/datacenter.webp",
      alt: "Server racks glowing blue in a data-center corridor.",
      caption: "A corridor of racks, used here as a picture of computing capacity. It is not a photo of any company's site.",
    },
    intro: `Business stories here are about who is selling, buying, hosting, or bundling an AI system. A partnership announcement, a cloud listing, an enterprise rollout, and a filing that opens the books all land in this section. The science of the model, if the story is really about the science, is filed under Models & Research instead.

The useful distinction is between a signed agreement and a sentence someone said at a microphone. When a prime minister describes a company's plan, and the company has not confirmed it, the story says that. When a filing is an S-1, the story treats it as the company's own registration document, not as an outside audit. Prices and customer counts stay attributed to whoever published them.

If you are skimming for infrastructure money, the [AI infrastructure hub](/topics/ai-infrastructure/) groups chips, data centers, and training computers across sections. The [AI and work hub](/topics/ai-and-work/) is the better shelf for workplace rollouts. This section page is the full business file, newest first.

Nothing here is investment advice. A reported deal is not a recommendation to buy or sell anything. The [disclaimer](/disclaimer/) says that in plainer words, and each story links the document it used.`,
  },
  {
    slug: "policy-regulation",
    title: "Policy & Regulation",
    updated: "2026-12-09",
    description:
      "Laws, agency actions, and company rules that govern how AI is built, sold, and used. Each story links the document or announcement the desk cites here.",
    image: {
      src: "/images/stories/uk-ai-security-package.webp",
      alt: "An empty laboratory with closed incubators, a stainless bench, and no people, flags, or readable labels.",
      caption: "An empty lab stands in for public research funding. The linked notice is the source, not this scene.",
    },
    intro: `Policy coverage on this desk includes statutes, agency notices, court opinions, public funding rules, and the written rules a lab publishes for its own product. A company's safety blog is not a law. It still belongs here when the story is about the rule the company says it will follow, because readers look for that rule next to the government ones.

A poll is not a regulation either. When a survey is the story, the page says who asked, who answered, and what the question was. An official's speech is that person's account. If a second document contradicts it, the story should carry both, and if it does not, that is a hole you can see by opening the source list.

This is not legal advice. The [AI policy hub](/topics/ai-policy/) arranges the same reporting by theme, including investment rules that also appear under Funding when the money is the point. For how a lab's own safety write-up differs from a regulator's test, use the [AI safety hub](/topics/ai-safety/).

If you only have time for one link on a policy story, open the primary document named at the bottom, not a recap. Dates slip. A proposed rule is not a final rule. The story's first job is to say which of those you are looking at.`,
  },
  {
    slug: "tools-products",
    title: "Tools & Products",
    updated: "2026-12-09",
    description:
      "Apps, agents, APIs, and developer tools, including who can use them and what the vendor says they do. Each story links the vendor’s announcement here.",
    image: {
      src: "/images/stories/what-is-a-world-model.webp",
      alt: "A curved monitor on a lab desk showing a glowing wireframe terrain simulation next to a small robotic arm, with no people, logos, or readable text.",
      caption: "A lab desk with a wireframe on the screen. Vendor posts linked from this section are where access and limits are spelled out.",
    },
    intro: `This section is the product shelf. Apps, agents, APIs, browser tools, and anything a vendor says a customer or a developer can switch on. The question the story should answer is narrower than "is it good?" It is: who can use it, as of the announcement, and what the vendor claims it does.

Access is where these posts go soft. A preview, a waitlist, a single country, an enterprise plan, and a general release are different facts. If the post says "coming months," this desk does not rewrite that as available today. Price changes belong here too, with the unit the company used, usually tokens, and a link to [what a token is](/2026/11/11/what-is-a-token-in-llms/) when the number is otherwise just a rate.

The word agent is doing a lot of work in this section. [What is an AI agent?](/explainers/what-is-an-ai-agent/) compares one lab's definition with the way product posts use the label. [How retrieval augmented generation works](/explainers/how-retrieval-augmented-generation-works/) is the page for products that say they search your documents before they answer.

A product story is not a review. The desk does not score the tool. If you want the benchmark the company attached to the launch, read it with [how to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) before you treat the chart as a buying guide.`,
  },
  {
    slug: "funding",
    title: "Funding",
    updated: "2026-12-09",
    description:
      "Grants, public awards, and other capital behind AI companies and labs. Each story links the announcement and says whether that money is final or not yet.",
    image: {
      src: "/images/stories/meta-95-billion-equity-plan.webp",
      alt: "An aerial view of a large data center campus under construction at golden hour, with cranes and a substation and no people, logos, or signage.",
      caption: "A data center campus under construction. The filing or the announcement is the number, not this picture.",
    },
    intro: `Funding stories track money that has been announced for AI companies, labs, chips, or public research. That includes venture rounds, a stock sale, a government award, and a sovereign or corporate investment plan. The sentence to find is whether the money is closed, proposed, or still a figure someone else attributed to the company.

A term sheet, a letter of intent, a prime minister's account of a meeting, and a completed round are not the same event. The stories try to keep those words. Valuation is the price investors are said to have accepted in that round. It is not a measure of revenue, and it is not this desk's estimate. If the figure comes from the company, the story says so. If it comes from a wire report citing an unnamed person, the story should say that too.

This page is not financial advice and not a recommendation to invest. The [disclaimer](/disclaimer/) covers that. For the policy around outbound investment or a public stake, the same story may also be linked from [AI policy](/topics/ai-policy/). For data center builds that are really about power and land, try [AI infrastructure](/topics/ai-infrastructure/).

If you are comparing two rounds, check the date, the currency, and whether the number is new money or a restatement of an older plan. Those three details change the story more than the adjective in the headline.`,
  },
];

export default categories;
