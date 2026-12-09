---
title: "OpenAI rebuilds its Model Spec around five values"
description: "OpenAI's updated Model Spec groups its rules under five values, adds guidance on context and agency, drops most style rules, and calls the model GPT."
date: 2026-10-30T08:10:00.000Z
updated: "2026-12-09T16:00:00.000Z"
category: policy-regulation
tags:
  - openai
  - model-spec
  - alignment
  - ai-safety
author: AI Headline Hub
draft: false
image:
  src: /images/stories/openai-model-spec-five-values.webp
  alt: Five smooth stones lined up across the blank pages of an open leather notebook on a sunlit wooden desk, with no people, logos, or readable text.
  caption: "The five smooth stones on the blank pages of an open notebook are an illustration, not a photograph of the Model Spec."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/openai-model-spec-five-values.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ""
sources:
  - title: "An updated Model Spec for more capable and beneficial AI"
    url: https://openai.com/index/updated-model-spec/
    publisher: OpenAI
  - title: "OpenAI Model Spec (2026-10-29)"
    url: https://model-spec.openai.com/2026-10-29.html
    publisher: OpenAI
  - title: "Model Spec changelog"
    url: https://github.com/openai/model_spec/blob/main/CHANGELOG.md
    publisher: OpenAI on GitHub
---

OpenAI published a new version of its Model Spec on October 29, 2026, the public document that describes how it wants its models to behave. The [announcement](https://openai.com/index/updated-model-spec/) says the guidance is now organised around five values: faithfulness to human intent, harm minimisation, honesty and transparency, human agency, and care. OpenAI also says plainly that its models "do not yet fully reflect" the Spec. It describes a target, not a measured result.

## What the five values mean, in OpenAI's words

OpenAI calls faithfulness to human intent the foundation. It says this means understanding what OpenAI, developers, and users intend, not just following instructions literally, and acting carefully when that understanding is incomplete. The other four values, per the post:

- **Minimising harm:** respecting firm safety limits and the foreseeable results of the model's actions.
- **Honesty and transparency:** being truthful about what the model knows, does, and is unsure of.
- **Human agency:** strengthening people's ability to understand, choose, and act for themselves.
- **Care:** paying attention to the people affected, following relevant social and professional norms, and doing work people can rely on.

The post says most of the Spec remains defaults that users and developers can override, with firm boundaries only where needed.

{% figure "/images/inline/openai-model-spec-five-values-1.webp", "An open notebook with blank pages and a small compass resting on it, on a wooden desk, representing a guiding document rather than a finished result.", "" %}

## What was added, and what was dropped

The [full Spec](https://model-spec.openai.com/2026-10-29.html) folds an updated "chain of command", which sets out whose instructions apply when they conflict, into the new faithfulness section. A new subsection, "consider context carefully", covers how conversations, memories, and other context should shape the model's reading of what a person wants. OpenAI also added defaults on supporting human agency and following social norms, and expanded its guidance on controlling and explaining side effects of the model's actions. The [changelog](https://github.com/openai/model_spec/blob/main/CHANGELOG.md) on GitHub lists the revisions.

OpenAI retired most of the detailed style guidance, saying style should follow what people prefer. It kept some stronger defaults, such as approaching questions objectively; the post says the model should not assume a user wants a particular slant just because it guesses that is what they want to hear. The Spec also now calls the model "GPT" instead of "the assistant."

## Training is a separate step

A written spec does not change a model on its own. OpenAI says it has been exploring new training methods to help models learn these values and the reasons behind them, and that it will share results later. It invites public feedback on the document.

## Why it matters (analysis)

The Model Spec is one of the few places a large AI developer writes down, in public, the trade-offs it wants its products to make. That gives users and researchers something concrete to compare behaviour against. The gap OpenAI itself names, between the document and how current models act, is the part to watch. This week OpenAI also described [how it monitors its models for misaligned behaviour](/2026/10/30/openai-misalignment-monitoring-layers/). More under [OpenAI](/topics/openai/) and [AI safety](/topics/ai-safety/).

## A target the models don't meet yet

OpenAI's [announcement](https://openai.com/index/updated-model-spec/) and the [Spec dated 29 October 2026](https://model-spec.openai.com/2026-10-29.html) reorganise the public behaviour document around five values: faithfulness to human intent, harm minimisation, honesty and transparency, human agency, and care. OpenAI says the models don't yet fully reflect the Spec. Read it as a target, not as a measured score.

Faithfulness is the foundation in OpenAI's words: understanding what OpenAI, developers, and users intend, not only the literal instruction, and acting carefully when that understanding is incomplete. The other four, as the post lists them, are firm safety limits and foreseeable results, truthfulness about what the model knows and doesn't, strengthening people's ability to understand and choose, and attention to the people affected plus norms people can rely on. Most of the Spec stays overridable. Firm boundaries are the exception.

The [changelog](https://github.com/openai/model_spec/blob/main/CHANGELOG.md) is where the edits are listed. An updated chain of command, whose instructions win when they conflict, folds into faithfulness. "Consider context carefully" covers conversations, memories, and other context. New defaults cover human agency and social norms, and the guidance on side effects is expanded. Most detailed style rules are retired so style follows what people prefer, with some stronger defaults kept, including approaching questions objectively rather than guessing a slant the user wants to hear. The model is called "GPT", not "the assistant."

A document doesn't change weights by itself. OpenAI says it has been exploring training methods so models learn the values and the reasons, and that it will share results later. Public feedback is invited. The gap it names, between the page and current behaviour, is the part to watch. The company thread is [OpenAI](/topics/openai/). The safety shelf is [AI safety](/topics/ai-safety/).
