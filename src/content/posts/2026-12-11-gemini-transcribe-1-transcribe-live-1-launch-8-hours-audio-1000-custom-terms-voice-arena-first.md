---
title: "Google’s new speech models can transcribe an 8 hour recording in one request, and one of them tops a live leaderboard"
description: "Google's Logan Kilpatrick posted on X that Gemini Transcribe 1 and Gemini Transcribe Live 1 are launching. Google's blog says the batch model handles 8 hours of audio and both accept 1,000 custom terms."
date: "2026-12-11T13:02:00.000Z"
updated: "2026-12-11T13:02:00.000Z"
category: tools-products
tags:
  - google
  - gemini
  - speech-to-text
  - voice-agents
  - transcription
author: AI Headline Hub
draft: false
image:
  src: /images/stories/gemini-transcribe-1-transcribe-live-1-launch-8-hours-audio-1000-custom-terms-voice-arena-first.webp
  alt: "Desk with empty headset and abstract chat bubble graphics on a monitor, no people, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/gemini-transcribe-1-transcribe-live-1-launch-8-hours-audio-1000-custom-terms-voice-arena-first.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Logan Kilpatrick on X: Today we are launching Gemini Transcribe 1 and Gemini Transcribe Live 1"
    url: https://x.com/OfficialLoganK/status/2131076177406406705
    publisher: Logan Kilpatrick on X
  - title: "Sundar Pichai on X: Introducing Gemini Transcribe 1 and Gemini Transcribe Live 1"
    url: https://x.com/sundarpichai/status/2131077945620086944
    publisher: Sundar Pichai on X
  - title: "Gemini Transcribe 1: Higher accuracy AI speech to text"
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/
    publisher: Google
  - title: "Audio transcription, Gemini API"
    url: https://aistudio.google.com/docs/transcribe
    publisher: Google AI Studio
---

Google has split its speech to text work into two models for two very different jobs. [Logan Kilpatrick said on X](https://x.com/OfficialLoganK/status/2131076177406406705) that “today we are launching Gemini Transcribe 1 and Gemini Transcribe Live 1,” calling them “our new frontier speech-to-text models.” Sundar Pichai [described them](https://x.com/sundarpichai/status/2131077945620086944) as “built for real-time voice agents and long-form audio.”

## One model for streaming, one for the long stuff

Per Google’s [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/), Gemini Transcribe Live 1 is built for real time streaming, including cascaded voice agents and 8 kHz phone calls, with stronger handling of short, noisy replies and alphanumerics. It supports 88 languages. Gemini Transcribe 1 is the batch model. It takes recordings up to 8 hours long in a single request, supports 93 languages, and adds word level timestamps. Speaker labelling for up to 8 speakers applies to recordings under 15 minutes.





Both models accept up to 1,000 custom terms, which Google pitches at finance, legal and medical vocabulary. Its example is a pharmaceutical drug name spelled correctly or an account number captured in the right order. Google says the batch model also processes pre-recorded audio about 30 percent faster than Gemini 3.5 Transcribe.

## The benchmark claims

These are Google’s numbers, so read them that way. On the Voice Arena leaderboard, Google says Transcribe Live 1 ranks first for streaming on both word error rate and entity accuracy, and third for pre-recorded audio. On Artificial Analysis, it quotes a 2.6 percent streaming word error rate for Live 1, third overall, and 2.2 percent for Transcribe 1 in non streaming mode, down from 2.6 percent for the previous model.

Google also says 19 of 25 major languages tested on FLEURS came in under 5 percent error. Language detection is automatic, so a call center can route by language without asking the caller.

## Why developers should care

Most voice agents today stitch together a transcription model, a language model and a speech model. Transcription errors at the front of that chain, a misheard digit or a drug name, flow straight through the rest. Having a model tuned for noisy phone audio, with a custom vocabulary, targets the weakest link.

Both models are available now through Google AI Studio and the Gemini API. Independent leaderboards will tell us how much of the launch day ranking holds up once other labs respond.
