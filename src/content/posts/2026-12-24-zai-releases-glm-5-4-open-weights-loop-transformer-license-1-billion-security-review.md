---
title: "Z.ai Opens GLM-5.4 Weights, but Big Model Hosts Face a $1 Billion License Catch"
description: "Z.ai released downloadable weights for GLM-5.4, its first flagship Loop Transformer, under a license requiring large model-as-a-service businesses to pass a Z.ai security review."
date: "2026-12-24T14:10:00.000Z"
updated: "2026-12-24T14:10:00.000Z"
category: models-research
tags:
  - z-ai
  - glm-5-4
  - open-weights
  - model-license
  - hugging-face
author: AI Headline Hub
draft: false
image:
  src: /images/stories/zai-releases-glm-5-4-open-weights-loop-transformer-license-1-billion-security-review.webp
  alt: Developer seen from behind at multiple monitors at night
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/zai-releases-glm-5-4-open-weights-loop-transformer-license-1-billion-security-review.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "localainews on X: Z.ai released open weights for GLM-5.4 (754B), its first flagship Loop Transformer"
    url: https://x.com/localainews/status/2135758625717297328
    publisher: localainews on X
  - title: GLM-5.4 model card
    url: https://huggingface.co/zai-org/GLM-5.4
    publisher: Hugging Face
  - title: GLM-5.4 License
    url: https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE
    publisher: Hugging Face
---

One of the most closely watched Chinese flagship models is now downloadable, but the license attached to it sets conditions that large commercial hosts will need to read closely.

[localainews posted on X](https://x.com/localainews/status/2135758625717297328) Wednesday that [Z.ai](https://Z.ai) “released open weights for GLM-5.4 (754B), its first flagship Loop Transformer that loops 28 middle layers across two passes, with day-0 support in vLLM and SGLang.”





## What the model card says

The [GLM-5.4 model card on Hugging Face](https://huggingface.co/zai-org/GLM-5.4) describes GLM-5.4 as the company’s “first flagship model built on the Loop Transformer architecture, reaching intelligence levels comparable to 2T-3T parameter models.” It says the release marks the start of what [Z.ai](https://Z.ai) calls Generalized Coding, and lists SGLang, vLLM, TokenSpeed and Transformers as supported deployment frameworks.

## The license condition

The [GLM-5.4 License](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE) grants broad rights to use, modify, distribute and sell the software. But it defines “Model as a Service” as giving a third party access to inference or fine-tuning in a way that lets them control inputs, parameters or training data, excluding end-user products where model capabilities are embedded in specific features. If a licensee or its affiliates run such a business and their combined revenue exceeds 1 billion US dollars over any consecutive 12 months, they “must pass [Z.AI](https://Z.AI)’s security review” before using the model commercially, with the scope of that review determined by [Z.ai](https://Z.ai).

## Why it matters

For most developers and smaller companies, the weights can be used freely under the license. For large cloud and API providers, commercial use now depends on clearing a review controlled by the model’s creator.
