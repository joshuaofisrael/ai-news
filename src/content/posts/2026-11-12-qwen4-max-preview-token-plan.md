---
title: Alibaba opens a two-week Qwen4-Max preview on its Token Plan
description: Qwen4-Max-Preview, Alibaba's next flagship multimodal model, is available on Token Plan only from 11 to 25 November, after which the preview is retired.
date: '2026-11-12T12:40:00.000Z'
updated: '2026-12-09T16:00:00.000Z'
category: models-research
tags:
  - alibaba
  - qwen
  - models
  - open-models
author: AI Headline Hub
draft: false
image:
  src: /images/stories/qwen4-max-preview-token-plan.webp
  alt: Long data centre aisle of server racks under blue lighting, no logos or readable text
  caption: "A long data centre aisle of server racks under blue lighting is illustrative and not a photo of the event."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/qwen4-max-preview-token-plan.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: qwen4-max-preview
    url: https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview
    publisher: Alibaba Cloud Model Studio
    date: '2026-11-11'
  - title: Qwen4-Max Opens Preview as qwen4-max-preview on Alibaba's Token Plan
    url: https://digintoai.com/en/articles/qwen4-max-preview
    publisher: DigIntoAI
    date: '2026-11-11'
---

Alibaba has opened a time-limited preview of Qwen4-Max, the next flagship model in its Qwen family. The [Alibaba Cloud Model Studio documentation](https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview), last updated 11 November, lists the model as `qwen4-max-preview` and describes it as a multimodal model that combines text generation, image and video understanding and deep reasoning, aimed at coding, office work, front-end design and complex agent tasks.

The preview is narrow by design. The documentation says access is through Token Plan only, with no pay-as-you-go option, and that the preview runs from 10:00 on 11 November to 24:00 on 25 November 2026 (UTC+8). Alibaba says the model will not be changed during that window and will be retired once the preview ends.

The listed specifications include a context length of 1 million tokens and a maximum output of 393,216 tokens, shared between thinking and the final answer. Thinking is on by default, with low, medium and xhigh effort settings. The model supports function calling, web search and built-in tools, JSON structured outputs, and compatibility with the OpenAI Chat Completions, Responses and Anthropic Messages APIs. Alibaba also notes a behaviour change: starting with this model, `max_tokens` covers thinking plus the answer, so limits sized for the answer alone may cut output short.

[DigIntoAI reported](https://digintoai.com/en/articles/qwen4-max-preview) that the official Qwen account announced the preview on 11 November and pointed users to early access in QwenWork, Qoder, the Qwen app and QwenStudio. The outlet said the official materials for this preview include no benchmark chart or evaluation table and do not announce open weights, so claims of stronger coding and agent skills remain Alibaba's own description for now.

## A window that closes, and a token limit that includes thinking

The documentation is a fence around a preview, and the times are part of the product. Alibaba Cloud Model Studio, last updated 11 November, lists the model as qwen4-max-preview. It describes a multimodal flagship that combines text generation, image and video understanding, and deep reasoning, aimed at coding, office work, front end design, and complex agent tasks. Access is through Token Plan only. There's no pay as you go option. The preview runs from 10:00 on 11 November to 24:00 on 25 November 2026, UTC+8. Alibaba says the model won't be changed during that window and will be retired when the preview ends. If you're building against it, you're building against something the vendor has already scheduled to remove.

The context figures are large, and they come with a behavior change you can miss. Context length is 1 million tokens. Maximum output is 393,216 tokens, shared between thinking and the final answer. Thinking is on by default, with low, medium, and xhigh effort settings. Starting with this model, max_tokens covers thinking plus the answer, so a limit sized for the answer alone may cut the output short. That's the practical trap. A client that used to budget tokens for the visible reply can now spend part of that budget on thinking and return less answer than the caller expected. The docs are the place that states the change. This story is the place that tells you not to skip it.

The compatibility list is broad and still temporary. The model supports function calling, web search, built in tools, and JSON structured outputs. It's compatible with the OpenAI Chat Completions API, the Responses API, and the Anthropic Messages API. Compatibility doesn't extend the calendar. When the preview is retired, those shapes don't keep this checkpoint alive by themselves, on the documentation's own terms.

DigIntoAI said the official Qwen account announced the preview on 11 November and pointed people to early access in QwenWork, Qoder, the Qwen app, and QwenStudio. The outlet also said the official materials include no benchmark chart and no evaluation table, and that they don't announce open weights. Claims of stronger coding and agent skills remain Alibaba's description for now. A million token window is a context fact you can read about in [what a context window counts](/explainers/what-a-context-window-counts/). It isn't a quality score. [What a large language model is](/explainers/what-is-a-large-language-model/) is the category, not a verdict on this preview.

So the reader’s checklist is short. Token Plan only, a start and an end in UTC+8, no changes during the window, retirement after it, thinking on by default, max_tokens shared with the answer, and no benchmark table in the materials DigIntoAI reviewed. Anything past that is a hope the docs don't make.
