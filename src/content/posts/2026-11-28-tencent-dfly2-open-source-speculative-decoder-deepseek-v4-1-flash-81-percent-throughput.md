---
title: "Tencent’s free add-on makes DeepSeek-V4.1-Flash serve up to 81% more traffic, it says"
description: "Tencent open-sourced DFly2, a speculative-decoding drafter that reuses a sparse model's own KV cache. It claims up to 81% more throughput on DeepSeek-V4.1-Flash at 64K context and up to 4.2x speed-ups on Hy4 flash."
date: "2026-11-28T14:10:00.000Z"
updated: "2026-11-28T14:10:00.000Z"
category: models-research
tags:
  - tencent
  - speculative-decoding
  - deepseek
  - open-source
  - inference
author: AI Headline Hub
draft: false
image:
  src: /images/stories/tencent-dfly2-open-source-speculative-decoder-deepseek-v4-1-flash-81-percent-throughput.webp
  alt: "Gloved hands fitting liquid cooling tubes to GPU server boards, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/tencent-dfly2-open-source-speculative-decoder-deepseek-v4-1-flash-81-percent-throughput.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Tencent AI on X: We just open-sourced a speculative decoder that speeds up sparse models"
    url: https://x.com/TencentAI_News/status/2125968859450802415
    publisher: Tencent AI on X
  - title: "loktar on X: Tencent claims DeepSeek V4.1 Flash decodes 3.14x faster"
    url: https://x.com/loktar00/status/2125995271880397147
    publisher: loktar on X
  - title: "DFly2: Turbocharging Long-Context Speculative Decoding by Sharing the Target's Sparsity"
    url: https://arxiv.org/abs/2611.34776
    publisher: arXiv
  - title: "Tencent Open-Sources DFly2: Speculative Decoding That Reuses the Target's Sparse KV Cache"
    url: https://www.marktechpost.com/2026/11/26/tencent-dfly2-speculative-decoding-sparse-models/
    publisher: MarkTechPost
---

Speed is the quiet battleground in AI serving, and Tencent has just given away a tool aimed at it. “We just open-sourced a speculative decoder that speeds up sparse models like DeepSeek-V4.1-Flash, GLM-5.3-Flash, and our own Hy4 flash,” Tencent’s AI account posted on X.

“At 64K context, DFly2 boosts DeepSeek-V4.1-Flash serving throughput by up to 81%,” the post said. “On Hy4 flash agentic tasks, it runs up to 4.2x faster.”





## How it works

Speculative decoding uses a small drafter to guess several tokens ahead, which the big model then checks in one pass, so the output stays the same. The usual problem is that the drafter keeps its own cache over a long prompt, which eats memory and time.

DFly2’s trick, according to the [arXiv paper](https://arxiv.org/abs/2611.34776), is to share the target model’s sparsity. Models such as DeepSeek-V4 and Hy4 already pick which earlier positions to attend to, over a cache they keep anyway. DFly2’s drafter reads that cache and those selections instead of building its own. Tencent’s post says this “adds zero extra KV memory and keeps drafting cost flat at any context length.”

## The claims, and who made them

[MarkTechPost](https://www.marktechpost.com/2026/11/26/tencent-dfly2-speculative-decoding-sparse-models/) says the serving tests used NVIDIA H20 GPUs with vLLM at TP8 per instance, and that the smallest gain, on Hy4 flash general tasks, was only 3.9% over the DSpark baseline at temperature 0.

Developer loktar, summarising the release on X, flagged the same point: “The catch is that these are all tencent’s numbers, on H20 datacenter GPUs at TP8.” The post adds that vLLM support is still “in progress”.

## Why it matters

Inference cost decides whether long-context agents are affordable. A drop-in drafter that speeds up popular open models without extra memory could matter more to most builders than another benchmark win. Independent tests on other hardware are the next step.
