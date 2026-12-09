---
title: DeepMind's AlphaProof Code formally verifies the Signal protocol's code
description: Google DeepMind says its AlphaProof Code agents proved key security properties of Signal's cryptographic implementation in four weeks, a first at this depth.
date: '2026-11-11T14:45:00.000Z'
updated: "2026-12-09T16:00:00.000Z"
category: models-research
tags:
  - google-deepmind
  - alphaproof
  - signal
  - formal-verification
author: AI Headline Hub
draft: false
image:
  src: /images/stories/alphaproof-code-verifies-signal-protocol.webp
  alt: Glowing purple and cyan fiber-optic strands in close-up, no logos or text
  caption: "The glowing purple and cyan fiber-optic strands are an illustration, not a photograph of the Signal verification work."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/alphaproof-code-verifies-signal-protocol.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: 'Introducing AlphaProof Code: a breakthrough in verifying complex software at depth'
    url: https://deepmind.google/blog/introducing-alphaproof-code/
    publisher: Google DeepMind
  - title: Google DeepMind on X
    url: https://x.com/GoogleDeepMind/status/2120484246401777737
    publisher: X
---

Google DeepMind said on 10 November that researchers used a new agentic framework, AlphaProof Code, to mathematically prove key security properties of the actual code behind the Signal protocol, the cryptography that protects conversations in apps such as Signal and Google Messages.

In a post on X the following morning, the lab wrote: "For the first time, AI has mathematically proven @signalapp’s protocol is secure down to the code level. Using our breakthrough AlphaProof Code framework, we verified the messaging app’s cryptographic system - which protects billions of private messages every day."

The [DeepMind blog](https://deepmind.google/blog/introducing-alphaproof-code/), by Pushmeet Kohli and Swarat Chaudhuri, goes further than the post. It says the work is the first time AI has been used to formally verify a widely deployed cryptographic protocol at this depth, and also "the first time the implementation of a widely deployed protocol like this has been formally verified by any method, with or without AI."

Formal verification means proving, in mathematics, that code meets stated properties, rather than relying only on tests or review. DeepMind says most protocol verification has historically stopped at the design level. AlphaProof Code aimed at the compiled implementation, including properties such as keeping messages protected before and after a device is temporarily compromised.

The framework splits the work the way a research team might. Human experts worked with models to translate Signal's security goals into formal specifications, and experts reviewed every specification. Agents powered by Gemini Carbon then produced the proofs, generating more than six million lines of Lean, a language used to check mathematical proofs about programs. The agents flagged about one percent of the codebase for a second human look; Lean automatically checked the rest, DeepMind says.

The lab says the verification took four weeks, "a task that historically takes expert teams years." To test whether the system can distinguish correct code from buggy code, researchers reintroduced two real, previously fixed bugs into an isolated version of Signal's code. In both cases, DeepMind says, the system produced a machine-checked proof that the buggy version was insecure.

Ehren Kret, Signal's chief technology officer, is quoted in the DeepMind post: "While prior formal verification focused on smaller portions of the code, Google DeepMind's approach enables significant expansion. Using AI agents to translate live code into valid Lean theorems is a major breakthrough. As AI-driven security threats grow, rigorously verifying the Signal protocol implementation gives us even greater confidence in our code's privacy guarantees."

DeepMind says it is open-sourcing the formal verification artifacts and a technical paper. The blog presents the result as groundwork for verifying other critical software, and mentions pairing the techniques with automated defense agents such as CodeMender. Those are stated research aims, not independent tests of other systems.

The announcement landed the same week Google made [Gemini 4 Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) widely available. That product post also describes AlphaProof Code as a Carbon-assisted formal verification project on Signal's protocol.

## What was proved, and what wasn't re-run here

Google DeepMind's [blog](https://deepmind.google/blog/introducing-alphaproof-code/) by Pushmeet Kohli and Swarat Chaudhuri, and the lab's post on X, are the account. AlphaProof Code was used to prove key security properties of the code behind the Signal protocol, the cryptography in apps such as Signal and Google Messages. The X line says this is the first time AI has mathematically proved Signal's protocol secure down to the code, and that the system protects billions of private messages every day. The blog goes further: first formal verification of a widely deployed cryptographic protocol at this depth with AI, and first formal verification of an implementation like this by any method.

Formal verification here means a mathematical proof that code meets stated properties, not only tests or review. DeepMind says most protocol work has stopped at the design. This effort aimed at the compiled implementation, including protection of messages before and after a device is temporarily compromised. Humans and models translated Signal's goals into specifications, and experts reviewed every specification. Agents using Gemini Carbon produced the proofs, more than six million lines of Lean. About one percent of the codebase was flagged for a second human look. Lean checked the rest, DeepMind says. The lab says the work took four weeks, against a history of expert teams taking years.

The bug check is the clearest limit test in the post. Two real, previously fixed bugs were put back into an isolated copy. In both cases DeepMind says the system produced a machine-checked proof that the buggy version was insecure. Ehren Kret's quote welcomes the expansion past smaller portions of the code and ties it to confidence in privacy guarantees as AI-driven threats grow. DeepMind says it is open-sourcing the artifacts and a technical paper, and it mentions pairing the techniques with defense agents such as CodeMender. Those are stated aims, not independent tests of other systems. The Carbon product post from the same week also describes this as a Carbon-assisted project. The lab's shelf is [Google DeepMind](/topics/google-deepmind/).
