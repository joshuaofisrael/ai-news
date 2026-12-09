const tagMore = {
  openai: `If you are comparing two November posts, match the document type before the date. A standby price for a voice model is a rate card. A line about assessors is an access argument. Mixing them into "OpenAI had a big week" throws away the only fact a reader can check.`,

  anthropic: `The IPO and valuation posts are about capital. They do not tell you whether a safety eval was hard enough. If that is your question, open the evaluation story and read who wrote the playbook. It was the company.`,

  agents: `A practical cut: if the product cannot choose a next step that was not scripted, do not let the headline's "agent" raise your expectations. Look for a tool list and a stop rule. If neither is in the post, you are reading a demo.`,

  research: `When the result is a negative, keep it. Into the Unknown's useful line was that no agent met every expert requirement. A tag page that only celebrates launches will train you to miss that kind of paper.`,

  google: `Sibling model names are the whole product strategy. Hydrogen beating Argon on one index does not move Neon, and it does not move a DeepMind biology result. Cite the sibling, or cite nothing.`,

  models: `If you are over the context length the post advertises, the release note will not help you. The request fails or the product drops text. The guide on context windows tells you which failure is worse, and why you should test the middle of the prompt yourself.`,

  security: `A rating framework can be useful and still be voluntary. If the story does not name a regulator that adopted it, nobody adopted it. Quote the forum's version number and stop.`,

  safety: `Cohere's sandbox report is about a model Cohere calls open weight. That adjective is doing work. It is not a finding that every downloadable model behaves the same way in a sandbox. One write-up is one write-up.`,

  "ai-agents": `User counts and skill counts are company figures. They measure distribution or generation, not task success. If you need success, you need a test with a denominator. These posts usually do not have one.`,

  claude: `Memory and dreaming are product metaphors until the post says what is stored, for how long, and whether a person can delete it. If those three are missing, do not invent them from the metaphor.`,

  policy: `The GSA discount is a procurement term, 40 percent in that story, on Claude tokens. It is not a market price for everyone else. A government buyer and a public list price are different offers.`,

  "open-source": `Apache 2.0 is a specific licence. "Open" is not. When Praxis-1 names Apache 2.0, that is a fact you can look up. When a post says open and names nothing, you do not have a licence yet.`,

  deepmind: `A score of 59 on an index, in the Carbon story, is one publisher's number on one test. It is not MMLU, and it is not SWE-bench, unless the story says it is. The benchmark guide shows why those names are not interchangeable.`,

  "open-models": `A two week preview on a token plan is a rental with an end date. Downloadable weights are a file you keep. Qwen's preview and MiniMax's weight release should not be described with the same verb.`,

  "ai-safety": `The research task story says agents finish almost half of tasks that take people two to four hours, and it quotes a median researcher spend. Those are internal figures. They are not a safety evaluation, even though the tag brought you here. Read the headline twice.`,

  gemini: `Neon's price in that story is 3 dollars per million input tokens. That is an input rate. Output tokens are often billed apart, and this tag does not promise they moved together. Check the rate card before you budget a product.`,

  enterprise: `Uber's rollout figure is a headcount of employees given a tool, not a measurement of time saved. Oracle's post is a pitch for a control stack. A pitch can be specific and still be a pitch. The story should not sound like a test the desk ran.`,

  "data-centers": `Sarawak and the peninsula are places Anwar named. They are not sites this desk visited, and the pictures are not those sites. Power and cooling are why the location matters. A tropical build and a northern build do not share a utility bill.`,

  infrastructure: `The PHP story is the odd one in this drawer. It is about patches and a rise in AI-assisted vulnerability reports. If you came for megawatts, skip it and open the debt or lease stories. Tags are labels, not a promise of a single subject.`,

  investment: `C$1.6 billion and a Nasdaq S-1 are not comparable instruments. One is a planned public stake. One is a registration. If a chart on someone else's site adds them, the chart is wrong. Keep the instrument attached to the number.`,

  chatgpt: `Images 2.6 is a media feature. The wallet is a payment feature. A person who wants GIF support does not need the card token design, and the reverse is also true. The tag is a brand search. You still have to pick a job.`,

  funding: `Healey's list includes a £100 million lab in that story. Commerce's figure is an upper bound on intent letters, not cash delivered. The currency and the verb "up to" both change the meaning. Leave them in.`,

  nvidia: `Maestro is a model for people who design chips. It is not a chip. The Korea rack story is hardware. If you are buying accelerators, the Maestro post will waste your time. If you are automating layout, the rack post will waste it instead.`,

  meta: `200,000 installs before an announcement is a distribution fact from that story, not a quality score. Quiet installs can mean demand. They can also mean a default. The story's sourcing is what tells you which reading is earned.`,

  "google-deepmind": `AlphaProof's claim is narrow. It is about verifying a named protocol's code, not about agents in general. Omni's 15 second video and 30 percent price cut are a product change. Do not cite the proof story as support for the price.`,

  developers: `The Decisions API story says the endpoint scores up to 1,000 questions in one call. That is a batch limit from the announcement, not a quality limit. A fast wrong score is still wrong. Pair it with the benchmark guide if the launch also printed an accuracy.`,

  regulation: `The poll story's figures, 57 percent and 66 percent, belong to the questions that were asked. They are not a national law and not a zoning decision. Quote the question if you quote the percent. Otherwise you are inventing a mandate.`,

  training: `OPAL edits optimizer code during a run. That is a research capability with obvious ways to go wrong, and the story is not a how-to. SageMaker's claim is that you can write the loop without managing GPUs. Convenience is not a result on a benchmark.`,

  chips: `Commerce's "up to $389 million" is a ceiling on intent. SpaceX's $40 billion is a debt figure in a wire report. One is public research money that may not arrive. The other is a reported borrowing. The tag's job is to stop you from adding them.`,

  speech: `Eight languages, in the Aure story, is a coverage claim for that product. It is not a claim about translation quality on your audio. Speaker attribution in the NVIDIA post is a different feature. Test the one you meant to buy, on audio you actually have.`,

  benchmarks: `Artificial Analysis putting a model at 58, and Google's Carbon note at 59, are two index points from coverage on this desk. They are not a two point gap you can quote without checking that both numbers came from the same index version. The stories say which index. Read that sentence.`,

  coding: `HumanLayer's open source promise is only kept when the code is in the repository the buyer named. Until you can open that tree, the acquisition is a deal and the licence is a plan. Kimi and Mistral are weight releases you can try to download today or not at all.`,

  explainer: `The world model post is the one to read before a Genie launch, because the product name will not define the term. The token post is the one to read before any price per million. The prompt injection post is the one to read before you paste untrusted text into a system prompt.`,

  perplexity: `11 times the hours and 3.7 times the runs are not the same multiple, and they are not the same week. The CEO is the source in those two posts. Treat them as remarks you can find, not as an audit. The skill count is a third metric. Leave it in its own sentence.`,
};

export default tagMore;
