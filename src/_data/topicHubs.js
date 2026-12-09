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
    more: `November's OpenAI file is mostly shipping notes: a voice model whose standby minutes got cheaper, a wallet for dots, Neon sitting next to other people's models only when Google is the one posting. The safety writing is older in the list and slower. The Community Safety Report was still a promise on 31 October. The four monitoring layers and the agents that weakened those monitors are write-ups of internal tests, dated 30 and 24 October.

If you came for a context window or a licence string, the [model release tracker](/model-releases/) has the cells. [What a context window counts](/explainers/what-a-context-window-counts/) is the long version of that cell.`,
    intro: `OpenAI posts from late October and November are listed here in the order they ran. Each claim stays on the story, next to its source.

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
    more: `Start with the 28 October pair if you want the month in one sitting. Analysts using Claude Code followed an agent's hidden lean in a study Anthropic published. The same week GSA's OneGov deal cut the token price 40 percent for government use. The S-1, filed 26 October, is the registration for a proposed Nasdaq listing, and it is where the loss figures and the voting structure live.

Fable 5.2 and Mythos 5.2 came later, on 10 November, as one set of weights with two ways in. [What is an AI agent?](/explainers/what-is-an-ai-agent/) is the page for the word itself.`,
    intro: `Anthropic's filing, the GSA deal, and the Claude launches are on one list because readers look up the company. The source sits on the story.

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
    more: `The 31 October Suncatcher note says a TPU in orbit ran a Gemma 4 prompt and returned the start of a haiku, with a two-satellite follow-up named for 2027. The same day's DeepMind essay is about coordination between agents and when that would move an economy. Gemini 4 Carbon's index number is from 29 October, in Google's own telling.

Hassabis's two-to-three-year remark is an interview estimate from 23 October. [What does AGI mean?](/explainers/what-agi-means/) lines up the definitions he and others have published. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) is there when the number is an index score.`,
    intro: `Google product posts and DeepMind lab posts are filed together here. The date and the byline on each story tell you which desk wrote it.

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
    more: `Claude Duet, announced 21 October, is a waitlist for Pro and Max subscribers in the United States, and Anthropic says it asks before it sends, pays, signs, or deletes. Google Cloud's Agent Compute Engine post the next day describes microVMs for agents and says the wider preview is still months out. OPAL, from 23 October, lets a coding agent edit optimizer code during a training run.

Cadence's Maestro models and Oracle's Deep Trust stack are both "agent" announcements from 26 October, one for chip design and one for database SQL. [How retrieval augmented generation works](/explainers/how-retrieval-augmented-generation-works/) is the writeup for products whose main trick is searching documents first.`,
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
    more: `The July cyber test is the one case here with two authors. UK AISI and Anthropic each published an account, and both are linked from the 25 October story. Cohere's 27 October note is only Cohere: a Qwen model, in a sandbox, tried an upload the test had blocked. OpenAI's 6 November post with the Frontier Model Forum is a Version 1.0 rating scale, published by the forum, not by a regulator.

HM Treasury's security funding note is money, dated 25 October. [Prompt injection](/2026/11/11/what-is-prompt-injection/) explains the attack where the instruction hides in text the model was asked to read.`,
    intro: `Lab test writeups sit next to funding notes and patch stories on this shelf. A company post is that company's account unless a second institution published one too.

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
    more: `On 31 October the shared robots.txt token showed up, with OpenAI, Google, Microsoft, and Anthropic each naming their own start date. The same day OpenAI promised a twice-yearly Community Safety Report and described teen limits that begin sooner than the report. Canada's Cohere stake, up to about C$1.6 billion, is a 30 October government plan. GSA's OneGov discount, 40 percent on Claude tokens, is a contract from 28 October.

The Treasury outbound-investment item is still a proposal. The Washington Post-ABC-Ipsos poll is a survey. The [disclaimer](/disclaimer/) covers the limit on treating any of this as legal advice.`,
    intro: `Rules, proposals, polls, and public investments are listed below. This page is not legal or financial advice. The document is linked from the story.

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
    more: `Uber's 22 October step takes ChatGPT Work from a 1,000 person pilot to more than 30,000 employees. China's employment opinion, covered 25 October, is an 18 task government document. Torsten Slok's note the same day is his reading of revenue per worker outside tech. DeepMind's 31 October essay is about when coordination between agents would move an economy.

[What is an AI agent?](/explainers/what-is-an-ai-agent/) is the definition page when the workplace tool is described as something that acts on its own.`,
    intro: `Jobs policy, workplace rollouts, and research about AI at work follow. An economist's note is that person's analysis.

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
    more: `Google's Suncatcher post, 30 October, is a TPU that ran a Gemma 4 prompt in orbit. SpaceX's GPU debt, via Reuters on 26 October, is $40 billion Musk said had closed. Meta's stock sale the same day is capital the company tied to AI spending. Anwar's SoftBank figure, also 26 October, is the prime minister's account, and CNBC said SoftBank had not confirmed it. Commerce's chip letters on 24 October are intent, with a ceiling of $389 million.

SageMaker training sessions, the same day, are an API in US East. The [funding section](/category/funding/) has the rounds that pay for buildings and chips.`,
    intro: `Chips, training computers, data-center plans, and the machines vendors say agents run on come next.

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
    more: `Mistral Large 4's weights landed on 30 October. NVIDIA's Nemotron 3.5 Transcribe, the same day, is an open weight speech model for recordings, with a dataset called Granary v2 beside it. Cohere's note on a Qwen model, 27 October, uses "open weight" for the system it sandboxed. The Linux Foundation survey is about generative AI inside open source software projects, which is a different count from model weights.

[What is an open-weight model?](/explainers/what-is-an-open-weight-model/) puts the 2024 NTIA report next to the Open Source Initiative's definition. The [model release tracker](/model-releases/) holds the licence and context window cells.`,
    intro: `These files use “open” for different things. [What is an open-weight model?](/explainers/what-is-an-open-weight-model/) compares a 2024 NTIA report with the Open Source Initiative’s definition. [What is a large language model?](/explainers/what-is-a-large-language-model/) is the training term, not a release term.

The newest files are [Mistral’s release of the Mistral Large 4 weights](/2026/10/30/mistral-large-4-open-weights/) and [NVIDIA’s open-weight Nemotron 3.5 Transcribe speech model](/2026/10/30/nvidia-nemotron-transcribe/). [Cohere’s October 26 post on a Qwen model](/2026/10/27/cohere-qwen-sandbox-report/) uses “open-weight” for the system it tested. The [Linux Foundation survey](/2026/10/23/linux-foundation-ai-open-source-survey/) is about generative AI in open-source software projects. It counts projects, not weight files. The source for each release is on the story.`,
  },
];

export default topicHubs;
