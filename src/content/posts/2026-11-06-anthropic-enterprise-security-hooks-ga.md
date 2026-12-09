---
title: "Anthropic makes inference hooks generally available for Claude Enterprise"
description: "Anthropic says Claude Enterprise now offers generally available inference hooks alongside new security and administration controls for enterprise customers."
date: 2026-11-06T12:00:00.000Z
updated: "2026-12-09T16:00:00.000Z"
category: tools-products
tags:
  - anthropic
  - claude
  - enterprise
  - security
author: AI Headline Hub
draft: false
image:
  src: /images/stories/anthropic-enterprise-security-hooks-ga.webp
  alt: "Rows of unmarked data centre server racks with blue status lights in a cool aisle"
  caption: "Rows of unmarked data centre server racks with blue status lights in a cool aisle are illustrative and not a photo of the event."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/anthropic-enterprise-security-hooks-ga.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ""
sources:
  - title: "More visibility and control over Claude Enterprise for security teams"
    url: https://claude.com/resources/articles/claude-enterprise-security-updates
    publisher: Anthropic, 5 Nov 2026
  - title: "Inference hooks overview"
    url: https://support.claude.com/en/articles/16059458-inference-hooks-overview
    publisher: Anthropic Help Centre
---

Anthropic has expanded its Claude Enterprise security and administration features, including making inference hooks generally available for enterprise customers.

In a [product update dated 5 November](https://claude.com/resources/articles/claude-enterprise-security-updates), Anthropic described a security centre, centralised management and additional access controls. The security centre is intended to show administrators how an organisation's Claude configuration compares with Anthropic's recommended settings.

## What inference hooks do

Inference hooks provide a way for an organisation to inspect prompts and tool calls before they proceed. Anthropic's [Help Centre](https://support.claude.com/en/articles/16059458-inference-hooks-overview) says the feature can send prompts, tool call responses and uploaded file text to a server controlled by the customer's organisation, where policy checks can allow or deny the activity.

The company says inference hooks are generally available to Enterprise plans. They cover Claude, Claude Code, Cowork and other Claude Enterprise products. Owners and primary owners can enable and manage the feature.

## What is still in beta

The security centre and centralised management are described as being in beta, while inference hooks are generally available. Anthropic also lists further controls that remain in beta, including self service IP allowlisting and signing members out through the Admin API.

The distinction between generally available and beta matters for enterprise administrators assessing which controls can be deployed as standard features. Inference hooks are designed to give organisations a point of policy enforcement outside an employee's device, with the organisation's own server checking activity before Claude continues.

Anthropic identifies data loss prevention, real time transcript archiving and enforcement of internal policies as possible uses. Those are examples supplied by the company, rather than evidence that every enterprise customer has implemented them.

## Why it matters

The update reflects the growing emphasis on governance around AI systems used inside organisations. The new controls give enterprise administrators more ways to manage access and apply their own policies, while some of the wider security management features remain in testing.

## The hook is generally available. The centre around it is still beta.

Anthropic's product update is dated 5 November, and the status labels inside it don't all match. Inference hooks are generally available to Enterprise plans. The security centre and centralised management are in beta. Further controls also remain in beta, including self service IP allowlisting and signing members out through the Admin API. An administrator who reads "security update" and rolls out every named control as if it were equally shipped will be ahead of the page. The story's point is that the distinction matters for what you can treat as a standard feature.

What the hooks do is specific. The Help Centre says the feature can send prompts, tool call responses, and uploaded file text to a server the customer's organisation controls, where policy checks can allow or deny the activity. They cover Claude, Claude Code, Cowork, and other Claude Enterprise products. Owners and primary owners can enable and manage them. That's an enforcement point outside the employee's device, with the organisation's own server checking activity before Claude continues. It isn't a claim that the check is wise. It's a claim that the customer can insert a check.

The security centre has a different job, and it's the one still marked beta. It's intended to show administrators how an organisation's Claude configuration compares with Anthropic's recommended settings. Comparison with a recommendation isn't the same mechanism as a hook that can deny a tool call. Centralised management sits with the centre in the beta bucket. If you write a rollout note, put the GA label only on the hooks.

Anthropic names data loss prevention, real time transcript archiving, and enforcement of internal policies as possible uses. The story says those are examples the company supplied, not evidence that every enterprise customer has implemented them. You can list the examples as Anthropic's illustrations. You can't cite them as a deployment census.

[Anthropic](/topics/anthropic/) is the company page, and [AI safety](/topics/ai-safety/) is the broader file this kind of control belongs in. Neither page replaces the 5 November product update or the Help Centre overview. Use the update for which features are beta. Use the Help Centre for what gets sent to the customer server and who can turn the feature on. The wider emphasis on governance is the story's closing context. It doesn't upgrade a beta control to general availability, and it doesn't shrink the hook's scope below Enterprise plans.
