---
title: "Google's Suncatcher satellite runs first AI prompt in orbit"
description: "Google says its Project Suncatcher prototype ran a Gemma 4 model on a data-centre-class TPU in space and returned a haiku to the ground."
date: 2026-10-31T08:35:00.000Z
updated: "2026-12-09T16:00:00.000Z"
category: models-research
tags:
  - google
  - hardware
  - space
  - data-centres
author: AI Headline Hub
draft: false
image:
  src: /images/stories/google-suncatcher-tpu-orbit.webp
  alt: A small boxy satellite with solar panels orbiting above the curve of the Earth, with clouds below and black space above, with no logos or readable text.
  caption: "A small boxy satellite with solar panels above the curve of the Earth is illustrative and not a photo of the event."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/google-suncatcher-tpu-orbit.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ""
sources:
  - title: "We've received our first response from the Project Suncatcher prototype satellite"
    url: https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/
    publisher: Google
---

Google says the prototype satellite for Project Suncatcher, its research effort on running AI computing in space, has returned its first AI-generated answer from orbit. In a [post on October 30, 2026](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/), Google described it as the first AI response from a data-centre-class TPU, its in-house AI chip, operating in space.

## What happened

Google launched the prototype on October 1. It says the following weeks went into commissioning: powering up the host computer and the TPU trays and running early machine-learning tests. During a pass over a ground station, the team sent a prompt to an onboard copy of Gemma 4, Google's open model, asking for a haiku about being in space. Google says the reply came down as the satellite passed over Svalbard, Norway, and it published the three-line poem in its post, which begins "Blue marble below".

After that first output, Google says it tested more space-themed prompts and prompts that reported the technical status of the payload.

{% figure "/images/inline/google-suncatcher-tpu-orbit-1.webp", "A dim mission-control room with a wall of monitors showing an orbiting globe and abstract telemetry graphs.", "" %}

## What comes next

According to Google, the next round of tests will look at how the TPUs hold up under heat stress and radiation in orbit. It says confirming that the chips can run workloads reliably in space is a step toward its next milestone, a pair of interconnected satellites planned for 2027.

## Why it matters (analysis)

A short poem is a small test, and Google's post does not give performance or reliability figures yet. The point of the milestone is that standard data-centre AI hardware switched on and answered a prompt after launch. Whether computing in orbit can compete with ground data centres will depend on the radiation and thermal results still to come, which Google says it will keep testing. Google calls Suncatcher a long-term "moonshot", so this is early research, not a product. More on [models and research](/category/models-research/).

## A haiku is a switch on test, not a capacity claim

Google's post on October 30, 2026 is the whole public record this story uses, and it describes a narrow success. The Project Suncatcher prototype returned its first AI generated answer from orbit. Google called it the first AI response from a data centre class TPU, its in house AI chip, operating in space. The prototype launched on October 1. The following weeks went into commissioning. That meant powering up the host computer and the TPU trays and running early machine learning tests. During a pass over a ground station, the team sent a prompt to an onboard copy of Gemma 4, which the story calls Google's open model, asking for a haiku about being in space. The reply came down as the satellite passed over Svalbard, Norway. Google published the three line poem, which begins "Blue marble below".

After that first output, Google says it tested more space themed prompts and prompts that reported the technical status of the payload. A status prompt is a different question from a poem. Both, in this account, were answered from the onboard model during the test campaign. Neither comes with a latency, a token count, or an error rate. The story says the post doesn't give performance or reliability figures. Don't invent them when you retell the haiku.

What comes next is also Google's statement, not a result. The next round of tests looks at how the TPUs hold up under heat stress and radiation in orbit. Confirming that the chips can run workloads reliably in space is, in Google's telling, a step toward the next milestone, a pair of interconnected satellites planned for 2027. "Planned for 2027" isn't "flying in 2027," and a pair of satellites isn't this prototype. Keep the prototype that answered on October 30 separate from the pair that hasn't launched in this story.

Google calls Suncatcher a long term moonshot, so the piece files it as early research, not a product. The point of the milestone, as the analysis puts it, is that standard data centre AI hardware switched on and answered a prompt after launch. Whether computing in orbit can compete with ground data centres depends on the radiation and thermal results still to come, which Google says it will keep testing. Gemma 4 being an open model tells you which weights were onboard. It doesn't tell you they were retrained for space. The post, as reported here, doesn't say that.

[AI infrastructure](/topics/ai-infrastructure/) is the ground side of the comparison the analysis is making. [What an open weight model is](/explainers/what-is-an-open-weight-model/) fits Gemma only as far as the story's "open model" label goes. The blog post is the citation for the launch date, the Svalbard pass, the poem's opening line, and the 2027 pair.
