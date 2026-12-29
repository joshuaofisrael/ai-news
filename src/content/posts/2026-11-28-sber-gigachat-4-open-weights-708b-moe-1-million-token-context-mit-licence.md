---
title: "Russia just open-sourced a 708-billion-parameter model, and it fits a million tokens"
description: "Sber has released GigaChat 4 on Hugging Face under the MIT licence: a 708B-parameter mixture-of-experts model with 41B active per token, a one-million-token context and instant and reasoning modes in one checkpoint."
date: "2026-11-28T14:00:00.000Z"
updated: "2026-11-28T14:00:00.000Z"
category: models-research
tags:
  - sber
  - gigachat
  - open-weights
  - hugging-face
  - long-context
author: AI Headline Hub
draft: false
image:
  src: /images/stories/sber-gigachat-4-open-weights-708b-moe-1-million-token-context-mit-licence.webp
  alt: "Rows of illuminated server racks in a data centre, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/sber-gigachat-4-open-weights-708b-moe-1-million-token-context-mit-licence.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Kol Tregaskes on X: Sber has released GigaChat 4, a 708-billion-parameter open-weight model"
    url: https://x.com/koltregaskes2/status/2126624651048804662
    publisher: Kol Tregaskes on X
  - title: "MarciArchitect on X: Sber put GigaChat 4 on Hugging Face under MIT"
    url: https://x.com/MarciArchitect/status/2126587251161215017
    publisher: MarciArchitect on X
  - title: ai-sage/GigaChat4-708B-A41B model card
    url: https://huggingface.co/ai-sage/GigaChat4-708B-A41B
    publisher: Hugging Face
---

One of the biggest open-weight releases of the month came from Moscow, not San Francisco. “Sber has released GigaChat 4, a 708-billion-parameter open-weight model (41B active per token) with a one-million-token context, under the MIT licence,” Kol Tregaskes posted on X on Saturday.

Another post, from MarciArchitect, summed up the pitch: “Reasoning and Instant modes in one model.”





## What the model card says

The [Hugging Face model card](https://huggingface.co/ai-sage/GigaChat4-708B-A41B) confirms the basics. GigaChat 4 combines a mixture-of-experts architecture with DeepSeek Sparse Attention and Gated DeltaNet layers, with 708B total parameters and 41B active per token. Each token is routed to 8 of 256 experts plus a shared expert.

- **Context:** a maximum of 1,048,576 tokens, extended in stages from 32K to 128K to 1M
- **Modes:** unlike GigaChat 3.5, which shipped separate instant and reasoning checkpoints, GigaChat 4 supports both in one model, selectable per request
- **Licence:** MIT
- **Hardware:** the FP8 model can be deployed on two nodes with eight H100 80GB GPUs each

## The benchmarks, with a caveat

These are Sber’s own numbers. The card lists 80.89% on SWE-bench Verified, where its own table shows GLM-5.3 ahead at 86.67%, as Tregaskes pointed out. On Terminal-Bench 2.0 it lists 71.26%, up from 30.30% for GigaChat 3.5 Ultra, and on LiveCodeBench v6 it lists 88.82%.

So the model does not top every chart, even by its makers’ count. What stands out is the combination: frontier-scale weights, a million-token window and a permissive licence in one download.

## Why it matters

Open weights under MIT mean anyone with enough GPUs can run, fine-tune or study it. Sixteen H100s is not a hobbyist setup, but it is well within reach of universities and mid-sized companies. Independent tests will show whether the self-reported scores hold.
