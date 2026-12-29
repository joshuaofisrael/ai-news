---
title: "OpenAI Says Its Model Cracked the Rank Half of Birch and Swinnerton-Dyer, and a Millennium Prize Is Still Out of Reach"
description: "Sam Altman shared an OpenAI paper claiming a proof of the rank half of Birch and Swinnerton-Dyer, while Noam Brown said the Clay prize stays unclaimed."
date: "2026-12-21T14:00:00.000Z"
updated: "2026-12-21T14:00:00.000Z"
category: models-research
tags:
  - openai
  - mathematics
  - millennium-prize
  - sam-altman
  - lean
author: AI Headline Hub
draft: false
image:
  src: /images/stories/openai-birch-swinnerton-dyer-rank-conjecture-claim-noam-brown-millennium-problems.webp
  alt: Dark lecture hall with a projected network diagram and silhouettes
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/openai-birch-swinnerton-dyer-rank-conjecture-claim-noam-brown-millennium-problems.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Sam Altman on X: The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q"
    url: https://x.com/sama/status/2134459705598894566
    publisher: Sam Altman on X
  - title: "Noam Brown on X: LLMs have now solved 3 millennium prize problems in ~3 months"
    url: https://x.com/polynoamial/status/2134533624510709928
    publisher: Noam Brown on X
  - title: OpenAI just solved another million-dollar math problem
    url: https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/
    publisher: Scientific American
  - title: OpenAI posts a model-written proof of the Birch and Swinnerton-Dyer rank conjecture
    url: https://growthengineer.ai/news/openai-posts-model-written-proof-of-birch-swinnerton-dyer-rank-conjecture
    publisher: GrowthEngineer.ai
  - title: "OpenAI BSD Conjecture Claim: What Is Proved and What Is Not"
    url: https://ltcconline.net/openai-bsd-conjecture-claim/
    publisher: LTCC Online
  - title: OpenAI math repository history
    url: https://github.com/openai/math/blob/main/history.md
    publisher: OpenAI on GitHub
---

OpenAI’s math push reached one of the most famous unsolved problems in number theory over the weekend. [Sam Altman posted on X](https://x.com/sama/status/2134459705598894566) on Saturday evening with a single line, “The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q,” followed by a link to the paper. Hours later, OpenAI researcher [Noam Brown wrote](https://x.com/polynoamial/status/2134533624510709928) that “years of steady LLM progress led to a sudden phase transition when performance finally surpassed top humans,” adding that “LLMs have now solved 3 millennium prize problems in ~3 months.”

## What OpenAI actually posted

OpenAI added four manuscripts dated December 19 to its public openai/math repository on GitHub. The lead paper claims that for every elliptic curve over the rational numbers, the rank equals the order of vanishing of its L-function at 1. That’s the rank part of Birch and Swinnerton-Dyer, one of the seven Millennium Prize Problems set by the Clay Mathematics Institute.





The scope matters. OpenAI’s own [history file](https://github.com/openai/math/blob/main/history.md) says the rank result “leaves the leading coefficient undetermined in general,” which is the other half of the full conjecture. The other three manuscripts claim finiteness of Tate-Shafarevich groups, a Riemann hypothesis for elliptic curves and their symmetric powers, and a case of the Tate conjecture. The repository describes its contents as produced by an unnamed internal model and says they’re best read as raw research data rather than polished papers, [GrowthEngineer.ai](https://growthengineer.ai/news/openai-posts-model-written-proof-of-birch-swinnerton-dyer-rank-conjecture) reported.

## The Lean check

Unlike some earlier releases, this one came with a formalization in Lean, the proof assistant mathematicians use to check logic mechanically. MIT mathematician Andrew Sutherland independently confirmed the Lean proof, finishing close to 1 AM Eastern on Sunday, according to [Scientific American](https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/). His report says all 48 checks passed.

A machine check confirms the formal proof is valid for the formal statement. It doesn’t settle whether that statement matches the conjecture as mathematicians understand it, and no independent expert has yet published a review of the written argument, which runs to roughly 900 pages.

## Is it a Millennium Prize win?

Not yet, and maybe not in the way Brown’s phrasing suggests. Clay’s rules call for publication in a qualifying outlet and general acceptance by the mathematical community, with a waiting period of at least two years, and the problem is still listed as unsolved. Scientific American takes a more generous view, saying the result resolves the Clay problem as written because Clay’s description centers on the rank statement, and that only two of the seven problems now remain fully intact.

Either way, the pace is striking. Brown argues the same steady climb followed by a sudden jump is showing up in robotics, biology and AI research itself. For mathematicians, the next months will be spent reading the argument line by line.
