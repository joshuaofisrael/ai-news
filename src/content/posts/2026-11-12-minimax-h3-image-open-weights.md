---
title: MiniMax publishes H3-Image weights, a six-step model for 16-megapixel images
description: MiniMax's 33.1B-parameter H3-Image generates and edits images up to 4096 by 4096 in six steps; its community licence restricts some territories.
date: '2026-11-12T12:00:00.000Z'
updated: '2026-12-09T16:00:00.000Z'
category: models-research
tags:
  - minimax
  - open-models
  - image-generation
  - models
author: AI Headline Hub
draft: false
image:
  src: /images/stories/minimax-h3-image-open-weights.webp
  alt: Hands with a stylus on a drawing tablet showing abstract colour swirls, no logos or readable text
  caption: "Hands with a stylus on a drawing tablet of abstract colour swirls are illustrative and not a photo of the event."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/minimax-h3-image-open-weights.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: MiniMaxAI/MiniMax-H3-Image
    url: https://huggingface.co/MiniMaxAI/MiniMax-H3-Image
    publisher: Hugging Face
    date: '2026-11-11'
  - title: MiniMax Releases Open-Weight Image Model H3-Image
    url: https://www.techtimes.com/articles/330529/20261112/minimax-releases-open-weight-image-model-h3-image-only-pricier-highspeed-tier-nears-10-second-4k.htm
    publisher: Tech Times
    date: '2026-11-12'
---

MiniMax has published the weights of H3-Image, an image generation and editing model from its H3 family. The [model card on Hugging Face](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image) says one checkpoint handles both text-to-image generation and editing of one or more reference images, and produces images of about 16 megapixels at every aspect ratio, from 4096 by 4096 to 6272 by 2688, without a separate upscaler.

The model card describes a 33.1 billion parameter dense, single-stream diffusion transformer with 50 layers, using the H3 architecture with its audio layers removed and the Qwen3-VL text encoder from H3 unchanged. The checkpoint is distilled to six sampling steps and uses no classifier-free guidance, and MiniMax says it supports up to 16 reference images. The model is released under a MiniMax-H3-Image Community License Agreement rather than a standard open source licence.

[Tech Times reported](https://www.techtimes.com/articles/330529/20261112/minimax-releases-open-weight-image-model-h3-image-only-pricier-highspeed-tier-nears-10-second-4k.htm) on 12 November that the weights reached Hugging Face on 10 November and that the licence excludes four territories, the US, EU, UK and South Korea, and requires approval above $1 million in revenue. The outlet said MiniMax advertises 4K images in under 10 seconds, but the only published median timings it found put the faster Highspeed tier at 10.3 seconds and Standard at 16.0 seconds.

Tech Times also noted that the fixed design locks in one operating point: the repository accepts only six steps and a guidance scale of 1, and neither MiniMax's launch materials nor the README publish a technical report or benchmark scores. Speed and quality claims therefore rest on MiniMax's own statements and early third-party timing.

## A six step checkpoint with a licence that is not a standard grant

The model card is the document that tells you what one checkpoint is supposed to do. Hugging Face's card for MiniMax-H3-Image says a single checkpoint handles text to image generation and editing of one or more reference images. It produces images of about 16 megapixels at every aspect ratio, from 4096 by 4096 to 6272 by 2688, without a separate upscaler. If you came looking for a second model that only upscales, the card's claim is that you don't need one for those sizes.

The architecture notes are also card language, and they fix the operating point. MiniMax describes a 33.1 billion parameter dense, single stream diffusion transformer with 50 layers. It uses the H3 architecture with its audio layers removed, and it keeps the Qwen3-VL text encoder from H3 unchanged. The checkpoint is distilled to six sampling steps, uses no classifier free guidance, and MiniMax says it supports up to 16 reference images. Tech Times, reporting on 12 November, said the repository accepts only six steps and a guidance scale of 1. You don't get a knob for a longer sample. That lock is why a speed claim and a quality claim are hard to separate. There's one published setting.

The licence is the other lock, and it's where people get hurt if they skip the card. The weights ship under a MiniMax-H3-Image Community License Agreement, not a standard open source licence. Tech Times said the weights reached Hugging Face on 10 November, that the licence excludes the US, the EU, the UK, and South Korea, and that it requires approval above $1 million in revenue. Those are the outlet's findings about the licence, not a summary you should sign from. Read the agreement if a territory or a revenue line applies to you. [What an open weight model is](/explainers/what-is-an-open-weight-model/) explains the general category, and the [open models](/topics/open-models/) hub is where this desk files weights you can download. Neither one overrides a community licence with territorial exclusions.

Speed is the claim that most needs the timing table next to it. Tech Times said MiniMax advertises 4K images in under 10 seconds, but the only published median timings the outlet found put the faster Highspeed tier at 10.3 seconds and Standard at 16.0 seconds. "Under 10" and "10.3" can't both be the median the outlet found. Keep the advertisement and the measured median in separate sentences.

There's no technical report and no benchmark scores in the launch materials or the README, Tech Times noted. Speed and quality therefore rest on MiniMax's own statements and on early third party timing. If you need a score, this story doesn't have an independent one to lend you. The useful takeaway is the shape of the release. One checkpoint, six steps, guidance fixed at 1, a community licence with exclusions and a revenue approval line, and a gap between an advertised time and the medians an outlet could find.
