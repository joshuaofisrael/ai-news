---
title: Anthropic Fellows argue that individual neurons are more readable than earlier work suggested
description: "A 23 November Anthropic Fellows paper says neurons that add two unrelated concepts at once are rare, at about 1% or fewer in the cases sampled, and that many recalled facts still involve interpretable neurons."
date: "2026-11-25T16:05:00.000Z"
updated: "2026-11-25T16:05:00.000Z"
category: models-research
tags:
  - anthropic
  - interpretability
  - fellows
  - neurons
  - research
author: AI Headline Hub
draft: false
image:
  src: /images/stories/anthropic-fellows-neuron-basis-interpretability-part-1.webp
  alt: "Digital head made of blue particles in profile, no logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/anthropic-fellows-neuron-basis-interpretability-part-1.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Returning to the Neuron Basis for Interpretability, Part 1: Answering Three Objections"
    url: https://alignment.anthropic.com/2026/neuron-basis-theory/
    publisher: Anthropic Alignment Science Blog
  - title: "Anthropic on X: Anthropic Fellows research returns to the neuron basis for interpretability"
    url: https://x.com/AnthropicAI/status/2125365268381929637
    publisher: Anthropic on X
---

Anthropic’s Alignment Science Blog published “Returning to the Neuron Basis for Interpretability, Part 1” on 23 November, credited to Jasmine Shone and Lisa Dunlap. Anthropic flagged the Fellows research on X the following day.

The paper revisits a common view in interpretability work: that individual neurons are hard to understand because one neuron can fire on several unrelated inputs, because a concept can change from one layer to the next, and because facts appear to be spread across many neurons.





The authors say they looked at what each neuron contributes to a model’s output, not only at what causes it to fire, and that they tested their claims by switching neurons off or by moving their outputs to other layers.

## What they report

In the official write-up, they say a neuron will contribute two unrelated concepts at once in about 1% or fewer of the cases they sampled. They also say a neuron’s output keeps roughly the same meaning across most layers, and that although it usually takes changing many neurons to make a model get a fact wrong, the neurons involved generally represent concepts related to that fact.

They describe using the J-lens method from Gurnee and colleagues (2026) to see which tokens a neuron’s output vector makes a model most likely to produce, then testing those hypotheses with interventions. In a blind test on up to 1,000 neurons in each of four models, they report that Claude judges rated a neuron’s own readout as related to its top-activating passages far more often than chance.

They also say they traced 18 facts in Llama-3.1-8B-Instruct to individual neurons, and that most answers were reached by several recall paths, which is why facts can look distributed even when the relevant neurons remain readable.

This is a research blog post, not a product launch. The findings are limited to the models, samples and tests the authors describe, and they should be read as the Fellows’ reported results rather than a settled account of how language models work.
