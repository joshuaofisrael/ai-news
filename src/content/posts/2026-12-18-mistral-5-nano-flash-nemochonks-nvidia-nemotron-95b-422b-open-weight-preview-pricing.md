---
title: "Mistral and Nvidia just released the ’NemoChonks,’ and the smaller one runs on a single GPU"
description: "Mistral released preview versions of Mistral 5 Nano and Flash, nicknamed the NemoChonks, built with Nvidia. Nano has 95B total parameters with 7B active, and Flash has 422B with 24B active."
date: "2026-12-18T14:10:00.000Z"
updated: "2026-12-18T14:10:00.000Z"
category: models-research
tags:
  - mistral
  - nvidia
  - nemotron
  - nemochonks
  - mistral-5
  - open-weights
author: AI Headline Hub
draft: false
image:
  src: /images/stories/mistral-5-nano-flash-nemochonks-nvidia-nemotron-95b-422b-open-weight-preview-pricing.webp
  alt: "Macro of an unbranded processor chip on a circuit board, no logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/mistral-5-nano-flash-nemochonks-nvidia-nemotron-95b-422b-open-weight-preview-pricing.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Mistral AI on X: Hello from Mistral 5 Nano and Flash, aka the NemoChonks"
    url: https://x.com/MistralAI/status/2133629913743663493
    publisher: Mistral AI on X
  - title: "Mistral AI on X: magnet links for NemoChonk Nano and Flash"
    url: https://x.com/MistralAI/status/2133584867233268201
    publisher: Mistral AI on X
  - title: "NVIDIA AI on X: Trained on NVIDIA Nemotron 4 base models, the NemoChonks are out of the bag"
    url: https://x.com/NVIDIAAI/status/2133635804648128539
    publisher: NVIDIA AI on X
  - title: Mistral 5. Nano and Flash
    url: https://mistral.ai/news/mistral-5/
    publisher: Mistral AI
---

Mistral announced its newest open models with a joke name and a BitTorrent link.

Earlier on Thursday, [Mistral posted on X](https://x.com/MistralAI/status/2133584867233268201) two magnet links, one named “NemoChonk.2026.Nano.95BA7B.MXFP4” and one “NemoChonk.2026.Flash.422BA24B.MXFP4”. A few hours later, [Mistral’s launch post](https://x.com/MistralAI/status/2133629913743663493) said: “Hello from Mistral 5 Nano and Flash, aka the NemoChonks.”

[NVIDIA AI quoted the launch on X](https://x.com/NVIDIAAI/status/2133635804648128539): “Trained on NVIDIA Nemotron 4 base models, the NemoChonks are out of the bag for you to build with.”

## The two sizes

Mistral’s post says NemoChonk Nano has 95B parameters with 7B active and “delivers frontier-class intelligence at ~1/10th the size of the average frontier model.” It says the larger Flash, at 422B with 24B active, “matches the performance of the latest models from DeepSeek, GLM, and Qwen while being roughly 33% smaller.”





[Mistral’s blog post](https://mistral.ai/news/mistral-5/) says Nano can run on a single NVIDIA Hopper GPU. It gives Flash a score of 40.4 on the AA Intelligence Index. It also says the models were pretrained jointly by the Mistral and Nemotron pretraining teams and post-trained by Mistral, as part of the Nemotron Coalition.

These are preview releases, and Mistral says more improvement is coming.

## Pricing and license

On Mistral’s platform, Flash is priced at $0.21 per million input tokens and $0.60 per million output tokens. Nano is $0.105 and $0.30. Cached input costs $0.025 and $0.0125 respectively.

The weights come under what Mistral calls the Mistral Ecosystem Open-Weight 5 license, described as a modified MIT license. Mistral sums it up this way: “they are free to use unless you are making a lot of money from them (model hosters or big companies).”

## Mistral’s own coding test

Mistral says it turned 200 merged pull requests from its internal code repository into coding tasks. On that test, its models went from solving 6% of tasks with Devstral 2 to 77% with Mistral 5 Flash. That’s an internal benchmark, so it’s best read as Mistral’s own measure of progress.

For developers who want to self host, the single GPU claim for Nano is the detail to check first.
