# Hosting and costs (Decision D4)

Author: ATLAS · Date: 2026-11-30 · Status: PROPOSAL. Nothing was purchased, signed up for or deployed.

## 0. How to read this document

- Every price has a source URL and access date **2026-11-30**. Access was via web search summaries only: the session could not open vendor sites directly (vercel.com, neon.com, supabase.com, hetzner docs, figma.com are outside the session's allowed network). So **no price below was read from the vendor's page by me**. Treat all as **[Search-verified]** (the search summary quoted the vendor/doc page) or **[Third-party]** or **[Not verified]**. The founder or a later session with the vendor hosts allowed should re-confirm before any purchase.
- Prices are in the vendor's currency (USD or EUR) and **excl. VAT** unless stated. I do not convert currencies. Romanian VAT must be added if the buyer is not VAT-exempt **[Not verified; check rate and the company's VAT status]**.
- Estimates are marked "est." and follow the traffic assumptions in section 2.

## 1. The options

| Option | Summary |
|---|---|
| A. Vercel + EU managed Postgres | Fastest to operate, previews per change, graphical dashboards |
| B. EU VPS (Hetzner) + Coolify | Cheapest at scale, EU data by default, more operations work |

## 2. Traffic assumptions (explicit)

| Item | 50k page views/month | 500k page views/month |
|---|---|---|
| Average HTML + JS + CSS per view | 0.15 MB | 0.15 MB |
| Average images per view (optimised AVIF/WebP, via CDN) | 0.6 MB | 0.6 MB |
| Total transfer per view | ~0.75 MB | ~0.75 MB |
| Monthly transfer (est.) | ~40 GB | ~375 GB |
| Cache hit rate for article pages (ISR/CDN) | 95%+ | 95%+ |
| Media library size (images, 12 months) | 5-20 GB | 20-60 GB |
| Newsletter subscribers / sends per month | 1,000 / 4 sends (4,000 emails) | 10,000 / 4 sends (40,000 emails) |
| Admin users | 3 (founder, editor, author) | 5-8 |

These are assumptions for budgeting, not forecasts. Real numbers come from Vercel's usage page or server logs after the first month. Heavy video embeds, ad scripts and large hero images would change them.

## 3. Option A: Vercel

### 3.1 Prices

| Item | Price | Source (accessed 2026-11-30) | Status |
|---|---|---|---|
| Hobby plan | Free. **Personal, non-commercial use only** | https://vercel.com/docs/plans/hobby-plan and https://vercel.com/docs/accounts/plans/hobby (fair-use guidelines) | Search-verified |
| Pro plan | $20/month platform fee, includes 1 deploying seat and $20 usage credit | https://vercel.com/docs/plans/pro-plan | Search-verified |
| Additional deploying seat (Owner/Member) | $20/month each; Viewer seats free and unlimited | https://vercel.com/docs/plans/pro-plan; viewer detail from https://www.withorb.com/pricing-atlas/vercel | Seat price search-verified; free viewers **third-party** |
| Fast Data Transfer | Pro: 1 TB/month included, then from $0.15/GB. Hobby: 100 GB | https://vercel.com/pricing | Search-verified |
| Edge Requests | Pro: 10M/month included (one Vercel page shows a different tier at $2 per 1M overage) | https://vercel.com/docs/plans/pro-plan, https://vercel.com/pricing | Partly verified; confirm |
| Function Active CPU (Fluid) | Pro: 4 h/month included, from $0.128/h, region-dependent (one regional page lists $0.168/h) | https://vercel.com/pricing, https://vercel.com/docs/fluid-compute/pricing | Search-verified; Frankfurt rate **not verified** |
| Image optimisation, ISR read/write, memory, Blob | | | **Not verified** |

### 3.2 Hobby: not for us once the site is commercial

Hobby is limited to personal, non-commercial use. PHOENIXFE.RO will carry ads, affiliate links and possibly sponsorships, so it is commercial at launch. For development, a company-owned commercial project is arguably also commercial use; I cannot confirm how Vercel enforces this for private previews. **Recommendation: plan on Pro from the day the founder wants shared previews**, and treat Hobby as acceptable only for a purely private, non-revenue experiment with the founder's own risk acceptance. Violating the terms risks suspension of the deployment.

### 3.3 Where costs grow

- **Seats**: $20 per additional person who deploys or has a Member role. Editors who only log in to the CMS admin on the site are **not** Vercel seats (they are users of our app). Developers, and the founder if they want to see deployment logs, are. Budget 1-2 seats.
- **Bandwidth**: 1 TB included covers the 500k scenario (~375 GB est.), so overage is unlikely until about 1.3M page views, or sooner with heavy images or video. Overage at $0.15/GB means 1 TB extra = $150.
- **Function usage**: Payload's admin and any uncached request run as functions. With ISR the public pages are mostly cached, so function cost stays small. Risk: crawlers and bots hitting uncached search/archive URLs, and the AI-newsroom admin screens. Mitigation: rate limiting and a **spend limit/alert** in the dashboard (feature name and availability **[Prior, confirm]**).
- **Image optimisation**: `next/image` optimisation on Vercel is metered **[price not verified]**. Mitigation: serve pre-sized images from object storage (R2 with its own resizing or pre-generated sizes) and keep the transformed count low.
- **Cron**: scheduled publishing (spike S2) needs cron or a queue. Frequency limits by plan **[Not verified]**.
- **The AI worker** is a long-running separate service and **does not fit** serverless functions. It needs its own small host, see 6.3.

### 3.4 EU data residency (Vercel)

- Functions can be pinned to a region. Frankfurt (`fra1`) is the usual EU choice **[Prior, confirm in Project Settings > Functions]**. Vercel documents regional pricing pages (e.g. https://vercel.com/docs/pricing/regional-pricing/dub1 for Dublin) **[Search-verified existence; Frankfurt page not checked]**.
- Static assets and cached pages are served from a global edge network. Visitor IPs are processed at the edge worldwide. That is normal for a CDN but the privacy policy must say so.
- The database and object storage are what hold personal and editorial data, and these are kept in the EU (below).
- Vercel is a US company. Data transfer mechanism (DPA, standard contractual clauses) must be reviewed by the founder's legal adviser **[Not verified]**.

## 4. Managed Postgres (EU) comparison

| | Neon | Supabase | Scaleway Managed DB (EU-native, France) |
|---|---|---|---|
| Free tier | Free plan: 100 CU-hours/project/month, **1 GB storage per project** (older sources say 0.5 GB), no overage billing, up to 100 projects. https://neon.com/faqs/free-plan-limits-and-quotas, https://neon.com/docs/changelog/2026-10-02 | 500 MB DB, 2 active projects, 5 GB egress; **pauses after about a week of low activity**. https://supabase.com/pricing.md, https://www.activepieces.com/blog/supabase-pricing-free-tier-limits-pro-costs-egress | None found |
| Paid entry | Launch: pay-as-you-go, **$0.106/CU-hour**, **$0.35/GB-month**, no monthly minimum, autoscale to 16 CU. https://neon.com/pricing, https://neon.com/docs/introduction/limits | Pro **$25/month**, includes $10 compute credit (one Micro instance), 8 GB DB, 250 GB egress, 100 GB file storage; then $0.125/GB DB, $0.09/GB egress. https://supabase.com/docs/guides/platform/billing-on-supabase | DB-DEV-S (2 vCPU, 2 GB): **EUR 0.0156/h, about EUR 11.4/month** (730 h, my arithmetic), storage extra, backups EUR 0.03/GB-month, prices before tax. https://www.scaleway.com/en/pricing/managed-databases-pricing/ |
| EU regions | Not confirmed by my sources; check regions page (Frankfurt expected **[Prior]**) | Not confirmed; EU regions exist **[Prior]**, choose at project creation | Paris and Amsterdam zones per Scaleway docs **[Prior]**; EU company |
| Backups / PITR | Free-plan restore window **not verified**; paid window **not verified** | Free: none expected. Pro daily backups **[Prior, not verified]**; PITR is a paid add-on **[Prior]** | Snapshots charged at EUR 0.03/GB-month; retention settings **not verified** |
| Scale to zero | Yes: compute suspends when idle, billed per second | No (Pro has no pausing) | No, always on |
| Fit for Payload | Works with standard Postgres driver via pooled connection string **[Prior]**. Cold start after idle adds latency on first admin request | Standard Postgres via pooler **[Prior]**. We would use only the DB, not Supabase auth/storage | Standard Postgres. Always-on matches the worker |
| Notes | Cheapest to start; usage billing can surprise if the worker keeps compute awake 24/7 | Predictable monthly flat; paying for features we won't use | EU company and jurisdiction; no scale to zero; no free tier |

Neon cost example (est.): 24/7 at 0.25 CU = 0.25 x 730 x $0.106 = about $19/month compute; with scale-to-zero overnight, about $8-12. Storage 2-5 GB = $0.70-1.75. The 24/7 AI worker keeps the DB awake, so for production plan on the 24/7 figure.

**Recommendation [Rec]:** dev: **Neon Free** (EU region) if the founder approves a sign-up; launch: **Neon Launch** or **Scaleway DB-DEV-S** (the latter if EU-company jurisdiction matters more than cost flexibility). Supabase is the weakest fit: we need a database only.

## 5. Other building blocks

| Block | Option | Price | Source (accessed 2026-11-30) | Status |
|---|---|---|---|---|
| Image/object storage | Cloudflare R2 | $0.015/GB-month (10 GB free), Class A $4.50/M (1M free), Class B $0.36/M (10M free), **egress free** | https://developers.cloudflare.com/r2/pricing | Search-verified |
| | EU placement | R2 can be pinned to an EU jurisdiction **[Prior, not verified]** | | Not verified |
| | AWS S3 (eu-central-1/eu-north-1) | Not priced | | **Not verified** (egress is charged on S3, which is why R2 is preferred) |
| Email (transactional + newsletter sends) | Resend | Free (100/day, about 3,000/month per third parties); Pro $20/month for 50,000 emails | https://resend.com/pricing.md, https://www.activepieces.com/blog/resend-pricing-2026-free-tier-plans-and-limits | Free limit search-verified; Pro price **third-party** |
| | Brevo (French company **[Prior]**) | Free 300 emails/day; Starter from $9/month for 5,000 emails | https://www.brevo.com/resend/, https://help.brevo.com/hc/en-us/articles/208589409 | Vendor comparison page |
| Analytics | Umami self-hosted | EUR 0 licence; runs on our host | not priced | Not verified; open source **[Prior]** |
| | Plausible/others cloud | not priced | | **Not verified** |
| Domain | phoenixfe.ro | already owned; renewal only | Discovery §19 | |
| DNS/CDN in front of VPS | Cloudflare free plan | **[Not verified]** | | |
| Error monitoring/uptime | free tiers exist **[Prior]** | not priced | | Not verified |
| AI API usage | Production newsroom | **Not in scope here**; set by founder cap D7 | Discovery §19 | |

Newsletter note: a newsletter list needs unsubscribe, consent records and a sender domain with SPF/DKIM/DMARC. The email provider is a processor; a DPA is required.

## 6. Option B: EU VPS + Coolify

### 6.1 Prices

| Item | Price | Source | Status |
|---|---|---|---|
| Hetzner CX23 (cost-optimised, EU) | **EUR 5.49/month** + EUR 0.50 IPv4 = about EUR 5.99; 20 TB traffic included (EU shared plans) | https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/ (prices valid from 15 June 2026); https://www.bitdoze.com/hetzner-cloud-cost-optimized-plans/ | Search-verified (official docs table), IPv4 and traffic from third party |
| Hetzner CX33 | **EUR 8.49/month**, about EUR 8.99 with IPv4 | same | Same |
| Hetzner CAX11 (Arm) | EUR 5.99 (third parties) vs EUR 7.13 (Hetzner German doc): **sources conflict** | same, https://northflank.com/blog/hetzner-cloud-server-price-increases | Not resolved |
| Availability | Third party reports cost-optimised "Create" buttons disabled on several dates in Sep-Oct 2026: **check stock before planning** | https://www.bitdoze.com/hetzner-cloud-cost-optimized-plans/ | Third-party |
| Backups | Add-on; percentage **not verified** (I recall 20% of server price **[Prior]**) | | **Not verified** |
| Coolify (self-hosted) | Free, Apache-2.0. Coolify Cloud (managed control panel) $5/month for 2 servers, +$3 per extra server | https://coolify.io/docs/cloud-vs-selfhost, https://coolify.io/pricing | Search-verified |

Prices rose sharply in 2026 (EU CX23 from EUR 3.99 to 5.49) and Hetzner has adjusted more than once. Budget a +20% margin.

### 6.2 What runs where

One CX33 (4 vCPU, 8 GB **[Prior spec, not verified]**): Next.js + Payload, PostgreSQL, the AI worker, Umami, Coolify. Database backups to R2 nightly. Cloudflare free CDN in front for caching **[Not verified]**. At 500k views start with one CX33 and split the database to its own server (second CX23, about EUR 6) if the load needs it.

### 6.3 AI worker under Option A

Vercel cannot run the long-lived worker. Add a small EU host for the worker: a CX23 at about EUR 6/month (priced above). This is included in the Option A launch totals.

### 6.4 Operations work (the hidden cost)

OS patching, Postgres upgrades, backup restore drills, TLS, firewall, log disk space, monitoring. Estimated 2-4 hours/month plus incident risk. HERMES owns the runbook, but a person must approve and be reachable. This is the reason A is recommended for Milestones 2-4.

## 7. Monthly totals (USD for A mostly, EUR for B; not converted, excl. VAT)

### 7.1 Development / preview (Milestones 2-4, 3 users, preview deployments, demo data)

| Line | A: Vercel + Neon | B: Hetzner + Coolify |
|---|---|---|
| App hosting | Pro $20 (+$20 if a second seat) | CX23 EUR 5.99 (or CX33 EUR 8.99) |
| Database | Neon Free $0 (EU region, if the founder approves sign-up) | included on VPS |
| Object storage | R2 free allowance $0 | R2 free allowance $0 |
| Email | Free tier $0 | Free tier $0 |
| Worker host | **not needed in dev** (run locally in sessions) | included |
| Backups | Neon free restore window **not verified** | add about EUR 1-2 (not verified) |
| **Total dev** | **about $20-40** (Hobby $0, but see 3.2) | **about EUR 6-12** + EUR 0-5 Coolify Cloud if chosen |

### 7.2 Launch

| Line | A at 50k views | A at 500k views | B at 50k | B at 500k |
|---|---|---|---|---|
| App hosting | Pro $20 + 1-2 extra seats $20-40 | Pro $20 + seats $20-40 | CX33 EUR 8.99 | CX33 EUR 8.99 (+ second VPS EUR 6) |
| Usage overage | $0 (est. 40 GB, inside 1 TB) | $0-60 (est. 375 GB, inside 1 TB; function and image-optimisation risk, **prices not verified**; $20 credit offsets some) | EUR 0 | EUR 0 |
| Database | Neon Launch $8-20 (est.) | Neon Launch $19-35 (est.) | included | included |
| AI worker host | CX23 EUR 6 | CX23 EUR 6 | included | included |
| Object storage (R2) | $0-1 | $1-2 (est. 20-60 GB) | $0-1 | $1-2 |
| Email/newsletter | $0 (free tier) | $20 (Resend Pro) or Brevo Starter $9+ | $0 | $9-20 |
| Analytics | EUR 0 (self-host on worker host) | EUR 0 | EUR 0 | EUR 0 |
| Backups | within DB plan (retention **not verified**) | same | add EUR 2-4 | add EUR 3-6 |
| **Total launch (est.)** | **about $55-105** | **about $95-190** | **about EUR 12-18** | **about EUR 25-45** |

Not included: AI model API usage (founder cap D7), licensed imagery, consent-management platform (cost not researched), paid traffic tools, legal review, VAT, people's time. Option B excludes the founder-approved operator's time.

Reading the table: B is roughly 4-6 times cheaper but trades money for operations effort and single-host risk. At 500k views A is still within a small, predictable range, as long as nothing causes function or bandwidth overage. Both stay well under what ad and affiliate revenue could plausibly cover, but **I make no revenue claim**.

## 8. Configuration needed (described for graphical setup)

The founder (or a trusted person with the founder) clicks through these dashboards. No terminal is needed. **Secrets are typed by the founder directly into the vendor dashboard fields; they are never pasted in chat, committed or put in prompts.** Exact menu names are **[Prior]** and may differ.

### 8.1 Accounts to create (after approval, none created yet)

| # | Account | Purpose | Plan |
|---|---|---|---|
| 1 | GitHub (exists) | Code | existing |
| 2 | Vercel | App hosting, previews | Pro (see 3.2) |
| 3 | Neon (or Scaleway) | Postgres in an EU region | Free in dev, paid at launch |
| 4 | Cloudflare | R2 bucket (EU) and DNS | R2 pay-as-you-go (needs a payment method even for free allowance **[Prior]**) |
| 5 | Resend or Brevo | Email | Free |
| 6 | Hetzner (Option B) | VPS | pay-as-you-go |

Use a shared team mailbox or the founder's own address as owner, with 2FA enabled on every account. Billing is held by the founder.

### 8.2 Regions

| Component | Setting |
|---|---|
| Vercel Functions | Region Frankfurt (`fra1`) **[Prior]** |
| Postgres | EU region next to it (Frankfurt for Neon/Supabase **[Prior, confirm]**; Paris for Scaleway). Same area as functions to keep latency low |
| R2 | EU jurisdiction/hint **[Prior]** |
| Email provider | EU sending region if offered **[Not verified]** |
| Hetzner (B) | Falkenstein or Nuremberg (Germany) or Helsinki |

### 8.3 Environment variables (names only; values entered by the founder in the dashboard)

| Name | Purpose | Where used | Public? |
|---|---|---|---|
| `DATABASE_URI` | Postgres pooled connection string | server only | No (mark Sensitive) |
| `DATABASE_URI_READONLY` | Read-only DB role for public pages | server only | No |
| `PAYLOAD_SECRET` | Signs CMS sessions (only if Payload chosen) | server only | No |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Media storage | server only | No |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs | browser and server | Yes (not a secret) |
| `PREVIEW_SECRET` | Signs draft-preview links | server only | No |
| `REVALIDATE_SECRET` | Authorises on-demand page refresh | server only | No |
| `EMAIL_API_KEY`, `EMAIL_FROM` | Transactional/newsletter email | server only | No / yes |
| `AI_SERVICE_TOKEN` | Account of the AI worker (no publish right) | worker only | No |
| `AI_PROVIDER_KEYS` | Model API keys | **worker only, never in the web app** | No |

Rule: anything with the prefix `NEXT_PUBLIC_` is visible to every visitor. No key ever uses that prefix. Separate values for Preview and Production environments, and a **different database** for Preview than for Production.

### 8.4 Vercel project settings, in order

1. Import the GitHub repository, framework Next.js (auto).
2. Settings > Functions: region Frankfurt.
3. Settings > Environment Variables: add each name above, mark secrets as Sensitive, scope them (Production / Preview / Development).
4. Settings > Deployment Protection: **turn on protection for Preview deployments** so only signed-in team members can open them; for founder review add the founder as a Viewer. Public staging stays protected until launch approval.
5. Settings > Domains: add `phoenixfe.ro` only at launch. During development use the auto-generated `*.vercel.app` preview URL. Add `www` redirecting to the apex (or the reverse, one canonical). Set DNS records at the registrar/Cloudflare as shown by Vercel.
6. Settings > Billing: set a **spend alert and limit** at a figure the founder approves (for example $50 over the plan) **[Prior; confirm available]**.
7. Settings > Git: production branch `main`; previews for every other branch.
8. Settings > Security: enable 2FA on all members.
9. Add `robots.txt` and `X-Robots-Tag: noindex` for all non-production hosts (done in code; verified by the spike P3).

### 8.5 Database and storage

1. Neon: new project, **EU region**, create two databases or branches: `production` and `preview`. Create three roles: owner (migrations only), app (read/write limited), readonly (public pages), and a worker role with column-level permissions on its own tables. Enable the longest backup/restore window the plan offers and **test a restore** before launch.
2. R2: one bucket per environment, public access only through a custom domain (e.g. `media.phoenixfe.ro`), API token scoped to that bucket, no account-wide tokens.

### 8.6 Launch checklist items (Milestone 8)

Domain DNS and HTTPS, `www` redirect, preview protection reviewed, production database restore test, backup schedule shown to the founder, secrets rotated once, billing alerts on, privacy policy lists the processors (Vercel, DB provider, Cloudflare, email provider), cookie-consent decision recorded.

## 9. Recommendation and open points [Rec]

1. Follow Discovery §12: **A for Milestones 2-4** with **Neon Free** (EU) for the database and **Vercel Pro** for previews, about $20-40/month, started only when the founder approves spending. Until then, all work runs locally in sessions at no cost, with screenshots as evidence.
2. Re-evaluate before Milestone 8. If the traffic or the bill grows, or the operator is available, move to B (about 4-6 times cheaper). To keep that option open: no Vercel-only features in the code (no Vercel KV/Blob lock-in; use S3-compatible storage, plain Postgres, a Postgres-backed queue).
3. Scaleway is the sensible swap if EU-company jurisdiction for the database becomes a requirement.

Open points: (a) vendor pages need re-reading with hosts allowed (vercel.com, neon.com, supabase.com, docs.hetzner.com, cloudflare.com), (b) Frankfurt function price, image-optimisation price and cron limits on Vercel, (c) Neon EU region list and restore windows, (d) Hetzner backup price and CAX11 conflict, (e) VAT status of the buyer, (f) consent platform cost, (g) legal review of US processors.
