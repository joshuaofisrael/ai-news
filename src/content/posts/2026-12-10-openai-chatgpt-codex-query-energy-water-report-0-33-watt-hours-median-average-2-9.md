---
title: OpenAI finally measured what a ChatGPT answer costs in power and water. The average is the surprise
description: "OpenAI posted on X that it published a report on the energy and water behind ChatGPT and Codex queries. The median query used 0.33 watt hours, but the average was 2.9, because a few heavy jobs drag the mean up."
date: "2026-12-10T14:00:00.000Z"
updated: "2026-12-10T14:00:00.000Z"
category: industry-business
tags:
  - openai
  - chatgpt
  - codex
  - energy
  - data-centers
author: AI Headline Hub
draft: false
image:
  src: /images/stories/openai-chatgpt-codex-query-energy-water-report-0-33-watt-hours-median-average-2-9.webp
  alt: "Data center building venting steam in a snowy forest, no people, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/openai-chatgpt-codex-query-energy-water-report-0-33-watt-hours-median-average-2-9.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "OpenAI on X: we've published a full technical report on the energy, water, and greenhouse gas emissions used to answer a typical ChatGPT or Codex query"
    url: https://x.com/OpenAI/status/2130769873542205743
    publisher: OpenAI on X
  - title: "How much water and electricity does AI use?"
    url: https://openai.com/index/how-much-water-and-electricity-does-ai-use/
    publisher: OpenAI
---

For years the numbers floating around for AI’s water and power use have ranged from scary to suspiciously tiny. OpenAI has now put its own figures on the table. The company [posted on X](https://x.com/OpenAI/status/2130769873542205743) on Wednesday that it “studied it” and published “a full technical report on the energy, water, and greenhouse gas emissions used to answer a typical ChatGPT or Codex query.”

The [report](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) uses real requests from July 2026 and records from the data centers that served them. OpenAI says it believes this is the first industry study to count both the water used at data centers and the water consumed to generate the electricity.

## Three numbers, not one

Instead of a single per query figure, OpenAI reports the median, the average and the 90th percentile. That choice tells you a lot.





Per query
Median
Average
90th percentile

Electricity
0.33 Wh
2.9 Wh
2.7 Wh

Water at the data center
0.002 ml
0.97 ml
1.0 ml

Water to make the electricity (U.S. sites)
0.91 ml
11 ml
11 ml

Emissions (U.S. sites)
0.15 g CO2e
1.5 g
1.5 g

Notice that the average electricity figure is higher than the 90th percentile. OpenAI’s explanation is that a small number of long, demanding jobs, its example is asking Codex to select a drug candidate from lab data, burn far more power than everyday questions and pull the mean above almost everything else. So the honest answer to how much one ChatGPT query costs is that it depends enormously on what you ask. A recipe question and an hours long coding job aren’t the same thing.

The company also translates the figures. One minute of a microwave equals about 51 median queries. A 60 liter shower equals 30 million median queries in data center water, but only 60,000 at the 90th percentile.

## What the study leaves out

OpenAI is fairly upfront about the gaps, and they’re big ones. The sample covers just over a quarter of its inference capacity. Grid water and emissions are U.S. only. It’s a single month. And the headline numbers exclude training, API traffic, building data centers and making chips. On training, the report says pretraining for one recent flagship model works out to about 2.43 watt hours per query so far. That’s nearly as much as the average query itself, and it isn’t in the table above.

There’s also a trend line worth noting. From March to July, average electricity per query fell 27 percent and average data center water fell 49 percent, which OpenAI credits mostly to software improvements. Total use can still climb as more people use the products, and the company says so.

For anyone living near a data center, the report doesn’t answer the local question. OpenAI says it rents much of its capacity, so it doesn’t have site level data, though it promises custom water plans and public reporting for future data centers it owns.
