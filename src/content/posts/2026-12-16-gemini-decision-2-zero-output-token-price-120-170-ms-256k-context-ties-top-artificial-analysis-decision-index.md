---
title: "Google’s Gemini Decision 2 charges nothing for output, and that changes what it’s cheap to automate"
description: "Logan Kilpatrick posted on X that Gemini Decision 2 costs $0.10 per 1M input tokens and $0 for output, with 120 to 170 ms latency and a 256K context. Google says it ties for first on the Decision Index."
date: "2026-12-16T14:00:00.000Z"
updated: "2026-12-16T14:00:00.000Z"
category: models-research
tags:
  - google
  - gemini
  - decision-models
  - api-pricing
  - ai-studio
author: AI Headline Hub
draft: false
image:
  src: /images/stories/gemini-decision-2-zero-output-token-price-120-170-ms-256k-context-ties-top-artificial-analysis-decision-index.webp
  alt: "Developer seen from behind at multiple monitors at night, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/gemini-decision-2-zero-output-token-price-120-170-ms-256k-context-ties-top-artificial-analysis-decision-index.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Logan Kilpatrick on X: Introducing Gemini Decision 2"
    url: https://x.com/OfficialLoganK/status/2132955991616741488
    publisher: Logan Kilpatrick on X
  - title: "Gemini Decision 2: A frontier decision model"
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
    publisher: Google
---

Most model pricing has two numbers. Gemini Decision 2 effectively has one.

[Logan Kilpatrick posted on X](https://x.com/OfficialLoganK/status/2132955991616741488) on Tuesday: “Gemini Decision 2 costs $0.10 per 1M input tokens and $0 for output tokens, with a free tier to get started!” He added end to end latency of 120 to 170 ms and a 256K context window, with native image, audio, video, PDF and text input.

## Why output is free

A decision model doesn’t write. [Google’s launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) explains that it takes your input plus a fixed set of questions and returns probability scores for each option in one step. Yes or no, multiple choice, or a rubric score. There’s no long answer to bill for, so the output meter sits at zero.





That makes the cost almost entirely a function of how much you feed it. You can ask hundreds of questions against one shared input, and you pay for the input once.

## What’s new over Decision 1

The price didn’t move. Google says Decision 2 is faster, ties for the top spot on the Artificial Analysis Decision Index with a score of 79, and shows its biggest gains on multi step reasoning, 256K long context evaluation, rubric scoring, multilingual understanding and native multimodal tasks. Google also says teams have scored more than 30 billion decisions through the API since it launched last month.

The examples Google chose are telling. One scans 100 PDF agreements in under a second and flags the 3 unsigned ones. Another routes customer support audio into Billing, IT, Shipping or Sales without a separate speech to text step.

## Where this actually fits

The obvious use is the boring middle of a pipeline: checks you’d otherwise run with a generative model and then parse. Did the agent’s screen actually change before it clicked? Does this contract have a signature on page 4? Is this call about billing? A generative model can answer all of those, but you pay for it to say so in words.

Two cautions. The Decision Index is a young benchmark and Google is reporting its own position on it. And calibrated probabilities are only useful if you set thresholds and test them on your own data. A 0.62 means nothing until you know what 0.62 looks like on your inputs.

It’s available now in Google AI Studio and in public preview for Gemini for business.
