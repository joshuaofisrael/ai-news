---
title: Tencent’s new 3D model can now build assets with 2 million faces and 8K textures
description: "Tencent has released Hy3D 3.6, raising the maximum face count from 1.5 million to 2 million and texture resolution from 4K to 8K. It is available through Tencent Cloud's TokenHub API."
date: "2026-11-27T13:05:00.000Z"
updated: "2026-11-27T13:05:00.000Z"
category: tools-products
tags:
  - tencent
  - 3d-generation
  - hunyuan
  - generative-ai
  - game-development
author: AI Headline Hub
draft: false
image:
  src: /images/stories/tencent-hy3d-3-6-2-million-faces-8k-pbr-textures-3d-generation-model.webp
  alt: "Person seen from behind viewing abstract generated art on a laptop in a library, no logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/tencent-hy3d-3-6-2-million-faces-8k-pbr-textures-3d-generation-model.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "智东西 China AI News on X: Tencent just released Hy3D 3.6, its latest 3D generation model"
    url: https://x.com/Chinazhidx/status/2126162494947537313
    publisher: 智东西 China AI News on X
  - title: 腾讯混元3D 升级 3.6：面数 200 万、8K 贴图，新功能一文看懂
    url: https://cloud.tencent.com/developer/article/2795594
    publisher: Tencent Cloud Developer Community
  - title: 腾讯混元发布Hy3D 3.6，支持200万面与8K PBR贴图
    url: https://www.tmtpost.com/nictation/8220060.html
    publisher: TMTPost
---

“Tencent just released Hy3D 3.6, its latest 3D generation model,” China AI News (智东西) posted on X. “Up to 2M polygons. 8K PBR textures.”

## What changed

A Tencent Cloud [developer community post](https://cloud.tencent.com/developer/article/2795594) lays out the upgrade from version 3.1:





- **Maximum face count:** up from 1.5 million to 2 million (settable from 1,000 up to 2 million)
- **Texture resolution:** up from 4K to 8K, with 2K, 4K and 8K options
- **Output:** watertight meshes with optional PBR (physically based rendering) materials

[TMTPost](https://www.tmtpost.com/nictation/8220060.html) carried the same headline figures: 2 million faces and 8K PBR textures.

The developer post also says Hy3D 3.6 improves geometry, structure, local detail such as faces and clothing folds, and how textures fit the shape.

## How it is built

The X post draws a contrast with general-purpose chatbots. “Unlike general-purpose LLMs that generate 3D models by writing code, Hy3D 3.6 learns geometry, texture, and material distributions directly from 3D assets during training,” China AI News wrote. The post says it is “Built for production-ready 3D assets, from characters and creatures to clothing and complex props.”

## How to use it

Hy3D 3.6 is offered through Tencent Cloud’s TokenHub model platform, billed per call, according to the developer post, which also mentions a launch-period discount. The X post says Miora, LAP and WorkRally have integrated the model; those are the poster’s claims and we could not independently confirm each integration.

## Why it matters

Game studios and 3D marketplaces need assets that drop straight into engines without hours of clean-up. Higher face counts and 8K materials push generated models closer to that bar, though a bigger mesh is not automatically a better one. The real test is how much manual retopology artists still have to do.
