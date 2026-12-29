---
title: "Mistral’s new Clipstral model fits images, video and text into one search index and runs on a single H100"
description: "Mistral posted on X that Clipstral, a 1.2B open-weight model, embeds images, video and multilingual text in one space. It reports 80.2 mean R@1 on image retrieval among models up to 4B parameters."
date: "2026-12-01T13:10:00.000Z"
updated: "2026-12-01T13:10:00.000Z"
category: models-research
tags:
  - mistral
  - clipstral
  - embeddings
  - open-weights
  - multimodal
author: AI Headline Hub
draft: false
image:
  src: /images/stories/mistral-clipstral-1-2b-open-weight-multimodal-embedding-model-image-video-retrieval-80-2.webp
  alt: "Row of machine-vision cameras over a factory inspection line, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/mistral-clipstral-1-2b-open-weight-multimodal-embedding-model-image-video-retrieval-80-2.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Mistral AI on X: Meet Mistral Multimodal Embed, aka Clipstral"
    url: https://x.com/MistralAI/status/2127405079850271079
    publisher: Mistral AI on X
  - title: "Mistral AI on X: 14 open-weight encoders, 37 benchmarks, one protocol"
    url: https://x.com/MistralAI/status/2127405092378947755
    publisher: Mistral AI on X
  - title: "Mistral Multimodal Embed, aka Clipstral"
    url: https://mistral.ai/news/mistral-multimodal-embed/
    publisher: Mistral AI
---

Mistral AI posted on X: “Meet Mistral Multimodal Embed, aka Clipstral: a 1.2B-parameter open-weight model that embeds images, videos and multilingual text into one shared space.” The [announcement thread](https://x.com/MistralAI/status/2127405079850271079) says it runs on a single NVIDIA H100 or H200 GPU, on-premise or in a private cloud.

## What it does

According to Mistral’s [blog post](https://mistral.ai/news/mistral-multimodal-embed/), the model processes images and video clips at their native resolution and aspect ratio, plus multilingual text of any length, and turns them into points in one shared embedding space. Search, classification and deduplication then become a nearest-neighbour lookup. Mistral gives the size as 1.24B parameters, made up of a 409M vision transformer, a 50M spatio-temporal video encoder and a 783M text encoder.





## The benchmark claims

In a [second post](https://x.com/MistralAI/status/2127405092378947755), Mistral says it compared 14 open-weight encoders on 37 benchmarks under one protocol and lists 80.2 mean R@1 on image retrieval, 71.2 on long-text retrieval and 59.7 on multilingual XM3600 across 36 languages, each described as best among models up to 4B parameters. These are Mistral’s own results. The company adds that among larger models only Qwen3-VL-Embedding and PE-Core-G score higher on some tasks.

## Why it matters

R@1 measures how often the first search result is the right one. Mistral says most existing open encoders cap text at 32 to 77 tokens and many support only English, which is the gap it says Clipstral targets.

## What to watch

Independent evaluations on messy real-world collections, which Mistral’s own benchmarks cannot replace.
