---
layout: layouts/page.njk
title: "How to read an AI benchmark"
description: "A benchmark score is a result on a named test. What MMLU and the original SWE-bench paper actually measured, and the checks to make before you trust a chart."
permalink: /explainers/how-to-read-an-ai-benchmark/
schemaKind: Article
tags:
  - page
date: 2026-12-09T15:20:00.000Z
updated: 2026-12-09T15:20:00.000Z
dek: One average can hide a model that is fine at trivia and lost on a real repository. Read the test, then the number.
image:
  src: /images/stories/into-the-unknown-ai-agents-research-benchmark.webp
  alt: Researchers seen from behind at a whiteboard of abstract diagrams
breadcrumbs:
  - name: Home
    url: /
  - name: Explainers
    url: /explainers/
  - name: How to read an AI benchmark
    url: /explainers/how-to-read-an-ai-benchmark/
sources:
  - title: "Measuring Massive Multitask Language Understanding"
    url: https://arxiv.org/abs/2009.03300
    publisher: arXiv
  - title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?"
    url: https://arxiv.org/abs/2310.06770
    publisher: arXiv
  - title: "Model Cards for Model Reporting"
    url: https://arxiv.org/abs/1810.03993
    publisher: arXiv
  - title: "Lost in the Middle: How Language Models Use Long Contexts"
    url: https://arxiv.org/abs/2307.03172
    publisher: arXiv
compare:
  heading: Read next
  links:
    - label: Model cards, the 2019 paper
      href: /2026/10/29/model-cards-2019-paper/
    - label: What a context window counts
      href: /explainers/what-a-context-window-counts/
    - label: What is an open-weight model?
      href: /explainers/what-is-an-open-weight-model/
    - label: Models and research
      href: /category/models-research/
---

A benchmark score is a performance number on a particular test. It is not an IQ, and it is not a verdict on whether you should buy the product. Two models can be one point apart on a chart and useless at your job, or the lower one can be the only one that fits your constraint. The work is to learn what the test asked, which models were scored, and who ran the scoring.

This page uses two papers whose tests get cited constantly, and whose original numbers are old on purpose. [Measuring Massive Multitask Language Understanding](https://arxiv.org/abs/2009.03300) is the MMLU paper. [SWE-bench](https://arxiv.org/abs/2310.06770) is the paper about resolving real GitHub issues. If a vendor quotes a newer score on a variant of either test, that number is not in these papers. Go find the variant's own write-up. Do not paste the 2020 or 2023 result onto a 2026 model.

{% figure "/images/stories/into-the-unknown-ai-agents-research-benchmark.webp", "Researchers seen from behind at a whiteboard of abstract diagrams.", "A whiteboard, not a leaderboard. The score lives in the paper or the lab's table, and the picture is only a stand-in." %}

## MMLU is 57 tests wearing one average

Dan Hendrycks and colleagues introduced MMLU as a multitask test covering 57 subjects, from elementary mathematics to US history, computer science, and law. The questions are multiple choice. The paper's point was that older language benchmarks had saturated. GLUE and then SuperGLUE had reached roughly human level on the skills they measured, and those skills were not the same thing as broad knowledge. MMLU was meant to be wider, and to be taken in a zero shot or few shot setting so the model was not fine tuned on the test itself.

The headline numbers in that paper are about GPT-3, not about any model you can call this month. Models up to 13 billion parameters sat near random chance, which the authors put at 25 percent accuracy. The 175 billion parameter GPT-3 model reached 43.9 percent on average. That is almost 20 points over chance, and it is nowhere near an expert. The same model was lopsided. The authors say its best subject was almost 70 percent, while other subjects stayed near chance, including areas they flag as socially loaded, such as morality and law. They also say GPT-3's confidence could be off from its accuracy by as much as 24 percent. It was not a reliable judge of when it was wrong.

So an "MMLU" number, even inside the original paper, is an average over subjects that did not move together. A model can look respectable in the average and still be guessing on the subject you care about. If a company publishes only the average, you do not know which subject carried it. Ask for the subject breakdown, or treat the average as a blunt instrument.

The paper also evaluated without fine tuning on MMLU, in zero shot and few shot prompts. A few shot prompt includes example questions and answers before the scored question. That is a different test from a bare question. When you compare two labs, check that they used the same number of examples. A gain that appears only when the prompt is stuffed with samples is a real gain, and it is not the same gain as a better bare answer.

## SWE-bench asked the model to patch a repository

Carlos E. Jimenez and colleagues built SWE-bench because short coding puzzles had stopped being informative. HumanEval style tasks, they note, are often a few lines in one function. Software work is not. Their test has 2,294 problems drawn from real GitHub issues and the pull requests that closed them, across 12 popular Python repositories. The model sees the issue and a snapshot of the codebase. It has to produce a patch. The patch is checked by the repository's tests.

That is a harder definition of "solved" than picking option C. In the paper, with a BM25 retriever to pull relevant files, the best model they tested was Claude 2, and it resolved 1.96 percent of the issues. They say both the proprietary models and their own fine tuned SWE-Llama managed only the simplest issues. Read that 1.96 percent as a 2023 result about Claude 2 on the full set they published. Later leaderboards, including sets that humans filtered, are different tests with different denominators. A marketing slide that says "SWE-bench" without the subset name is incomplete. SWE-bench Verified is not the table in the original paper. If the slide does not say which split, do not pretend you know.

The interesting comparison is the kind of work. MMLU asks the model to recognize an answer in a short question. SWE-bench asks it to change code so tests pass. A model can be strong at the first and weak at the second. The original SWE-bench numbers make that obvious because almost everything failed. A modern model that resolves a large share of a SWE-bench subset has moved a long way from Claude 2's 1.96 percent, and you still need the subset, the date, and the scaffold. Agents that may run tests, edit files, and retry are not the same condition as a single patch from a prompt. The [agent explainer](/explainers/what-is-an-ai-agent/) is the distinction. If the benchmark harness is an agent loop, the score belongs to the loop, not only to the base model.

## A small table, then the habits that matter

| | MMLU, original paper | SWE-bench, original paper |
| --- | --- | --- |
| What the model does | Multiple choice across 57 subjects | Patch a real Python repo so tests pass |
| Size of the set | 57 subjects, averaged | 2,294 issues, 12 repositories |
| Number people quote | GPT-3 175B at 43.9 percent average | Claude 2 at 1.96 percent with BM25 retrieval |
| What the average hides | Subject scores from near chance to almost 70 percent | That almost every issue was unsolved |
| What it is not | A test of your documents or your codebase | A score you can paste onto a newer model or a filtered subset |

Those cells are from the papers linked above. They will not update themselves when a lab posts a new chart. That is the point of citing them. You can see the shape of a test without borrowing a number you have not read.

## Checks before you believe a chart

Name the test. "Our eval" is not a name. MMLU, SWE-bench, a private customer set, and a vibe check are four different objects. If the only source is the vendor's blog, the number is the vendor's claim. This desk's news stories try to say that in the copy. A [model card](/2026/10/29/model-cards-2019-paper/), in the 2019 sense, would also say which groups and conditions were measured. A launch post that lists three scores is not that card.

Match the split. Full test, a 500 item subset, a "verified" subset, a test the lab wrote itself. The denominator is the result. Solving 40 of 50 curated issues is not the same claim as solving 40 of 2,294.

Match the setup. How many examples were in the prompt? Was retrieval used, and which retriever? Could the model run the tests and try again? Temperature and tool access change the score. The SWE-bench paper is explicit that it used BM25 retrieval for the 1.96 percent figure. Drop the retriever and you are reporting a different experiment.

Watch contamination. If the questions or the issues were in the training data, a high score can mean recall of the item rather than a solution formed on the spot. The MMLU authors tried to avoid fine tuning on their test. They could not promise that a later model's pretraining corpus had never seen similar questions. When a lab says it checked for overlap with the test set, read the method. "We tried" and a published overlap rate are different sentences. This page does not invent an overlap rate for any current model.

Do not average away the failure you care about. MMLU's own paper is the example. A 43.9 percent average lived next to subjects near chance. If you are hiring for a coding agent, a trivia average is the wrong page. If you are checking broad knowledge, a repo patch rate is the wrong page. [Into the Unknown](/2026/11/08/into-the-unknown-ai-agents-research-benchmark/), a benchmark this desk has covered, is another case where the interesting line was that no agent met every expert requirement. A single headline number would have sanded that off.

Context length is not a benchmark either. A window size does not tell you the model uses the middle of a long input. The [context window guide](/explainers/what-a-context-window-counts/) covers the Liu et al. study. Pasting a benchmark paper into a long window and asking the model to score itself is not an evaluation.

## A worked reading of a fake slide

This slide is an illustration, not a real product.

"Nova-X: 89 on MMLU, 71 on SWE-bench, 1M context."

Questions worth asking, in order. Which MMLU, scored when, by whom, with how many shot examples, and where is the subject table? Which SWE-bench split, and did an agent loop run the tests? Is 71 percent of a filtered set of a few hundred issues, or of the original 2,294? Who measured it, the lab or an outside harness? Does the context number use the same tokenizer as the price list, and has anyone shown a result with the relevant fact in the middle of a long prompt?

If the footnotes answer those, you have a usable comparison. If they do not, you have a poster. Posters are fine as advertising. They are a bad reason to switch a toolchain.

One more habit. Read one item from the test with your own eyes. A single MMLU question shows you it is multiple choice knowledge. A single SWE-bench issue shows you a bug report and a repo. Five minutes of that will keep you from treating the two scores as interchangeable. The [models and research section](/category/models-research/) is where this desk files the launch stories that attach scores to a release. Use this page when you open one of those stories and the chart is doing too much work.

## FAQ

### Is a higher score always the better model for me?

No. The test has to match the job. MMLU's original average hid weak subjects. SWE-bench's original paper measured something much closer to editing a repository, and almost every model failed it. Your constraint might be cost, context, licence, or a private document set that neither test contains.

### Can I compare a 2026 score with the numbers in these papers?

Only as history. GPT-3's 43.9 percent and Claude 2's 1.96 percent describe the models and setups in those papers. A new model needs a new run on a named split. Mixing them into one ranking is how charts mislead.

### What is the smallest thing to check on a vendor chart?

The test's name, the split, the date, and who measured it. If any of those four is missing, you do not have a result you can repeat. You have a claim.

### Where do model cards fit?

The 2019 model card paper asked for intended use, evaluation data, and results broken out by condition, not a single hero number. This desk's [note on that paper](/2026/10/29/model-cards-2019-paper/) is the longer version. A benchmark section that follows that list is readable. A benchmark section that is only a bar chart is not.
