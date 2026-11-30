# Decision Log

Format: ID · date · decision · status · who · context and reasoning.

## Decided
- **DL-001 · 2026-11-30 · Milestone 0 deliverables stored in the repository** (docs/, design/, .claude/agents/). Status: done. By: Claude. Reason: the brief requires project memory outside chat history.
- **DL-002 · 2026-11-30 · Six Milestone-0 development subagents configured** (ATLAS, ATHENA, IRIS, CHRONOS, MIDAS, SCRIBE) with pinned models (Sonnet; SCRIBE Haiku) and tool allowlists. Status: configured, not yet executed. By: Claude, as instructed in brief §33 Step 2.
- **DL-003 · 2026-11-30 · No Opus escalation by any subagent.** The main session ran on the model set by session settings (Opus-class); this was not a routing choice made by Claude.

- **DL-004 · 2026-11-30 · D3 refined: Payload stays recommended, decided only after a time-boxed spike** with pass/fail criteria. Status: plan proposed in docs/architecture/CMS_SPIKE_PLAN.md, awaiting founder approval of the plan. Options: Payload 3 (MIT, 3.94.2 verified on npm 2026-11-30) vs fully custom. Consequence: approval gate, audit and claim rules are to be written as plain SQL in our own migrations in either case. By: ATLAS.
- **DL-005 · 2026-11-30 · D4 remains a proposal: Vercel + EU Postgres for Milestones 2-4, Hetzner + Coolify as the cheaper alternative.** Costs and configuration in docs/architecture/HOSTING_AND_COSTS.md. Prices come from search summaries (vendor sites were unreachable) and need re-confirmation. No spending approved. By: ATLAS.
- **DL-006 · 2026-11-30 · D5 recorded as founder context:** Romanian first at /ro, English at /en, theme follows device with a manual switch. By: ATLAS, from founder message.

## Pending founder approval
See docs/DISCOVERY_REPORT.md §23 for details and recommendations.
- **D1** Allow competitor sites in the environment (or use Claude Desktop) for live research.
- **D2** Design direction (recommended: CINDER + LEDGER provenance + ASCENT flame markers).
- **D3** Admin CMS: fully custom vs Payload-based.
- **D4** Hosting for development previews.
- **D5** Default language and theme.
- **D6** Slogan, and a Romanian version.
- **D7** Monthly AI API budget cap for the Milestone 5 pilot.
- **D8** Paid traffic research tool (optional).
