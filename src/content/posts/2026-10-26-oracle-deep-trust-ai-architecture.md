---
title: "Oracle pitches Deep Trust security for database AI agents"
description: "Oracle unveiled a four-layer Deep Trust stack to stop AI agents seeing data they should not. Some tools are free or discounted until February 2027."
date: 2026-10-26T18:00:00.000Z
updated: "2026-12-09T16:00:00.000Z"
category: tools-products
tags:
  - enterprise
  - security
  - agents
  - oracle
author: AI Headline Hub
draft: false
image:
  src: /images/stories/oracle-deep-trust-ai-architecture.webp
  alt: A heavy steel vault door standing ajar inside a server room, with no people, logos, or readable text.
  caption: "A heavy steel vault door standing ajar inside a server room is illustrative and not a photo of the event."
  credit: "Image: AI Headline Hub"
  source_url: https://github.com/joshuaofisrael/ai-news/blob/main/src/assets/photos/stories/oracle-deep-trust-ai-architecture.jpg
  licence: AI Headline Hub
  width: 1280
  height: 720
correction: ""
sources:
  - title: "Oracle announces Deep Trust AI Architecture to help enterprises innovate with confidence"
    url: https://www.oracle.com/news/announcement/ai-world-oracle-announces-deep-trust-ai-architecture-to-help-enterprises-innovate-with-confidence-2026-10-26/
    publisher: Oracle
---

Oracle used its AI World conference in Las Vegas on October 26 to [announce](https://www.oracle.com/news/announcement/ai-world-oracle-announces-deep-trust-ai-architecture-to-help-enterprises-innovate-with-confidence-2026-10-26/) what it calls the Deep Trust AI Architecture. It is a set of database and development features meant to let companies connect [AI agents](/topics/ai-agents/) to business data without exposing records the agent, or the user behind it, should not see.

## Four layers

Oracle describes four layers: platform, data, data access and application development.

- **Platform:** Autonomous AI Database automatically applies security patches.
- **Data:** SQL Assertions let developers write rules across tables that the database enforces, so bad data is rejected even when an agent writes it.
- **Data access:** Deep Data Security uses signed directory tokens to identify the end user and applies access rules on every SQL request, including those an agent creates. Deep Trust Data APIs give agents a governed path to the data.
- **Application development:** Deep NL2SQL turns plain-language questions into SQL, with what Oracle calls Continuous Feedback Learning and Knowledge Change Verification. The APEX AI Application Generator produces apps in a format Oracle calls APEXlang.

{% figure "/images/inline/oracle-deep-trust-ai-architecture-1.webp", "A dark, empty office at night with a desk lamp, a closed laptop and a hardware security key, with no people or readable screens.", "Oracle says access rules are checked on every SQL request, including those an agent writes." %}

Oracle says some of the security and patching tools will be free or discounted until February 2027. "AI trust is the biggest challenge we face today," Juan Loaiza, Oracle's executive vice president for mission-critical database technologies, said in the release.

{% figure "/images/inline/oracle-deep-trust-ai-architecture-2.webp", "Bundled network cables plugged into a patch panel with glowing indicator lights, with no people, logos, or readable labels.", "The architecture covers four layers: platform, data, data access and application development." %}

## Why it matters (analysis)

Most agent security work focuses on prompts and models. Oracle's bet is that enforcement belongs in the database, where permissions already exist. That approach suits companies already running Oracle, and the free and discounted period is clearly designed to encourage adoption. The announcement does not include independent tests. Buyers will want to see how token-based checks perform under real agent workloads. For context on agent risk, see our [AI safety](/topics/ai-safety/) coverage and the [UK test of Mythos's cyber abilities](/2026/10/25/aisi-mythos-cyber-test/).

Related reporting: [Google Cloud's agent compute engine](/2026/10/23/google-cloud-agent-compute-engine/) · [OpenAI's Decisions API](/2026/10/23/openai-decisions-api-generally-available/)

## Four layers, and the one that checks every SQL request

Oracle announced Deep Trust at AI World in Las Vegas on October 26. The pitch is a set of database and development features so companies can connect AI agents to business data without exposing records the agent, or the user behind it, shouldn't see. The four layers are platform, data, data access, and application development. If you remember only "Oracle did security," you lose the bet the story actually describes. The bet is that enforcement belongs in the database, where permissions already exist, rather than only in prompts and models.

Platform, in Oracle's description, means Autonomous AI Database automatically applies security patches. Data means SQL Assertions, rules developers write across tables that the database enforces, so bad data is rejected even when an agent writes it. Data access is the layer with the most moving parts. Deep Data Security uses signed directory tokens to identify the end user and applies access rules on every SQL request, including those an agent creates. Deep Trust Data APIs give agents a governed path to the data. Application development covers Deep NL2SQL, which turns plain language questions into SQL, with what Oracle calls Continuous Feedback Learning and Knowledge Change Verification, and the APEX AI Application Generator, which produces apps in a format Oracle calls APEXlang.

Those names are easy to flatten into a single product. They aren't interchangeable. A patching story, a constraint story, a per request identity story, and a natural language SQL story can ship together and still fail independently. The announcement doesn't include independent tests. The story says buyers will want to see how token based checks perform under real agent workloads. "Token" here is the signed directory token, not a model token. Mixing those up makes the performance question nonsense.

Some of the security and patching tools will be free or discounted until February 2027. That's an adoption window Oracle stated, and the analysis calls it clearly designed to encourage uptake. A discount period isn't a test report. Juan Loaiza, executive vice president for mission critical database technologies, said in the release that AI trust is the biggest challenge we face today. That's a framing quote from the vendor. It doesn't measure whether assertions or tokens catch a bad query.

The approach, the piece notes, suits companies already running Oracle. It doesn't claim to be a neutral layer for every database. [What an AI agent is](/explainers/what-is-an-ai-agent/) is the system Oracle says it is trying to constrain. The announcement is the source for the four layers, the February 2027 window, and Loaiza's line. If a feature name matters, use Oracle's name for it, not a paraphrase that merges Deep Data Security with Deep NL2SQL.
