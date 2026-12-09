---
title: "AI firms back one robots.txt opt-out for AI training"
description: "OpenAI, Google, Microsoft and Anthropic say they will honour a shared robots.txt policy token so sites can set AI-training preferences once."
date: 2026-10-31T08:30:00.000Z
updated: "2026-12-09T16:00:00.000Z"
category: policy-regulation
tags:
  - publishers
  - web-standards
  - training-data
  - openai
  - google
author: AI Headline Hub
draft: false
image:
  src: /images/stories/ai-training-policy-token-robots-txt.webp
  alt: A rack-mounted server in a dim data centre with blue status lights and a blank paper note taped to its front, with no people, logos, or readable text.
  caption: "The rack-mounted server with blue lights and a blank paper note is an illustration, not a photograph of a robots.txt file or this opt-out."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/ai-training-policy-token-robots-txt.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ""
sources:
  - title: "Making it easier for websites to express AI training preferences"
    url: https://openai.com/index/helping-websites-express-ai-training-preferences
    publisher: OpenAI
  - title: "Supporting a shared AI training control for websites"
    url: https://developers.google.com/search/blog/2026/10/ai-training-control
    publisher: Google Search Central Blog
  - title: "The biggest names in AI are backing a new way to opt out of scraping"
    url: https://www.theverge.com/tech/1023763/openai-google-microsoft-ai-scraping-standard-opt-out
    publisher: The Verge
  - title: "AI Preferences (aipref) working group"
    url: https://datatracker.ietf.org/wg/aipref/about/
    publisher: IETF
---

Website owners may soon be able to opt out of AI training at several companies with a single line in robots.txt. On October 30, 2026, [OpenAI](https://openai.com/index/helping-websites-express-ai-training-preferences) and [Google](https://developers.google.com/search/blog/2026/10/ai-training-control) each said they will honour a shared "policy token" for AI-training preferences, based on work in the IETF's [AI Preferences working group](https://datatracker.ietf.org/wg/aipref/about/). [The Verge reports](https://www.theverge.com/tech/1023763/openai-google-microsoft-ai-scraping-standard-opt-out) that Microsoft and Anthropic are backing it too.

## What changes for site owners

Today, a site that wants to keep its pages out of AI training has to name each company's crawler separately in robots.txt. The shared token is meant to replace that list with one broad signal that every participating provider reads. Google says that when a site uses the token to opt out of training, and does not mention Google-Extended separately, it plans to treat that as if the site had blocked Google-Extended, its own AI-training control since 2023.

Both companies say their existing controls stay in place. OpenAI says the new signal "will not replace" its current crawler rules, and Google says company-specific instructions will keep working alongside the shared one, so a site can opt out broadly and still make exceptions for individual providers.

{% figure "/images/inline/ai-training-policy-token-robots-txt-1.webp", "A half-open wooden gate on a gravel path leading toward a dim server building at dusk, representing an opt-out control.", "" %}

## When it takes effect

The timing differs by company. OpenAI says it aims to implement the signal "in the coming months". Google says it aims to support it, along with other providers, in 2027. According to The Verge, Anthropic has already adopted the signal, Microsoft plans to support it next year, and the proposal came from an Anthropic standards lead within the IETF process. The Verge also reports that Meta voiced support without saying whether it will honour the token.

Google notes that the proposal is a draft and that the IETF group is still working on the rest of its vocabulary. It also says the approach is consistent with the EU's code of practice for general-purpose AI providers, which treats robots.txt as a main way for publishers to state machine-readable preferences.

## Why it matters (analysis)

For small publishers, one shared switch is simpler than tracking a growing list of crawler names. It is still voluntary: the token only binds providers that choose to honour it, and none of the announcements describe enforcement. Search visibility is a separate question: The Verge reports that Microsoft says sites will still appear in Bing results whatever their training preference. More on [policy and regulation](/category/policy-regulation/).

## One signal, several calendars

A site owner can treat the shared policy token as a simpler line in robots.txt, and still has to read each company's calendar.

Today the opt-out means naming crawlers one by one. [OpenAI](https://openai.com/index/helping-websites-express-ai-training-preferences) and [Google](https://developers.google.com/search/blog/2026/10/ai-training-control) say they'll honour a shared token from the IETF [AI Preferences working group](https://datatracker.ietf.org/wg/aipref/about/). [The Verge](https://www.theverge.com/tech/1023763/openai-google-microsoft-ai-scraping-standard-opt-out) adds Microsoft and Anthropic to the list of backers. Google's specific rule is easy to miss: if you opt out of training with the token and don't mention Google-Extended separately, Google plans to treat that as a block on Google-Extended, its own control since 2023.

The old controls don't vanish. OpenAI says the new signal won't replace its crawler rules. Google says company-specific instructions keep working, so a broad opt-out can still carve out a provider. If you want one company in and the others out, you still write the exception.

The dates don't match. OpenAI aims at the coming months. Google aims at 2027, with other providers. The Verge says Anthropic has already adopted the signal, Microsoft plans support next year, and the proposal came from an Anthropic standards lead inside the IETF process. Meta voiced support without saying it will honour the token. "Everyone agreed, so it works now" is wider than that list.

Google calls the proposal a draft and says the group is still working on the rest of the vocabulary. It also says the approach fits the EU code of practice for general-purpose AI providers, which treats robots.txt as a main machine-readable preference. None of the announcements describe enforcement. Search is a separate question: The Verge reports that Microsoft says sites still appear in Bing whatever their training preference. For a small publisher the gain is one switch instead of a growing crawler list. The token binds the providers that choose to read it. More of this beat is under [AI policy](/topics/ai-policy/).
