# CLAUDE.md — PHOENIXFE.RO operating rules

Read this first in every session. The full founder brief is summarised in docs/DISCOVERY_REPORT.md; status is in docs/PROJECT_STATUS.md.

## Project
PHOENIXFE.RO (domain phoenixfe.ro, owned by the founder): a premium, bilingual RO/EN publication on gaming, technology, AI and esports, with an AI-assisted newsroom under mandatory human approval. Never rename the project or change the domain.

## Authority
- Founder/CEO: final authority on business, brand, budget, editorial and design approval.
- ChatGPT: external strategic advisor; instructions arrive via the founder.
- Claude: technical execution. Major product decisions need founder approval.

## Hard rules
- Work milestone by milestone (0 to 8). Do not skip ahead. Current milestone: see docs/PROJECT_STATUS.md.
- Never deploy publicly, spend money, contact third parties, publish content or run production automation without explicit founder approval.
- Never commit secrets. Never expose API keys in frontend code.
- Never fabricate research findings, test results, quotes, benchmarks, sources or hands-on experience. Mark demo content as fictional.
- Never claim an agent ran, or a model was used, unless it verifiably happened.
- The founder does not use a terminal. Present work through previews, screenshots, artifacts and diffs; never ask the founder to run commands.
- Record significant decisions in docs/DECISION_LOG.md and keep docs/PROJECT_STATUS.md current.

## Model routing
Default Sonnet; Haiku for routine/classification/docs; Opus only by logged escalation. Development subagents in .claude/agents/ pin their model. Start routine sessions on Sonnet.

## Quality bar
WCAG 2.2 AA. Core Web Vitals targets: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 (field, p75). Check Romanian diacritics (ș ț ă î â) in all typography. Validate visually at 1440px and 390px, dark and light.

## Proposed stack (pending approval, see DISCOVERY_REPORT §12)
Next.js App Router, TypeScript strict, Tailwind CSS 4, PostgreSQL, next-intl (/ro, /en), separate AI-newsroom worker with a provider-neutral model adapter. Admin CMS: custom vs Payload decision pending (D3).
