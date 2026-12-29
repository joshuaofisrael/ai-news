---
title: JetBrains’ new open coding model skips the “thinking” and uses about half the tokens
description: "JetBrains has released Mellum2.1 Instruct, a 12B mixture-of-experts coding model with 2.5B active parameters that gives direct answers. JetBrains says it doubled the previous Instruct score on SWE-bench Verified."
date: "2026-11-27T13:10:00.000Z"
updated: "2026-11-27T13:10:00.000Z"
category: models-research
tags:
  - jetbrains
  - coding-models
  - open-source
  - hugging-face
  - ai-agents
author: AI Headline Hub
draft: false
image:
  src: /images/stories/jetbrains-mellum2-1-instruct-open-coding-model-half-tokens-swe-bench-doubled.webp
  alt: "Developer seen from behind at multiple monitors at night, no logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/jetbrains-mellum2-1-instruct-open-coding-model-half-tokens-swe-bench-doubled.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "AlternativeTo on X: JetBrains has released Mellum2.1 Instruct"
    url: https://x.com/AlternativeTo/status/2126253954858414368
    publisher: AlternativeTo on X
  - title: "Mellum2.1 Instruct Is Out, Bringing Faster Answers for Coding Agents"
    url: https://blog.jetbrains.com/ai/2026/11/mellum2-1-instruct-is-out-bringing-faster-answers-for-coding-agents/
    publisher: The JetBrains Blog
  - title: JetBrains/Mellum2.1-12B-A2.5B-Instruct
    url: https://huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Instruct
    publisher: Hugging Face
---

“JetBrains has released Mellum2.1 Instruct, a coding model for simpler tasks, doubling its predecessor’s score on benchmarks,” AlternativeTo posted on X on Friday. “It uses fewer parameters for faster token generation, and is now available on Hugging Face.”

## What it is

According to the [JetBrains blog](https://blog.jetbrains.com/ai/2026/11/mellum2-1-instruct-is-out-bringing-faster-answers-for-coding-agents/), Mellum2.1 Instruct is the sibling of Mellum2.1 Thinking, “an open 12B mixture-of-experts model with 2.5B active parameters, trained to work as a coding agent.” The new version is built on the same architecture and trained the same way, “but it gives straight answers without including its chain of thought.”





## The numbers JetBrains gives

- **Tokens:** on agentic coding tasks it “generates about half as many tokens as the Thinking variant and performs almost as well on SWE-bench Verified”
- **Benchmark:** on SWE-bench Verified, “the score doubled compared with the previous Instruct release”
- **Speed:** JetBrains says it generates tokens about 1.4x faster than Qwen3.5 9B for a single request, while acknowledging Qwen3.5 9B scores higher on SWE-bench Verified
- **Licence:** both Mellum2.1 variants are on [Hugging Face](https://huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Instruct) under Apache 2.0

These are JetBrains’ own results; independent benchmark runs have not yet been published.

## Why skip reasoning?

JetBrains’ argument is practical. Reasoning models suit step-by-step jobs like finding the root cause of a failing test. “But much of a coding agent’s work is simpler, like a small fix, a command to run, or a question about the code,” the blog says. “In these cases, reasoning adds time and computing resources without adding quality.”

That matters most for local use, where every extra thinking token is time spent waiting. JetBrains says the release answers requests from the local-inference community, and pitches Instruct as a fast worker alongside a stronger model in agent setups.
