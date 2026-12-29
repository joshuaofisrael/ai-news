---
title: Alibaba just gave away a 1 million token Qwen 4 model that fits on a single GPU
description: "Alibaba's Qwen team posted on X that Qwen4-35B-A3B is open weight under Apache 2.0, a multimodal mixture of experts model with a 1M token context that runs on one GPU when quantized."
date: "2026-12-04T14:00:00.000Z"
updated: "2026-12-04T14:00:00.000Z"
category: models-research
tags:
  - qwen
  - alibaba
  - open-weights
  - hugging-face
  - mixture-of-experts
author: AI Headline Hub
draft: false
image:
  src: /images/stories/alibaba-qwen4-35b-a3b-open-weights-apache-2-0-1m-context-single-gpu.webp
  alt: "Unbranded graphics cards wrapped in bubble wrap on a workbench, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/alibaba-qwen4-35b-a3b-open-weights-apache-2-0-1m-context-single-gpu.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Qwen on X: Qwen4-35B-A3B is open-weight under Apache 2.0"
    url: https://x.com/Alibaba_Qwen/status/2128672205282435077
    publisher: Qwen on X
  - title: "Hugging Face on X: Proud to partner with the Qwen team to ship Qwen 4"
    url: https://x.com/huggingface/status/2128682577812914188
    publisher: Hugging Face on X
  - title: "Welcome Qwen 4: Cutting-edge intelligence on-device"
    url: https://huggingface.co/blog/qwen4
    publisher: Hugging Face
---

Alibaba’s Qwen team posted on X overnight that [Qwen4-35B-A3B is open weight under Apache 2.0](https://x.com/Alibaba_Qwen/status/2128672205282435077), “ready to tackle your real-world tasks.”

The pitch in the post is about doing more with less:

- A native multimodal mixture of experts (MoE) model with 35B total parameters, 3B activated, and a 1M token native context
- It “outperforms dense Qwen3.8-27B, and matches Qwen3.8-Flash-Next at ~1/3 the size”
- It “runs on a single GPU when quantized”

Those comparisons are Qwen’s own claims. The team pointed developers to downloads on Hugging Face and ModelScope.





## What Hugging Face adds

Hugging Face [posted that it partnered with the Qwen team](https://x.com/huggingface/status/2128682577812914188) to ship Qwen 4 in transformers, llama.cpp and other tools, “along with quantized versions.”

Its [launch blog](https://huggingface.co/blog/qwen4) gives more detail. It describes the model as a multimodal MoE with 256 routed experts and about 35B parameters, of which roughly 3.8B are active, plus per layer n-gram embeddings. It takes text, image and video inputs and outputs text, with a 1M token context window, and it is licensed under Apache 2.0. The blog lists day zero support across transformers, llama.cpp, vLLM, SGLang, MLX, Inference Providers and Inference Endpoints.

The architecture mixes two kinds of layers. Hugging Face says the text decoder repeats a four layer pattern: three layers of Gated DeltaNet, which keeps a fixed size memory as it reads, and one layer of Qwen Sparse Attention, which can look back at individual tokens anywhere in the context.

## Why it matters

A permissive Apache 2.0 licence means companies can fine tune and ship it commercially. Pairing a 1M token context with a model that runs on one quantized GPU is aimed squarely at long document analysis and on premises use, which are the scenarios Qwen named in its post.

## What to watch

Independent benchmark results. The “1/3 the size” comparison comes from Qwen, and outside tests will show whether it holds.
