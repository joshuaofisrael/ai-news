---
title: "OpenAI says its model wrote its own software to read raw microscope data, and it matched experts on easier proteins"
description: "OpenAI posted on X that GPT-6.2 Astra turned raw cryo-EM images into a 3D protein map in hours. OpenAI's post and the new CryoAnalysisBench show where it matched experts and where it failed."
date: "2026-12-11T13:04:00.000Z"
updated: "2026-12-11T13:04:00.000Z"
category: models-research
tags:
  - openai
  - gpt-6-2-astra
  - cryo-em
  - science
  - benchmarks
author: AI Headline Hub
draft: false
image:
  src: /images/stories/openai-gpt-6-2-astra-cryo-em-cryoanalysisbench-100-tasks-ligo-biosciences-80-percent-backbone.webp
  alt: "Gloved hands reviewing a highlighted brain scan on a tablet, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/openai-gpt-6-2-astra-cryo-em-cryoanalysisbench-100-tasks-ligo-biosciences-80-percent-backbone.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "OpenAI on X: GPT-6.2 Astra wrote its own software to analyze raw cryo-electron microscopy images"
    url: https://x.com/OpenAI/status/2131129311134650805
    publisher: OpenAI on X
  - title: Reconstructing molecular structures with AI
    url: https://openai.com/index/reconstructing-molecular-structures-with-ai/
    publisher: OpenAI
  - title: CryoAnalysisBench
    url: https://papers.ligo.bio/cryoanalysisbench
    publisher: Ligo Biosciences
---

Cryo-electron microscopy produces terabytes of noisy images, and turning them into a 3D molecular map normally takes specialists weeks of judgment calls. [OpenAI said on X](https://x.com/OpenAI/status/2131129311134650805) that its GPT-6.2 Astra model “wrote its own software to analyze raw cryo-electron microscopy images into a 3D map of a protein in hours, an analysis that usually takes weeks.”

That’s a big claim, so here’s what OpenAI’s [write up](https://openai.com/index/reconstructing-molecular-structures-with-ai/) actually shows, and what it admits.

## The benchmark and who built it

OpenAI created CryoAnalysisBench with Ligo Biosciences. It has 100 tasks: 50 on map reconstruction, 30 on building an atomic model from a density map, 10 covering the full path from raw microscope movies to a model, and 10 on improving local resolution. Complexes range from 40 kDa to 3.4 MDa, plus an entire adenovirus particle. Agents ran in an isolated container with no internet access, and their results were graded against expert structures.





Because OpenAI and its partner designed the test, it’s their benchmark and their results. The [paper](https://papers.ligo.bio/cryoanalysisbench) lists authors from both Ligo and OpenAI.

## What Astra scored

On three standard specimens, Astra’s resolutions landed within 0.1 angstrom of the published ones: 1.50 for apoferritin, 1.76 for beta galactosidase and 2.03 for the 20S proteasome. It also hit 3.17 on the 150 kDa influenza hemagglutinin trimer and 3.09 on a 110 kDa nitrite reductase. In model building, its backbone closely matched the deposited structure in more than 80 percent of complexes.

Notably, it did this without RELION or Coot, the standard cryo-EM tools. It wrote GPU accelerated motion correction, classification and refinement itself. On map reconstruction it took about half as long on average when it had no specialist tools available.

## Where it stumbled

OpenAI says that in some less successful runs, Astra “made early decisions that hurt its performance throughout the rest of the analysis.” It also concedes the model has mainly shown expert level performance on easier complexes. That’s a meaningful limit. Easy specimens like apoferritin are what labs use to test their microscopes, not the messy new samples where an answer is needed.

Still, the direction is clear. If an agent can write its own analysis pipeline and reach expert resolution in a few hours on standard targets, the bottleneck shifts from computing time to checking the work. Independent groups will need to run it on their own data before anyone calls this routine.
