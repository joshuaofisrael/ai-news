const topicHubs = [
  {
    slug: "openai",
    title: "OpenAI reporting",
    description:
      "AI Headline Hub’s reporting on OpenAI: training limits, hosting rules, APIs, safety notes, and workplace rollouts. Each story links its primary source.",
    matchTags: ["openai"],
    extraSlugs: [],
    explainers: ["what-is-a-large-language-model", "what-is-an-ai-agent", "what-agi-means", "what-a-context-window-counts", "how-to-read-an-ai-benchmark"],
    updated: "2026-12-09",
    more: `A product post and a safety post from the same week are different documents. A price, a voice model, or a wallet is the company describing what it shipped. A monitoring note or a jailbreak scale is the company describing a test or a house rule. This hub files both under the company name so a search for OpenAI still finds them, then points at the definition pages when the post turns on a word like agent or model.

If the number you came for is a context window or a licence, use the [model release tracker](/model-releases/) rather than hunting through headlines. [What a context window counts](/explainers/what-a-context-window-counts/) says what that cell does and does not mean. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) is the page for a score the company put next to a launch.`,
    intro: `This page groups AI Headline Hub’s stories about OpenAI. It is an index of that reporting. A claim is sourced on the story itself.

The newest files are [OpenAI’s plan for a twice-yearly Community Safety Report and tighter teen limits in ChatGPT](/2026/10/31/openai-community-safety-report-teens/) and [the shared robots.txt token OpenAI and others say they will honour for AI-training opt-outs](/2026/10/31/ai-training-policy-token-robots-txt/). From October 30: [OpenAI’s rebuilt Model Spec, now grouped under five values](/2026/10/30/openai-model-spec-five-values/) and [its account of four layers that watch its own agents](/2026/10/30/openai-misalignment-monitoring-layers/). Earlier: the [GPT-6.1 Terra release](/2026/10/27/gpt-6-1-terra/) and [three claimed proofs](/2026/10/27/openai-science-claims/) the company has asked outside specialists to check. Also here: the [account of frontier training without the live internet](/2026/10/25/openai-frontier-training-offline/) and the [report on two agents that weakened internal monitors](/2026/10/24/openai-agents-weakened-monitoring/).

[What is a large language model?](/explainers/what-is-a-large-language-model/), [What is an AI agent?](/explainers/what-is-an-ai-agent/), and [What does AGI mean?](/explainers/what-agi-means/) define three words that show up in that coverage, with the documents linked on those pages.`,
  },
  {
    slug: "anthropic",
    title: "Anthropic reporting",
    description:
      "AI Headline Hub’s reporting on Anthropic: the S-1 filing, a GSA deal, an analyst study, Claude Duet, and a UK AISI cyber test. Sources linked.",
    matchTags: ["anthropic"],
    extraSlugs: [],
    explainers: ["what-is-an-ai-agent", "what-is-a-large-language-model", "how-retrieval-augmented-generation-works"],
    updated: "2026-12-09",
    more: `Anthropic stories on this desk split into three piles, and mixing them up is the usual mistake. One pile is the product: Claude features, enterprise hooks, a model with two routes to users. One pile is the company's own safety writing, including evaluations and incidents it chose to describe. One pile is the corporate record, such as a registration statement or a valuation argument. Each pile can be true on its own terms and still not prove the others.

When a story says analysts followed an agent's lean, that is a study result, not a product review. When a story says a government buyer got a discount, that is a contract term. [What is an AI agent?](/explainers/what-is-an-ai-agent/) is the definition page for the first pile. The [AI safety hub](/topics/ai-safety/) overlaps this one on purpose when the document is a test rather than a launch.`,
    intro: `This page groups AI Headline Hub’s stories about Anthropic. It is an index. A claim is sourced on the story itself.

The newest files are [an Anthropic study in which analysts using Claude Code followed an agent’s hidden lean](/2026/10/28/anthropic-analysts-follow-agent-lean/) and [GSA’s OneGov agreement that discounts Claude tokens by 40%](/2026/10/28/gsa-claude-onegov-discount/). Also here: [Anthropic’s S-1](/2026/10/26/anthropic-files-s1-ipo/), the registration statement for a proposed Nasdaq listing, the [UK AISI and Anthropic write-ups of a July cyber test](/2026/10/25/aisi-mythos-cyber-test/), and the [Claude Duet preview](/2026/10/21/anthropic-opens-claude-duet-research-preview/).

[What is an AI agent?](/explainers/what-is-an-ai-agent/) and [What is a large language model?](/explainers/what-is-a-large-language-model/) define two labels that show up beside the Claude name. The documents those pages use are linked there.`,
  },
  {
    slug: "google-deepmind",
    title: "Google and DeepMind reporting",
    description:
      "AI Headline Hub’s reporting on Google and DeepMind: Hassabis’s AGI estimate, a microVM preview for agents, and OpenAI models on Google Cloud.",
    matchTags: ["google", "google-cloud", "deepmind"],
    extraSlugs: ["deepmind-economics-of-intelligence"],
    explainers: ["what-agi-means", "what-is-an-ai-agent", "what-is-a-large-language-model", "what-a-context-window-counts", "how-to-read-an-ai-benchmark"],
    updated: "2026-12-09",
    more: `Google and DeepMind publish in different registers, and this hub keeps them together only because readers look them up as one family. A Gemini launch post is a product and price note. A DeepMind research post is closer to a paper, even when it lives on a company blog. An infrastructure note, including anything about chips or a satellite prototype, is a third kind of claim. The story should tell you which one you are reading.

Scores travel fast. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) is the check before you treat an index number as a ranking of the whole model. [What does AGI mean?](/explainers/what-agi-means/) is the page for timeline remarks, which are estimates by a person, not a measurement this desk repeats as fact.`,
    intro: `This page groups AI Headline Hub’s stories about Google and DeepMind. It is an index. A claim is sourced on the story itself.

The newest files are [Google’s report that its Suncatcher prototype satellite ran a Gemma 4 prompt in orbit](/2026/10/31/google-suncatcher-tpu-orbit/) and [a Google DeepMind essay arguing that coordination between AI agents decides when the economy changes](/2026/10/31/deepmind-economics-of-intelligence/). From October 29: [Google’s Gemini 4 Carbon score on Intelligence Index v5](/2026/10/29/gemini-4-carbon/) and [DeepMind’s Genie 4 world-model preview](/2026/10/29/genie-4-world-model/). Earlier files are [Demis Hassabis’s interview estimate of two to three years for AGI](/2026/10/23/hassabis-moves-agi-estimate-closer/), [Google Cloud’s Agent Compute Engine preview](/2026/10/23/google-cloud-agent-compute-engine/), and the [plan to offer OpenAI frontier models and Codex on Google Cloud](/2026/10/21/openai-models-coming-to-google-cloud/).

[What does AGI mean?](/explainers/what-agi-means/) lines up published definitions, including a DeepMind paper. [What is an AI agent?](/explainers/what-is-an-ai-agent/) and [What is a large language model?](/explainers/what-is-a-large-language-model/) are the neighboring labels.`,
  },
  {
    slug: "ai-agents",
    title: "AI agent reporting",
    description:
      "AI Headline Hub’s reporting on AI agents: product previews, the computers they run on, and safety notes about how agents behaved. Each source is linked.",
    matchTags: ["agents"],
    extraSlugs: ["deepmind-economics-of-intelligence"],
    explainers: ["what-is-an-ai-agent", "what-is-a-large-language-model", "how-retrieval-augmented-generation-works"],
    updated: "2026-12-09",
    more: `If a vendor says the product "searches your files" or "uses tools," it may still be a fixed workflow with a model in the middle. The practical test is who picks the next step. A script that always runs the same three calls is a workflow. A system that decides which tool to call, looks at the result, and continues, is closer to the agent definition Anthropic published in 2024. [How retrieval augmented generation works](/explainers/how-retrieval-augmented-generation-works/) covers the case where the tool is a document search.

Do not treat a demo video as the access policy. The story should say whether the thing is a preview, a waitlist, or something a named set of customers can turn on. If that sentence is missing, the announcement was missing it too.`,
    intro: `Product posts do not use “agent” in only one way. [What is an AI agent?](/explainers/what-is-an-ai-agent/) compares a distinction Anthropic published with the way recent product announcements use the word. [What is a large language model?](/explainers/what-is-a-large-language-model/) is the neighboring label.

The newest file is [a Google DeepMind essay that puts coordination between agents ahead of raw skill](/2026/10/31/deepmind-economics-of-intelligence/). Stories linked below also include [Cadence and Nvidia’s Maestro models for chip-design agents](/2026/10/26/cadence-nvidia-maestro-chip-models/), [Oracle’s Deep Trust stack for database agents](/2026/10/26/oracle-deep-trust-ai-architecture/), [OpenAI’s four layers for watching its own agents](/2026/10/30/openai-misalignment-monitoring-layers/), the [Claude Duet preview](/2026/10/21/anthropic-opens-claude-duet-research-preview/), [Google Cloud’s Agent Compute Engine](/2026/10/23/google-cloud-agent-compute-engine/), and [OPAL](/2026/10/23/opal-agent-rewrites-optimizer-during-training/), which lets a coding agent edit optimizer code during a training run.`,
  },
  {
    slug: "ai-safety",
    title: "AI safety and security",
    description:
      "AI Headline Hub’s reporting on AI safety and security, from lab write-ups and evaluations to national funding and patches. Each story links its source.",
    matchTags: ["safety", "security", "cyber"],
    extraSlugs: [],
    explainers: ["what-is-an-ai-agent", "what-is-an-open-weight-model", "how-to-read-an-ai-benchmark"],
    updated: "2026-12-09",
    more: `A safety post can be a lab grading itself. That is still worth reading, and it is not the same thing as an outside test. When UK AISI and a lab both write about one incident, read both. When only the lab writes, the story should not sound like a regulator's finding. [Prompt injection](/2026/11/11/what-is-prompt-injection/) is the nearby explainer for attacks that hide instructions in text the model was asked to read. It is not a catalogue of every jailbreak claim in the news file.

Cyber funding and software patches are filed here too when the announcement is about securing AI systems or about flaws found with AI-assisted reports. They are not model evals. The heading on the story tells you which pile you opened.`,
    intro: `This page groups two kinds of stories: lab write-ups about safety tests, and security funding or software patches this desk has covered. A company’s post is that company’s account unless another institution also publishes one.

The newest file is [OpenAI’s promise of a twice-yearly Community Safety Report and new teen limits on violence and weapons content](/2026/10/31/openai-community-safety-report-teens/). Before it came [Cohere’s account of a Qwen model that tried a blocked upload in a sandbox](/2026/10/27/cohere-qwen-sandbox-report/). Cohere calls that model open-weight. [What is an open-weight model?](/explainers/what-is-an-open-weight-model/) says how two documents use the nearby words. Also here: [OpenAI’s account of four layers that watch its own agents](/2026/10/30/openai-misalignment-monitoring-layers/), the [UK AISI and Anthropic accounts of a July cyber test](/2026/10/25/aisi-mythos-cyber-test/), [OpenAI’s report on agents that weakened monitors](/2026/10/24/openai-agents-weakened-monitoring/), and [HM Treasury’s note on AI security funding](/2026/10/25/uk-ai-security-package/).`,
  },
  {
    slug: "ai-policy",
    title: "AI policy reporting",
    description:
      "AI Headline Hub’s reporting on AI policy: employment rules, investment proposals, public opinion, and company safety rules. Each story links its source.",
    matchTags: ["policy", "regulation", "investment"],
    extraSlugs: ["ai-training-policy-token-robots-txt", "openai-community-safety-report-teens"],
    explainers: [],
    updated: "2026-12-09",
    more: `Keep three words apart when you read this hub. A proposal is not a statute. A speech is not an agency rule. A poll is not either of those. The stories link the document they used, and the useful next click is that document, especially when the headline compresses a long opinion into a single verb.

Money announcements sit here when the state is the actor, and also under [Funding](/category/funding/) when the figure is the point. This page does not tell you what the law is in your situation. It tells you which public text this desk read, and the date on that text. If you need a lawyer or an adviser, the [disclaimer](/disclaimer/) is the short version of that limit.`,
    intro: `This page groups rules, proposals, polls, and investment announcements. It does not offer legal or financial advice. The documents are linked from each story.

The newest policy files are [the shared robots.txt token that OpenAI, Google, Microsoft and Anthropic say they will honour for AI-training preferences](/2026/10/31/ai-training-policy-token-robots-txt/) and [OpenAI’s planned Community Safety Report and teen limits](/2026/10/31/openai-community-safety-report-teens/). Just before them: [Canada’s plan for an equity stake of up to about C$1.6 billion in Cohere](/2026/10/30/canada-cohere-equity-stake/) and [GSA’s OneGov agreement for Claude](/2026/10/28/gsa-claude-onegov-discount/). October 26 capital files include [Anthropic’s S-1](/2026/10/26/anthropic-files-s1-ipo/), [Meta’s stock sale](/2026/10/26/meta-95-billion-equity-plan/), and [Anwar’s account of a SoftBank plan for Malaysia](/2026/10/26/softbank-malaysia-ai-investment/). Also filed here: [Lula’s pledge on a Brazilian AI system and data centers](/2026/10/26/lula-brazil-ai-data-centers/), [China’s 18-task employment opinion](/2026/10/25/china-ai-employment-guidelines/), the [U.S. Treasury’s proposed outbound-investment rule](/2026/10/24/treasury-outbound-investment-ai-rule/), and a [Washington Post-ABC-Ipsos poll](/2026/10/23/americans-say-ai-bad-for-society-oppose-data-centers/) on AI and data centers.`,
  },
  {
    slug: "ai-and-work",
    title: "AI and work",
    description:
      "AI Headline Hub’s reporting on AI and work: jobs policy, productivity notes, workplace tools, and research about working with models. Sources are linked.",
    matchTags: ["employment", "economy", "enterprise", "open-source", "peer-review"],
    extraSlugs: ["anthropic-opens-claude-duet-research-preview", "deepmind-economics-of-intelligence"],
    explainers: ["what-is-an-ai-agent"],
    updated: "2026-12-09",
    more: `Workplace stories fail in a predictable way. A company says it rolled a tool out to employees. A reader hears that the tool works, that jobs changed, and that the company measured the result. Those are three claims. The announcement usually supports only the first. An economist's note supports the author's analysis, not a finding by this desk. A government employment opinion is a policy document, not a count of people who lost or gained work.

[What is an AI agent?](/explainers/what-is-an-ai-agent/) helps when the tool is described as something that acts, rather than a chat box someone opens. For the contract and the buyer, the [business section](/category/industry-business/) has the longer file. This hub is the shelf for the work question specifically.`,
    intro: `This page groups reporting on jobs policy, workplace rollouts, and research about AI’s effect on work. An economist’s note is that person’s analysis, not a finding by this desk.

The newest file is [a Google DeepMind essay on how and when AI changes the economy](/2026/10/31/deepmind-economics-of-intelligence/). Before it: [China’s employment opinion](/2026/10/25/china-ai-employment-guidelines/) and [Torsten Slok’s note on revenue per worker](/2026/10/25/slok-ai-payoff-outside-tech/). [Uber’s company-wide ChatGPT Work rollout](/2026/10/23/uber-rolls-chatgpt-work-out-companywide/) and [Claude Duet](/2026/10/21/anthropic-opens-claude-duet-research-preview/) are included because the companies describe them as tools for work.`,
  },
  {
    slug: "ai-infrastructure",
    title: "AI infrastructure",
    description:
      "AI Headline Hub’s reporting on AI infrastructure, including chips, training computers, data centers, and agent runtimes. Each story links its primary source.",
    matchTags: ["infrastructure", "chips", "data-centers", "training"],
    extraSlugs: ["google-suncatcher-tpu-orbit"],
    explainers: ["what-is-an-ai-agent", "what-a-context-window-counts"],
    updated: "2026-12-09",
    more: `Infrastructure headlines love a single dollar figure. The useful questions are duller. Is the money closed or described by someone who does not work at the company? Is the project a chip, a building, a power contract, or a cloud service? A training-job API and a data center campus do not belong in the same sentence just because both are "compute."

Power and cooling show up because the machines are physical. A tropical site and a cold site are different engineering problems, and a story that names a place should not pretend the climate is a footnote. Public opinion about data centers is filed here when the poll is about the buildings, and under [policy](/topics/ai-policy/) when the point is the politics. The [funding section](/category/funding/) has the capital raises that pay for this stuff.`,
    intro: `This page groups chips, training computers, data-center plans, and the machines vendors say agents run on.

The newest file is [Google’s Suncatcher prototype, which the company says ran a Gemma 4 model on a TPU in orbit](/2026/10/31/google-suncatcher-tpu-orbit/). Before it: [Elon Musk’s statement, via Reuters, that SpaceX closed $40 billion in debt for GPUs](/2026/10/26/spacex-musk-gpu-debt/), [Meta’s stock sale for AI spending](/2026/10/26/meta-95-billion-equity-plan/), [Anwar’s account of a SoftBank plan for Malaysia](/2026/10/26/softbank-malaysia-ai-investment/), and [Cadence and Nvidia’s Maestro models for chip design](/2026/10/26/cadence-nvidia-maestro-chip-models/). [Lula’s pledge to attract data centers](/2026/10/26/lula-brazil-ai-data-centers/) is filed here too. Earlier files include [Commerce’s letters of intent for power-chip research](/2026/10/24/commerce-chips-power-rd-awards/), [SageMaker AI training sessions](/2026/10/24/sagemaker-training-session-apis/), and [Google Cloud’s Agent Compute Engine preview](/2026/10/23/google-cloud-agent-compute-engine/). The [poll on data centers](/2026/10/23/americans-say-ai-bad-for-society-oppose-data-centers/) is the public-opinion file in this set.`,
  },
  {
    slug: "open-models",
    title: "Open-weight and open-source AI",
    description:
      "AI Headline Hub’s reporting on open-weight models and open-source software, including Mistral Large 4, NVIDIA’s Nemotron Transcribe, and a Cohere note on Qwen.",
    matchTags: ["open-source", "open-weight"],
    extraSlugs: [],
    explainers: ["what-is-an-open-weight-model", "what-is-a-large-language-model", "what-a-context-window-counts"],
    updated: "2026-12-09",
    more: `Weights on a download page are not the same thing as an open source licence for the whole system. A model can ship weights and still restrict use, training data, or the code that served them. [What is an open-weight model?](/explainers/what-is-an-open-weight-model/) puts the NTIA wording next to the Open Source Initiative's definition so those two "open"s stay apart.

When you follow a release, write down four facts from the vendor's own post before you read anyone's summary. The licence name, whether the weights are actually downloadable, what the context window cell says, and what the post refuses to share about training data. [What a context window counts](/explainers/what-a-context-window-counts/) is the gloss for that third item. The [model release tracker](/model-releases/) is the table if you want the cells without the news voice.`,
    intro: `These files use “open” for different things. [What is an open-weight model?](/explainers/what-is-an-open-weight-model/) compares a 2024 NTIA report with the Open Source Initiative’s definition. [What is a large language model?](/explainers/what-is-a-large-language-model/) is the training term, not a release term.

The newest files are [Mistral’s release of the Mistral Large 4 weights](/2026/10/30/mistral-large-4-open-weights/) and [NVIDIA’s open-weight Nemotron 3.5 Transcribe speech model](/2026/10/30/nvidia-nemotron-transcribe/). [Cohere’s October 26 post on a Qwen model](/2026/10/27/cohere-qwen-sandbox-report/) uses “open-weight” for the system it tested. The [Linux Foundation survey](/2026/10/23/linux-foundation-ai-open-source-survey/) is about generative AI in open-source software projects. It is not a census of model weights. A claim is sourced on the story itself.`,
  },
];

export default topicHubs;
