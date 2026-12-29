---
title: "Nvidia calls OpenShell “the three-point seatbelt for agents”, and Anthropic is now strapping Claude into it"
description: "Nvidia posted on X that its open-source OpenShell can now run as the sandbox runtime for self-hosted Claude Managed Agents, so businesses keep control of their data and access."
date: "2026-12-02T14:05:00.000Z"
updated: "2026-12-02T14:05:00.000Z"
category: industry-business
tags:
  - nvidia
  - anthropic
  - ai-agents
  - openshell
  - claude
author: AI Headline Hub
draft: false
image:
  src: /images/stories/nvidia-anthropic-openshell-claude-managed-agents-self-hosted-sandbox-least-privilege-gtc-dc.webp
  alt: "Thick black power cables entering a raised server room floor, no faces, logos or readable text"
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/nvidia-anthropic-openshell-claude-managed-agents-self-hosted-sandbox-least-privilege-gtc-dc.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ''
sources:
  - title: "NVIDIA on X: NVIDIA and Anthropic are helping businesses put AI agents to work while keeping control of their data and access"
    url: https://x.com/nvidia/status/2127879041856233900
    publisher: NVIDIA on X
  - title: "NVIDIA's Justin Boitano: Building the Technology Foundation for Safe, Secure Agents"
    url: https://blogs.nvidia.com/blog/gtc-washington-dc-justin-boitano-agents-security/
    publisher: NVIDIA Blog
  - title: "Giving companies more control over their AI agents, with NVIDIA"
    url: https://claude.com/resources/articles/giving-companies-more-control-over-their-ai-agents-with-nvidia
    publisher: Anthropic
---

Nvidia posted on X that it and Anthropic are [helping businesses put AI agents to work while keeping control of their data and access](https://x.com/nvidia/status/2127879041856233900). The detail is in two posts published for GTC Washington, D.C.

## What was announced

[Nvidia’s blog](https://blogs.nvidia.com/blog/gtc-washington-dc-justin-boitano-agents-security/) says Anthropic and Nvidia shared how OpenShell integrates with self-hosted Claude Managed Agents, giving enterprises Claude with control over what agents can access and do. OpenShell is Nvidia’s secure runtime software, recently contributed to the Cloud Native Computing Foundation.





Justin Boitano, Nvidia’s vice president of enterprise, said: “OpenShell is the three-point seatbelt for agents, and much like Volvo, we thought it was most important to freely license this to the industry.” He added that “even the most critical regulated industries can now put agents to work”.

## How it works

[Anthropic’s write-up](https://claude.com/resources/articles/giving-companies-more-control-over-their-ai-agents-with-nvidia) explains the split. With a self-hosted sandbox, the agent loop that handles orchestration and context stays on Anthropic’s infrastructure, while each session’s tool calls run in an environment the customer controls. OpenShell can serve as the runtime for that sandbox.

Anthropic says “OpenShell blocks everything unless a rule allows it”, checks each tool an agent tries to use, and logs every decision it allows or blocks. The rules are enforced outside the agent. Teams can start with narrow permissions and tighten them toward the least access a task needs.

## Why it matters

Agents that clone repos, read websites and install packages can pick up text that tries to steer them, which Anthropic names as prompt injection. Keeping credentials and session state outside the sandbox, with a default-deny runtime inside it, is the industry’s answer to that risk.

## What to watch

Which regulated firms, such as banks and health systems, move Claude agents into production on this setup first.
