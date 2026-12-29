---
title: "Ant Group Open-Sources Ling-3.3-flash, a 560B Multimodal Model That Scores 41 on Artificial Analysis"
description: "Ant Group inclusionAI released Ling-3.3-flash under the MIT license: 560B total parameters, 25B active, 1M-token context. Its model card says it scores 41 on Artificial Analysis, up from 30."
date: "2026-12-26T13:00:00.000Z"
updated: "2026-12-26T13:00:00.000Z"
category: models-research
tags:
  - ant-group
  - inclusionai
  - ling
  - open-weights
  - mixture-of-experts
author: AI Headline Hub
draft: false
image:
  src: /images/stories/ant-group-inclusionai-ling-3-3-flash-560b-mit-open-weights-artificial-analysis-41.webp
  alt: Abstract glowing network of light nodes in dark space
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/ant-group-inclusionai-ling-3-3-flash-560b-mit-open-weights-artificial-analysis-41.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Gorilla_trail on X: Ant Group open-sourced Ling-3.3-flash (MIT)"
    url: https://x.com/Gorilla_trail/status/2136824431586554188
    publisher: Gorilla_trail on X
  - title: inclusionAI/Ling-3.3-flash model card
    url: https://huggingface.co/inclusionAI/Ling-3.3-flash
    publisher: Hugging Face
  - title: "Ant Group Releases Ling-3.3-flash, A 560B Open-Weight Model Under MIT License"
    url: https://fosspost.org/blog/ant-group-releases-ling-3-3-flash-a-560b-open-weight-model-under-mit-license
    publisher: FOSS Post
---

Ant Group has released another large open-weight model, and this time the headline is a jump in benchmark scores without a jump in size.

[Gorilla_trail posted on X](https://x.com/Gorilla_trail/status/2136824431586554188) on Saturday: “Ant Group open-sourced Ling-3.3-flash (MIT): 560B MoE / 25B active, 1M context, text/image/video.” The post listed “Company claims: 41 on AA Intelligence Index v5.1.1 (+11), 61.1% Terminal-Bench 4.1, 2.75x throughput” and noted day-0 vLLM support.

## What the model card says

The [Hugging Face model card](https://huggingface.co/inclusionAI/Ling-3.3-flash) describes Ling-3.3-flash as “a native multimodal mixture-of-experts model with 560B total parameters and 25B active per token.” It supports text, image and video inputs in a 1M-token context window. “At the same parameter scale as Ling-3.2-flash, Ling-3.3-flash scores 41 on the Artificial Analysis Intelligence Index v5.1.1, up 11 points from 30.”





The card lists other gains against Ling-3.2-flash: Terminal-Bench-Science 0.1 rising from 19.1% to 39.0%, HLE Diamond from 18.5 to 37.1, and AutomationBench-AA from 64.4 to 78.7. On AA-Omniscience, it says the hallucination rate fell by 40%, from 34.7% to 20.8%, while accuracy rose from 31.8% to 34.0%.

The architecture table lists a hybrid-linear MoE with 72 transformer layers, 512 routed experts plus one shared expert, and 8 activated experts per token.

## License and hardware

[FOSS Post reported](https://fosspost.org/blog/ant-group-releases-ling-3-3-flash-a-560b-open-weight-model-under-mit-license) that inclusionAI published the weights on Hugging Face under the MIT license. It noted the weights ship in BF16 and FP8 tensors, and that even at one byte per parameter the model is more than half a terabyte, so most people will not run it on local hardware.

The model card’s quickstart points to SGLang launch recipes, including 8× B200 or H200 configurations. That puts Ling-3.3-flash in the category of models served on multi-GPU machines rather than laptops.

## How to read the scores

The benchmark figures are reported by the model developer on its own card, and the X post labels them as company claims. Independent reruns would be needed to confirm the gains. FOSS Post also noted that Ling-3.2-flash came out only three weeks earlier, so the family is moving quickly.
