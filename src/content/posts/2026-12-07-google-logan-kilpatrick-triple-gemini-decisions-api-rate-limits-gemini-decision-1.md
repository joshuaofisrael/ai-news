---
title: "Developers hit a wall with Google’s new Gemini Decisions API, so Logan Kilpatrick says limits are tripling"
description: "Google's Logan Kilpatrick posted on X that he asked the team to triple all the rate limits. Other posters say it covers the Gemini Decisions API, after developers hit Tier 1 limits."
date: "2026-12-07T14:10:00.000Z"
updated: "2026-12-07T14:10:00.000Z"
category: tools-products
tags:
  - google
  - gemini
  - gemini-api
  - rate-limits
  - developers
author: AI Headline Hub
draft: false
image:
  src: /images/stories/google-logan-kilpatrick-triple-gemini-decisions-api-rate-limits-gemini-decision-1.webp
  alt: "Foggy hyperscale data center campus beside a river, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/google-logan-kilpatrick-triple-gemini-decisions-api-rate-limits-gemini-decision-1.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "Logan Kilpatrick on X: I asked the team to triple all the rate limits"
    url: https://x.com/OfficialLoganK/status/2129753628911308925
    publisher: Logan Kilpatrick on X
  - title: "alexmichael on X: Google is tripling the Gemini Decisions API rate limits"
    url: https://x.com/alexmichael/status/2129801552890388744
    publisher: alexmichael on X
  - title: "astropol0 on X: Logan tripling rate limits is for the Gemini Decisions API"
    url: https://x.com/astropol0/status/2129874050055131591
    publisher: astropol0 on X
  - title: "Decisions API, Gemini API"
    url: https://aistudio.google.com/docs/decisions-api
    publisher: Google AI Studio
  - title: "Gemini Decision 1, Gemini API"
    url: https://aistudio.google.com/docs/models/gemini-decision-1
    publisher: Google AI Studio
---

Sometimes product news arrives as a reply. Late Sunday, Google’s Logan Kilpatrick [answered two developers on X](https://x.com/OfficialLoganK/status/2129753628911308925): “I asked the team to triple all the rate limits, will be live tomorrow morning PST.”

## Which limits

The reply itself does not name a product. Other posters filled that in. alexmichael [posted](https://x.com/alexmichael/status/2129801552890388744): “Google is tripling the Gemini Decisions API rate limits.” astropol0 [added](https://x.com/astropol0/status/2129874050055131591) that the bump is for the Gemini Decisions API, “not general Gemini,” and that the context was “people hitting Tier 1 walls” as they moved decision tasks over.





Google’s developer docs have pages for both the [Decisions API](https://aistudio.google.com/docs/decisions-api) and the [Gemini Decision 1 model](https://aistudio.google.com/docs/models/gemini-decision-1), so the product is real and public. We could not read the current limit tables on those pages, so we cannot confirm the new numbers.

## What the Decisions API is for

According to the astropol0 post, the Decisions API “scores up to 1,000 questions in one pass, zero output tokens, $0.10/1M input.” In plain terms, it is built for yes or no and scoring style questions at scale, like routing tickets or flagging content, rather than writing long answers. That makes rate limits more important than usual: the whole point is to send lots of requests quickly.

Treat the pricing and the 1,000 question figure as the poster’s description until you check Google’s docs yourself.

## What to do

If you were blocked at Tier 1 last week, try again today and check the limits shown in AI Studio for your project. The change was promised for Monday morning Pacific time, so it may not appear for everyone at once.
