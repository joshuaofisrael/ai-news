---
layout: layouts/page.njk
title: "What a context window counts"
description: "A context window is a token budget for one request, not a memory. What a 2023 study found about the middle of long prompts, and where to put the passage you need."
permalink: /explainers/what-a-context-window-counts/
schemaKind: Article
tags:
  - page
date: 2026-12-09T15:00:00.000Z
updated: 2026-12-09T15:00:00.000Z
dek: The number on a model card is a budget of tokens. It is not a promise that the model uses every page you pasted.
image:
  src: /images/stories/what-is-a-token-in-llms.webp
  alt: Person seen from behind using a chatbot on a laptop at night
breadcrumbs:
  - name: Home
    url: /
  - name: Explainers
    url: /explainers/
  - name: What a context window counts
    url: /explainers/what-a-context-window-counts/
sources:
  - title: "Lost in the Middle: How Language Models Use Long Contexts"
    url: https://arxiv.org/abs/2307.03172
    publisher: arXiv
  - title: "What are tokens and how to count them"
    url: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
    publisher: OpenAI Help Center
  - title: "What is a token in large language models?"
    url: https://aiheadlinehub.com/2026/11/11/what-is-a-token-in-llms/
    publisher: AI Headline Hub
compare:
  heading: Read next
  note: These pages use the same terms, and they are not the same question.
  links:
    - label: What is a token?
      href: /2026/11/11/what-is-a-token-in-llms/
    - label: What is a large language model?
      href: /explainers/what-is-a-large-language-model/
    - label: How retrieval augmented generation works
      href: /explainers/how-retrieval-augmented-generation-works/
    - label: Model release tracker
      href: /model-releases/
---

A context window is the amount of text a model will accept in one request, counted in tokens. It is not a hard disk, and it is not the chat product's memory of you. If a launch post says the window is large, you have learned the size of the box. You have not learned whether the model will notice a sentence you buried in the middle of that box.

{% figure "/images/stories/what-is-a-token-in-llms.webp", "Person seen from behind using a chatbot on a laptop at night.", "A person at a laptop. The picture is illustrative. Tokens are a count, not something you can see on the screen." %}

## Tokens, not pages

Models do not read words as words. They read tokens, which may be a whole word, a piece of a word, or a mark of punctuation. OpenAI's help page, [What are tokens and how to count them](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), is the plain account from one vendor. This desk's [token explainer](/2026/11/11/what-is-a-token-in-llms/) walks through why a token count and a word count diverge, including for code and for languages other than English.

That gap is the first place people misread a context window. A "200,000 token" window is not 200,000 words. English prose often lands near three quarters of a word per token or a bit more, but the ratio moves. Code, tables, and languages with a different writing system can chew through the budget faster than a paragraph of ordinary English. If you are pasting a contract, count tokens with the vendor's own counter. Do not multiply words by a rule of thumb and call it a fit.

The window also has to hold more than the document you care about. A typical request contains the system instructions, the prior turns the product decided to resend, the document, and the answer the model is about to write. Some APIs bill input tokens and output tokens at different rates and count both against the same ceiling. This page does not copy those rates. They change, and they belong on the provider's pricing page. The practical effect is stable: the answer itself spends the budget. If you ask for a long summary of a long file, you can hit the limit even though the file alone would have fit.

## What the 2023 study actually measured

In 2023, Nelson F. Liu and colleagues published [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172). They were not ranking products. They asked a narrower question. If a model can accept a long input, does it use the relevant bit no matter where that bit sits?

They ran two tasks. In the first, the model had to answer a question from several documents, only one of which contained the answer. The authors moved that document to the start, the middle, or the end, and they changed how many other documents were in the pile. In the second, the model saw a list of key and value pairs and had to return the value for one key. Same idea: change the length, and change where the matching pair sits.

The models in the paper include MPT-30B-Instruct, LongChat-13B with a 16K setting, OpenAI's GPT-3.5-Turbo, and Anthropic's Claude 1.3. The paper also notes that Transformer models of that era had often been trained with windows in the 512 to 2,048 token range, and that newer systems were advertising 4,096, 32K, and even 100K. Those figures describe the study's moment. They are not a catalogue of what a lab sells now. Check the current model card if you need today's number. The [release tracker](/model-releases/) is where this desk files the cells it has copied from lab pages.

The result that matters for a reader is the shape. Performance was often highest when the relevant text was at the beginning or the end. It dropped when the model had to use text in the middle, including for models sold as long context. The authors call the two ends a primacy bias and a recency bias. On the multi document question task, GPT-3.5-Turbo did worse with the relevant document in the middle than it did with no documents at all. The no document score they report is 56.1 percent. The paper does not claim every later model has the same curve. It claims the models they tested did not use a long input evenly.

There is a second finding that product pages skip. Extending the window did not, by itself, make a model better at using the middle. The authors say models often matched their extended context counterparts. A bigger number on the box and a better use of the box were different results.

They also tried putting the question both before and after the documents. On the synthetic key task, that nearly fixed retrieval for some models. On the document question task, it barely changed the pattern. So a trick that works for "find this exact key" does not automatically fix "read these papers and answer." If your job looks like the second one, do not assume a repeated question will save a sloppy paste.

## A worked example

Say you have a refund policy and a customer asks how many days they have. The policy is 40 pages. The rule is one paragraph in section 4.

Pasting all 40 pages uses a lot of the window, and it puts the one paragraph somewhere in the middle unless you are lucky. Lost in the Middle is evidence that, for the models in that paper, the middle was the worst place for the fact. The safer shape is short. Copy the paragraph. Put it at the top of the prompt or at the bottom, just before the question. Tell the model to answer only from that paragraph, and to say if the paragraph does not contain the answer.

That last instruction will not make the model honest. It does give you a sentence you can check. If the model invents a number that is not in the paragraph, you can see it. If you had pasted the whole policy, you would have to search 40 pages to catch the invention.

If you are over the window, the request fails or the product silently drops text. Silent dropping is the worse failure, because the answer looks normal. When a vendor documents that it truncates, read which end it cuts. Dropping the start and dropping the end are different bugs. The study suggests both ends are where these models looked first.

## What people treat as memory

Chat products feel like they remember. Often they are resending earlier turns as tokens inside the new request. When the thread gets long, the product has to choose. It may summarize old turns, drop them, or keep only the latest ones. That choice is the product's, and it spends the same budget as your attachment.

A file you uploaded yesterday is not in the window unless this request includes it again, or unless a separate store retrieves a piece of it. That second design is [retrieval augmented generation](/explainers/how-retrieval-augmented-generation-works/). It is a search step plus a prompt. It is not a larger context window, even when the marketing sentence treats them as the same feature.

Fine tuning is a third thing. It changes the model's weights. It does not expand the window, and it is a poor way to store a policy that changes every quarter. If the refund window moves from 14 days to 30, you want a document you can replace, not a training run.

| Phrase on a product page | What to check |
| --- | --- |
| "Remembers your chats" | Are earlier turns pasted into this request, summarized, or dropped? |
| "Reads your PDFs" | Is the whole file in the prompt, or a retrieved excerpt? |
| "1 million token context" | Whose tokenizer, and does the answer count against the same budget? |
| "Long context model" | Did anyone test the middle of the prompt, or only the maximum length? |

## How to spend the budget on purpose

Put the instructions in one short block. Put the passage that contains the answer at the start or the end, not under a pile of background. Cut boilerplate. A signature, a nav menu scraped from a web page, and three copies of the same disclaimer are tokens you paid for and the model may attend to instead of the clause you wanted.

If you are choosing between two models for a long document job, do not stop at the window size. Take one real document from your work. Hide a single fact at the start, the middle, and the end, in three separate trials. Ask for that fact. If the middle trial fails and the ends succeed, you have reproduced the shape of the 2023 paper on the model you actually pay for. That test is worth more than the launch graphic.

The [large language model explainer](/explainers/what-is-a-large-language-model/) is the neighboring definition of the system that receives this budget. Benchmarks are a different trap. A high score on a short multiple choice test says little about a 100 page prompt. [How to read an AI benchmark](/explainers/how-to-read-an-ai-benchmark/) is the page for that mix up.

## FAQ

### Does a bigger context window mean the model is smarter?

No. The window is a limit on input length for one request. Liu and colleagues found that a longer window did not, by itself, make their tested models better at using information in the middle. Quality of use and size of the box are separate.

### Is the chat history free?

Not in token terms. If the product includes earlier turns in the new request, those turns spend the same budget as a file you attach. If it summarizes or drops them, you are not looking at a full transcript. The vendor's docs are the place to see which one your plan does.

### Should I paste the whole document or a short excerpt?

If you know which passage answers the question, use the passage and place it at the beginning or the end. The 2023 paper's models did worse when the needed document sat in the middle. Pasting everything is reasonable only when you truly do not know where the answer is, and even then a retrieval step is often the better tool.

### Do these findings apply to every model released after the paper?

The paper reports the models it tested. It does not license a claim about a model from 2026. Use it as a reason to test placement on the model in front of you, not as a permanent ranking.
