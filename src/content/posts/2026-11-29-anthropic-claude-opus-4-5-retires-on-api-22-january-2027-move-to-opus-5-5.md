---
title: "Developers have until 22 January to leave Claude Opus 4.5, and here is where Anthropic says to go"
description: "Anthropic's model deprecations page says Claude Opus 4.5 retires on the Claude API on 22 January 2027, with claude-opus-5-5 as the recommended replacement. Developers were notified on 23 November."
date: "2026-11-29T14:10:00.000Z"
updated: "2026-11-29T14:10:00.000Z"
category: tools-products
tags:
  - anthropic
  - claude
  - opus-4-5
  - opus-5-5
  - deprecation
author: AI Headline Hub
draft: false
image:
  src: /images/stories/anthropic-claude-opus-4-5-retires-on-api-22-january-2027-move-to-opus-5-5.webp
  alt: "Modern glass tech campus building at sunset, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/anthropic-claude-opus-4-5-retires-on-api-22-january-2027-move-to-opus-5-5.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Madhu Gogineni on X: AI Updates 29 Nov 2026"
    url: https://x.com/madhugogineni97/status/2126911535964364996
    publisher: Madhu Gogineni on X
  - title: Model deprecations
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
    publisher: Anthropic
  - title: Claude Opus 5.5 migration guide
    url: https://platform.claude.com/docs/en/models/opus-5-5/migration-guide
    publisher: Anthropic
---

A short notice from an AI daily digest turns out to be a firm date for anyone still calling an older model. “Claude Opus 4.5 retires on the API on 22 Jan 2027, and Anthropic says to move to Opus 5.5 before then,” the AI Updates account run by [Madhu Gogineni](https://x.com/madhugogineni97/status/2126911535964364996) posted on X on Sunday.

## What Anthropic’s page says

Anthropic’s model deprecations page confirms the post. Its entry dated 23 November 2026 says that on that date Anthropic “notified developers using Claude Opus 4.5 of its upcoming retirement on the Claude API.” The table lists a retirement date of 22 January 2027 for the dated Opus 4.5 model ID, with `claude-opus-5-5` as the recommended replacement. The page says the retirement also covers `claude-opus-4-5`, the same model’s ID without a date.





So the digest was relaying a notice that is about a week old. The date is real and checkable, though, and the retirement is on the Claude API specifically: the page tells developers on other platforms to check which dates apply to them.

## What developers need to do

Anthropic points to a migration guide titled “Migrating from Claude Opus 4.5 or earlier” inside its Claude Opus 5.5 guide. The practical checklist is short:

- Search your code, config and prompts for `claude-opus-4-5` and the dated ID.
- Test your own prompts against `claude-opus-5-5` before the switch, since a new model can change outputs even when the call still works.
- Plan the change before January so a retired model ID does not turn into an outage.

After the retirement date, requests to the old ID are expected to fail, which is what a retirement means on the deprecations page. Anyone with a fixed prompt, evaluation or cost estimate built on Opus 4.5 should rerun them on the new model now rather than in the week it stops working.
