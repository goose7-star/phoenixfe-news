# PHOENIXFE.RO — DISCOVERY & RESEARCH REPORT

**Milestone 0 · Discovery & Research**
**Date:** 30 November 2026
**Prepared by:** Claude (technical execution environment), single session
**Status:** Awaiting founder approval. No application code was written, nothing was installed into the project, nothing was deployed.

> **How to read this report.** Every claim is tagged where it matters:
> **[Verified]** = checked in this session (command output, rendered page, fetched data).
> **[Source]** = taken from a published third-party source listed in §24; not independently verified.
> **[Prior knowledge]** = from the model's general training knowledge, *not* checked in this session; treat as a hypothesis.
> **[Recommendation]** = an opinion or proposal for the founder to accept or reject.

---

## 1. Executive summary

1. **The repository is empty.** It contains one 16-byte `README.md` and one commit. There is no existing code to preserve or migrate. **[Verified]**
2. **Live competitor inspection was not possible in this session.** The cloud environment's network policy blocks the 12 publications, and the server-side page fetcher is also refused for them. My attempt to create an environment with those hosts allowed was rejected by the environment service. Competitor findings in this report therefore come from **published secondary sources plus clearly labelled prior knowledge**, not from screenshots. This is the biggest gap in Milestone 0 and has a cheap fix (see §3 and §23). **[Verified]**
3. **Three original design directions were built as working, responsive HTML prototypes**, rendered in a real browser at desktop (1440px) and phone (390px) widths in dark and light themes, with Romanian diacritics tested: **CINDER** (dark editorial), **LEDGER** (light, transparency-first) and **ASCENT** (cinematic magazine). **[Verified]**
4. **Recommended direction: CINDER, with two elements borrowed from the others.** These are LEDGER's provenance line (sources, primary-source count, verification status on every story) and ASCENT's "flame scale" vertical colour coding, used sparingly. The reasoning is in §11. **[Recommendation]**
5. **Recommended stack:** Next.js 16 (App Router) + TypeScript strict + Tailwind CSS 4 + PostgreSQL. A separate AI-newsroom worker service runs behind a provider-neutral model adapter. The **largest open architecture decision** is whether the admin CMS is built fully custom or on **Payload CMS** (open source, self-hosted, runs inside Next.js), which could save months. This needs founder approval (§12–13, §23). **[Recommendation]**
6. **Market reality check:** The international games-media business is under visible strain: layoffs at Eurogamer, Polygon sold to Valnet with mass layoffs, and Google search referrals falling for many publishers since AI Overviews launched. Romania's digital ad market is projected to grow only ~2% in 2026, with display and video taking ~15% of budgets. The opportunity is real but not in volume news. It is in **trust, sourcing transparency, bilingual Romanian-first depth, and hardware/affiliate buying guides**. **[Source]**
7. **Google's spam policies target "scaled content abuse" regardless of whether AI or people produce it.** An AI-assisted newsroom that publishes volume rewrites is a direct risk to the business. The newsroom must be built for *fewer, better, verified* articles with mandatory human approval. That is also what the brief asks for. **[Source]**
8. **Agents:** 6 Milestone-0 agents (ATLAS, ATHENA, IRIS, CHRONOS, MIDAS, SCRIBE) are now **configured** as Claude Code subagent files with pinned models and restricted tools. **None of them were executed in this session.** All Milestone-0 work was done by the main session. The 21 other agents are **planned only** (§14).

---

## 2. Project environment assessment

| Item | Finding | Status |
|---|---|---|
| Repository | `goose7-star/phoenixfe-news`, one commit (`Initial commit`), `README.md` containing `# phoenixfe-news` | [Verified] |
| Working branch | `claude/phoenixfe-project-brief-pniqh7` | [Verified] |
| Existing code / dependencies | None | [Verified] |
| Runtime | Node.js 22.23.5, npm 10.9.9, Python 3.13 | [Verified] |
| Browser | Chromium + Playwright pre-installed; used to render and screenshot the concepts | [Verified] |
| Claude Code | v2.1.332, running as a **cloud session** (not Claude Desktop on the founder's computer) | [Verified] |
| Network | Limited allowlist. Package registries and Google Fonts reachable; all 12 competitor sites, web.archive.org, PageSpeed Insights and cdnjs **blocked** | [Verified] |
| Web search | Available (server-side); returns summaries of public sources | [Verified] |
| Page fetch | Available, but **refused** for theverge.com (and by extension tested no further on the other publishers) | [Verified] |
| Connected services | Gmail, Notion, Canva, Claude Docs connectors are attached to the account. **None were used**; none are needed for Milestone 0 | [Verified] |
| Two design plugins (UI review, Creative Claw) | Failed to connect (blocked by network proxy) | [Verified] |

## 3. Verified capabilities and limitations

**What works**
- Reading and writing project files, running Node/Python, installing npm packages (registry reachable).
- Rendering pages in headless Chromium and taking screenshots at any viewport, in either colour scheme.
- Publishing visual previews as private claude.ai Artifacts that the founder can open and share.
- Defining Claude Code subagents in `.claude/agents/*.md` with a fixed `model` (sonnet / haiku / opus) and an explicit `tools` allowlist. This is the **technical** enforcement mechanism for model routing and tool restriction (§15–16).
- Committing and pushing to the working branch on GitHub.

**What does not work, or is limited**
- **No live access to competitor sites.** No screenshots, no DOM inspection, no lab performance tests of competitors.
  *Fix:* the founder adds the publications to this environment's allowed hosts in claude.ai environment settings, or runs the research step from Claude Desktop on their own computer. Either takes a few minutes. See §23, decision D1.
- **No field performance data (CrUX / PageSpeed Insights)** for competitors, for the same reason.
- **Model of this session.** This session is configured for an Opus-class model by the session settings, which I do not choose. Routine work in future sessions should start in a Sonnet session or be delegated to the Sonnet/Haiku subagents defined here. I cannot verify which model served any particular turn beyond what the session reports.
- **Subagent file scope.** Claude Code can restrict *which tools* a subagent has, but not *which files* it may read. File-level least privilege needs a second layer (separate repositories or worktrees, or hooks). This is documented in `AGENT_REGISTRY.md`.
- **No GUI on the founder's machine from here.** The founder sees work through the Claude app, Artifacts, and GitHub diffs. That meets the "no terminal for the founder" requirement, because the founder never needs to type a command.

## 4. Competitor analysis

**Method and honesty note.** The brief asks for live inspection of 12 publications. That was blocked (§3). What follows is (a) facts from published sources found by web search, and (b) **prior-knowledge hypotheses**, clearly marked, that must be confirmed by live inspection before they inform final design decisions. No screenshots of competitors exist in this report.

### 4.1 Verified from published sources [Source]

| Publication | Finding | Source |
|---|---|---|
| The Verge | Relaunched its homepage on **21 April 2026**, splitting a curated top-stories area from an uninterrupted chronological feed. The stated aim is to stop important stories getting lost in a fast feed. This builds on the 2022 redesign (StoryStream, "Quick Posts"). | Digitrendz, Nieman Lab (2022), Axios (2022) |
| PC Gamer | One 2026 commentary describes pop-ups and a dimmed overlay before the article, a ~37 MB initial page, and ~0.5 GB of ad traffic in five minutes of browsing. **Single commentator, not an independent measurement.** | pulse.bot (attributed to Daring Fireball) |
| Eurogamer / Rock Paper Shotgun | Owned by IGN Entertainment (Ziff Davis) since May 2024; further Eurogamer editorial cuts reported February 2026. | Aftermath, VGC |
| Polygon | Sold by Vox Media to Valnet (owner of GameRant, TheGamer) on 1 May 2025; most staff laid off, including the co-founder and editor-in-chief. | Axios, Kotaku, Aftermath |
| IGN | Only anecdotal user reviews found (Trustpilot); no design analysis. | Trustpilot |
| WIRED | Historic redesigns (2013 magazine, 2015 website with bespoke typefaces, 2014 UK). No 2025–26 web redesign found. | FIPP, It's Nice That, Creative Bloq |
| Ars Technica, TechCrunch, Tom's Hardware, GamesRadar+, Digital Foundry | No usable 2025–26 design sources found in this session. | — |

### 4.2 Industry context [Source]
- **Search traffic is falling for many publishers.** Define Media Group reports organic search traffic to 64 publishers down 42% versus the pre-AI-Overviews baseline by Q4 2025. Other datasets show smaller declines (Similarweb: −2.5% for the top 40,000 US sites in 2025; UK AOP: ~−5% per quarter for news publishers). Google Discover has partly offset this for breaking news. Chatbot referrals are growing but are still under 1% of page views (Chartbeat). The sources disagree on severity.
- **Google spam policy:** "scaled content abuse" is enforced *regardless of whether the content is made by automation, people or both*. Spam updates in August and September 2026 reportedly hit large scaled-content sites (case-study reports, not official data).
- **Core Web Vitals across the web:** 55.6% of origins had good CWV in the August 2026 CrUX release. The 2025 Web Almanac reports weak mobile pass rates among top sites. Fast pages are still a differentiator.

### 4.3 Hypotheses from prior knowledge — to verify live [Prior knowledge]
These describe well-known patterns as of the model's training. They may be out of date.
- **What leaders do well:** The Verge's strong typographic brand and its curated-plus-feed split. WIRED's disciplined typography and long-form reading. Ars Technica's depth and visible comment culture. Digital Foundry's video-first, measurement-heavy technical credibility. Tom's Hardware's benchmark charts and buying guides as a revenue engine.
- **Where they create friction:** heavy ad stacks and autoplay video (common on large network sites); repetitive identical card grids; vague sourcing ("reports suggest") without links to primary sources; weak mobile reading caused by sticky ads; buying guides whose commercial relationship is hard to see.
- **Overused patterns to avoid:** endless 3-column card grids; "neon gamer" aesthetics; carousels on the homepage; every module wrapped in a rounded card.

### 4.4 Romanian market [Source + gap]
- Search surfaced **playtech.ro** (Semrush: a Romanian general-tech/news outlet whose closest competitors are general news sites), **gameworld.ro**, and the Romanian edition of gaming.net. No reliable 2026 traffic figures were found for Romanian gaming/tech outlets. **Live inspection and a traffic tool (Similarweb/Semrush) are needed.** That is a paid-tool decision, so it is not done without approval.

### 4.5 Opportunities for PHOENIXFE.RO [Recommendation]
1. **Make sourcing visible.** Show on every story how many sources there are, how many are primary, and whether the item is confirmed, rumour or leak. No major competitor appears to make this a visual signature. It also directly counters the "AI slop" suspicion that an AI-assisted newsroom will attract.
2. **Romanian-first depth with an English edition.** These are not machine translations. Romanian readers get native-quality coverage including local prices (lei), retailers and esports scenes. International readers get a distinctive Central/Eastern European angle.
3. **A clean reading experience as a brand promise:** no pop-ups, no autoplay, ad slots with reserved space (CLS ≈ 0).
4. **Curated front page plus a permanent chronological wire.** This combines efficient news discovery with editorial hierarchy, and The Verge's 2026 move independently validates the pattern.

## 5. Desktop design research
Without live inspection, desktop findings are limited to §4.1 and §4.3. Design principles derived for PHOENIXFE.RO desktop [Recommendation]:
- A 12-column grid, max width around 1320–1440px, with an **asymmetric** front page (8 + 4). Avoid symmetric card rows.
- One dominant story per screen; the wire is always visible on the right on wide screens.
- Vertical sections presented as "shelves": one lead plus a typographic list, rather than a grid of identical cards.
- Hover states use colour or underline only, with no movement, so there is no layout shift.

## 6. Mobile design research
[Recommendation, validated on the prototypes at 390px]
- The wire moves directly below the hero rather than to the bottom, so news discovery stays one thumb-scroll away.
- Horizontal scroll-snap rails only for browseable sets (reviews, verticals), never for primary content.
- Hero image full-bleed; the headline sets in the display face at 34–38px.
- Header: logo, language, menu. Search and theme move into the menu.
- 44px minimum touch targets (a WCAG 2.2 "target size" consideration).

## 7. Editorial experience research
[Recommendation]
- Article measure 640–700px (≈ 65–70 characters) at 18–19px, with line height 1.6–1.7.
- **Provenance box** under the dek: author, published/updated times, source count, verification state, AI-assistance disclosure, and a link to the other language version.
- Inline numbered source references, resolved in a source list. On wide screens they can sit in the margin (LEDGER prototype).
- Visible **corrections and update history** at the end of every article.
- Image credit and licence type in every caption; AI-generated illustrations labelled as such.
- Article formats share one template with variants: breaking (timeline of updates), review (verdict box, test methodology link), guide (table of contents), long-form (immersive header).

## 8. Typography and visual identity recommendations
**[Verified]** All candidate typefaces are free (Google Fonts / SIL OFL), include the `latin-ext` subset, and rendered Romanian **ș ț ă î â** correctly in the prototypes.

| Concept | Display | Text / UI | Reading | Accent |
|---|---|---|---|---|
| CINDER | Gloock (high-contrast serif) | Familjen Grotesk | Literata | Copper-amber, with a separate "heat" red reserved for Breaking |
| LEDGER | Archivo (variable width, 62–125) | Archivo + IBM Plex Mono for metadata | Source Serif 4 | Burnt copper; green/ochre/copper status colours |
| ASCENT | Big Shoulders Display (condensed) | Inter Tight | Source Serif 4 | Four-step "flame scale" (red → orange → amber → gold) |

Identity recommendations [Recommendation]:
- The **logo** should be a wordmark first (PHOENIXFE.RO, with the dot carrying the accent). A symbol or mark should be explored in Milestone 1, without literal bird clip-art.
- Accent colours must pass WCAG AA in both themes. In the prototypes the dark-theme copper and the light-theme darker copper were chosen per theme, not by inverting one value.
- **Self-host fonts** in production (via `next/font`) and subset them to Latin + Latin-ext. Keep to two families plus one optional third, for performance.

## 9. Three original design concepts

Prototypes are working HTML pages in `design/concepts/`; screenshots are in `design/screenshots/`. All content is fictional and labelled as such. All imagery is a labelled placeholder (no unlicensed photography).

### Concept A — CINDER
- **Philosophy:** "Quiet authority." A dark-first editorial front page that reads like a respected magazine's website rather than a gamer portal. The heat (copper, red) is used only where it carries meaning.
- **Personality:** premium, calm, confident, international.
- **Typography:** Gloock display serif for headlines; Familjen Grotesk for UI and lists; Literata for reading.
- **Colour:** warm graphite `#141113`, bone `#EFE7DC`, copper-amber `#E08A3C`, heat red `#C9452C` (Breaking only). The light theme is warm paper `#F6F1EA` with a darker copper `#B4581A`.
- **Grid:** 12 columns; the front page is 8 + 4 (hero plus **The Wire**); vertical "shelves" are 240px label + lead + list.
- **Homepage:** hero plus permanent chronological wire above the fold, then vertical shelves, then a reviews band with large scores.
- **Header:** wordmark, inline primary nav, Search / language / theme as quiet pill buttons.
- **News feed:** "The Wire" with timestamps in tabular numerals and Breaking marked in heat red with a text label (not colour alone).
- **Article:** centred 860px header; sticky table of contents on the left; 680px reading column; inline numbered sources; AI-process disclosure box.
- **Mobile:** full-bleed hero, the wire directly below, reviews as a swipeable rail.
- **Themes:** dark-first; light theme fully designed (verified in screenshots).
- **Advertising:** fixed-size slots between shelves and in the article's right rail, with reserved height; never inside the wire.
- **Accessibility:** visible focus rings, text labels on status, contrast designed per theme.
- **Performance:** text-led layout and few images above the fold; 3 font families (Literata could be dropped for Familjen in UI-heavy pages).
- **Strengths:** most premium feel; strong brand recognition; the curated + wire pattern serves both readers who skim and readers who go deep.
- **Weaknesses:** a dark serif editorial look is close to a style many sites now use, so it must earn distinctiveness through the wordmark, the copper system and the provenance details. Three web fonts is the heaviest set of the three concepts.

### Concept B — LEDGER
- **Philosophy:** "Show your work." Transparency is the visual identity: every story carries a monospace provenance line, and the homepage has a **Verification Desk** that sorts stories into Confirmed / Rumour / Leak.
- **Personality:** intelligent, independent, rigorous, Swiss-technical.
- **Typography:** Archivo, using its width axis (condensed headlines, expanded masthead); IBM Plex Mono for metadata; Source Serif 4 for reading.
- **Colour:** light-first cool paper `#F3F2EE`, ink `#15171B`, burnt copper `#A84A1C`; status colours green / ochre / copper; a graphite dark theme.
- **Grid:** strict 12-column index with hairline column rules; 5 / 4 / 3 front page (lead / secondary / Flux).
- **Homepage:** front index, then the Verification Desk, then a tabular **Index** (time, vertical, headline, provenance).
- **Article:** sources in the right margin beside the claim (sidenotes); a provenance box; 21:9 image.
- **Mobile:** single column; sidenotes fall inline under their paragraph; nav scrolls horizontally.
- **Advertising:** easiest to fit, because the strict grid has natural slot positions.
- **Strengths:** most original concept in the category; the strongest answer to AI-content distrust; fastest (text-led); best density for news.
- **Weaknesses:** can feel cold or "data product" for gaming culture; less emotional impact for reviews and long-form; risk of looking like a dashboard if overdone. The brief warns against exactly that.

### Concept C — ASCENT
- **Philosophy:** "Cinematic energy." Big imagery, huge condensed headlines, and a **flame scale** that colour-codes the four verticals.
- **Personality:** bold, energetic, gaming-native.
- **Typography:** Big Shoulders Display (uppercase condensed), Inter Tight, Source Serif 4.
- **Colour:** near-black `#0D0D0F`; the flame scale is red `#FF5A36` (Gaming), orange `#FF8A2A` (Tech), amber `#F5B83D` (AI) and gold `#E8D27A` (Esports); a light theme is designed.
- **Grid:** full-bleed hero, then a 12-column mosaic of deliberately unequal tiles, then a four-column verticals strip.
- **Article:** immersive full-bleed header; a calm serif body; pull quotes in the vertical's colour.
- **Strengths:** highest visual impact; great for reviews, features and social sharing; vertical coding helps navigation.
- **Weaknesses:** depends on a steady supply of high-quality licensed imagery, which is a real cost and rights burden. Large hero images make LCP harder. Uppercase condensed headlines are harder to read in long Romanian headlines with diacritics. It is the closest of the three to the generic "gaming site" look.

### Comparison (1 = weak, 5 = strong) [Recommendation]

| Criterion | CINDER | LEDGER | ASCENT |
|---|---|---|---|
| Brand originality | 4 | 5 | 3 |
| Editorial hierarchy | 5 | 4 | 3 |
| Visual impact | 4 | 3 | 5 |
| Readability | 5 | 4 | 3 |
| Mobile usability | 5 | 4 | 4 |
| Accessibility | 4 | 5 | 3 |
| Performance potential | 4 | 5 | 2 |
| Content scalability | 5 | 5 | 3 |
| Commercial compatibility | 4 | 5 | 4 |
| Implementation complexity (5 = simplest) | 4 | 4 | 3 |
| **Total** | **44** | **44** | **33** |

These scores are judgement, not measurement. LEDGER and CINDER tie; the tie-breaker is brand fit (next section).

## 10. Visual mockups
- Interactive prototypes: `design/concepts/cinder.html`, `ledger.html`, `ascent.html`. Each has a working theme toggle.
- Screenshots (desktop/mobile × dark/light, plus full-page captures): `design/screenshots/`.
- Published preview: see the Artifact link in the session summary.

## 11. Recommended design direction [Recommendation]
**CINDER as the base, plus two borrowed elements:**
1. **LEDGER's provenance line and verification labels** (Confirmed / Rumour / Leak) on stories and in the article provenance box. This is the trust signature, and the brief's editorial-integrity rules make it a natural fit.
2. **ASCENT's flame scale, reduced to thin markers and labels** for the four verticals. It is never used for large fills.

Why: the brief asks for premium, editorial and credible over neon or gamer aesthetics. CINDER delivers that and handles both news density (The Wire) and long reads. LEDGER alone risks feeling like a dashboard, which the brief warns against. ASCENT depends on an image budget the project does not yet have, and is the hardest to keep fast. The combination gives a recognisable look (copper on graphite, serif wordmark) and a functional differentiator (visible sourcing) that competitors do not appear to offer.

Milestone 1 should refine this into a design system. It should also test the CINDER light theme as a possible default for Romanian daytime reading, which is a founder taste call.

## 12. Technical architecture proposal [Recommendation]

**Current package versions, checked on the npm registry on 30 Nov 2026 [Verified]:** next 16.4.6 · tailwindcss 4.3.5 · next-intl 4.16.2 · payload 3.94.2 · drizzle-orm 0.45.4 · better-auth 1.7.29 · next-auth 4.24.15 (the v5 / Auth.js line was not on `latest`) · prisma `latest` tag points to **8.0.0-rc.36**, a release candidate. Versions will be pinned at install time; nothing is installed yet.

```
                    ┌──────────────── Public website (Next.js, SSR/ISR, /ro /en) ───────────────┐
Readers ──CDN──▶    │  pages · article templates · search · sitemaps · structured data           │
                    └──────────────┬────────────────────────────────────────────────────────────┘
                                   │ read-only, published content only
                    ┌──────────────▼──────────────┐       ┌───────────────────────────────┐
Editors ──────────▶ │ Admin CMS (same Next.js app, │──────▶│ PostgreSQL                    │
(auth + roles)      │ /admin, server-only routes)  │       │ content · i18n · sources ·     │
                    └──────────────┬──────────────┘       │ revisions · audit · jobs       │
                                   │ approval gate         └──────────────▲────────────────┘
                    ┌──────────────▼──────────────────────────────────────┴─────────────┐
                    │ AI Newsroom worker (separate Node service, Postgres-backed queue)   │
                    │ pipeline state machine · model-provider adapter · budget caps       │
                    └──────────────┬─────────────────────────────────────────────────────┘
                                   ▼  external AI APIs (any provider) · approved sources (RSS/APIs)
Media: object storage (S3-compatible, EU region) + image optimisation · Analytics: privacy-first
```

- **Frontend:** Next.js App Router, React Server Components by default, client components only where interaction needs them. TypeScript `strict`. Tailwind CSS 4 with design tokens as CSS variables (the prototypes already use this token shape). Use **CSS transitions first**; add Motion only for specific, justified interactions. Use shadcn/ui components **in the admin only**, so the public site keeps a bespoke look.
- **Rendering:** published articles are statically generated or ISR with on-demand revalidation when an editor publishes. Breaking news uses short revalidation. The wire can stream.
- **Database:** PostgreSQL. **ORM: Drizzle (lean recommendation)** — it is SQL-close, light at runtime, and its migrations are plain SQL. Prisma is the mature alternative, but its `latest` tag currently points to a release candidate, which should be checked before choosing. This is a Milestone-3 decision for ATLAS.
- **Bilingual:** `next-intl` with `/ro/...` and `/en/...` prefixes. Each article belongs to a **translation group**, and each language variant has its own slug, title, description, body, SEO fields and status. The page outputs `hreflang` for both languages plus `x-default`, and a self-canonical per language. An untranslated article shows a clear notice and links to the existing version, and is not indexed under the other language. Romanian is the default for `/`, with language detection only as a suggestion, never a forced redirect.
- **Admin CMS:** see §13. The hard requirement either way is that publishing is only possible via a human approval record. This is enforced in the database and server code, not only in the UI.
- **Auth:** if Payload is chosen, use its built-in auth (roles, access control). If fully custom, use Better Auth or Auth.js v5 (verify maturity at install), with mandatory 2FA for editor accounts.
- **Search:** Postgres full-text search to start (Postgres ships a Romanian stemmer) [Prior knowledge]. Move to Meilisearch or Typesense only if needed.
- **Jobs:** a Postgres-backed queue (pg-boss or Graphile Worker) rather than Redis at the start. This means one fewer service, plus transactional job creation, retries and idempotency keys.
- **AI newsroom:** see §17.
- **Security:** see §20 and AEGIS's Milestone-4 review.
- **Performance strategy:** performance budgets enforced in CI (Lighthouse CI on key templates): ≤ 100 KB of JS on article pages; self-hosted, subset fonts with `font-display: swap` and size-adjusted fallbacks; `next/image` with AVIF/WebP; reserved ad-slot dimensions; no third-party scripts before consent. Monitor real-user INP and LCP after launch.
- **Hosting [founder decision D4]:**
  - *A. Vercel + managed Postgres (Neon or Supabase, EU region):* the fastest to operate, preview deployments per change, and the best fit for the "graphical only" workflow. Costs rise with traffic.
  - *B. EU VPS (for example Hetzner) with Docker + Coolify, Postgres and the worker on the same host:* the cheapest at scale and data stays in the EU, but there is more operations work (backups, patching), which HERMES owns.
  - Recommendation: **A for Milestones 2–4** (development speed, previews for founder review), then re-evaluate before production in Milestone 8.

## 13. Technology alternatives and trade-offs

| Decision | Options | Trade-off | Lean |
|---|---|---|---|
| Admin CMS | **(a) Fully custom** in Next.js · **(b) Payload CMS 3** (open source, MIT, self-hosted, installs into the Next.js app, Postgres adapter, built-in localisation, drafts, versions, access control) · (c) a hosted headless CMS (Sanity, Contentful) | (a) gives total control but means months of building commodity features (rich-text editor, media library, versions). (b) provides those features for free, and the newsroom dashboard and approval workflow stay custom on top. (c) has recurring cost, vendor lock-in and data outside our database. | **(b), subject to a 2-day spike in Milestone 3.** It is still "our own admin", not WordPress. Founder decision D3. |
| ORM | Drizzle · Prisma | See §12 | Drizzle |
| Auth | Payload auth · Better Auth · Auth.js v5 | Depends on D3 | Follows D3 |
| Animation | CSS · Motion | Motion adds JS weight | CSS first |
| Styling | Tailwind 4 · CSS Modules | Tailwind is fast for a team of agents; tokens are kept in CSS variables | Tailwind 4 |
| Queue | Postgres queue · Redis/BullMQ · hosted (Inngest, Trigger.dev) | Hosted options are convenient but are paid dependencies | Postgres queue |
| Search | Postgres FTS · Meilisearch · Algolia | Algolia is paid | Postgres FTS first |
| Analytics | Plausible/Umami (cookieless) · GA4 | GA4 needs consent and is heavier; some ad buyers ask for it | Cookieless first; add GA4 only if ad sales require it |

## 14. Complete agent organization
The full 27-agent registry (role, division, default and escalation model, tools, permissions, outputs, status, activation criteria) is in **`docs/AGENT_REGISTRY.md`**.

Status summary [Verified]:

| Status | Agents |
|---|---|
| **Configured** (subagent file exists in `.claude/agents/`) | ATLAS, ATHENA, IRIS, CHRONOS, MIDAS, SCRIBE |
| **Executed in this session** | **None.** All Milestone-0 work was done by the main session. New subagent files load when the next session starts. |
| **Configurable** in this environment (could be added the same way when their milestone starts) | APOLLO, HEPHAESTUS, AEGIS, ARGUS, HERMES (development); NEXUS, LYNX, VEGA (business research and analysis) |
| **Planned only** (production agents that will run inside the PHOENIXFE newsroom worker, not in Claude Code) | all 13 editorial agents: PHOENIX, ORION, PROMETHEUS, ARES, VULCAN, NOVA, TITAN, VERITAS, CALLIOPE, ECHO, VECTOR, PRISM, PULSE |

Important distinction: **development agents** (Claude Code subagents) help build the product. **Production editorial agents** (PHOENIX, ORION, VERITAS and the rest) will be *code inside the AI newsroom worker*, calling AI APIs that are billed separately from any Claude subscription. They are not Claude Code subagents.

## 15. Model routing strategy
- **Haiku:** SCRIBE (routine docs), ORION (classification), VECTOR (metadata), PULSE (social drafts).
- **Sonnet:** all other agents by default.
- **Opus:** only by explicit escalation, recorded in `DECISION_LOG.md` with the reason. ATLAS may escalate for major architecture decisions.
- **Enforcement in development [Verified mechanism]:** the `model:` field in each `.claude/agents/*.md` file pins the model, so a subagent does not inherit the parent's model. **Caveat:** the main session's own model is set by the session configuration. The founder should start routine sessions on Sonnet.
- **Enforcement in production [Recommendation]:** a routing table in the newsroom database maps each pipeline step to provider, model, maximum tokens and maximum cost. Each step logs the model actually returned by the API. Escalation requires a recorded reason. There are daily and monthly budget caps with a hard stop.

## 16. Resource permission strategy
- **Development:** each subagent file lists only the tools it needs (for example, ATHENA has search and fetch tools but no file writing; SCRIBE writes only Markdown by instruction; CHRONOS can run Bash for Lighthouse but has no Git push). Tool lists are enforced by Claude Code. **File-path limits are not enforced by subagent files.** That needs hooks or separate worktrees, planned for Milestone 2.
- **Secrets:** none exist yet. When they do, they go into environment secrets (claude.ai environment settings or the host's secret store), never into the repository and never into prompts.
- **Production:** each editorial agent runs with a scoped service role: it may read assigned articles and approved sources and write only its own pipeline step's output. **No agent role has publish permission**; only human editor accounts do. External web content is passed to models as delimited untrusted data, and tool calls are disabled for steps that process it (prompt-injection containment).

## 17. AI newsroom architecture proposal [Recommendation]
- **One small step per agent, not one big agent.** Each pipeline state from the brief (DISCOVERED → … → PUBLISHED) is a database row transition performed by one worker step, with input and output stored.
- **Data model (core tables):** `story_candidates` (discovered items, source URL, source date, discovered_at, dedupe hash), `research_briefs`, `claims` (each important claim linked to evidence URLs and a status: confirmed / rumour / leak / allegation / opinion), `drafts` and `revisions`, `translations`, `fact_checks` (VERITAS output, independent of the drafter), `approvals` (human only), `publications`, `corrections`, `agent_runs` (agent, step, provider, model, tokens in/out, cost, latency, outcome, error).
- **Provider-neutral adapter:** a single interface `generate({task, input, schema, budget})` with adapters per provider (Anthropic, OpenAI, Google, local). Outputs are validated with Zod schemas.
- **Independence of fact-checking:** VERITAS runs in a separate call, ideally on a different model or provider from the drafter, sees the claims and evidence but not the drafter's reasoning, and can only mark claims "supported", "unsupported" or "needs research".
- **Volume control as policy:** a daily article cap and a duplicate/rewrite detector. Articles without original value (analysis, local angle, primary-source synthesis) are rejected. This is both quality policy and protection against Google's scaled-content-abuse policy.
- **Failure handling:** idempotent steps, retries with backoff, a dead-letter state ("Failed") visible in the admin, and a site that never depends on the AI worker being up.
- **Admin visibility:** pending / active / completed / failed / needs-approval queues built from real `agent_runs` rows only, never simulated activity.

## 18. Business model considerations
**Verified context [Source]:**
- Romania's digital ad investment grew ~10% to ~€327M last year and is forecast at ~2% growth to ~€334M in 2026. Search and social take ~70% of budgets; display and video ~15% (versus ~20% in Western Europe) (Media Fact Book 2026, via wall-street.ro).
- 2Performant (listed on BVB) is the main Romanian affiliate network. It bought Profitshare (eMAG group) in 2025, and eMAG's owner became a shareholder. Its Q1 2026 report describes per-category commission recalibration and network-commission growth.
- Statista estimates Romania's online games revenue at ~US$10M (2025) — a small direct market. Note that search results mix gaming with gambling statistics, so care is needed.

**Assessment [Recommendation]:**
1. **Affiliate (hardware buying guides, deals) is likely the strongest early revenue line** in Romania: high purchase intent, local retailers (eMAG, Altex, PC Garage — commission rates not yet verified), and it suits VULCAN's vertical. It must have clear disclosure and editorial independence.
2. **Display advertising** needs scale and will be modest at first in Romania. Start with one ad network once traffic exists, with fixed slots and no pop-ups.
3. **Newsletter** (bilingual weekly digest) is the main defence against search volatility; sponsorship comes later.
4. **Partnerships and sponsored content:** clearly labelled, under a separate "Partner" design treatment.
5. **English edition:** much larger ad market but a fiercely competitive one; the differentiator is the regional angle and trust signature, not volume.

**No revenue projections are given.** There is not enough verified data, and the brief forbids presenting speculative revenue as fact. MIDAS should build a model in Milestone 7 from real traffic data.

## 19. Estimated cost categories
All figures are **rough monthly ranges from prior knowledge, not verified quotes**. They must be confirmed before any purchase.

| Category | Early stage (Milestones 2–5) | Notes |
|---|---|---|
| Domain | already owned | renewal only |
| Hosting (app) | €0–25 | Vercel Hobby is not for commercial use; Pro is per seat. A VPS is ~€5–20 |
| Database | €0–25 | managed Postgres free or entry tiers |
| Object storage + CDN for media | €0–10 | grows with images |
| Email / newsletter | €0–30 | depends on list size and provider |
| Analytics | €0–15 | self-hosted Umami ≈ €0 |
| **AI API usage (production newsroom)** | **depends entirely on volume** | Formula: articles/day × steps × tokens/step × price. Will be measured in a capped pilot in Milestone 5, with a hard monthly budget cap set by the founder |
| Licensed imagery | variable | the largest hidden cost for an image-led design (ASCENT) |
| Paid research tools (Similarweb/Semrush) | optional | only with approval |
| Claude subscription (development) | existing | does **not** include production API usage |

## 20. Security and editorial risks
| Risk | Impact | Mitigation |
|---|---|---|
| Prompt injection via scraped sources | Agents manipulated into false claims or actions | Treat source text as data; no tools in steps that read it; schema-validated outputs; human approval |
| Hallucinated facts, quotes or benchmarks | Credibility and legal risk | Claim–evidence linking; independent VERITAS; "needs research" state; a hard rule that there are no hands-on claims without a human test |
| Scaled-content penalty from Google | Traffic collapse | Volume caps, an originality requirement, human approval |
| Copyright (text and images) | Legal | No copying of source articles; licence records for each image; AI images labelled |
| Accidental publication of drafts | Reputation | Publish only via approval record; drafts never served by public routes; `noindex` on previews |
| Credential leakage | Account takeover | No secrets in the repository; secret scanning; 2FA for editors; least-privilege service roles |
| GDPR / ePrivacy (RO/EU) | Fines, trust | Cookieless analytics first; a consent platform before ads; privacy policy; data retention rules |
| Single-provider AI lock-in | Cost and outage risk | Provider adapter; at least two providers tested in Milestone 5 |
| Undisclosed commercial relationships | Trust; legal (consumer protection) | Mandatory affiliate and sponsor labels in the content model |

## 21. Development roadmap
The roadmap follows the brief's Milestones 0–8, with these acceptance criteria proposed for the next two:
- **Milestone 1 — Brand & design system.** Done when: the wordmark is chosen; token sets for both themes pass AA contrast (automated check); the type scale is set; 15–20 core components are prototyped (header, wire item, story lead, shelf, article header, provenance box, source list, review verdict, ad slot, newsletter block, footer, buttons and inputs); homepage, article, category and mobile prototypes are approved by the founder; the remaining competitor inspection (D1) is complete.
- **Milestone 2 — Public website** with static demo content (marked `noindex`). Done when: Lighthouse lab LCP ≤ 2.5 s and CLS ≤ 0.1 on mobile emulation for home and article pages; axe-core reports 0 serious or critical issues; RO/EN switching works with correct `hreflang`; Playwright end-to-end tests pass in CI.

## 22. Recommended next milestone
**Milestone 1 — Brand & Design System**, starting with the founder's choice of design direction (D2). Before Milestone 1 design decisions are locked, complete the live competitor inspection (D1), since it is cheap and fills the main research gap.

## 23. Decisions requiring founder approval
| # | Decision | Recommendation |
|---|---|---|
| D1 | Allow competitor sites for research: add the 12 publications (and their image/CSS CDNs) to this cloud environment's allowed hosts in claude.ai settings, **or** run the research step in Claude Desktop on your computer | Yes; needed for real screenshots and performance tests |
| D2 | Design direction | CINDER + LEDGER provenance + ASCENT flame markers |
| D3 | Admin CMS: fully custom vs Payload-based | Payload-based, after a 2-day spike in Milestone 3 |
| D4 | Hosting for development previews | Vercel + EU-region managed Postgres for Milestones 2–4; re-evaluate before production |
| D5 | Default language and theme | `/ro` default; theme follows the device, with CINDER dark as the brand default |
| D6 | Slogan "Rise above the ordinary." | Keep it for now; consider a Romanian version ("Mai presus de obișnuit." as a starting idea for ECHO) |
| D7 | Budget ceiling for AI API usage in the Milestone-5 pilot | Founder to set a monthly cap |
| D8 | Whether to pay for a traffic research tool (Similarweb/Semrush) | Optional; only if Romanian competitor sizing matters for MIDAS |

## 24. Research sources
Accessed 30 Nov 2026 via web search. Not independently verified unless stated.
- Digitrendz — The Verge homepage 2026: https://digitrendz.blog/?p=171104
- Talking Biz News — The Verge has a new homepage: https://talkingbiznews.com/media-news/the-verge-has-a-new-homepage/
- Nieman Lab — The Verge 2022 redesign: https://www.niemanlab.org/2022/09/the-verge-goes-back-to-bloggy-basics-with-a-new-redesign/
- Axios — The Verge 2022 redesign: https://www.axios.com/2022/09/13/verge-goes-after-twitter-new-redesign
- pulse.bot — "Half a Gigabyte of Ads" (PC Gamer commentary): https://www.pulse.bot/media/blogs/half-a-gigabyte-of-ads-66916e2c-d84c-4a19-ad27-2742ee95c3e6
- Aftermath — Eurogamer layoffs: https://aftermath.site/eurogamer-layoffss-ign/
- VGC — Eurogamer cuts: https://www.videogameschronicle.com/news/games-media-set-for-more-layoffs-as-ign-owned-eurogamer-cuts-editorial-staff
- Axios — Vox sells Polygon: https://www.axios.com/2025/05/01/vox-media-polygon-sells
- Kotaku — Polygon sold to Valnet: https://kotaku.com/polygon-sold-vox-media-valnet-layoffs-digital-gaming-1851778655
- FIPP — WIRED card-based site: https://www.fipp.com/news/the-new-card-based-wired-site/
- It's Nice That — WIRED US redesign: https://www.itsnicethat.com/articles/wired-us-redesign
- Chrome UX Report release notes: https://developer.chrome.com/docs/crux/release-notes
- HTTP Archive Web Almanac 2025, Performance: https://almanac.httparchive.org/de/2025/performance
- Press Gazette — search fragmenting: https://pressgazette.co.uk/publishers/search-isnt-dead-its-fragmenting-how-to-manage-google-traffic-decline/
- Search Engine Land — AI Overviews cut clicks: https://searchengineland.com/google-ai-overviews-cut-search-clicks-471497
- CJR — Traffic apocalypse: https://www.cjr.org/analysis/traffic-apocalypse-google-ai-overviews-killing-click-throughs-news-sites.php
- Google Search Central — March 2024 spam policies: https://developers.google.com/search/blog/2024/03/core-update-spam-policies
- GSQI — August 2026 spam update case studies: https://gsqi.com/marketing-blog/august-2026-google-spam-update-case-studies/
- wall-street.ro — Premium advertising on Romanian sites in 2026: https://www.wall-street.ro/articol/media-and-advertising/cat-costa-publicitatea-premium-pe-site-urile-romanesti-in-2026
- 2Performant Q1 2026 operational report (BVB): https://www.bvb.ro/info/Raportari/2P/2P_20260409084944_Operational-Report-Q1-2026-EN.pdf
- Romania Insider — 2Performant completes Profitshare acquisition: https://www.romania-insider.com/2performant-finalizes-profitshare-ro-bulgaria-may-2025
- Statista — Online games, Romania: https://statista.com/outlook/amo/media/games/online-games/romania
- Semrush — playtech.ro competitors: https://tr.semrush.com/website/playtech.ro/competitors
- npm registry (package versions, verified directly): https://registry.npmjs.org/

## 25. Known limitations
1. No live competitor inspection, screenshots or competitor performance measurements (network policy). Section 4.3 is hypothesis only.
2. Web search returns summaries; several sources are vendor blogs or single commentators and are labelled as such.
3. No Romanian competitor traffic data.
4. Prototype imagery is placeholders; the concepts have not been tested with real photography.
5. Prototype performance was not measured with Lighthouse (prototypes are not production code; measurement starts in Milestone 2).
6. Accessibility of the prototypes was designed for (focus states, labels, contrast intent) but not audited with automated tools.
7. The six configured subagents have not yet been run; their effectiveness is untested.
8. Cost figures are unverified estimates.

---

## Summary for strategic review (for sharing with ChatGPT)

PHOENIXFE.RO Milestone 0 is complete within the limits of the environment. The repository was empty, so there is nothing to migrate. Live competitor inspection was blocked by the cloud network policy, so competitor findings come from published sources and clearly labelled hypotheses. A live pass is recommended before Milestone 1 locks decisions. Three original directions were prototyped as responsive HTML and rendered at desktop and mobile in both themes: CINDER (dark premium editorial with a permanent chronological "Wire" beside a curated hero), LEDGER (light, transparency-first, with a "Verification Desk" sorting stories by confirmed, rumour and leak) and ASCENT (cinematic magazine with a four-colour "flame scale" for verticals). The recommendation is CINDER plus LEDGER's per-story provenance line plus ASCENT's vertical colour markers. The trust signature is the main strategic differentiator, because AI Overviews are cutting search traffic and Google penalises scaled AI content. The proposed stack is Next.js 16, TypeScript, Tailwind 4 and PostgreSQL (Drizzle). The newsroom is a separate worker with a provider-neutral model adapter, a database-enforced human approval gate and per-step cost logging. The key open question is a fully custom admin versus a Payload-CMS foundation. The likely early revenue is Romanian hardware affiliate (via 2Performant-network retailers), then newsletter, then display ads. No revenue figures are claimed. Founder decisions D1–D8 are listed in §23.

**STOP — awaiting founder approval. No implementation, installation, deployment or automation has been started.**
