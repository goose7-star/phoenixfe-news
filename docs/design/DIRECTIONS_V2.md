# PHOENIXFE.RO design directions v2 (build spec)

Status: concept proposal by IRIS. Nothing here is approved until docs/DECISION_LOG.md records founder approval. All demo content is fictional (design/v2/shared/content.js). Images are PRISM's original 3D renders (design/v2/shared/img/); no unlicensed imagery.

Why v1 failed (founder): one shared look (dark + premium) and no personality. Each v2 direction therefore has one structural signature, in composition and type, that works in light and dark and with the logo removed.

| | A. COLȚ | B. MINUT | C. TUȘ |
|---|---|---|---|
| Idea | Every image is a page with a folded corner; the fold carries the verification status | The headline is led by a giant numeral: how many minutes it costs you; its width grows with the read | Photos are two-ink prints with a misregistered spot-colour block; the spot ink means "not confirmed" |
| Photo role | Hero, full colour, overlapped by a headline plate | Secondary; sized by read time; appears inside the numeral | Hero, duotone, bleeds off the page and straddles colour bands |
| Type | Bricolage Grotesque + Newsreader | Anybody + Schibsted Grotesk | Young Serif + Bitter (+ Hanken Grotesk utility) |
| Default impression | Light (cool white, ink, ultramarine) | Light (cool grey, ink, highlighter yellow) | Dark-first teal-navy; light is aqua paper |
| Slug | `colt` | `minut` | `tus` |

Font verification (30 Nov 2026): fetched `fonts.googleapis.com/css2?family=...` with a Chrome UA; every family below returns a `latin-ext` block with `unicode-range: U+0100-02BA ...`, which covers ă â î ș ț and capitals. The glyph shape (comma-below, not cedilla) was NOT render-tested; builders must confirm ș ț at display size in the first screenshot and report any cedilla.

Common rules for all three: body text never below 18px; interactive targets at least 44x44 on 390 (24 AA minimum); focus ring 3px, visible in both themes (per-direction below); `prefers-reduced-motion: reduce` removes all transitions and transforms; status is always a word plus a shape, never colour alone; Romanian is the default and `?lang=en` is one visible tap away (RO | EN in the header, both always visible).

---

## A. COLȚ ("corner")

### 1. Idea
Every lead image is a page whose top-right corner is folded (dog-ear). The folded flap is the verification colour, and a plate carrying the headline overlaps the photo's bottom-left. Recognisable without the logo: cut-and-folded corner + overlapping slab headline + warm Newsreader text under a grotesque headline.

### 2. Typography
Families: Bricolage Grotesque (variable, opsz/wdth/wght; display + UI), Newsreader (variable opsz; reading). Google URLs:
`Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800` and `Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..600`. `font-optical-sizing:auto`.

| Role | 390 | 1440 | Setting |
|---|---|---|---|
| Lead H1 (plate) | 28/1.08 | 52/1.04 | Bricolage 750, wdth 90, tracking -0.02em, sentence case |
| Article H1 | 30/1.08 | 60/1.02 | same, wdth 88 |
| H2 section / rail title | 22/1.15 | 30/1.12 | 700, wdth 92, -0.01em |
| Story title (top) | 19/1.2 | 22/1.2 | 650 |
| Story title (wire/compact) | 17/1.25 | 18/1.25 | 600 |
| Dek | 18/1.4 | 22/1.4 | Newsreader 400 |
| Body | 19/1.62 | 21/1.65 | Newsreader 400, measure 66ch (about 680px), paragraph gap 1em, no indent |
| Kicker / label / status | 12/1.3 | 13/1.3 | Bricolage 700, uppercase, +0.06em |
| Time, minutes, score | 14 | 16 | Bricolage 600, tabular-nums |

### 3. Colour tokens
| Token | Light (brand default) | Dark |
|---|---|---|
| bg | #F3F5F8 | #0C111B |
| surface | #FFFFFF | #151C29 |
| ink | #0D1420 | #E8ECF4 |
| muted | #4A5568 | #A3AEC2 |
| rule (rarely used) | #C9D0DB | #2B3548 |
| accent (links, focus, wordmark dot) | #1F3FD1 | #8CA2FF |
| plate bg / text | #0D1420 / #FFFFFF | #1B2433 / #E8ECF4 (+1px #3A465C outline) |
| confirmed fill / text | #0B6B52 / #FFF | #5FD3AE / #06251B |
| reported | #2A4BC8 / #FFF | #9DB0FF / #0C1230 |
| rumour | #8F4A00 / #FFF | #FFB65C / #2B1700 |
| leak | #A4202F / #FFF | #FF8E98 / #33060C |
| unverified | #4B5563 / #FFF | #B4BDCC / #12161D |

Computed contrast (WCAG): ink/bg 16.9 and 15.9; muted/bg 6.9 and 8.5; accent/bg 7.2 and 7.9; plate text 16.3 (light) 13.2 (dark); status text/fill 6.5 to 7.6 (light), 8.2 to 9.9 (dark). Focus ring: 3px accent + 2px offset (7.8 / 7.9 against bg).

### 4. Art direction
- Photos full colour, no filter except a bottom gradient only where a label sits on the image (never under the plate). Credit label bottom-left of the image, 12px, on a 70% bg-colour chip.
- Frame: `clip-path: polygon(0 0, calc(100% - var(--fold)) 0, 100% var(--fold), 100% 100%, 0 100%)`. Flap `::after` at top-right, size `--fold`, `background: linear-gradient(45deg, var(--status) 50%, transparent 50%)`. `--fold`: 20px thumbs, 28px mobile hero, 48px desktop lead. The cut area shows page bg.
- Plate: solid, overlaps the image bottom-left by 88px (desktop) / 96px (mobile), no radius, no shadow. Label tab (status word, glyph, fill = status colour) sits on the plate's top edge at left, 28px tall.
- Crops: lead 3:2 (desktop cols 1-8) or portrait 4:5 (mobile, full-bleed); thumbs square-600 at 96/160px; portrait slots 4:5.
- Text-only stories (s4, s8, s9): a surface-coloured block, same fold in status colour, headline inside; no placeholder image.

### 5. Homepage
Desktop 1440: container 1296, 12 cols, gutter 24, side margin 72. Vertical rhythm 96px between bands, spacing not rules.
1. Row 1: lead s1 image cols 1-8 (3:2, about 840x560), plate cols 1-6 hanging 88px below the image (kicker, status tab, H1 52, dek, meta "9 min · 6 surse, 4 primare · Actualizat 11:40"). Cols 9-12: label "Merită citit"; `top[0]` s2 and `top[1]` s5 stacked, each: square thumb 160px with 20px fold + title 22 + status word + minutes.
2. Row 2 (stagger): `top[2]` s7 portrait 4:5 cols 1-5 (about 520x650) with score tile "8/10" bottom-right and a plate on its right edge reaching cols 6-8; `top[3]` s6 3:2 image cols 8-12 (520x347), pushed down 160px, headline below the image, no plate.
3. Row 3: "Ce știm, ce nu" band (full-bleed, bg ink in light / surface in dark): `certainty` [s2, s9, s3, s4] as four stacked rows in that order: status tab (col 1-2), title 24px (cols 3-9), statusHint sentence (cols 10-12).
4. Row 4: "Pe scurt": `wire` [s2, s3, s4, s6, s8, s9], CSS `columns:2`, each row `time | vertical | title 18 | small status word`, no images, no rules.

iPhone 390 order: banner, header, lead, then "Merită citit" (s2 row with 96px thumb, s5 row, s7 full-bleed portrait with plate, s6 inset 3:2 with title below), certainty band, wire.
First screen (390x844, below 56px header; banner scrolls away): lead image 390x488 (4:5) with 28px fold in green, plate overlapping the bottom 96px: status tab "Confirmat", "Analiză · 9 min", H1 28px (about 4 lines). About 150px remain: "Merită citit" label and the first line of s2. Reader sees lead, its certainty and read time, and that more follows.

### 6. Verification labels
- Story label: tab = 10px glyph + word, 12px 700 uppercase, status fill, 28px tall, 12px padding, one cut corner (top-right 8px). Glyphs: confirmed filled square, reported half-filled square, rumour "?", leak zigzag, unverified empty square. Word is always present.
- Homepage: label shows on every story with a status; certainty band only for the four uncertainty-relevant stories (not on s1 which is confirmed and obvious from its fold).
- Article claim marker: after each claim sentence, an inline 16px glyph + source number (superscript style, link to `#src-n`, `aria-label="Confirmat, sursa 1"`). Non-confirmed claims additionally get a 2px underline in the status colour (offset 4px) and the visible word in 12px caps after the number ("Raportat 3"). Confirmed claims show glyph + number only; the legend "Marcaje în text" (ui.claimLegend) above the body lists all four words with glyphs, and a left-rail summary counts claims by status (computed: 4 confirmed, 1 reported, 1 rumour, 1 unverified).
- Sources: "Surse" list, number in a 28px folded square, kind label (Primară/Anonimă), text, "citat de 2 ori" backlinks. Updates: time in Bricolage 600 + text, newest first. Corrections: surface block with fold; "Nicio corectură..." stated explicitly. AI disclosure: titled block "Cum am lucrat" with the word "AI" in its first line, surface bg, fold in accent.

### 7. Article page
Desktop: image cols 1-11, 2:1 crop; plate with H1 60 (cols 1-8) hangs 120px below the image. Below: dek + byline cols 4-9. Left rail cols 1-3 sticky: "În articol" (H2 list, current item marked with a 4px accent square) and the claim summary. Reading column cols 4-9 (680px). iPhone: full-bleed 4:5 image, 28px fold, plate overlapping 96px with H1 30; then dek, byline, legend.
Keeping it pleasant after two screens:
- Rhythm: H2 every 3 to 4 paragraphs, 72px above H2, small tabular section number ("02") above it.
- Mid-article image (`image:true` section): breaks out to cols 2-11 (mobile: full-bleed), uses `s1-forge` square crop `object-position 70% 40%`, caption plus ui.imgCredit.
- Pull quote (after section 2): cols 2-10, Newsreader italic 36/1.2 (mobile 26/1.25), a 120px Bricolage opening mark in accent, fold at its top-right; quote attribution marked "citat fictiv".
- Progress: 3px accent bar under the sticky 56px header; on mobile, after scrolling 600px a 44px slim bar shows the truncated title above the progress bar.
- End: "Citește și" (s5, s2, s6 as three rows of different sizes), sources, updates, corrections, disclosure, "Cum verificăm" link.

### 8. Header, language, theme, footer
Header 64px desktop / 56px mobile, bg = page bg, no border; wordmark PHOENIXFE.RO Bricolage 800 20px with the dot in accent; inline nav (ui.nav) 15px 600; right side: search button, `RO | EN` two text buttons (active has accent underline 3px and `aria-current`), theme switch (sun/moon icon + visible text "Luminos/Întunecat" at 1440, icon-only 44px at 390). Mobile: wordmark, RO|EN, theme, "Meniu" button opening a full-height sheet with nav at 28px. Footer: ink band, 4 text columns (sections, "Cum verificăm", legal, language), small wordmark, demo disclaimer.

### 9. Motion and performance
Fold flap grows 4px on hover/focus (120ms); nothing else moves. Reduced motion: none. Preload lead portrait webp and the two critical font files (Bricolage wght 750, Newsreader 400); 3 total font requests plus italic lazily; lead image `fetchpriority=high`, explicit width/height. Fold and plate are pure CSS.

### 10. Recognisable because / trade-off
Recognisable because: the folded corner and the slab plate overlapping the image repeat on every image, and the fold doubles as the trust cue; nothing else in this category uses a dog-ear as a status device.
Trade-off: it is image-dependent (text-only stories look plainer) and needs consistent clip-path rendering and 3 hero-grade images per day. A dog-ear can drift into skeuomorphic cuteness if the fold is made larger than 48px.

---

## B. MINUT ("minute")

### 1. Idea
Reading time is the organising principle. Each story is led by a giant numeral of its minutes, set in a variable-width face whose width grows with the length of the read (2 min is narrow, 11 min is wide). The lead's numeral is a window onto its photograph. Recognisable without the logo: wide and narrow numerals as a visual rhythm; "what is worth reading" is answered by "how much time do you have".

### 2. Typography
Families: Anybody (variable wdth 50-150, wght 400-900; numerals, section markers, pull quote) and Schibsted Grotesk (variable wght; headlines, UI and body). URLs: `Anybody:wdth,wght@50..150,400..900`, `Schibsted+Grotesk:ital,wght@0,400..900;1,400..700`.
Numeral width rule: `font-variation-settings: "wdth" clamp(50, 50 + minutes*8, 150), "wght" 900`. (2 min = 66, 3 = 74, 8 = 114, 9 = 122, 11 = 138.)

| Role | 390 | 1440 | Setting |
|---|---|---|---|
| Lead numeral | 230 (cap about 160px) | 440 (cap about 310px) | Anybody 900, line-height 0.8, photo via `background-clip:text` |
| List numeral | 72 | 96 | Anybody 900, same width rule, solid ink |
| Lead H1 | 32/1.05 | 64/1.0 | Schibsted 800, -0.025em, sentence case |
| Article H1 | 34/1.05 | 68/1.0 | same |
| Section H2 | 24/1.15 | 32/1.12 | 750, -0.015em |
| Story title top | 21/1.15 | 26/1.12 | 750 |
| Wire title | 17/1.3 | 18/1.3 | 600 |
| Dek | 18/1.4 | 22/1.4 | 400 |
| Body | 18/1.65 | 19/1.7 | Schibsted 400, measure 62ch (about 640px), paragraph gap 1.15em |
| Label/status | 12/1.3 | 13/1.3 | 700 uppercase +0.05em |
| Time (wire) | 24 | 28 | Anybody 800 tabular-nums |

### 3. Colour tokens
| Token | Light (brand default) | Dark |
|---|---|---|
| bg | #F3F4F1 | #131922 |
| surface | #FFFFFF | #1B2330 |
| ink | #101418 | #EEF0EC |
| muted | #515964 | #A9B1BC |
| rule (structural only, 2px) | #8C948A | #4A5666 |
| highlighter (new/updated/now marker only; always with ink text) | #F2C230 | #F2C230 |
| on-highlighter text | #101418 | #101418 |
Status uses no hue: ink density (see 6).
Contrast: ink/bg 16.8 and 15.4; muted/bg 6.4 and 8.2; ink on highlighter 11.0; highlighter on dark bg 10.5. The 2px rule in light is 2.8:1 and is decorative, never the sole carrier of meaning. Focus ring: 3px ink outline plus 2px highlighter outer ring (visible in both themes).

### 4. Art direction
- Images are secondary and sized by read time: 2 to 3 min = square-600 at 120px (mobile 88px); 8 to 11 min = portrait 4:5 at 280px wide (mobile 140px). No overlays, natural colour, 0 radius, credit caption 12px beneath.
- Lead: the numeral window (the photo shows through the "9"; fallback `color: var(--ink)` if background-clip fails), photo `s1-forge-1600` at `background-size: cover; position 60% 50%`, plus 3px ink outline via `-webkit-text-stroke` so the numeral reads on any crop. A real `<img>` of the lead appears at the top of the article, never hidden, so no information lives only in the numeral.
- Headline sits beside or under the numeral, never over a photo. Text-only stories (s4, s8, s9) need no placeholder: numeral and headline are the design.

### 5. Homepage
Desktop 1440: container 1296, 12 cols, gutter 24.
1. Filter row (functional): "Timp liber: Toate | Sub 3 min | 8+ min" three buttons, `aria-pressed`, filters rows 2 to 4 by `minutes`, announces "n articole" in an `aria-live=polite` span.
2. Lead s1: numeral window cols 1-5 (9, 440px) with "min de citit" 28px under it; cols 6-12: kicker row (format, vertical, status chip), H1 64, dek 22, meta "6 surse, 4 primare" and a highlighter tag "Actualizat 11:40".
3. "Merită citit": `top` [s2, s5, s7, s6] as four full-width rows in that order, row height follows read time: s2 (3 min) 140px, s5 (11) 300px, s7 (8) 260px, s6 (2) 120px. Row grid: numeral cols 1-2, title + dek + status chip cols 3-8, image cols 9-12 (square or 4:5 by size), sources count cols 11-12 for small rows. s7 also shows "Nota 8/10" as Anybody 800 28px.
4. "Cât de sigur?" `certainty` [s2, s9, s3, s4]: four columns in a staircase (each column 32px lower than the previous) headed by the status chip and the statusHint, then title 22px. No images.
5. "Azi, ora cu ora": `wire` [s2, s3, s4, s6, s8, s9] on a 2px vertical spine (col 2): time numeral at the spine, title cols 3-9, status chip cols 10-12; the newest row (s2, 14:52) has a highlighter marker on the time.

iPhone 390 order: banner, header (nav is a horizontally scrollable text row under it, no hamburger), lead, filter row, top rows (s2, s5, s7, s6), certainty (single column, same order, no staircase), wire.
First screen: numeral window "9" (about 165px tall, left, 180px wide) and, to its right, the status chip, "min de citit", "6 surse · 4 primare", a highlighter "Actualizat 11:40"; below it H1 32px (about 5 lines) and the first 2 lines of the dek; then the filter row peeking. The reader sees what the best long read is, how long it is and how sure we are.

### 6. Verification labels
- Story chip: 24px tall, 1.5px border in ink, 8px padding, leading 12px swatch showing the density, then the word. Confirmed: solid ink swatch and inverted chip (ink fill, bg text). Reported: half-filled swatch, border solid. Rumour: hollow swatch, dashed border. Leak: diagonal-hatch swatch, dotted border, italic word. Unverified: hollow swatch, no border, word underlined dotted. The word is always present.
- Homepage use: chip on each row; the "Cât de sigur?" block only for the four listed.
- Article claim marker: a "claim bar" in the left gutter of each claim paragraph (4px wide, 12px left of the text on mobile gutter; on desktop 6px at the column edge) rendered in the density pattern (solid, solid-with-gap, dashed, dotted, hollow) and a chip above the paragraph's first line ("Confirmat · sursa 1") in the same style. Inside the sentence only a superscript number linking to `#src-n`.
- Sources: ordered list, each row: number (Anybody 800 28px), kind chip, text. Updates: highlighter time stamp + text. Corrections: ink-bordered block. Disclosure: "Cum am lucrat" block with a dashed border and the word AI in the first line.

### 7. Article page
Desktop: row 1 numeral window (cols 1-4), H1 68 cols 5-12, meta + status chip + "Minutul 0 din 9". Row 2: full-bleed image 16:9 crop of `s1-forge-1600` with the credit label; body column cols 5-10 (640px); cols 1-4 sticky: "mai sunt N min" live counter (Anybody 800 64px, narrowing in width as it counts down, updated on scroll in whole minutes) and the claim summary by status. iPhone: numeral block as on the homepage, H1 34, 16:10 image full-bleed, body 18/1.65 with an inline 12px "mai sunt N min" tab pinned to the bottom-left (rectangular, 44px high) after scrolling 400px.
Rhythm after two screens:
- Each H2 is preceded by "Minutul 3 din 9" (cumulative word count / total x reading time; label only, computed in script).
- Mid-article image breaks to cols 1-12 at 21:9 (mobile full-bleed 4:3) using `s1-forge-1600` `object-position 85% 30%`, caption + credit.
- Pull quote: highlighter block cols 3-11, Anybody 800 wdth 120, 36/1.1 (mobile 26/1.15), ink on #F2C230, attribution "citat fictiv" 13px.
- Section break: 96px space, no rules.
- End: "Pe scurt" summary of confirmed/uncertain claims (computed counts), Sources, Updates, Corrections, Disclosure, "Citește și" using the homepage row style for s5, s2, s6.

### 8. Header, language, theme, footer
Header 64/56px. Wordmark PHOENIXFE.RO Anybody 800, wdth 110, 20px, dot in highlighter with 2px ink outline in light theme. Nav as 6 text links (Schibsted 650, 15px) with current underlined 3px; mobile: scrollable row, 44px targets. Right: search, `RO | EN` toggle (text, selected has inverted chip), theme switch button with text "Luminos/Întunecat" (icon-only on mobile). Footer: surface block with a repeat of the time spine as a decorative list of section links; legal; demo note.

### 9. Motion and performance
The reading counter updates with `requestAnimationFrame` throttled to scroll; no animation of numeral width except a 150ms `font-variation-settings` transition on filter changes (disabled under reduced motion). Two variable fonts (Anybody, Schibsted), no italic preload; list thumbs lazy-loaded; the lead is text-first (H1 is the LCP element), the numeral image is `fetchpriority=low`.

### 10. Recognisable because / trade-off
Recognisable because: numerals whose width encodes reading time, one photo seen through a numeral, ink-density chips. The signature is typographic, so it survives with no image.
Trade-off: photography is demoted (sells reviews and features less); background-clip:text photos need a robust fallback; computed reading position and the width mapping need honest word-count data from the CMS; readers may find the tool-like time filter unfamiliar.

---

## C. TUȘ ("ink")

### 1. Idea
A two-ink print: every photo is a duotone (deep navy shadows, pale aqua highlights) sitting on a colour band, with a flat spot-colour block misregistered 14px behind it. The spot ink (coral) appears only where something is unconfirmed. Recognisable without the logo: duotone prints bleeding across coloured bands, plus a chunky serif headline.

### 2. Typography
Families: Young Serif (single weight 400; headlines, numerals, pull quotes), Bitter (variable wght 400-700 + italic; body and wire), Hanken Grotesk (utility: labels and UI). URLs: `Young+Serif`, `Bitter:ital,wght@0,400..700;1,400..600`, `Hanken+Grotesk:wght@500..800`.

| Role | 390 | 1440 | Setting |
|---|---|---|---|
| Lead H1 | 32/1.06 | 64/1.02 | Young Serif 400, -0.01em, sentence case |
| Article H1 | 34/1.06 | 72/1.0 | same |
| Section H2 | 24/1.15 | 34/1.12 | Young Serif |
| Section numeral ("01") | 40 | 64 | Young Serif, spot colour as text-outline only (see 3) |
| Story title top | 21/1.18 | 26/1.15 | Young Serif |
| Wire title | 17/1.3 | 18/1.3 | Bitter 600 |
| Dek | 19/1.4 | 22/1.4 | Bitter italic 400 |
| Body | 18/1.6 | 20/1.65 | Bitter 400, measure 62ch (about 660px), paragraph gap 1em |
| Label/status/time | 12/1.3 | 13/1.3 | Hanken 700 uppercase +0.08em, tabular-nums |

No drop cap (the Romanian "Î" opener risks clipping the circumflex).

### 3. Colour tokens
| Token | Light (aqua paper) | Dark (brand default) |
|---|---|---|
| paper | #E4EFEC | #0A1E2E |
| band-b (second colour band) | #0A2233 | #112B40 |
| surface | #F4FAF8 | #112B40 |
| ink | #0A2233 | #E4F1EE |
| ink on band-b | #E4F1EE | #E4F1EE |
| muted | #3D5566 | #9FB8C2 |
| spot (fills, blocks, not body text) | #FF6A4D | #FF7A5C |
| text on spot | #0A2233 | #0A1E2E |
| duotone shadows / highlights | #0A2A3F / #D4EBE4 | #03101A / #BFE6DC |
Contrast: ink/paper 13.9 and 14.6; muted/paper 6.6 and 8.2; navy on spot 5.8 (light), 6.6 (dark); spot as text on dark paper 6.6 (allowed in dark only); in light never use spot as text (4.6 for darker #C2381F if needed). Focus ring: 3px ink + 2px offset in light, 3px spot in dark (6.6).

### 4. Art direction
- Duotone via CSS: wrapper `background: var(--duo-hi)`; `img {filter: grayscale(1) contrast(1.05); mix-blend-mode: multiply}`; `::after {content:""; position:absolute; inset:0; background: var(--duo-lo); mix-blend-mode: lighten}`. Builders must screenshot to confirm the render keeps highlights readable; if the result is muddy, fall back to `filter: grayscale(1)` plus overlay `var(--duo-lo)` at 35% `mix-blend-mode: screen`.
- Misregistration: a `::before` block in the spot colour offset 14px right and 14px down (8px on 390), 100% opaque in light, 100% in dark; reveals only on hero and top images, not thumbs. On confirmed stories the block is the band colour instead of spot (so the spot ink is reserved for uncertainty).
- Hero photos bleed off the right edge of the viewport, and the lead image's lower quarter overlaps the next colour band. Headlines are never on the photo.
- Crops: lead 3:2 (840x560), portrait 4:5 for slots 2 and 3, square-600 for thumbs.
- Text-only stories (s4, s8, s9): a halftone panel, `radial-gradient(circle, var(--ink) 1.4px, transparent 1.6px) 0 0 / 9px 9px` masked by `linear-gradient(135deg, #000, transparent 70%)`, 100% x 120px, with the headline on the surface beside it.

### 5. Homepage
Desktop 1440: container 1296, 12 cols, side margin 72; horizontal colour bands run full-bleed.
1. Band A (paper), lead s1: text cols 1-6 (kicker, status stamp, H1 64, dek 22, meta); image cols 7-12 bleeding to the viewport edge (about 840x560 3:2 duotone) with the spot/band block behind; its bottom 25% (about 140px) overlaps Band B.
2. Band B (band-b), "Merită citit", `top` in order: s2 square cols 1-4; s5 portrait cols 5-8 pushed down 72px; s7 portrait cols 9-12 with the score numeral "8" in Young Serif 120px + "/10" beside it; s6 as a wide strip below: 3:2 image cols 1-6, title + dek cols 7-11.
3. Band C (paper), "Ce e confirmat, ce e zvon": `certainty` [s2, s9, s3, s4] as a staggered 2x2, columns 7/5 then 5/7: large status stamp, title 26, statusHint in Bitter italic. s2 includes its square duotone; the other three use the halftone panel.
4. Band D (surface), "Pe scurt": `wire` [s2, s3, s4, s6, s8, s9], 2 columns, `Hanken time | vertical` over a Bitter 600 title, small stamp. No images.

iPhone 390 order: banner, header, lead (headline first), then s2, s5, s7, s6 as alternating-width pieces (square full width, portrait 85% width right-aligned, portrait 85% left-aligned, wide strip), certainty (single column), wire.
First screen: the status stamp "Confirmat", kicker "Analiză · 9 min", H1 32px (about 5 lines, 170px), 2 dek lines, then the duotone portrait photo begins and fills the remaining 300px (with the offset block peeking), straddling into the next band on scroll. The reader sees the lead, certainty and tone; the hero image shows as a crop.

### 6. Verification labels
- Story label ("stamp"): Hanken 12px 700 uppercase, 2px border, 6px 10px padding, 2px 2px hard offset shadow, 26px tall. Confirmed: navy fill, light text. Reported: outlined. Rumour: spot fill, navy text. Leak: spot outline plus dashed border. Unverified: dotted border on a surface-tint fill. Words always shown; shape: a 8px leading mark (square / half square / "?" / zigzag / circle).
- Homepage: stamps on all labelled stories; the certainty band only for the four listed; the spot colour appears on the homepage only for rumour/leak/unverified items, so the reader's eye finds them.
- Article claim marker: inline tag after each claim sentence, same stamp style at 11px ("CONFIRMAT · 1", "RAPORTAT · 3", "ZVON · 3", "NEVERIFICAT · 2") as an anchor to `#src-n`; hit area padded to 24px high. Claim sentences with rumour/leak/unverified get a spot-colour marker-pen highlight at 35% opacity behind the text (text contrast stays at ink on tint, above 7:1 in light; verify in dark).
- Sources: "Colofon surse": numbered list, kind in a stamp, text; each with "↩ citat în 2 locuri". Updates: top of a navy band at the end, timestamped Hanken, text in Bitter. Corrections: stamp "Corecturi" + sentence. Disclosure: boxed "Cum am lucrat" with a halftone strip and the word AI in the first line.

### 7. Article page
Desktop: Band A paper: H1 72 cols 1-8, cols 9-12 meta stack (byline, status stamp, "6 surse · 4 primare", "Actualizat 11:40"); below, a full-bleed duotone image 21:9 (spot block bottom-left, credit label under it). Body cols 4-9 (660px). iPhone: stamp, H1 34 (about 5 lines), meta, then portrait duotone 4:5 full-bleed with an 8px offset block, then body.
After two screens:
- Section numerals ("01" to "04") before each H2 in Young Serif 64/40px, 80px space above; no rules.
- Mid-article image: breaks to cols 2-11 using `s1-forge-800` square crop, `object-position 70% 40%`, spot-colour block behind, caption + credit; on mobile 4:3 full-bleed.
- Pull quote: Young Serif 40/1.1 (mobile 26/1.15) on a band-b colour full-bleed band, with a halftone strip above; attribution "citat fictiv" in Hanken.
- Progress cue: 4px bar in spot colour under the header, plus a small "Secțiunea 2 din 4" text label in the sticky header on desktop.
- End: navy band with sources, updates, corrections, disclosure; then "Citește și" as three duotone pieces of different sizes (s5, s2, s6).

### 8. Header, language, theme, footer
Header 64/56px, bg paper, wordmark PHOENIXFE.RO in Young Serif 22px with the dot as a 6px spot-colour square; nav in Hanken 700 14px caps; right: search, `RO | EN` stamp-style toggle (selected = filled), theme button with the word "Temă" and icon (icon + text at 1440, icon-only at 390). Mobile: "Meniu" text button opens a full-screen navy panel with links at 32px Young Serif. Footer: navy band, halftone strip at the top, columns of links, demo note.

### 9. Motion and performance
Hover/focus: the offset block moves 14px to 8px in 160ms; no other motion; disabled under reduced motion. Blend-mode duotone is GPU-cheap, but verify no layout shift: images carry width/height. Three font families (Young Serif and Hanken small): preload Young Serif and Bitter 400 only. Lead image portrait preloaded on mobile; because H1 comes first on mobile, LCP is text.

### 10. Recognisable because / trade-off
Recognisable because: the aqua-and-navy duotone photographs with a coral block slipped behind them, and coral reserved for "not yet confirmed". A reader learns the ink language in one visit.
Trade-off: duotone removes colour from the renders (less "gaming" spectacle, and reviews lose screenshot authenticity; real game screenshots may need a per-story full-colour exception); three families; blend modes need browser testing; coral on aqua can look festive if over-used.

---

## Shared build structure (all directions)

Files: `design/v2/<slug>/index.html`, `design/v2/<slug>/article.html` (slug = `colt`, `minut`, `tus`). One optional `style.css` per slug; each page loads `../shared/content.js` (global `window.PHX`) and a small inline script.

Rules:
1. `const q=new URLSearchParams(location.search); const lang=q.get('lang')==='en'?'en':'ro'; const D=PHX.lang(lang);` set `<html lang>`. Every internal link carries `?lang=`. The header `RO | EN` switch rewrites the query.
2. Theme: `<html data-theme>`; initial value is `localStorage('phx-theme')` or `matchMedia('(prefers-color-scheme: dark)')`; button toggles and stores. CSS: tokens on `:root` (light) and `[data-theme=dark]`; also `@media (prefers-color-scheme: dark){ :root:not([data-theme]) {...} }` for the no-JS case. Button has visible text label per direction and `aria-pressed`.
3. Demo banner at the very top of `<body>`, `role="note"`, text `D.ui.demo`, 13px, not sticky.
4. Images: `<picture>` with, in order, `<source media="(max-width: 640px)" type="image/webp" srcset="../shared/img/NAME-portrait-800.webp">`, the same as jpg, `<source type="image/webp" srcset="../shared/img/NAME-800.webp 800w, ../shared/img/NAME-1600.webp 1600w" sizes="...">`, jpg equivalent, and `<img src=NAME-1600.jpg width=1600 height=1067 alt={story.img.alt} loading=lazy decoding=async>` (lead: `fetchpriority=high`, no lazy). Thumbs use `NAME-square-600`. A visible `D.ui.imgCredit` label accompanies every image (caption or chip). Alt text comes from `story.img.alt`. Stories without `img` get no image.
5. Status text from `story.statusLabel`; hint from `story.statusHint`; claim states from `article.sections[].p[].claim` and `.ref`; sources from `article.sources`; `home.lead/top/wire/certainty` for placement. s7 has no status: show "Recenzie" with `ui.score` + `story.score` and `ui.reviewCopy` instead.
6. Article: render `article.byline`, sections (`h`, `p`, `quote`, `image:true`), sources, updates, corrections, disclosure, related (s5, s2, s6). Mid-article image: `s1-forge` (the only article image available).
7. Text sizes and spacing exactly as the tables; use `rem` for type but keep the listed px at 390 and 1440 with `clamp()` between 390 and 1440.
8. Acceptance: screenshots at 1440x900 and 390x844 (full-page and first-screen), light and dark, `?lang=ro` and one `?lang=en`, for both pages, saved as `design/v2/screenshots/<slug>-<page>-<width>-<theme>.png`; check ș ț ă î â in headlines, no horizontal scroll at 390, keyboard focus visible, reduced motion respected, contrast of all status chips in both themes.

Open items for the founder: pick one direction (or ask for a merge of one signature with another direction's typography); decide whether the verification word must appear on every claim marker or only on non-confirmed claims (A shows words only for non-confirmed claims, with glyph + number for confirmed; B and C show the word on every claim).
