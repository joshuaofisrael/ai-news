---
title: "Perplexity built a time machine for the web, and it is aimed at AI agents that predict the future"
description: "Perplexity Time Machine shows a model the web as it was on a date you pick, says CEO Aravind Srinivas. It is live in Perplexity's Search and Context APIs, with cutoffs up to 365 days back."
date: "2026-11-26T13:05:00.000Z"
updated: "2026-11-26T13:05:00.000Z"
category: tools-products
tags:
  - perplexity
  - search
  - ai-agents
  - apis
  - aravind-srinivas
author: AI Headline Hub
draft: false
image:
  src: /images/stories/perplexity-time-machine-search-api-snapshot-as-of-web-past-date-train-forecasting-agents.webp
  alt: "Empty AI safety lab desk at night with triple monitors showing abstract heatmaps, no people, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/perplexity-time-machine-search-api-snapshot-as-of-web-past-date-train-forecasting-agents.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Aravind Srinivas on X: We're building a time machine for the internet"
    url: https://x.com/AravSrinivas/status/2125707364053680383
    publisher: Aravind Srinivas on X
  - title: Time Machine (Search API docs)
    url: https://docs.perplexity.ai/docs/search/time-machine
    publisher: Perplexity
---

“We’re building a time machine for the internet,” Perplexity CEO Aravind Srinivas posted on X on Wednesday. “Perplexity Time Machine shows a model the web exactly as it was on any date you pick. This allows you to post-train agents that can be good at predicting the future.”

He added that it is “live today in our Search and Context APIs.”





## How it works

Perplexity’s [developer documentation](https://docs.perplexity.ai/docs/search/time-machine) says Time Machine sets a cutoff for a search through a snapshot_as_of setting on the Search API, and that developers can then read the same pages as they were at that time through the Context API. A few rules stand out:

- **Saved copies, not page dates:** the cutoff is compared with the time a copy was saved, not with a date printed on the page
- **Latest copy wins:** each result uses the latest saved copy at or before the cutoff
- **Limits:** the cutoff cannot be in the future and cannot be more than 365 days ago

## Why forecasting agents need it

Training an AI system to predict events has a basic problem: if the model can search today’s web, it can read the answer. A frozen snapshot lets developers ask an agent to forecast something as of a past date, then score it against what really happened, without the result leaking in. That is the use Srinivas highlighted.

The 365-day window keeps this a tool for recent history rather than a full web archive. Developers will also want to see how complete the saved copies are for smaller sites before relying on it for evaluation.
