---
title: "DeepSeek Adds Image Search to Its Search API, at the Same Price as Text Search"
description: "DeepSeek's Search API now supports text-to-image and image-to-image search, including searches limited to a cropped region of an image, billed at $0.75 per 1,000 successful requests, the same as text search."
date: "2026-12-26T13:05:00.000Z"
updated: "2026-12-26T13:05:00.000Z"
category: tools-products
tags:
  - deepseek
  - search-api
  - image-search
  - developers
  - api-pricing
author: AI Headline Hub
draft: false
image:
  src: /images/stories/deepseek-search-api-image-search-text-to-image-region-crop-same-price.webp
  alt: Hands with a stylus on a drawing tablet showing abstract color swirls
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/deepseek-search-api-image-search-text-to-image-region-crop-same-price.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "xavier_zhouW on X: DeepSeek raw Search API now does image search"
    url: https://x.com/xavier_zhouW/status/2136775437674008625
    publisher: xavier_zhouW on X
  - title: Web Search guide
    url: https://api-docs.deepseek.com/guides/search/index.html
    publisher: DeepSeek API Docs
---

Developers using DeepSeek’s search service can now look for images, not just web pages, and the documentation prices the two kinds of search the same way.

[A post on X by xavier_zhouW](https://x.com/xavier_zhouW/status/2136775437674008625) on Saturday said “DeepSeek’s raw Search API now does image search (Dec 25): text-to-image and image-to-image, both at $0.75 per 1,000 successful calls.” The post said a query can use a URL or base64 image of up to 32 MiB, an optional text hint, and “a [0, 1] crop region to search just part of the image.”





## What the documentation shows

The [DeepSeek API docs search guide](https://api-docs.deepseek.com/guides/search/index.html) says the Search API “returns structured search results and supports text search and image search, powered by DeepSeek’s in-house search engine.” Image search comes in two types: text_to_image, which searches by text, and image_to_image, which searches by image.

For image queries, an image.region field sets the part of the query image to search, in relative coordinates from 0 to 1. “When set, only the cropped region is used for the search,” the guide says. That lets an application search for one object in a larger picture.

## Pricing and limits

The billing table lists “Search API (text and image search)” at $0.75 per 1,000 successful requests. A request is billable only when it returns HTTP 200 and a non-empty results array; failed requests, empty results, timeouts, and image searches that fail before the search, such as an unavailable or invalid query image, are not billed. The number of results requested does not change the per-request price.

The X post added several details: the same flat price covers 1 to 50 results, there is one 100 QPS cap per account across all keys, and hosted image links expire after 7 days. It also compared pricing with model-side web search from other providers; those comparisons are the poster’s.

## Why region search matters

Region search is aimed at agents and visual apps that need to match part of a screenshot or photo rather than the whole frame. Other posts on X described the update as coming 11 days after a DeepSeek computer-use upgrade.
