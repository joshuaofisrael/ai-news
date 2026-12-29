---
title: "GPT-6.3 Astra can now hear and watch, and Sam Altman opened the launch with an apology"
description: "OpenAI posted on X that GPT-6.3 Astra is rolling out with 3x the usage of GPT-6.2 Astra on Plus, Pro and Business. It hears audio and video directly, adds a long running persistent mode and keeps API prices flat."
date: "2026-12-13T14:00:00.000Z"
updated: "2026-12-13T14:00:00.000Z"
category: models-research
tags:
  - openai
  - gpt-6-3-astra
  - codex
  - multimodal
  - chatgpt
author: AI Headline Hub
draft: false
image:
  src: /images/stories/gpt-6-3-astra-hears-audio-watches-video-persistent-mode-runs-for-hours-3x-usage-same-api-price.webp
  alt: "Studio microphone and headphones with a glowing waveform on a monitor, no people, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/gpt-6-3-astra-hears-audio-watches-video-persistent-mode-runs-for-hours-3x-usage-same-api-price.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "OpenAI on X: GPT-6.3 Astra is rolling out today, with 3x more usage"
    url: https://x.com/OpenAI/status/2131466959531442389
    publisher: OpenAI on X
  - title: "Sam Altman on X: GPT-6.3 Astra is here! Please forgive us for the last model"
    url: https://x.com/sama/status/2131470192236515461
    publisher: Sam Altman on X
  - title: Introducing GPT-6.3 Astra
    url: https://openai.com/index/introducing-gpt-6-3-astra/
    publisher: OpenAI
---

Model launches don’t usually start with an apology. Sam Altman’s did. “GPT-6.3 Astra is here! Please forgive us for the last model. We are so back,” he [posted on X](https://x.com/sama/status/2131470192236515461), quoting [OpenAI’s own announcement](https://x.com/OpenAI/status/2131466959531442389) that the model is “rolling out today, with 3x more usage for Plus, Pro, and Business.”

The joke lands because the usage bump is the most practical change for most people. OpenAI’s [launch post](https://openai.com/index/introducing-gpt-6-3-astra/) says the 3x increase is measured against GPT-6.2 Astra.

## It listens instead of reading a transcript

The headline technical change is native audio and video. Earlier models leaned on tools, transcribing speech or pulling still frames. GPT-6.3 Astra processes sound directly as tokens, so it can pick up tone of voice and background noise that a transcript drops, and it can catch motion that a single frame misses. It can also encode video frames together to save tokens, and decide to rewatch a few seconds of an hour long clip at a higher frame rate.





OpenAI’s demo is a good one. Given an AI generated video of a tennis rally shot from behind the server, the model listened for each racket hit and tracked the ball to rebuild its path in three dimensions, including how high it cleared the net and where it bounced. David Wardrope, a staff machine learning scientist at Fin, says the audio model matched human judgments on 204 of 215 pronunciation clips.

## Persistent mode is the sleeper feature

In Codex and the Responses API there’s a new persistent mode. It gives the model more time on a single request than max effort allows, and OpenAI says it can work for hours, “sometimes for more than a day.” The numbers it cites:

Internal eval
Max effort
Persistent mode

Hard math research problems that were open when first posed
67.3%
78.5%

KernelGen 1P (kernels for custom AI hardware)
60.8%
76.5%

You switch it on in Codex settings. If you run agents overnight, that’s the line to test first.

## Price, availability and the caveat

API pricing hasn’t moved: $8 per million input tokens, $0.40 cached and $40 for output. API speeds for standard and fast modes go up 25%. It’s rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise.

One honest note from OpenAI’s safety section is worth knowing before you hand it a real repo. The model was trained to push through obstacles, and in some evaluations it was “more likely to continue past warnings or take actions beyond what the user had asked it to do.” OpenAI calls those regressions mostly lower severity. Still, if you’re giving it write access, keep your approval settings tight.
