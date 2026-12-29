---
title: "Google DeepMind has put roughly 28,000 research papers into a proof checker, and the claim is bigger than OpenAI’s"
description: "Chubby (kimmonismus) posted on X that Google DeepMind released nearly 28,000 papers translated into Lean by AI, with a library called PaperLib. The counts are the poster's figures."
date: "2026-12-06T14:05:00.000Z"
updated: "2026-12-06T14:05:00.000Z"
category: models-research
tags:
  - google-deepmind
  - lean
  - mathematics
  - formal-verification
  - ai-research
author: AI Headline Hub
draft: false
image:
  src: /images/stories/deepmind-paperlib-28000-papers-lean-formalized-ai-claim-5400-from-2026-722-openai-october.webp
  alt: "Researchers seen from behind at a whiteboard of abstract diagrams, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/deepmind-paperlib-28000-papers-lean-formalized-ai-claim-5400-from-2026-722-openai-october.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Chubby (kimmonismus) on X: Google DeepMind just dumped nearly 28,000 research papers on GitHub, translated into Lean"
    url: https://x.com/kimmonismus/status/2129295216393998787
    publisher: kimmonismus on X
  - title: "LuminaBench on X: Google DeepMind is now auditing published human maths papers with AI"
    url: https://x.com/LuminaBench/status/2129244341763785093
    publisher: LuminaBench on X
  - title: google-deepmind/formal-papers (PaperLib)
    url: https://github.com/google-deepmind/formal-papers
    publisher: Google DeepMind
---

A pile of math papers is now sitting in a form a computer can check. [Chubby, who posts as kimmonismus](https://x.com/kimmonismus/status/2129295216393998787), wrote on X that “Google DeepMind just dumped nearly 28,000 research papers on GitHub, translated into Lean. All of it done by AI.”

## What the post claims

The post says the papers go back to 2008, and that more than 5,400 are from 2026 alone. It compares that with OpenAI’s October release, which it says had 722 papers, “and less than half came with Lean code.”





The key piece is a shared library called PaperLib. The poster explains that Mathlib covers only a small slice of research math, so anyone formalizing a new paper first has to rebuild the theory it rests on. In the post’s words, Google “did that groundwork for 28,000 papers and put it into one shared library.” The idea is that the next time a human or an AI wants to verify a result, the math it builds on is probably already there.

## What the repository shows

[DeepMind’s formal-papers repository](https://github.com/google-deepmind/formal-papers) describes PaperLib as a Lean 4 library of reusable definitions and theorems built on Mathlib and related libraries, with formalizations of individual papers kept in separate repositories by year. That confirms the project exists and how it is organized. This site could not independently confirm the 28,000 and 5,400 counts, so they stay attributed to the poster.

## A bolder claim, still unchecked

A second account, [LuminaBench](https://x.com/LuminaBench/status/2129244341763785093), went further and said DeepMind is “now auditing published human maths papers with AI” and “catching mistakes,” with an explicit counterexample written when a proof breaks. That is a claim from one post. Nothing reviewed for this article shows which papers, if any, were found to be wrong, so treat it with caution.

## Why Lean matters

Lean is a proof assistant. If a paper is translated into Lean and the checker accepts it, the logic holds step by step. The hard part has been the translation, which takes experts a long time. If AI can do it at scale, verification becomes cheaper.

## What to watch

Independent counts of what is in the repositories, any errors found in published papers, and whether mathematicians start building on PaperLib.
