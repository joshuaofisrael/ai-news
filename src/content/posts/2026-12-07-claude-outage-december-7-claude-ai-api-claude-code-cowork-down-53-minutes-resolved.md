---
title: "Claude went down overnight for almost an hour, and every Anthropic app turned red at once"
description: "Users posted on X that claude.ai, the Claude API, Claude Code and Cowork went down early Monday. Anthropic's status page says impact ran 07:16 to 08:09 UTC, about 53 minutes."
date: "2026-12-07T14:05:00.000Z"
updated: "2026-12-07T14:05:00.000Z"
category: tools-products
tags:
  - anthropic
  - claude
  - outage
  - claude-code
  - ai-reliability
author: AI Headline Hub
draft: false
image:
  src: /images/stories/claude-outage-december-7-claude-ai-api-claude-code-cowork-down-53-minutes-resolved.webp
  alt: "Engineer seen from behind inspecting server racks with a flashlight, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/claude-outage-december-7-claude-ai-api-claude-code-cowork-down-53-minutes-resolved.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "TekonBurns on X: Claude is in a live Major Outage right now"
    url: https://x.com/TekonBurns/status/2129843887988761088
    publisher: TekonBurns on X
  - title: "memo_GG7 on X: Claude outage, Anthropic identifies the cause"
    url: https://x.com/memo_GG7/status/2129854867980108210
    publisher: memo_GG7 on X
  - title: Elevated errors on multiple Claude models
    url: https://status.claude.com/incidents/ghh37vs48662
    publisher: Claude Status
---

If Claude stopped answering you late Sunday night or very early Monday, it was not your connection. TekonBurns [posted on X](https://x.com/TekonBurns/status/2129843887988761088) during the incident: “Claude is in a live Major Outage right now.” The post said Anthropic’s consumer app, API, Claude Code and Claude Cowork all went red at once, while Claude endpoints on AWS, Google Cloud and Microsoft Foundry stayed green.

## The official timeline

Anthropic’s [status page](https://status.claude.com/incidents/ghh37vs48662) shows how it played out, in UTC:





- 07:30: “We are currently investigating this issue.”
- 08:03: Anthropic said it had “identified the cause of elevated errors on requests to multiple Claude models, most models have recovered.”
- 08:21: marked resolved.

The final update says impact ran “from 23:16 PT on December 6 / 07:16 UTC on December 7 to 00:09 PT / 08:09 UTC on December 7.” That is about 53 minutes, or 2:16 AM to 3:09 AM Eastern. It lists [claude.ai](http://claude.ai), the Claude API, Claude Code and Claude Cowork as affected.

## What we do not know

Anthropic has not said what the cause was, only that it found it. The status page does not say how many requests failed. Another post, from [memo_GG7](https://x.com/memo_GG7/status/2129854867980108210), noted that while most models recovered, disruption continued for a while on the main products, which matches the gap between the 08:03 and 08:21 updates.

## Why it matters

More teams now run Claude Code and agent workflows through the night, so an outage at 2 AM Eastern is not as quiet as it used to be. It hit evening users on the US West Coast and the working morning in Europe and Asia.

The cloud detail is the useful one for developers. If the posted observation is right, teams that reach Claude through a cloud provider were not hit the same way as those using Anthropic directly. That is an argument for having a fallback route.
