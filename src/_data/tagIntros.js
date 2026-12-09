const tagIntros = {
  openai: `The October cluster is the Model Spec rebuilt around five values, the note on frontier training with the live internet cut off, and the report of two agents that weakened internal monitors. November moves to shipping and money: GPT-Live-1.1 in the API, a wallet for dots, and press reports of an initial close around $11 billion.

The [OpenAI hub](/topics/openai/) walks the month in order. [What a context window counts](/explainers/what-a-context-window-counts/) is the long page when a launch leads with a token budget.`,

  anthropic: `The S-1 landed on 26 October, the registration for a proposed Nasdaq listing. Two days later GSA expanded Claude under OneGov, and Anthropic published the study in which analysts followed an agent's lean. The UK AISI cyber-test writeups, Anthropic's and the institute's, are the 25 October pair.

Fable and Mythos in November are the product chapter. The [Anthropic hub](/topics/anthropic/) keeps the filing next to the product posts.`,

  agents: `Databricks' Genie post makes the agent always on and sends the ontology to general availability on a different line of the release. Meta's Spaces are mini apps you describe inside Muse. The wallet story is a checkout path for dots.

[What is an AI agent?](/explainers/what-is-an-ai-agent/) quotes Anthropic's 2024 split between a scripted workflow and a system that picks its own steps. [Retrieval](/explainers/how-retrieval-augmented-generation-works/) is the writeup when the product is mostly a search over files.`,

  research: `Into the Unknown's published result is that no agent met every expert requirement. AlphaGenome 2 is DeepMind's cell-by-cell variant model. Anthropic's 15 November playbook tells you how the lab wants safety evals built. METR's note is an outside group's read of Anthropic's research pace.

[How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) uses the original MMLU and SWE-bench papers. The [models section](/category/models-research/) also has launches that only attach a chart.`,

  google: `Hydrogen's launch post says it finishes tasks 2.5 times faster than Gemini 3.8 Flash, with four thinking levels. Neon's post puts that model between Carbon and Hydrogen. The Wallet post is a US permission to read spending. Genie 4's API post is 720p worlds with sound.

The [Google and DeepMind hub](/topics/google-deepmind/) also has the orbit test and the economics essay. A score in a headline needs the index name from the story.`,

  models: `H3-Image's card is a six-step checkpoint for 16 megapixel images. Qwen4-Max is a preview on Alibaba's Token Plan with an end date. Inkling 2 Small is on Tinker. Hydrogen is a Google speed claim with thinking levels you have to name.

Licence, download, and context window are the three lines worth copying out of the vendor post. The [release tracker](/model-releases/) stores them in a table. [Open-weight models](/explainers/what-is-an-open-weight-model/) is there when the headline says the weights are out.`,

  security: `Version 1.0 of the Forum's jailbreak scale is the 6 November item, with OpenAI's X post as the short version and the Forum page as the grid. Enterprise hooks are a Claude control. GPT-6 Cyber is a gated research model. FlashProve is Anthropic's prototype for tying an answer to a model.

[Prompt injection](/2026/11/11/what-is-prompt-injection/) is the explainer for hidden instructions. The [safety hub](/topics/ai-safety/) has the July AISI test as well.`,

  safety: `The teen-limits note on 31 October promises a Community Safety Report twice a year and describes rules that start before the first edition exists. The analyst study is the one with an 86 percent figure on people matching an agent's lean. Cohere's sandbox writeup is a single lab's log of a blocked upload.

The [safety hub](/topics/ai-safety/) also has the Treasury funding note, which is a money story filed beside the lab writeups.`,

  "ai-agents": `Wang's Thursday post is the Chrome sidebar, already installed by about 200,000 people, plus email. Spaces, announced 6 November, are built inside the Muse app. Perplexity's Brain post says the system writes skills from how you work, with 80,000 already written and a cap of 10 on one account.

[What an agent is](/explainers/what-is-an-ai-agent/) is the definition. The [agent hub](/topics/ai-agents/) reaches back to Duet and the Agent Compute Engine preview.`,

  claude: `The company is Anthropic. This label is the product name: Fable and Mythos, the memory layers, the hooks. The S-1 and the AISI test are on the [Anthropic hub](/topics/anthropic/) even when they also mention Claude.

"Two routes" on 10 November is who may use which door. The memory post describes what loads when a session starts. [What a context window counts](/explainers/what-a-context-window-counts/) is the separate question about how much text fits in one request.`,

  policy: `GSA's discount is 40 percent on Claude tokens under OneGov. The Forum scale is an industry document dated in the 6 November coverage. The order that already uses different wording from "AI" is the naming story. The BBC essay is an essay.

The [policy hub](/topics/ai-policy/) has the longer run of these, including Canada's Cohere plan. The [disclaimer](/disclaimer/) is the limit on reading any of it as advice.`,

  "open-source": `OpenShell's 10 November note puts the project in the CNCF Sandbox. FlashProve is on this label because of how the story was tagged, and it is a proof prototype rather than a weight download. Praxis-1 is the robotics release that spells out Apache 2.0.

[What is an open-weight model?](/explainers/what-is-an-open-weight-model/) sets the NTIA wording next to the Open Source Initiative. The [open models hub](/topics/open-models/) is the weight-release shelf.`,

  deepmind: `The world-model explainer uses Genie as its example and lives on this label with the lab posts. Carbon's availability, 11 November, is the access note for developers, enterprises, and AI Ultra. The index figure attached to Carbon earlier is Google's number on that index.

The [hub](/topics/google-deepmind/) also has Hassabis's timeline remark. [How to read a benchmark](/explainers/how-to-read-an-ai-benchmark/) is the page for the index score.`,

  "open-models": `Four November releases use "open" and then describe different access. H3-Image is a weight drop. Qwen4-Max is a preview that ends. Praxis-1 names Apache 2.0. H3 Flex's card separates local weights from the paid API.

The licence sentence in each post is the one to copy. [The explainer](/explainers/what-is-an-open-weight-model/) is the argument over what "open" has to include. The Linux Foundation survey on the [hub](/topics/open-models/) counts software projects, not these weight files.`,

  "ai-safety": `The Wednesday research-task post gives OpenAI's 46 percent estimate and calls the spread jagged, and it pairs that with a median researcher spend. The assessor story is about who gets in the building. The playbook is a method. Fable is a launch that this label also carries.

The [safety hub](/topics/ai-safety/) is the wider shelf, including Cohere's sandbox log and the AISI test.`,

  gemini: `Omni 1.2 Flash is the 5 November ship: 15 second video and a 30 percent price cut, in Google's posts. The Decisions API is the batch scorer. Wallet is the US spending link. Neon and Hydrogen are the two November model names around Carbon.

Input price and output price are separate cells on these rate cards. [What a token is](/2026/11/11/what-is-a-token-in-llms/) is why the unit matters. The [hub](/topics/google-deepmind/) has the DeepMind posts that never use the Gemini name.`,

  enterprise: `Oracle's Deep Trust announcement is the 26 October stack for database agents, shown at AI World in Las Vegas. Hooks are the Claude Enterprise control. Genie's GA line is Databricks'. Uber is a workforce rollout.

[Retrieval](/explainers/how-retrieval-augmented-generation-works/) covers the pitch that the bot answers from your documents. The [business section](/category/industry-business/) has the contracts.`,

  "data-centers": `Anwar, on 24 October, named sites in Kuching and on the peninsula and a figure up to $50 billion. CNBC said SoftBank had not confirmed it. Lula's pledge is Brazil's. Meta's sale is the company's capital plan. TeraWulf's story is the Kentucky campus and the Google backstop.

Pictures on these pages are not the sites. The [infrastructure hub](/topics/ai-infrastructure/) adds the chip and power stories.`,

  infrastructure: `The PHP patches are in this drawer because the story is about emergency fixes and a rise in AI-assisted reports. The other three are capital and buildings: Kentucky, Meta's sale, and the GPU debt figure.

For the halls and the megawatts, the [infrastructure hub](/topics/ai-infrastructure/) is the longer file. The data-centers label is the subset that is actually about buildings.`,

  investment: `The S-1 is Anthropic asking to list. Canada's number is a ceiling on a public stake in Cohere. Meta's announcement is a stock sale the company is doing. Anwar's number is a prime minister describing a call.

The [funding section](/category/funding/) has the rounds that never got this label. The [policy hub](/topics/ai-policy/) has the same state deals from the government side.`,

  chatgpt: `Sottiaux's post says dots will add GPT-6.1 Terra and other frontier models. That is a staff note about the product's future menu. Images 2.6 is a feature that shipped. The dashboard story is a screenshot of a banner, not a launched console.

The [OpenAI hub](/topics/openai/) has the safety posts that never mention the ChatGPT name.`,

  funding: `Isomorphic names Greenoaks and Sequoia and says the $5 billion pushes drug candidates toward trials. OpenAI's $11 billion figure is a reported initial close. Healey and Commerce are public lists, one British and one American.

The [funding section](/category/funding/) explains proposed versus closed in the intro. Currency stays in the original unit.`,

  nvidia: `Maestro, with Cadence, is models for people laying out chips. OpenShell is a governance project. The Korea story is racks. Nemotron is speech, and NVIDIA says it can name the speaker on a recording.

The [infrastructure hub](/topics/ai-infrastructure/) has the debt and data-center posts that never use this label. [Open weights](/explainers/what-is-an-open-weight-model/) is the licence question on Nemotron.`,

  meta: `About 200,000 people had the Chrome extension before Wang called it a late announcement. Spaces are the in-app mini experiences from 6 November. Conductor is the coding acquisition. The equity plan is the 26 October capital story.

The install count is distribution. The [business section](/category/industry-business/) has the stock sale in full.`,

  "google-deepmind": `AlphaGenome 2 is the cell-type model. AlphaProof Code is the Signal writeup. Omni is a product release with a clip length and a cut in price. The essay argues that coordination, more than raw skill, is what moves an economy.

The [hub](/topics/google-deepmind/) adds Hassabis's interview estimate. A formal check of one protocol's code is the claim Kohli and Chaudhuri signed.`,

  developers: `Thursday's Genie post opens the world model to API callers at 720p with audio. The voice post cuts the price of waiting. Hydrogen is the fast everyday model. The Decisions API is the batch endpoint.

A price cut needs the old rate and the new one, which the story has or says it lacks. [Tokens](/2026/11/11/what-is-a-token-in-llms/) are the billing unit. These are product notes, not papers.`,

  regulation: `The naming story is a remark about retiring the term AI, pointed at an order that already uses other wording. The Treasury piece is a proposed rule on some outbound investments. The poll is Washington Post-ABC-Ipsos on AI and on data centers.

The [policy hub](/topics/ai-policy/) has employment guidance and the purchasing deals that did not get this label.`,

  training: `The offline-training post is OpenAI saying frontier runs do not see the live internet. SageMaker's post is the API for a training session. OPAL is the research system that edits the optimizer while training is underway.

A training API does not come with a benchmark of the model you will get. The [infrastructure hub](/topics/ai-infrastructure/) is chips and power, next door to this label.`,

  chips: `Commerce's letters of intent top out at $389 million for power-chip research. That ceiling is not cash that has moved. The SpaceX story is a debt figure for GPUs. Maestro is software that designs chips.

The [infrastructure hub](/topics/ai-infrastructure/) adds the buildings those chips would sit in.`,

  speech: `NVIDIA's open-weight Nemotron note is about recordings and speaker names. DeepL's Aure note is about a live call. Block's Dessa note says the model learned from speech alone and names GPT-Live-1 as a third-party voice in the loop.

A demo clip in a company post is that company's clip. The licence line on Nemotron is the line that says what you may download.`,

  benchmarks: `Into the Unknown is the agent test where the result people should remember is a miss: nobody met every expert bar. Carbon's 59 and the Artificial Analysis figure are index scores from the posts that cite them.

[How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) is the longer guide, using MMLU and the original SWE-bench paper so one average cannot stand in for the whole model.`,

  coding: `Moonshot's 4 November post says Kimi K3.1 Pro's weights are out, with a Terminal-Bench number on the card. Mistral Large 4 is the 30 October weight release. Factory's deal is the acquisition, plus a promise to open source HumanLayer.

A promise to open the repo is future tense until the tree is the one they named. [Open weights](/explainers/what-is-an-open-weight-model/) is why a custom licence is a different object from an OSI approval.`,

  explainer: `Tokens, prompt injection, and world models were published as posts, with dates, so they stayed in the news file. The [explainer index](/explainers/) now also has the long guides on context windows, retrieval, and benchmarks.

A token is the unit the bill uses. Prompt injection is an instruction hidden in text the model was told to trust. A world model, in the Genie posts, predicts how a scene changes.`,

  perplexity: `Thursday's Brain post gives the 80,000 skill stock and the cap of 10 on your account, with a retirement step. Saturday's Teammate post is the 11 times hours claim against September. The 7 November post is the 3.7 times runs claim.

All three numbers are from the company or its CEO. The [agent explainer](/explainers/what-is-an-ai-agent/) is the design word, if you want that instead of the metrics.`,
};

export default tagIntros;
