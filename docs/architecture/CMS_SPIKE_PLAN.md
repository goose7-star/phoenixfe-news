# CMS Spike Plan: Payload 3 vs fully custom (Decision D3)

Author: ATLAS · Date: 2026-11-30 · Status: PROPOSAL for founder approval. Nothing has been installed, no spike has been run.

Tags: **[Verified]** checked on 2026-11-30 · **[Source]** third-party, unverified · **[Prior]** model knowledge, to be confirmed by the spike · **[Rec]** recommendation.

## 1. Purpose and rules

The spike decides D3 on evidence instead of opinion. It builds the smallest slice of the newsroom that can prove or disprove every requirement that is hard to retrofit: human-approval gate, bilingual pairs, corrections, claim labels, audit. The same criteria are applied to the custom alternative so the two are comparable.

Ground rules (from CLAUDE.md):
- The spike lives in a **throwaway workspace outside the product code** (own folder/branch, deleted or archived after the decision). It is never merged as the product.
- All content is **fictional and labelled as such**. No real sources, quotes or benchmarks are invented; test claims are marked "demo".
- No spending, sign-ups or third-party contact. Database: a disposable local Postgres inside the working session. A hosted free-tier DB needs separate founder approval.
- The founder never runs a command. Evidence is delivered as screenshots, step captures and a one-page result sheet (section 6).
- Results are recorded as PASS / FAIL / PARTIAL with evidence. No criterion is marked PASS without a captured artifact.
- Package installation inside the spike workspace needs the founder's explicit go-ahead ("start the spike") because no installs are approved yet.

## 2. Time box

| Block | Duration | Content |
|---|---|---|
| Gate G0 | 2 h | Licence, project health, version compatibility (section 3). Fail = stop, go custom. |
| Day 1 | 1 day | Payload + Postgres + Next 16 skeleton. Roles (R), workflow and DB approval gate (W), audit (A). |
| Day 2 | 1 day | Translation groups (T), claims and sources (C), corrections (X), media (M), revisions (V). |
| Day 3 AM | 0.5 day | Scheduling (S), preview (P), public-site independence (I), export/exit (E). |
| Day 3 PM | 0.5 day | Custom-alternative assessment (section 5), result sheet, demo preparation. |
| Demo | 30 min | Founder watches (section 6). |

Hard stop at **3 working days**. Unfinished criteria are recorded as "not demonstrated" (counts as FAIL for Must items). No extension without a logged founder decision.

## 3. Gate G0: licence and project health

Run first. Record dates.

| Check | Result so far | Pass rule |
|---|---|---|
| Latest version | `payload` 3.94.2, `@payloadcms/next` 3.94.2, `@payloadcms/db-postgres` 3.94.2. npm registry, 2026-11-30 **[Verified]** | Exists, installable |
| Licence | MIT on all three packages. npm registry, 2026-11-30 **[Verified]** | OSI-approved permissive, no paid tier needed for features we use |
| Next.js compatibility | `@payloadcms/next` peer range includes `>=16.4.5 <17`; our target next is 16.4.6. **[Verified]** | Peer range satisfied |
| Node | engines `^22.23.5 \|\| ^24.22.3 \|\| >=26.13.1`; the sandbox runs 22.23.5 **[Verified in Discovery §2]** | Node 22 LTS acceptable |
| Postgres layer | `db-postgres` depends on drizzle-orm 0.45.2 **[Verified]**, close to our own Drizzle lean (0.45.4) | Same major line |
| Release cadence | 3.90.0 dated 2026-09-18 per a release-mirror site **[Source]**; 3.91.0 and 3.92.0 release posts exist on payloadcms.com **[Source]**; latest on npm is 3.94.2 | Spike must record the dates of the last 5 GitHub releases; PASS if at least one release in the last 45 days |
| Security record | Payload published a security update for 3.x and 4.0 canary tied to 3.90.0 **[Source]** | Spike reads the advisory; PASS if fixes are shipped and our pinned version is at or above them |
| Ownership | Payload team joined Figma; Figma says it will keep investing in the open-source project. Sources disagree on the year (2025 vs April 2026) **[Source]**, vendor sites blocked in this session | Spike records the date from the primary announcement and the project's stated licence commitment. Risk is recorded, not disqualifying: MIT code can be forked |
| Hosted offering | One secondary source says Payload Cloud stopped new sign-ups **[Source]** | Irrelevant if we self-host (our plan). Record only |
| Open issues | Not checked | Spike scans open bugs labelled with drafts, versions, localization, access control; PASS if no unresolved bug blocks a Must criterion |

G0 fail (no release in 45 days, unpatched critical advisory, licence change away from MIT) means **stop and choose custom**.

## 4. Acceptance criteria

Priority: **M** = Must pass (any failure blocks the choice), **S** = Should pass (counts toward score). "Evidence" is what the founder sees or the result sheet records. Where a test says "bypass", the attacker model is: a logged-in user with the lowest relevant role, and the AI service account, using the HTTP API, the in-process Local API and, for DB items, a direct SQL session with the application's DB role.

### 4.1 Roles and permissions (R)

Roles: **author**, **editor**, **founder/admin**, **ai_service** (machine account, no publish right).

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| R1 | Role matrix: author creates and edits own drafts only; editor edits any draft, moves to in review/approved, cannot change roles; founder/admin manages users and publishes; ai_service creates drafts and claims only | Matrix of 4 roles x 10 actions matches the spec exactly, each cell tested through the HTTP API (allowed or 403) | M |
| R2 | ai_service attempts every publish-related action: set status to approved/scheduled/published, create an approval record, edit a published article, delete an audit row | All rejected; every rejection is logged | M |
| R3 | ai_service credentials are an API key or token that cannot log in to the admin UI and carry a separate DB role (if direct DB access is used by the worker) | Verified by login attempt and by `\du`-style role inspection in the result sheet | M |
| R4 | Editor accounts support 2FA (built-in, plugin or via an auth provider) | Working 2FA enrollment and login demonstrated, or a documented, tested route to it | S |
| R5 | Local API trap **[Prior]**: server-side code calling the CMS's in-process API may skip access rules by default. Test that approval and publish rules still hold when called that way (through hooks or DB triggers) | Violation attempt from server code is rejected | M |

### 4.2 Workflow, approval and audit (W, A)

States: `draft` -> `in_review` -> `approved` -> `scheduled` -> `published`. A rejected review goes back to `draft`. `unpublished` and `archived` are allowed from `published`.

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| W1 | Happy path for one RO article through all states, by the right roles | Each transition performed by an allowed role, timestamps recorded | M |
| W2 | **Approval record**: `approved` requires a row in an `approvals` table: article id, language, **content hash or revision id**, approver (human user), time, optional note | Row created only by editor or founder, never by author or ai_service | M |
| W3 | **Database enforcement**: with the app DB role in a raw SQL session, `UPDATE ... SET status='published'` (and `scheduled`) on an article lacking a valid approval is rejected by a trigger or constraint | SQL error captured as evidence. UI-only blocking is a FAIL | M |
| W4 | Approval is bound to the exact content: any edit of title, body, claims or sources after approval invalidates the approval and returns the article to `in_review` | Edit then publish attempt rejected | M |
| W5 | Approver is a human user with role editor or founder; ai_service user id can never appear as approver (FK/CHECK) | Insert attempt fails in SQL | M |
| W6 | Four-eyes **[Rec]**: approver differs from the author | Configurable rule works. Founder may decide to waive it for a small team | S |
| W7 | Automatic publication and unpublication happen only through the same gate (scheduler cannot publish an unapproved article) | Scheduler run against an unapproved scheduled row does nothing and logs a refusal | M |
| A1 | **Audit log**: append-only table written by DB triggers (not only application hooks) for every state change, approval, role change, edit of a published article, media licence change | Row has actor, role, action, entity, before/after hash, timestamp | M |
| A2 | Tamper resistance: the app DB role has no UPDATE or DELETE on the audit table; an attempt fails | SQL error captured | M |
| A3 | Audit viewable in a founder-readable screen, filterable by article | Screenshot | S |

### 4.3 RO/EN translation groups (T)

The spike must pick and justify one data model: (a) one document per language joined by a `translation_group_id`, or (b) one document with localized fields and per-locale status. Whichever passes all T tests wins.

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| T1 | RO and EN versions each have their own title, slug, description, SEO title/description, OG image, body, status and approval | Edit one, the other stays unchanged | M |
| T2 | Publish RO while EN stays draft. Then publish EN later with its own approval | RO is public at `/ro/...`, EN returns 404 publicly and is absent from sitemap and hreflang | M |
| T3 | Slug uniqueness per language only; the same slug may exist in both languages | Both saved | M |
| T4 | Untranslated handling: a RO-only article, visited at `/en/...` slug, shows a clear "not yet available in English, read the Romanian version" notice (or 404 with link), is not indexed under EN, and has a self-canonical in RO only | HTML inspected | M |
| T5 | hreflang data: when both languages are published, each page outputs `hreflang` for ro, en and `x-default` (-> /ro) plus self-canonical. When one is unpublished, the alternate disappears on both pages next revalidation | Output captured both ways | M |
| T6 | Translation group view: editor sees both versions side by side with the status of each and can start the missing one | Screenshot | S |
| T7 | A correction in one language flags the other language as "needs review" (not auto-published) | Flag visible | S |
| T8 | Romanian diacritics (ș ț ă î â) survive storage, slug generation (slug rules strip diacritics deterministically, both comma-below and cedilla forms normalise to the same slug) and full-text search | Round-trip test strings captured | M |
| T9 | Admin works with `next-intl` routes: public `/ro` and `/en` coexist with `/admin` in one Next.js app without route conflicts | Both reachable in one build | M |

### 4.4 Corrections and updates (X)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| X1 | A published article cannot be edited silently: changing body, title, claims or sources of a published article creates a new draft revision; the live version stays untouched until the revision is approved and published | Live page unchanged while a draft revision exists | M |
| X2 | Each published change carries a **change entry**: type (`correction`, `update`, `clarification`), public note text (RO and EN), timestamp, editor, link to the revision | Entry mandatory for any change to published body/claims/title. Publish is blocked without it (enforced server-side/DB) | M |
| X3 | Public rendering: correction note and "Updated on <timestamp>" shown on the article; full update history list at the bottom; `dateModified` in structured data matches the latest entry | Rendered HTML and JSON-LD captured | M |
| X4 | Change entries are immutable and cannot be deleted, even by the founder (only superseded by a new entry) | UI and SQL attempts fail | M |
| X5 | Cosmetic edits policy **[Rec]**: typo and formatting fixes may be exempt from a public note but still create a revision, audit row and require approval. The exemption flag is itself audited | Policy works as written. The founder decides whether to allow the exemption | S |
| X6 | A correction can be applied to the published RO article without touching EN | Independent | M |

### 4.5 Sources and claim-verification labels (C)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| C1 | `sources` are structured rows: URL, title, publisher, type (primary/secondary), date of source, date accessed, archived-copy URL (optional) | Created and reused across claims | M |
| C2 | `claims` are structured rows linked to the article and language: claim text, label **confirmed / reported / rumour / leak / unverified**, and one or more sources. Discovery §17 also lists allegation and opinion; the spike tests the five required labels and notes that enum extension is a one-line migration | Label is an enum, not free text | M |
| C3 | Rules in server/DB: label `confirmed` needs at least one primary source; `reported` needs at least one source; `unverified` is allowed but flags the article; publish is blocked if any claim has no label | Violation attempts rejected | M |
| C4 | Claims are referenced inline from the rich-text body (numbered markers) and resolved on render | Marker click lists the sources | M |
| C5 | Derived provenance box: source count, primary-source count, worst label present, update time, all computed from data and never typed by hand | Matches CINDER's provenance box | M |
| C6 | Label change history on a published article is audited and counts as a change entry (X2) | Visible in history | M |
| C7 | An AI-service account can add claims and sources but cannot set `confirmed` without a human (that status requires editor sign-off) **[Rec]** | Attempt rejected | S |

### 4.6 Revisions and restore (V)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| V1 | Every save creates a version with author and time. At least 20 versions kept per article without performance issues | List shown | M |
| V2 | Side-by-side diff between two versions, including claims and sources | Screenshot (a plain field-level diff is acceptable) | S |
| V3 | Restore an older version: it becomes a **new draft**, not live, and goes through the gate again | Live unchanged, audit row written | M |
| V4 | Restoring cannot resurrect an old approval | Publish blocked until re-approved | M |

### 4.7 Media (M)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| M1 | Upload requires: licence type (enum incl. `own`, `licensed`, `press-kit`, `cc-by`, `cc-by-sa`, `ai-generated`, `public-domain`), credit line, source URL (when not own), alt text per language | Upload without these fields rejected server-side | M |
| M2 | `ai-generated` licence automatically adds the visible label "AI-generated illustration" in the caption render | Caption HTML | M |
| M3 | Publishing an article that references media with missing or expired licence data is blocked | Rejected | M |
| M4 | Storage goes to S3-compatible object storage (R2 or S3 EU) via an adapter, not the app server's disk | One file stored in a local S3-compatible stand-in (no account created) and served via URL | M |
| M5 | Image sizes/formats (AVIF/WebP) delivered with `next/image`; width/height known to avoid layout shift | Dimensions in DB | S |

### 4.8 Scheduled publishing (S)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| S1 | Approved article scheduled for a time 2 minutes ahead publishes at that time (+/- 60 s) and revalidates its page | Timestamped log and page | M |
| S2 | Scheduling works on the target hosting model: on Vercel (cron or queue) and on a VPS (worker). Spike documents the mechanism and its minimum granularity | Written note. Vercel Hobby cron limits are **[unverified]** | M |
| S3 | Editing a scheduled article cancels the schedule and approval (see W4) | Verified | M |
| S4 | Timezone is explicit (Europe/Bucharest displayed, UTC stored) | Verified | S |

### 4.9 Draft preview (P)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| P1 | Authenticated user can preview a draft, in-review or approved article exactly as the public template renders it, in both languages | Screenshot | M |
| P2 | Anonymous request to the preview URL (or guessing the slug on the public route) gets 404 or login | Captured | M |
| P3 | Preview responses carry `X-Robots-Tag: noindex, nofollow`, `Cache-Control: private, no-store`, and a `noindex` meta tag; previews never enter sitemaps, RSS or search | Headers captured | M |
| P4 | Shareable preview links (for the founder) are signed, expiring (e.g. 24 h) and revocable | Expired link rejected | S |
| P5 | Public routes use a published-only query path; a draft can never be returned by the public data layer, even with a wrong flag | Test with `draft=true` parameter on the public route | M |

### 4.10 Public site independence from admin (I)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| I1 | Public article page is served from static/ISR output; stopping the admin routes (or the CMS process or blocking the admin path) does not break reads of already-published pages | Pages still respond 200 | M |
| I2 | Public data access uses a **read-only DB role** limited to published content views | Write attempt from public path fails | M |
| I3 | Admin code is not in public bundles: first-load JS on the article route is at or under the budget (100 KB gzip) in the production build output | Build size table | M |
| I4 | Lab Lighthouse on the spike's article template (mobile emulation): LCP <= 2.5 s, CLS <= 0.1 on the demo page, TBT recorded | Report (lab only; field data comes after launch) | S |
| I5 | Publishing revalidates the affected pages only (on-demand ISR), within 10 seconds | Timestamped | M |

### 4.11 Data export and lock-in exit (E)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| E1 | `pg_dump` of the spike DB restores into an empty Postgres and the schema is human-readable (clear table and column names, no opaque blobs apart from rich text JSON) | Table list in result sheet | M |
| E2 | Without Payload installed, a ~50-line standalone script reads articles, translations, claims, sources and change entries and writes **Markdown + JSON** | Output file for the demo article | M |
| E3 | Rich-text body is stored in a documented format (Lexical JSON **[Prior]**) with a working conversion to HTML/Markdown | Converted sample matches the preview | M |
| E4 | Media records map one-to-one to object-storage keys; files are in our bucket, not in the CMS | Mapping shown | M |
| E5 | Schema changes are plain SQL migrations stored in the repo, and our custom triggers survive a Payload migration or schema push without being dropped **[Prior risk]** | Run a schema change, re-run W3. Triggers still enforce | M |
| E6 | Effort estimate to leave: person-days to move the same content to a custom admin | Written, with reasoning | S |

### 4.12 Operational fit (O)

| ID | Test | Pass condition | Pri |
|---|---|---|---|
| O1 | Runs on Vercel serverless (function size, cold start, connection pooling) and on a Node VPS with the same code | Build deploys to a Vercel-like local emulation, plus a config review. Real deployment stays unapproved | S |
| O2 | The AI worker (separate service) can read and write only its own pipeline tables and create drafts via a narrow API, with no admin dependency | Narrow DB role demonstrated | M |
| O3 | Admin screens usable by a non-technical founder: create article, review, approve, publish in under 10 clicks each without reading docs | Founder-observed in the demo | S |
| O4 | WCAG: admin is not required to meet AA for the founder. The **public** template must, and is not constrained by the CMS | Public template axe run: 0 serious/critical | M |

## 5. The same criteria for the fully custom alternative

For custom the spike does **not** build an admin. It does a 0.5-day paper-and-slice assessment with the same IDs.

| Area | What custom must build (Drizzle + Postgres + Better Auth/Auth.js + own UI) | Estimate method |
|---|---|---|
| R, W, A | Auth, roles, 2FA, state machine, approval table, triggers, audit triggers. The triggers are the same SQL in both options | Thin slice: prove W2-W5 and A1-A2 in plain SQL (0.25 day). This slice is also reused if Payload is chosen (hybrid) |
| T | Translation tables, per-language slug and status, hreflang generator | Paper design plus estimate |
| X, C, V | Change entries, claims/sources UI, versions, diff, restore | Estimate in person-days per criterion, with confidence (low/medium/high) |
| M | Upload UI, licence validation, S3 adapter, image pipeline | Estimate |
| Rich-text editor | Select and integrate one (e.g. a ProseMirror/Tiptap-class editor) with claim markers. Pick on the registry with version check at that time | Estimate, including accessibility of the editor |
| S, P, I, E | Cron/worker, signed preview, ISR, export | Estimate. E scores highest for custom |

Output: a table of **person-days to reach the same pass state** for custom versus Payload (Payload effort = spike time actually spent + estimated remaining customisation). The comparison column "Custom" in the result sheet uses PASS (by design/slice), ESTIMATE (days) or RISK. The estimate is a judgement and is labelled so. If the estimates are within 25% of each other they count as equal.

## 6. Demo script for the founder (graphical, 30 minutes)

Delivered as a screen-capture evidence pack (Playwright screenshots and short step captures) plus the result sheet, presented through the Claude app or a shared Artifact. The founder types nothing. All content is a fictional demo. Test accounts: Author "Demo Author", Editor "Demo Editor", Founder, "AI Service" (shown as a machine account).

| Step | Founder sees | Proves |
|---|---|---|
| 1. Login as Author, write a short RO article, attach 2 sources and 3 claims (one `confirmed` with a primary source, one `rumour`, one `unverified`), upload an image without licence (rejected) then with licence | Forms, validation messages | R1, C1-C3, M1 |
| 2. Author submits to review. Try to publish: the button is missing; then a "forced" attempt via API shows the rejection message | Rejection screen | W2, W3 |
| 3. Editor opens the review queue, reads, approves. Approval record appears with name and time | Approval row | W2, W4 |
| 4. Editor edits one word after approval: approval disappears, status returns to review | Status change | W4 |
| 5. Founder schedules the article for 2 minutes ahead and the page appears on `/ro` on time. Meanwhile `/en/...` shows the "not yet translated" notice | Public page, notice | S1, T2, T4 |
| 6. Create the EN version in the translation group. Publish EN. Show both pages with hreflang data in an inspector panel | hreflang list | T1, T5 |
| 7. Correction: edit the live RO article. The live page does not change. Add a correction note, approve, publish: the note and update history appear; EN is flagged "needs review" | Before/after | X1-X3, T7 |
| 8. AI Service demo: show its draft creation, then its refused publish attempt and the audit entry | Refusal + audit | R2, A1 |
| 9. Revisions: view the diff, restore an old version as draft | Diff screen | V1-V4 |
| 10. Preview link: open as anonymous (404), as editor (works), show `noindex` header on a result panel | Header panel | P1-P3 |
| 11. Independence: show that the public pages still load while the admin is switched off | Two tabs | I1 |
| 12. Exit: show the Markdown/JSON export produced without the CMS and the table list | Files | E1-E3 |
| 13. Result sheet walk-through | PASS/FAIL table | Decision rules |

Negative tests (steps 2, 4, 8) are shown as a captured **evidence panel**: the attempted violation, the exact error, and the audit row it produced.

## 7. Result sheet (filled during the spike)

| ID | Payload result | Custom (slice/estimate) | Evidence file | Notes |
|---|---|---|---|---|
| (one row per criterion above) | PASS / FAIL / PARTIAL / not demonstrated | PASS / est. days / RISK | path | workaround needed? days spent |

Also recorded: calendar days used, number of workarounds, lines of custom code written, and every surprise. Dates of G0 checks are recorded in the sheet header.

## 8. Decision rules

**Pick Payload** when all of these hold:
1. G0 passes.
2. **Every Must criterion passes**, where "pass" may use our own DB triggers, hooks, custom fields or custom admin views on top of Payload (a hybrid counts as Payload as long as the CMS core is unmodified).
3. At least 70% of Should criteria pass.
4. The workaround budget is met: no single Must needed more than 0.5 day of workaround, and the estimated remaining customisation is at most **60%** of the custom estimate for the same scope.
5. W3, W5, A1, A2 and E5 hold **after** a Payload schema migration (our DB-level guarantees must not be fragile).

**Pick custom** when any of these hold:
1. G0 fails.
2. A Must criterion from the set {W3, W4, W5, A1, T1, T2, X1, X2} cannot be made to pass within the 0.5-day workaround budget, or only passes through UI-level code.
3. Payload's data model for translations (T) cannot give independent status per language without breaking drafts/versions, and no clean alternative exists.
4. Estimated customisation effort exceeds 60% of the custom estimate (the saving no longer justifies the dependency).
5. Lock-in test E2/E3 fails (we cannot leave without rewriting content).

**Ambiguous result** (for example, all Musts pass only through fragile patches): ATLAS logs it and recommends **escalation to Opus** for an architecture review of the hybrid design (Payload shell plus our own approval, claim and audit tables), with the result sheet as input. This is a major decision and goes to the founder either way.

**Tie-break:** Payload, because it carries lower maintenance for a small team, provided the exit path (E) passed.

Hybrid note **[Rec]**: whichever way D3 lands, the approval gate, audit and claim rules are written as **plain SQL (tables, triggers, roles)** in our own migrations. That keeps the editorial-integrity rules independent of the CMS and makes switching cheaper.

## 9. Risks of the spike itself

| Risk | Mitigation |
|---|---|
| The spike turns into the product | Throwaway workspace, deleted or archived after the decision, never merged |
| Lab results mistaken for field results | Result sheet labels all performance data "lab" |
| Payload features recalled from memory are outdated | Every **[Prior]** item is confirmed or corrected during the spike with the documentation version used recorded |
| Founder time | Single 30-minute demo plus one written sheet |
| Escalation | The decision is a major one. ATLAS proposes, the founder decides, the decision is logged as DL entry |

## 10. Needed from the founder before starting

1. Approve this plan (or amend criteria and thresholds, especially the 60% rule and the 70% Should threshold).
2. Say "start the spike" to authorise installs inside the isolated spike workspace only.
3. Confirm the cosmetic-edit policy (X5) and four-eyes rule (W6) defaults.
