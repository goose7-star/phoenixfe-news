# D1 Access List: hosts and pages for direct competitor inspection

Author: ATHENA. Date: 2026-11-30. Status: proposal for founder decision D1.

## 0. Access test (Observed, 2026-11-30)
- WebFetch to www.theverge.com, www.theguardian.com and www.eurogamer.net all returned "unable to fetch". Per instruction, no further attempts were made on those sites.
- Nothing in this file comes from loading any competitor page. Every URL pattern, host and "what to measure" item is a plan, not an observation.

## 1. Evidence labels
- **Search evidence**: the domain or host appeared in a web search result on 2026-11-30.
- **Expected**: from general knowledge of how these sites are built; unverified. Confirm on first load (DevTools Network tab, or the blocked-request list the environment reports).
- Real article URLs were not returned by search for most sites. Where I could not cite one, I give a pattern and say "pick the newest at inspection time". Do not treat patterns as verified paths.

## 2. Measurements applied to every page (unless noted)
M1 layout screenshot at 1440 and 390 px, light and dark if offered. M2 type: families, sizes, line length (characters per line), leading. M3 hierarchy: how many distinct levels above the fold, what signals "most important". M4 ad and overlay density (count of ad slots, sticky or overlay elements, consent banners). M5 sourcing, bylines, update/correction display, affiliate disclosure. M6 lab CLS and LCP (Lighthouse, mobile profile, 3 runs, median). M7 transferred bytes and request count.
Caveat: if ad and tracker hosts are not allowlisted, M4 and M6 will understate real-world ad impact. Report that explicitly; do not present such runs as field-equivalent.

## 3. Per-site list

Page types: H homepage, N recent news article, F feature or long-form, R review, C category page, S search results page.

| # | Site | Primary domain(s) | Pages | Asset/CDN hosts | Site-specific measure |
|---|---|---|---|---|---|
| 1 | The Verge | www.theverge.com | H `/`; N newest from H; F `/features` (or an article tagged feature); R `/reviews`; C `/tech`; S `/search?q=iphone` | cdn.vox-cdn.com (expected); duet-cdn.vox-cdn.com (expected); platform.theverge.com (expected) | Curated top stories vs chronological feed split (Source: Talking Biz News, 21 Apr 2026) at 390 px: does the split survive on mobile? |
| 2 | WIRED | www.wired.com | H; N `/story/<slug>/`; F `/feature/`-style story; R `/review/`; C `/category/gear/`; S `/search/?q=` | media.wired.com (expected) | Typography on long reads; paywall/meter overlay at 390 px |
| 3 | IGN | www.ign.com | H; N `/articles/<slug>`; F `/articles/` tagged feature; R `/articles/<game>-review`; C `/news`; S `/search?q=` | assets-prd.ignimgs.com (expected) | Score badge design; video autoplay; ad density |
| 4 | TechCrunch | techcrunch.com | H; N `/YYYY/MM/DD/<slug>/`; F article under `/category/` long-form (pick one); C `/category/artificial-intelligence/`; S `/?s=`. R: probably none, note absence | techcrunch.com wp-content (same host); i0.wp.com (expected) | Dense list homepage; event-ad takeovers |
| 5 | Ars Technica | arstechnica.com | H; N `/gadgets/YYYY/MM/<slug>/`; F `/features/`; R `/gadgets/` review; C `/gaming/`; S `/search/?q=` | cdn.arstechnica.net (expected) | Long article rhythm; comment prominence; page weight |
| 6 | PC Gamer | www.pcgamer.com | H; N newest news; F `/features`-style; R `/hardware/` or `/games/` review; C `/news/`; S `/search?searchTerm=` | cdn.mos.cms.futurecdn.net, vanilla.futurecdn.net (expected; Future plc hosts) | Test the pop-up and 37 MB claims (Source, single commentator, see DISCOVERY_REPORT 4.1) with and without ad hosts |
| 7 | Eurogamer | www.eurogamer.net | H; N `/<slug>`; F; R `/reviews`; C `/news`; S `/search?q=` | assetsio.gnwcdn.com (expected) | Review badge system (recommended/essential); IGN-owned since 2024 (Source) |
| 8 | Tom's Hardware | www.tomshardware.com | H; N; F; R `/reviews`; C `/pc-components`; S `/search?searchTerm=` | cdn.mos.cms.futurecdn.net, vanilla.futurecdn.net (expected) | Benchmark charts at 390 px; affiliate disclosure; buying-guide labelling |
| 9 | Polygon | www.polygon.com | H; N; F; R `/reviews`; C `/gaming`; S | cdn.vox-cdn.com (expected, may have changed after Valnet sale, Source: Axios 2025); confirm | Before/after identity after the May 2025 sale |
| 10 | GamesRadar+ | www.gamesradar.com | H; N; F; R `/reviews`; C `/news`; S | cdn.mos.cms.futurecdn.net, vanilla.futurecdn.net (expected) | Module repetition; ad density |
| 11 | Digital Foundry | www.eurogamer.net/digitalfoundry and/or digitalfoundry.net (current home unverified; confirm) | H; N; F (a tech analysis article); R (a performance review); C; S | assetsio.gnwcdn.com (expected); video embeds (YouTube) optional | Chart/figure presentation; video-first vs text; how methodology is disclosed |
| 12 | Rock Paper Shotgun | www.rockpapershotgun.com | H; N; F `/features`-style; R `/reviews`-style; C `/news`; S `/?s=` | assetsio.gnwcdn.com (expected) | Voice/tone expressed through layout; comment presence |
| RO1 | Playtech.ro | playtech.ro | H; N; F; R (hardware review if any); C (gaming section); S `/?s=` | Not known; confirm on first load | Romanian diacritics rendering (ș ț ă î â); ad density |
| RO2 | Gadget.ro | gadget.ro | H; N; R; C; S | Not known; confirm on first load | Sponsored/advertorial labelling (search result showed sponsored-style content) |
| RO3 | Mobilissimo.ro | www.mobilissimo.ro | H; N via `/stiri-despre/gaming+/`; R; S | Not known; confirm on first load | Gaming news tag page structure; price-comparison patterns |
| X1 | The Guardian | www.theguardian.com | H `/international`; N; F `/news/series/the-long-read`; C `/technology`; S `/search?q=`; live blog (one) | i.guim.co.uk, assets.guim.co.uk (expected) | Update/correction display; live-blog labels; custom serif in use (Source: Guardian fonts repo) |
| X2 | Rest of World | restofworld.org | H; N; F (a long feature); C a region/topic page; S | Not known; confirm | Mobile hierarchy; typographic voice for a tech-and-society publication |
| X3 | The Pudding | pudding.cool | H; one data essay | Not known; confirm | Visual essay pacing, scrollytelling, performance cost of rich graphics |

Domain evidence: playtech.ro, gadget.ro, mobilissimo.ro appeared in search results (2026-11-30). Playtech.ro describes itself as a tech/science site with a gaming section; muckrack lists it as national outlet. ComputerGames.ro, a Romanian gaming site, has closed (reported by Gadget.ro), so exclude it. gameworld.ro (named in DISCOVERY_REPORT 4.4) is a reserve candidate; not verified here.

### How the Romanian outlets were identified
Web search (2026-11-30) for Romanian gaming/tech news returned Playtech.ro (about page, Ahrefs, Semrush, Muck Rack), Gadget.ro (articles including closure of ComputerGames.ro) and Mobilissimo.ro (gaming news tag page). Search did not return Level.ro, GamePlanet or Digi24 results, so those are not proposed. Honest limit: none of the three is a pure gaming outlet; Playtech.ro is the strongest fit. Traffic ranking was not found (Opinion: pick by relevance, not size).

### Why these non-gaming references (Opinion)
- The Guardian: long-established custom type (Guardian Egyptian, by Paul Barnes and Christian Schwartz for Commercial Type, 2004-05; Source: Wikipedia, christianschwartz.com) plus clear live-blog and update patterns. Strong case for goals 1 and 4.
- Rest of World: a recent, digital-native publication covering technology globally; relevant to a bilingual, non-US-centric product. Its design properties are unverified here; inspection is the point.
- The Pudding: reference for rich visual essays and pacing, relevant to long-form with images. Not a news homepage model.
- Considered and left out: NYT (heavy paywall and asset set), Monocle (print-led identity, subscription-gated).

## 4. Allowlist summary

Limit: 20 hosts per environment. Wildcards are unconfirmed; assume exact hosts.

**Batch 1 (20), prioritised by coverage per host**
1. www.theverge.com
2. cdn.vox-cdn.com
3. arstechnica.com
4. cdn.arstechnica.net
5. www.wired.com
6. media.wired.com
7. www.pcgamer.com
8. cdn.mos.cms.futurecdn.net (serves PC Gamer, Tom's Hardware, GamesRadar)
9. vanilla.futurecdn.net
10. www.tomshardware.com
11. www.eurogamer.net (also hosts Digital Foundry if still there)
12. assetsio.gnwcdn.com (Eurogamer, RPS)
13. www.rockpapershotgun.com
14. www.ign.com
15. assets-prd.ignimgs.com
16. www.theguardian.com
17. i.guim.co.uk
18. playtech.ro
19. restofworld.org
20. www.gamesradar.com

**Batch 2** (swap in after batch 1): techcrunch.com, i0.wp.com, www.polygon.com, www.digitalfoundry.net (if confirmed), gadget.ro, www.mobilissimo.ro, pudding.cool, assets.guim.co.uk, platform.theverge.com, duet-cdn.vox-cdn.com, third-party font hosts that first load reveals (for example fonts.gstatic.com, use.typekit.net; Expected), plus any Romanian CDN hosts found.

Notes: (a) Batch 1 hosts are all "expected" except domains with search evidence (playtech.ro). (b) Ad, analytics and consent hosts are deliberately excluded; this gives a cleaner reading view but hides ad density (see section 2). (c) Run 1: load each home page, record blocked hosts, then adjust.

## 5. Alternative: Claude Desktop on the founder's computer
Run the same page list from Claude Desktop (or a browser-capable session) on the founder's own machine: no allowlist, ads and consent banners load as real readers see them, so M4 and M6 are more realistic. Trade-offs: results depend on the founder's location (EU consent banners), logged-in state and ad blockers; screenshots must be saved into the repo manually by the session; the founder should not need a terminal, so the session should do the work. Recommendation: use Desktop for M4/M6 realism, and the allowlist (Batch 1) only if repeatable headless Lighthouse runs in this environment are wanted.

## 6. Gaps
No competitor page loaded. Hosts marked Expected are unconfirmed. Digital Foundry's current domain unconfirmed. No Romanian traffic data.
