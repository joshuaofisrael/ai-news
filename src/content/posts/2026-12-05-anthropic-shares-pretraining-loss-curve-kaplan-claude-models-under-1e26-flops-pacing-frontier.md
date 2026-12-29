---
title: "Anthropic just revealed its pretraining loss curve, and a surprising number about Claude’s compute"
description: Anthropic posted on X that Chief Science Officer Jared Kaplan is sharing its pretraining loss trend after OpenAI did. Kaplan writes that most Claude models released this year used under 1e26 FLOPs.
date: "2026-12-05T14:05:00.000Z"
updated: "2026-12-05T14:05:00.000Z"
category: policy-regulation
tags:
  - anthropic
  - openai
  - ai-safety
  - claude
  - compute
author: AI Headline Hub
draft: false
image:
  src: /images/stories/anthropic-shares-pretraining-loss-curve-kaplan-claude-models-under-1e26-flops-pacing-frontier.webp
  alt: "Data center building venting steam in a snowy forest, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/anthropic-shares-pretraining-loss-curve-kaplan-claude-models-under-1e26-flops-pacing-frontier.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Anthropic on X: Our Chief Science Officer, Jared Kaplan, is sharing our pretraining loss trend"
    url: https://x.com/AnthropicAI/status/2128932614069444731
    publisher: Anthropic on X
  - title: "Mark Chen on X: Thanks for the transparency @AnthropicAI"
    url: https://x.com/markchen90/status/2128978744442560614
    publisher: Mark Chen on X
  - title: Measuring capabilities and pacing the frontier
    url: https://www.anthropic.com/research/measuring-capabilities-pacing-frontier
    publisher: Anthropic
---

Anthropic posted on X on Friday that OpenAI “recently shared the pretraining loss trend for their models,” and that [its Chief Science Officer, Jared Kaplan, “is sharing ours.”](https://x.com/AnthropicAI/status/2128932614069444731)

Labs almost never publish this kind of data. Now two of the biggest have done it within weeks of each other.





## The compute number

The most quotable line in [Kaplan’s essay](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) is about compute, not loss. He writes that “most of the Claude models Anthropic released this year, including ones that have pushed the frontier of capabilities, were trained with less compute than 1e26 FLOPs.” In many cases, he adds, “they used considerably less,” and training compute for Anthropic’s models “has typically been over-estimated in public discussions.”

## Why loss is a shaky speed limit

The idea on the table, first floated by OpenAI’s Jakub Pachocki, is that labs could adopt “common limits” based on loss and agree not to cross them until they can better monitor AI behavior. Kaplan welcomes the idea but lists three drawbacks:

- Loss misses gains from reinforcement learning, which has driven large capability jumps.
- A lab can make its loss look worse without making a model any weaker.
- If only pretraining is limited, “labs will scale up RL instead. That may be a more dangerous path.”

His evidence: Claude 3.5, 3.6 and 3.7 Sonnet “have near-identical pretraining losses,” but scored 130, 133 and 140 on Anthropic’s internal capability index. The two labs’ curves have different shapes, yet their best released models have stayed within about ten points of each other on that index.

## OpenAI’s reply

OpenAI chief research officer Mark Chen [responded on X](https://x.com/markchen90/status/2128978744442560614): “Thanks for the transparency @AnthropicAI, and for the thoughtful analysis by Jared.” He proposed a step 2, putting “these (and other key metrics) on the same plot,” and a step 3: “build shared safety cases.”

## What to watch

Whether Google DeepMind or xAI publish comparable curves, and whether any shared metric gets beyond blog posts.
