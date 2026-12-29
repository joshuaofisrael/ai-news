---
title: "Google’s new Gemini Titanium found over 100 zero days in 48 hours, and you probably can’t use it"
description: "Gemini Titanium is Google DeepMind's frontier cyber defense model, open only to vetted Fairwind Beacon partners at $6 and $30 per million tokens. Google says it found 140 unknown Chromium bugs."
date: "2026-12-17T14:32:00.000Z"
updated: "2026-12-17T14:32:00.000Z"
category: models-research
tags:
  - google-deepmind
  - gemini-titanium
  - cybersecurity
  - fairwind
  - zero-days
author: AI Headline Hub
draft: false
image:
  src: /images/stories/gemini-titanium-cyber-model-fairwind-beacon-140-chromium-vulnerabilities-100-zero-days-48-hours-6-30-dollars.webp
  alt: "Colourful network patch cables plugged into a switch, macro, no people, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/gemini-titanium-cyber-model-fairwind-beacon-140-chromium-vulnerabilities-100-zero-days-48-hours-6-30-dollars.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Google DeepMind on X: Gemini Titanium is our frontier cybersecurity model built to outpace automated attacks"
    url: https://x.com/GoogleDeepMind/status/2133231054593167371
    publisher: Google DeepMind on X
  - title: "Logan Kilpatrick on X: Today we are announcing our new frontier cyber defense mode, Gemini Titanium"
    url: https://x.com/OfficialLoganK/status/2133236655821869218
    publisher: Logan Kilpatrick on X
  - title: Advancing frontier cyber defense with Gemini Titanium
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
    publisher: Google
  - title: "Gemini Titanium is Google's new frontier cybersecurity model"
    url: https://9to5google.com/2026/12/16/gemini-titanium/
    publisher: 9to5Google
---

Google now has a cyber model it won’t put in the Gemini app.

[Google DeepMind posted on X](https://x.com/GoogleDeepMind/status/2133231054593167371) that “Gemini Titanium is our frontier cybersecurity model built to outpace automated attacks,” citing results on CWE-Bench v2 for patching and WebExploitBench v1.2 for penetration testing.

## The claim that’ll get attention

Google’s [announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) says it shared Titanium “for 48 hours with five leading cyber researchers and research groups.” The result: “What was going to be a routine testing session resulted in them discovering and reporting more than 100 zero-days on critical systems across the internet.” Google says all of them are going through responsible disclosure.





Inside Google, the Chrome team ran it through CodeMender on Chromium’s C++ codebase. Google says Titanium “discovered 5x more verified vulnerabilities than competing models in its class,” and [9to5Google](https://9to5google.com/2026/12/16/gemini-titanium/) quotes the post putting that at 140 previously unknown vulnerabilities.

The benchmark headline is 92.2% pass@1 on SEC-bench Pro. On penetration testing, Google reports a 14.6 percentage point uplift over Gemini 4 Neon.

## Who actually gets it

Not you, most likely. Titanium sits in a new tier called Fairwind Beacon, which Google describes as “a dedicated, more tightly governed tier requiring additional vetting.” [Logan Kilpatrick posted](https://x.com/OfficialLoganK/status/2133236655821869218) that Google is making it available to cyber defenders through that program.

Named Beacon partners include CrowdStrike, Palo Alto Networks, SentinelOne, Fortinet, Zscaler and Snowflake. 9to5Google lists the price at $6 per million input tokens and $30 per million output tokens, and says there are no plans right now to make it a mainstream Gemini model.

## The safety pitch

Google says protections against chemical, biological, radiological and nuclear threats stay on, while “cyber-misuse controls are configurable for authorized security testing” inside Beacon. On Gray Swan’s harder prompt injection benchmark, it claims a 0.3% attack success rate at 15 attempts, versus 2.3% for Neon.

For defenders who do get access, the interesting question is whether a gated model stays ahead of attackers using open ones. Google’s betting the vetting is worth the friction.
