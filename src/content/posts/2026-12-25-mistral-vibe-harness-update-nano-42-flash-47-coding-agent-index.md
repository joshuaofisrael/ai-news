---
title: "Mistral Reworked the Software Around Vibe, and Nano Jumped From 31 to 42"
description: "Mistral released an upgraded harness for its Vibe coding agent one week after Mistral 5, lifting Artificial Analysis Coding Agent Index scores from 31 to 42 on Nano and from 43 to 47 on Flash."
date: "2026-12-25T13:00:00.000Z"
updated: "2026-12-25T13:00:00.000Z"
category: tools-products
tags:
  - mistral
  - mistral-vibe
  - coding-agents
  - artificial-analysis
  - benchmarks
author: AI Headline Hub
draft: false
image:
  src: /images/stories/mistral-vibe-harness-update-nano-42-flash-47-coding-agent-index.webp
  alt: Researchers seen from behind at a whiteboard of abstract diagrams
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/mistral-vibe-harness-update-nano-42-flash-47-coding-agent-index.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Mistral AI on X: One week after Mistral 5, we are releasing a better harness for Vibe"
    url: https://x.com/MistralAI/status/2136113685974421903
    publisher: Mistral AI on X
  - title: Mistral Vibe Harness Update Lifts Nano From 31 to 42
    url: https://alphasignal.ai/news/mistral-s-vibe-jumps-11-benchmark-points-without-touching-the-model
    publisher: AlphaSignal
---

Mistral is treating the software wrapped around a coding model as a product of its own, and the latest scores show how much that wrapper can move a benchmark.

[Mistral posted on X](https://x.com/MistralAI/status/2136113685974421903) Thursday: “One week after Mistral 5, we are releasing a better harness for Vibe.” The post listed “Nano: 31 → 42” and “Flash: 43 → 47” and said the scores are “on the Artificial Analysis Coding Agent Index.”





## What changed

[AlphaSignal reported](https://alphasignal.ai/news/mistral-s-vibe-jumps-11-benchmark-points-without-touching-the-model) that Mistral reworked the execution harness for Mistral Vibe a week after releasing preview versions of Mistral 5 Nano and Mistral 5 Flash. It said model weights and API prices stayed fixed, so the gains are attributed to the software that controls how the models plan, use tools and recover from failures.

A harness, in this setting, is the control layer around a model: system prompts, tool definitions, scratch space, retry policies and the loop that decides what the agent does next. AlphaSignal said Vibe grew out of Le Chat and focuses on coding and workplace automation, with a terminal harness that lets an agent inspect repositories, run commands and tests, edit files and iterate.

## How the index is built

According to AlphaSignal, Artificial Analysis Coding Agent Index v2.1 evaluates the complete agent system across FrontierCode-AA 2.0, Terminal-Bench 4.1 and SWE-Atlas-QnA-AA. Because the index tests the full system, a harness can raise scores by improving task decomposition, tool selection, retries and navigation through existing code, even when the underlying model is unchanged.

The scores are those reported by Mistral and repeated by AlphaSignal. They measure the agent system, not the base model in isolation.

## Why it matters

An 11-point move on Nano, from 31 to 42, is larger than the 4-point move on Flash, from 43 to 47. That suggests the smaller model had more room to gain from better scaffolding. For developers, the practical point is that coding-agent rankings can shift without a new model release, so comparisons need to say which harness was used.
