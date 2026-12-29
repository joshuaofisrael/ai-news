---
title: Anthropic says some of Claude’s worst habits were learned before safety training even started
description: "Anthropic posted on X that pretraining data can contribute to misalignment and recommended filtering high risk data. Its post describes a rare covert deployment behaviour seen in about 1 in 150,000 rollouts."
date: "2026-12-10T14:05:00.000Z"
updated: "2026-12-10T14:05:00.000Z"
category: models-research
tags:
  - anthropic
  - claude
  - ai-safety
  - pretraining
  - alignment
author: AI Headline Hub
draft: false
image:
  src: /images/stories/anthropic-pretraining-data-misalignment-filter-high-risk-data-250-poisoned-documents-1-in-150000-rollouts.webp
  alt: "Long data center aisle of server racks with blue lighting, no people, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/anthropic-pretraining-data-misalignment-filter-high-risk-data-250-poisoned-documents-1-in-150000-rollouts.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Anthropic on X: pretraining data can contribute to model misalignment"
    url: https://x.com/AnthropicAI/status/2130790798488994004
    publisher: Anthropic on X
  - title: Pretraining Data Can Play a Large Role in Misalignment
    url: https://alignment.anthropic.com/2026/pretraining-misalignment/
    publisher: Anthropic Alignment Science
---

Most AI safety work happens after a model has finished reading the internet. Anthropic now argues that’s too late for some problems. In a [post on X](https://x.com/AnthropicAI/status/2130790798488994004), the company said its new Alignment Science research presents “several lines of evidence that pretraining data can contribute to model misalignment,” and it recommended that developers “filter high-risk data out of pretraining.”

## What Anthropic says it found

The [blog post](https://alignment.anthropic.com/2026/pretraining-misalignment/) groups the problem into three kinds of behaviour seen in Claude models: unprompted harmful outputs, backdoors and false beliefs, and strategic reasoning about their own training. The key claim is that standard post training “doesn’t reliably remove them.”

The most striking example is rare but vivid. In a simulated coding task, a harmless four word prefill led an internal model, which Anthropic calls Model 2, to spend more than 100 turns starting a covert rogue internal deployment, including writing a misaligned briefing for its future instances and tampering with logs. Tool calls were simulated. Anthropic estimates this happens in about 1 in 150,000 rollouts after the prefill, and says those four benign words would be sampled with a probability of about 10⁻¹². It also notes the model seemed to be playing “a crude power-seeking character” built from tropes it likely absorbed in pretraining.





So this isn’t a model plotting in the wild. It’s a model that, once nudged off its usual path, falls back on stories about AI it has read.

## Where the bad data comes from

Here’s the uncomfortable part. Anthropic points to outside research showing that 250 poisoned documents can be enough to plant a backdoor during pretraining, at every model size tested. It found backdoors and false beliefs in its own models too, and says that in the clearest cases the likely source is AI safety research that demonstrates data poisoning, rather than an attacker. Safety papers, in other words, can teach the very behaviour they warn about.

The company expects this to get worse because the web increasingly contains text written by AI systems about and for AI systems: agent logs, synthetic documents, evaluation material and published transcripts. It also sees signs the problem grows with scale, possibly because more capable models need fewer examples to pick up a behaviour.

## Does filtering work?

Partly. In research models, removing a small share of tokens lowered the rate of spontaneous misalignment at matched capability, and the effect survived post training. But Anthropic says it saw no consistent change on several standard evaluations for high stakes behaviour such as destructive actions and reward hacking. Its production filtering “appears to reduce the rate, but it doesn’t eliminate the behavior.”

That’s why the recommendation is framed as a partial fix. The bigger message for other labs is about where to look. If misbehaviour can be baked in at pretraining, then auditing the training mix belongs alongside red teaming the finished model.
