---
title: "A 14B model from Nvidia just won Best Paper at NeurIPS, and it beat its own much larger teacher at coding"
description: "Nvidia researcher Wei Ping posted on X that Nemotron Cascade won Best Paper at NeurIPS 2026. Nvidia says the 14B model beat its SFT teacher, DeepSeek R1 0528, on LiveCodeBench."
date: "2026-12-07T14:00:00.000Z"
updated: "2026-12-07T14:00:00.000Z"
category: models-research
tags:
  - nvidia
  - neurips
  - nemotron
  - reinforcement-learning
  - reasoning-models
author: AI Headline Hub
draft: false
image:
  src: /images/stories/nvidia-nemotron-cascade-neurips-2026-best-paper-14b-model-beats-deepseek-r1-livecodebench.webp
  alt: "Dark lecture hall with a projected network diagram and silhouetted seats, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/nvidia-nemotron-cascade-neurips-2026-best-paper-14b-model-beats-deepseek-r1-livecodebench.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Wei Ping on X: Nemotron Cascade has won the Best Paper Award at NeurIPS 2026"
    url: https://x.com/_weiping/status/2129849449077956983
    publisher: Wei Ping on X
  - title: "Bryan Catanzaro on X: Congratulations to the Nemotron Cascade team"
    url: https://x.com/ctnzr/status/2129869569942810784
    publisher: Bryan Catanzaro on X
  - title: "Nemotron Cascade: Scaling Cascaded Reinforcement Learning for General Purpose Reasoning Models"
    url: https://research.nvidia.com/labs/nemotron/nemotron-cascade/
    publisher: NVIDIA Research
  - title: "NeurIPS 2026 Oral: Nemotron Cascade"
    url: https://neurips.cc/virtual/2026/loc/sydney/oral/155023
    publisher: NeurIPS
---

The biggest prize at the year’s biggest AI research conference has gone to a training recipe, not a giant model. Nvidia researcher Wei Ping [posted on X](https://x.com/_weiping/status/2129849449077956983) on Monday: “We are incredibly proud that Nemotron-Cascade has won the Best Paper Award at NeurIPS 2026!”

Bryan Catanzaro, who is listed as a co author on the paper, [added on X](https://x.com/ctnzr/status/2129869569942810784): “Making reasoning stronger across multiple domains is the central task facing AI researchers.”





## What the paper does

Training a reasoning model with reinforcement learning usually means mixing prompts from many domains, like math, code and instruction following, into one big pool. According to [Nvidia’s project page](https://research.nvidia.com/labs/nemotron/nemotron-cascade/), that mix creates problems because verification speed and answer length vary so much between domains, which “complicates the RL infrastructure and slows training.”

Nemotron Cascade does it in order instead. The team calls this Cascade RL: it runs sequential, domain by domain RL stages. The page says that using RLHF for alignment as a first step “boosts the model’s complex reasoning ability far beyond mere preference optimization,” and that later stages “rarely degrade the benchmark performance attained in earlier domains.”

## The headline result

The project page says the 14B model, after RL, “outperforms its SFT teacher, DeepSeek-R1-0528, on LiveCodeBench v5/v6/Pro and achieves silver-medal performance in the 2025 International Olympiad in Informatics (IOI).” That is a small model beating the bigger model it learned from, on coding tests.

## What we could confirm

The award claim comes from the authors’ own posts. The [NeurIPS conference site](https://neurips.cc/virtual/2026/loc/sydney/oral/155023) lists Nemotron Cascade as an oral presentation in Sydney on Wednesday, December 9, which is a slot reserved for a small share of accepted papers. The NeurIPS awards page did not show the winners when we checked, so we are relying on the authors for the Best Paper label.

## Why it matters

The industry has spent years scaling up. This paper argues the order you train things in can matter as much as size, and NeurIPS reviewers appear to agree.
