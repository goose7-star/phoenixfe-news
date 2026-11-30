# AI Newsroom Pilot — Cost Estimate (decision D7)

**Date:** 2026-11-30 · **Prepared by:** main Claude session · **Status:** estimate for founder review. **No spending is approved or started.**

## Price basis
Anthropic first-party API list prices, from the Claude API reference bundled with Claude Code (price table cached **3 Nov 2026**). These must be re-confirmed on the provider's pricing page before any spend.

| Model | Role in pilot | Input $/1M tokens | Output $/1M tokens |
|---|---|---|---|
| Claude Haiku 5.5 | classification, tagging, metadata (ORION, VECTOR) | 0.10 | 0.50 |
| Claude Sonnet 5.5 | research, drafting, editing, fact-check, translation | 2.00 | 10.00 |
| Claude Opus 5.5 | escalation only, logged | 4.00 | 20.00 |
| Web search tool | source discovery and verification | $10 per 1,000 searches | |
| Batch API | non-urgent steps (overnight) | 50% discount | |
| Prompt caching | repeated system prompts and style guides | cache reads ≈ 5–10% of input price; cache writes 1.25× input | |

Notes: "thinking" tokens are billed as output and are included in the output estimates below. The architecture is provider-neutral; other providers can be priced into the same model once chosen.

## Per-article model (one article drafted, Romanian + English)
Token counts are **assumptions** for a ~700-word news or analysis piece. They will be replaced by measured numbers from the pilot logs (`agent_runs` table).

| Step (agent) | Model | Input tokens | Output tokens | Web searches | Est. cost (USD) |
|---|---|---|---|---|---|
| Screening ~15 candidates per article kept (ORION) | Haiku | 15 × 3k | 15 × 0.3k | 0 | 0.01 |
| Research brief, claim–evidence list (PROMETHEUS) | Sonnet | 60k | 8k | 10 | 0.30 |
| Draft in Romanian (ARES/VULCAN/NOVA/TITAN) | Sonnet | 20k | 6k | 0 | 0.10 |
| Copy edit (CALLIOPE) | Sonnet | 10k | 4k | 0 | 0.06 |
| Independent fact-check (VERITAS) | Sonnet | 40k | 5k | 5 | 0.18 |
| English localisation (ECHO) | Sonnet | 10k | 6k | 0 | 0.08 |
| SEO metadata (VECTOR) | Haiku | 8k | 1k | 0 | <0.01 |
| Image brief and rights check (PRISM) | Sonnet | 6k | 1.5k | 0 | 0.03 |
| **Total per drafted article** | | | | | **≈ $0.76** |

### Cost per *approved* article
Not every draft is approved. Assumptions: about 60% of drafts reach approval, and an average of 0.3 extra revision rounds.
**≈ $0.76 × 1.3 ÷ 0.6 ≈ $1.65 per approved article.**
Realistic range: **$1 to $3 per approved article**. Higher with longer research or Opus escalation (+$0.15 to $0.40 per escalated step). Lower with batch processing and caching (−20% to −40% on eligible steps).

## Low-volume pilot scenarios
| Scenario | Approved articles / month | Est. AI cost / month | Suggested hard cap |
|---|---|---|---|
| A. Minimal (1 per working day) | ~22 | ~$35–45 | **$50** |
| B. Small (2 per day) | ~60 | ~$100 | **$125** |
| C. Steady (3 per day) | ~90 | ~$150 | **$180** |

**Recommendation:** start with **scenario A and a $50/month hard cap** for the first month, then decide on B using measured cost per approved article.

## How the monthly limit is enforced (to be built in Milestone 5)
1. **Our own hard stop:** the newsroom worker sums the cost of every logged run (model, tokens, searches) and refuses new runs once it reaches the daily cap (monthly cap ÷ 30 × 1.5) or the monthly cap. Alerts go to the founder at 50% and 80%.
2. **Provider-side limit** as a second safety net, where the provider offers one for the API account or workspace. Check availability at setup.
3. **Per-step ceilings:** maximum tokens and maximum searches per step, so one runaway task cannot use the budget.
4. **Founder approval** to change any cap. Each change is recorded in `docs/DECISION_LOG.md`.

## Not included
- Hosting, database, storage and email (see `docs/architecture/HOSTING_AND_COSTS.md`).
- AI image generation (the pilot produces image briefs only).
- Development use of Claude Code (covered by the existing subscription, which does not include production API usage).
- VAT and currency conversion (prices are in USD).
