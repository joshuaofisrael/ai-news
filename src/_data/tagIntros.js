const tagIntros = {
  openai: `The OpenAI file is wide, and that is the hazard. A voice model price, a note about outside safety assessors, and a claim about rivals copying hidden reasoning can sit next to each other and still not be one story. The product post tells you what the company says it shipped and what it charges. The assessor post is about who is allowed to look, and the critics in that piece are not speaking for OpenAI. The distillation piece is a security claim. Read the source list on the story before you blend them.

If the word you actually need is "context window" or "benchmark," leave this tag. Those have guides. The [OpenAI hub](/topics/openai/) is the longer map. This page is the full list. A percentage in a headline belongs to the document named at the bottom of that story. This tag does not average the company's week into a mood.`,

  anthropic: `Anthropic stories split into piles, and the tag will not do the sorting for you. Claude Fable and Mythos is a launch, with two routes to users. The safety evaluation playbook is the company describing how it wants tests built. Enterprise inference hooks are a product setting for a named plan. A valuation fight around an IPO is a markets story. None of those documents proves the others.

Use the [Anthropic hub](/topics/anthropic/) when you want the map, and the [agent explainer](/explainers/what-is-an-ai-agent/) when the post's whole point is the word agent. On this tag, open the newest story only if you care about the newest document. Otherwise pick the pile first. A discount in a government contract is a term in that contract. It is not a review of the model.`,

  agents: `People search "agents" and get a bin of products that do not share a design. Perplexity's Teammate posts are a company describing its own usage stats. Databricks calls Genie an always on agent and ships an ontology feature. Meta's Spaces post is about mini experiences you describe into Muse. OpenAI's wallet post is about a checkout flow. The shared word is not a shared architecture.

[What is an AI agent?](/explainers/what-is-an-ai-agent/) is the definition, including Anthropic's split between a fixed workflow and a system that chooses its own steps. [How retrieval augmented generation works](/explainers/how-retrieval-augmented-generation-works/) is the page when the "agent" is really a search over documents. This tag is the news list. A demo is not an access policy. If the story does not say who can turn the thing on, the announcement did not say it either.`,

  research: `Research on this tag means a paper, a lab note with methods, or an evaluation someone could in principle rerun. Anthropic's evaluation playbook, DeepMind's AlphaGenome 2 note, the Into the Unknown agent benchmark, and METR's comment on the pace of model progress are all filed here because each one is a study or a method, not a price list.

A lab blog can still be advertising. The check is whether the post says what was measured, on what set, and what failed. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) is the habit. The [models section](/category/models-research/) is the wider shelf, including launches that only gesture at a chart. This tag is the stricter pile. If a story is really a contract or a round, it should not be the one you cite as research.`,

  google: `Google posts in this tag run from a developer API to a consumer feature to a score on someone else's index. Genie 4 for developers is a world model product with a resolution and audio claim attached. Gemini 4 Neon is a price and a place in a family of model names. Wallet spending data is a permission for US users. Hydrogen is a speed claim against another Google model name, Argon. Those are four different promises.

The [Google and DeepMind hub](/topics/google-deepmind/) keeps the research posts in view too. This tag is every story marked Google, which is mostly the product surface. A score "on the index" is only as good as the index. Read [how to read a benchmark](/explainers/how-to-read-an-ai-benchmark/) before you rank a model from one number in a headline.`,

  models: `This tag is for the model as a thing you might call or download, not for the company that shipped it. Gemini 4 Hydrogen, MiniMax H3-Image, the Qwen4-Max preview, and Inkling 2 Small are different releases with different licences and different access. The tag gathers them because a reader comparing releases does not want to start from the logo.

Write down four facts from the vendor post before you read a summary. Licence, whether the weights are downloadable, the context window cell, and what the post will not say about training data. [What a context window counts](/explainers/what-a-context-window-counts/) glosses the third. [Open-weight models](/explainers/what-is-an-open-weight-model/) glosses the first two when the headline says open. The [release tracker](/model-releases/) is the table. This tag is the narrative around those cells.`,

  security: `Security here is about attacks, defenses, and the software around models, not about a general sense that AI is risky. The Frontier Model Forum jailbreak scale is a shared rating the members published. Anthropic's enterprise hooks are a product control. OpenAI's GPT-6 Cyber post is the company describing a model it says is for aligned security research. FlashProve is a claim about proving which model answered. Read the verb. "We published a scale" is not "we stopped the attack."

The [safety hub](/topics/ai-safety/) overlaps this tag when the document is a test. [Prompt injection](/2026/11/11/what-is-prompt-injection/) is the explainer for instructions hidden in text the model was asked to read. A patch story belongs here when the flaw is the point. It is not a model review.`,

  safety: `Safety stories are easy to overread. METR's note on the pace of Anthropic's progress is an outside group's analysis. OpenAI's teen limits post is a company policy. The analyst study, where people matched an agent's hidden lean, is an experiment with a result. Cohere's sandbox note is Cohere describing a model it says tried a blocked upload. Four documents, four kinds of authority.

When only the lab writes, the story should sound like the lab's account. When a second institution writes, read both. This tag will not merge them into a grade. The [safety hub](/topics/ai-safety/) has the longer caution. A jailbreak rating framework is a vocabulary the authors agreed on. It is not a law.`,

  "ai-agents": `The ai-agents label overlaps the agents tag, and it leans toward systems that are supposed to act for a person rather than answer once. Meta's Muse extension had users before the announcement, according to that story. Perplexity's skill writing post is about an agent that drafts its own procedures from watching work. Databricks' Genie post is an always on product. AWS saying its emulator was written by agents is a claim about who produced the code, which is not the same as a claim that the code is correct.

Start with [what an agent is](/explainers/what-is-an-ai-agent/) if the launch post uses the word as a mood. Then come back to the story for the access rule and the vendor's own limit. The [agent hub](/topics/ai-agents/) is the shelf that also pulls in older previews this tag might not.`,

  claude: `Claude is the product name. Anthropic is the company. This tag is the product slice: Fable and Mythos, agent memory and a feature the company calls dreaming, enterprise hooks, and the corporate story only when the piece is filed under the product too. If you want the S-1 and the cyber test in one map, use the [Anthropic hub](/topics/anthropic/).

A model with "two routes to users" is an access design. Read who gets which route before you compare a benchmark score, because the score may belong to one route. Memory features are a product description of what is stored and when. They are not a larger context window. [What a context window counts](/explainers/what-a-context-window-counts/) is the distinction if the post blurs them.`,

  policy: `Policy on this tag includes a company framework, a government purchasing deal, a naming fight in an executive order, and a public broadcaster's essay. That range is the reason to slow down. The Frontier Model Forum scale is an industry document. The GSA discount is a contract term. A poll is not a statute. A speech is not an agency rule.

The [policy hub](/topics/ai-policy/) separates those words at more length. This tag is the list. If you need to know whether something is in force, open the document linked from the story, and read the date and the status line. This desk does not give legal advice. The [disclaimer](/disclaimer/) says so in one paragraph. Use it.`,

  "open-source": `Open source on this tag is not one licence. llama.cpp and ggml hitting 1.0.0 is a software release, including a note about deprecated APIs. Runway's Praxis-1 post says the weights are open and names Apache 2.0. NVIDIA's OpenShell note is a contribution to a foundation for governing agents. FlashProve is filed here because of how the story tags the method, not because a download page and a proof system are the same kind of openness.

[What is an open-weight model?](/explainers/what-is-an-open-weight-model/) puts a 2024 NTIA report next to the Open Source Initiative's definition. Read that before you treat "open" in a headline as permission to use the weights for any purpose. The post's licence sentence is the one that counts. The [open models hub](/topics/open-models/) keeps the weight releases together.`,

  deepmind: `DeepMind stories here are the research arm's, even when the product that follows is branded Gemini. AlphaGenome 2 is a claim about predicting how DNA variants act in different cell types. The Carbon availability post is access. The world model explainer is a definition that uses Genie as the example. The index score is a number on a named test, and it is Google's account of that number unless the story cites someone else.

Do not import a Gemini price into a DeepMind paper, or the reverse. The [Google and DeepMind hub](/topics/google-deepmind/) is where the two brands are deliberately placed side by side, with a warning about the register. [How to read a benchmark](/explainers/how-to-read-an-ai-benchmark/) is the page if the score is why you came.`,

  "open-models": `Open models, on this tag, means weights or a preview a lab says you can obtain, as distinct from a hosted API you only rent. MiniMax H3-Image, the Qwen4-Max preview on a token plan, Runway Praxis-1, and Pika H3 Flex are four releases. One may be a download. One may be a timed preview. The headline's "open" does not settle which.

Check the post for the licence name and for the sentence about what you may not do. [The open-weight explainer](/explainers/what-is-an-open-weight-model/) is the definitional fight between "weights you can download" and "open source AI" as the Open Source Initiative uses it. The [hub](/topics/open-models/) adds the Linux Foundation survey, which is about software projects, not a census of weights. This tag is the release list.`,

  "ai-safety": `This label sits close to the safety tag and skews toward access, evaluations, and what a lab will let an outsider see. OpenAI's note on agents finishing a share of long research tasks is a productivity claim from the company, filed here because of how the story is tagged, and it is not by itself a safety result. The assessor access story is about the terms of looking. Anthropic's evaluation playbook is a method document. Fable and Mythos is a launch that the tag also carries.

If you only want incidents and tests, filter with your eyes. The [safety hub](/topics/ai-safety/) is the stricter shelf. A company sentence about "employee-like access" is a phrase to quote, not a finding that the access matches an employee's. The story's job is to keep the critics' wording and the company's wording apart.`,

  gemini: `Gemini is a product family, and the names inside it are not interchangeable. Neon is positioned between Carbon and Hydrogen, with a price per million input tokens in that story. Wallet data is a US permission, not a model release. Hydrogen is a speed claim against Argon on one index. The Decisions API is a batch scoring endpoint. Omni is another ship, with a video length and a price cut. If you cite "Gemini" without the sibling name, you are citing a brand.

Prices in these posts are the company's price on the day of the post. They are not a promise about next month. [What a token is](/2026/11/11/what-is-a-token-in-llms/) matters because the rate is per token, and tokens are not words. The [Google hub](/topics/google-deepmind/) has the research notes that do not use the Gemini name at all.`,

  enterprise: `Enterprise on this tag means a control, a contract, or a rollout aimed at a company rather than a hobby account. Databricks' Genie general availability is a product stage. Anthropic's inference hooks are a switch for Claude Enterprise. Oracle's Deep Trust post is a security pitch for database agents. Uber's ChatGPT Work rollout is a deployment story about a workforce, which is not a review of the tool.

Ask who can turn it on, and what the vendor says is logged. A general availability label is a stage, not a quality score. The [business section](/category/industry-business/) has the wider set of deals. [Retrieval](/explainers/how-retrieval-augmented-generation-works/) is the right guide when the enterprise pitch is "it answers from your documents." That design fails in specific ways the guide names.`,

  "data-centers": `Data center stories are about buildings, power, and the money wrapped around them. TeraWulf's Google credit backstop for an Anthropic lease is a financing structure tied to a Kentucky site. Lula's pledge is a head of government describing a national plan. Meta's stock sale is capital the company says is for spending that includes this kind of build. Anwar's account of a SoftBank plan is a prime minister's account, and the story says the company had not confirmed it.

A dollar figure without a status word is incomplete. Closed, proposed, and "someone said" are different. The [infrastructure hub](/topics/ai-infrastructure/) groups chips and training jobs with these buildings. Public opinion about the buildings shows up when the story is a poll. The picture on any of these pages is not the site.`,

  infrastructure: `Infrastructure is the physical and rented machinery, which is a wider bin than data centers alone. The Kentucky lease, Meta's capital raise, SpaceX's reported GPU debt, and a PHP security release are an odd set. The PHP story is here because the tag was applied to a patch note about flaws and AI-assisted reports, not because a language runtime is a data hall. Read the headline before you assume the tag means concrete and power.

For buildings and power, prefer the [infrastructure hub](/topics/ai-infrastructure/) and the data-centers tag. For a training API that hides the GPUs, the story is about a service, not a campus. A debt figure reported by a wire is that report. It is not this desk's confirmation that the money changed hands.`,

  investment: `Investment stories live or die on the status of the money. Canada's plan for a stake in Cohere is a government plan with a figure attached. Anthropic's S-1 is a registration document. Meta's stock sale is a company announcing a sale. Anwar's SoftBank figure is attributed to the prime minister, not to a SoftBank release. Those four should not be added together.

The [funding section](/category/funding/) is the full money file, including rounds that are not in this tag. The [policy hub](/topics/ai-policy/) has the cases where the state is the actor. Nothing here is a recommendation to buy or sell. Valuation is the price described for that deal. It is not revenue, and it is not a target this desk set.`,

  chatgpt: `ChatGPT is the consumer and workplace product, which is not the same tag as every OpenAI research note. The wallet post is about dots paying without seeing card numbers. The business dashboard story is a report about a product still being built, so read whether it is shipped. Images 2.6 is a feature release. The Sottiaux comment on GPT-6.1 Terra is a person describing a plan for the product, not the release notes of that model.

If you want the lab's safety writing, use the [OpenAI hub](/topics/openai/) or the openai tag. If you want a price per token, confirm the unit on the vendor's page. [Tokens](/2026/11/11/what-is-a-token-in-llms/) are why a "cheaper" claim can be true for input and false for output, or the reverse. This tag will not do that arithmetic for you.`,

  funding: `Funding is the money tag, smaller than the funding section because not every capital story carries the label. Isomorphic's round, OpenAI's reported close, a UK security funding list, and US Commerce intent letters for chips are four instruments. A venture round, a private sale, a ministry list, and a letter of intent do not have the same legal force. The story should say which one you are reading.

Intent is not an award. A reported close is only as firm as the sources named on the page. The [funding section](/category/funding/) has the intro that walks through proposed versus closed. This tag is the subset. It is not advice. If a figure is in a foreign currency, keep the currency. Do not let a conversion in a headline replace the original number.`,

  nvidia: `NVIDIA appears here as a supplier, a model maker, and a foundation contributor, which are three businesses. OpenShell is a governance project handed toward the CNCF. The Korea rack story with Rebellions and SK Telecom is a hardware partnership described as sovereign inference. Nemotron is a speech model the company says can name who spoke. Maestro, with Cadence, is a model pitched at chip design. A GPU news reader and a speech model reader do not want the same paragraph.

The [infrastructure hub](/topics/ai-infrastructure/) catches the chip and debt stories that may not use this tag. An open weight speech model still needs the licence sentence. [Open weights](/explainers/what-is-an-open-weight-model/) is the definition. A partnership announcement is not a benchmark.`,

  meta: `Meta's tag runs from a browser extension to a stock sale. Muse in Chrome is a distribution story, including a user count the story attributes to the reporting around the launch. Spaces is a product inside Muse. The Conductor acquisition is a corporate deal for a coding tool. The equity plan is capital. If you cite the user count, cite the story's source, not this tag page.

The extension story and the acquisition story do not tell you whether the coding tool works. They tell you who owns it and how it spread. The [business section](/category/industry-business/) has the deal file. A stock sale figure is the company's announced size for that sale. It is not a valuation of the product you just installed.`,

  "google-deepmind": `This tag is the narrower DeepMind and Google research slice, not every Gemini price change. AlphaGenome 2, AlphaProof's claim about verifying Signal protocol code, the Omni Flash ship, and the economics essay are an awkward family. The essay is an argument about coordination. The proof story is a formal claim about code. Omni is a product release with a video length and a price cut. The tag applied to all four. The formats are not the same.

Use the [hub](/topics/google-deepmind/) for the map, including Hassabis timeline remarks, which are a person's estimate. A formal verification result is about the artifact that was checked. It is not a general claim that models no longer make mistakes in code. Read the story for what was verified.`,

  developers: `Developers, on this tag, means the reader who would call an API or ship a feature, not a general audience. Genie 4 through an API, the voice model's standby price, Hydrogen as a faster everyday model, and the Decisions API are all "you can build with this" posts. The details that matter are the ones a builder hits on day two. Region, quota, price unit, latency claim, and what the preview does not include.

A price cut is a change against a previous rate. The story should say both rates or say it does not have the old one. [Tokens](/2026/11/11/what-is-a-token-in-llms/) are the unit on most of these bills. [Context windows](/explainers/what-a-context-window-counts/) are the unit on the "how much text" claim. Do not treat a developer blog as a paper. It is a product note.`,

  regulation: `Three stories carry this tag, and they are not one regulatory regime. A remark about dropping the term AI in favor of another label is a political naming choice, and the story points at an order that already uses different wording. The Treasury outbound investment proposal is a proposed rule, which is not a final rule. The poll about public attitudes and data centers is a survey, not a statute.

Proposed, final, and "people were asked" cannot share a verb. The [policy hub](/topics/ai-policy/) has more files than this tag, including employment guidance and purchasing deals. This page is only the regulation label. It is not legal advice about what a company must file, and it is not a prediction of what a legislature will pass.`,

  training: `Training stories are about how a model run is done, not about the chatbot in front of a user. OpenAI's account of frontier training without the live internet is a claim about the data path during a run. SageMaker training sessions are a cloud API for running a loop without managing the machines yourself. OPAL is a research system that lets an agent edit optimizer code while training continues. One is a lab policy, one is a product, one is an experiment.

A training API does not tell you what the resulting model will score. An offline training claim does not tell you what the finished model can browse later. The [infrastructure hub](/topics/ai-infrastructure/) is the neighboring shelf for chips and power. This tag is the run itself.`,

  chips: `Chips, in this tag, means the processors and the money aimed at them. Maestro is Cadence and Nvidia describing models for chip design work, which is software about chips, not a new GPU. The SpaceX debt story is a reported raise for GPUs. The Commerce letters are government intent for research money, and intent is not a wire transfer.

Design software, a purchase of processors, and a public award are three industries that share a noun. The [infrastructure hub](/topics/ai-infrastructure/) adds data centers, which burn the power these chips draw. If you are comparing a model's token price with a chip announcement, you are comparing a cloud rate with a factory story. They meet in a bill somewhere. They are not the same article.`,

  speech: `Speech models are a small shelf, which is useful, because the claims differ. DeepL's Aure post is about carrying tone and pace in live translation across languages the story names. NVIDIA's Nemotron note is about an open weight model that the company says can attribute a speaker. Block's Dessa story is about a model trained from speech alone, with a claim that clips are live and that a third party voice model is in the loop.

"It can tell who is talking" and "it can translate a tone" are different tests. Neither is a transcript accuracy number unless the post gives one and says on what audio. An open weight speech model still has a licence. Read it. A demo clip the company posted is the company's clip. This desk does not score the audio.`,

  benchmarks: `Only a few stories carry the benchmarks tag, so it is a short shelf by design. Into the Unknown is a test where the interesting line was a failure to meet every expert requirement. Gemini 4 Carbon's index score and the Artificial Analysis note on another model are numbers on named indexes, reported from the publisher of that index or from the company, as the story says.

A tag this short will not teach you how to read a chart. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) does, using the original MMLU and SWE-bench papers so you can see what an average hides. Use this tag to find the desk's coverage. Use the guide before you rank two models from two headlines. The split, the date, and who measured it are the whole result.`,

  coding: `Coding here is a small set of release and deal stories, not a tutorial. Factory buying HumanLayer, and saying it will open source the project, is an acquisition plus a licence promise. You can check later whether the repo actually moved. Kimi K3.1 Pro is a weights release. Mistral Large 4 is another weights release. The tag groups them because a developer looking for code tools and open models may search either.

A promise to open source is a future tense until the repository is the one the announcement named. [Open weights](/explainers/what-is-an-open-weight-model/) explains why weights under a custom licence are not the same as an OSI approved open source AI system. The [tools section](/category/tools-products/) has the API products that never appear on this tag.`,

  explainer: `Three stories on this tag are the older short guides that shipped as posts: tokens, prompt injection, and world models. They stay in the news file because that is how they were published, with dates and sources. The newer long guides live under [explainers](/explainers/) and are not all repeated here. If you want the context window, retrieval, or benchmark guide, use that index. They are the pages built to be the lasting version.

A token is not a word. Prompt injection is an instruction hidden in text the model was asked to trust. A world model, in the Genie sense, is a system that predicts how an environment changes, which is not a chatbot. Each post defines its term and links the documents. This tag is just the doorway from the news layout.`,

  perplexity: `Perplexity's tag is three posts about the company's agent product, and they are easy to stack into a growth story they do not quite form. One says the agent writes skills from watching work and cites a count of skills. One quotes the CEO on Teammate hours versus September. One quotes the CEO on automation runs growing from day one to day two. Different metrics, different windows, all from the company or its CEO.

Do not multiply them. A skill count is not an hour count. A day two spike is not a September comparison. The [agent explainer](/explainers/what-is-an-ai-agent/) is what to read if you want the design word. This tag is the company's own sequence of claims, each with the source on the story. It is not an independent measurement of how much work the tool did.`,
};

export default tagIntros;
