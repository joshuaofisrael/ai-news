# Legal hold notes (reversible)

This folder records live-only or rights-sensitive findings for the 2027-01 legal gate. Nothing here deletes live URLs. Content stays reachable after a hold by keeping a 200 page with corrected or withheld copy, not by 404ing indexed URLs.

## Feature flags

- `LEGAL_HOLD_STRICT_PRIMARY=true` — when set in CI or a future publish job, fail the build if a non-draft story in `models-research` or `tools-products` has no `kind: primary` source. Default off until live-only stories are ported.

## Live-only primary-source audit (20 most recent on aiheadlinehub.com, checked 2027-01-01)

Live Cloudflare Pages content was ahead of `main`. Stories below were audited against the former site claim that every story links a primary source. Secondary-only or press-rewrite-only stories must be corrected or held before that absolute claim is restored.

| URL | Finding | Repo action |
| --- | --- | --- |
| `/2026/12/29/uk-fca-warns-consumers-not-share-bank-logins-ai-agents-hsbc/` | Secondary sources labeled primary | Corrected article ported to repo |
| `/2026/12/31/xcel-energy-20-year-hyperscaler-data-center-power-deal-8-billion/` | No company/regulator primary in source list | Live-only; needs port + primary or hold |
| `/2026/12/31/south-korea-9-trillion-won-frontier-ai-joint-venture/` | Secondary/news only | Live-only; needs port + primary or hold |
| `/2026/12/29/openai-perplexity-measure-pace-frontier-ai-metr-blind-spots/` | TechCrunch only | Live-only; needs port + primary or hold |
| `/2026/12/28/china-draft-artificial-intelligence-law-first-reading-npc-standing-committee-six-chapters-81-articles/` | News rewrite; no NPC primary text linked | Live-only; needs port + primary or hold |
| `/2026/12/27/jensen-huang-nvidia-frontier-ai-model-company-five-open-model-lines-language-exception/` | Unclear newswire; no nvidia.com primary confirmed | Live-only; needs port + primary or hold |
| `/2026/12/27/ai-powered-hack-more-than-50-chinese-payment-firms-settlement-accounts-caixin/` | Reuters/CNA secondary | Live-only; needs port + primary or hold |
| `/2026/12/26/trump-says-he-will-sign-chip-export-bill-china-warns-countermeasures/` | AP rewrite via local TV | Live-only; needs port + primary or hold |
| `/2026/12/25/perplexity-trains-internal-teammate-own-product-changelog-slack-google-doc/` | X post only | Live-only; needs port + primary or hold |
| `/2026/12/25/google-antigravity-desktop-app-30-languages-os-language-detection/` | Secondary blogs / X | Live-only; needs port + primary or hold |
| `/2026/12/25/mistral-vibe-harness-update-nano-42-flash-47-coding-agent-index/` | X + secondary | Live-only; needs port + primary or hold |

Stories in the same top-20 set that already linked a company, official, Hugging Face, or similar primary document were left alone for content (source claim still softened sitewide until live backlog is cleared).

## Company logos

No third-party logo asset files were found under `src/public/images` or `src/assets`. Story art is AI-generated. Live captions that said only “Source” failed the AI-illustration label rule; the repo templates label figures `AI-generated`.
