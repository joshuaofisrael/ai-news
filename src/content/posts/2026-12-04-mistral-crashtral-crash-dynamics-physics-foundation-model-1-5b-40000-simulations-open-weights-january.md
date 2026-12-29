---
title: Mistral built an AI that crash tests a car in seconds instead of a day
description: "Mistral AI posted on X that Crashtral, its first physics foundation model, predicts a full vehicle frontal crash in seconds rather than up to 24 hours. Mistral says open weights arrive on Hugging Face in January 2027."
date: "2026-12-04T14:05:00.000Z"
updated: "2026-12-04T14:05:00.000Z"
category: models-research
tags:
  - mistral-ai
  - crashtral
  - physics-ai
  - automotive
  - foundation-models
author: AI Headline Hub
draft: false
image:
  src: /images/stories/mistral-crashtral-crash-dynamics-physics-foundation-model-1-5b-40000-simulations-open-weights-january.webp
  alt: "Unpainted car bodies moving along an automated assembly line, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/mistral-crashtral-crash-dynamics-physics-foundation-model-1-5b-40000-simulations-open-weights-january.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Mistral AI on X: Introducing Mistral Crash Dynamics, aka Crashtral"
    url: https://x.com/MistralAI/status/2128490064321679480
    publisher: Mistral AI on X
  - title: "Mistral AI on X: Crashtral in an existing engineering workflow"
    url: https://x.com/MistralAI/status/2128797376907206781
    publisher: Mistral AI on X
  - title: "Mistral Crash Dynamics (Crashtral): physics foundation model"
    url: https://mistral.ai/news/mistral-crash-dynamics/
    publisher: Mistral AI
  - title: Mistral AI applies language model architecture to vehicle crash physics
    url: https://the-decoder.com/mistral-ai-applies-language-model-architecture-to-vehicle-crash-physics/
    publisher: The Decoder
---

Mistral AI posted on X that it is [introducing Mistral Crash Dynamics, aka Crashtral](https://x.com/MistralAI/status/2128490064321679480), “our first physics foundation model that predicts a vehicle’s full crash trajectory in just seconds.”

The post makes three big claims. Crashtral “predicts a full-vehicle impact in seconds instead of up to 24 hours.” It has 1.5B parameters and was “pre-trained on 40K+ simulations across 8 vehicle designs,” which Mistral calls “the largest crash foundation model published to date.” And it reaches “millimeter-scale accuracy on crashes it never saw in training.”





## How it works

Mistral’s [announcement](https://mistral.ai/news/mistral-crash-dynamics/) says a single detailed crash simulation runs for hours on hundreds or thousands of CPU cores, and up to 24 hours for the most detailed models. Crashtral was trained on 40,000 of those finite element simulations and is meant to carry what it learns from one vehicle to the next. Mistral trained it in three sizes, from 29 million to 1.5 billion parameters, and says the largest is the most accurate.

[The Decoder](https://the-decoder.com/mistral-ai-applies-language-model-architecture-to-vehicle-crash-physics/) explains that the model uses the transformer design behind language models, but turns vehicle meshes and parts such as welds into tokens instead of words. It also notes that Crashtral is not meant to replace physical tests or official certification. The goal is to let engineers try more design variants earlier.

## The demo

A day later Mistral [posted a workflow demo](https://x.com/MistralAI/status/2128797376907206781): it asked its Vibe assistant to “Crash-test my custom pickup prototype,” and says Vibe ran the crash, found a flaw in the front frame and proposed reinforcements.

## Open weights in January

Mistral says Crashtral is an early preview, part of its Forged family alongside Timestral and Clipstral, and that weights will be released on Hugging Face in January 2027. The Decoder reports early partners including Stellantis are testing it.

## What to watch

Results from carmakers running it on their own crash data, which is the test Mistral itself says matters.
