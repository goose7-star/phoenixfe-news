# BENCHMARK V2: design goals for PHOENIXFE.RO

Author: ATHENA. All sources accessed via web search 2026-11-30 (search-result summaries; most pages were not opened, because direct fetching is blocked). Labels: Observed (I saw it), Source (third party), Opinion, Recommendation. No competitor page was inspected directly; nothing below is "Observed" on a live site.

## 1. Recognisable without the logo

- Source: The Guardian's headline face, Guardian Egyptian, was commissioned by Mark Porter and designed by Paul Barnes and Christian Schwartz (2004-05); it was part of the move to the Berliner format. The Guardian's fonts repo says the fonts are licensed for Guardian sites and apps only. [Wikipedia](https://en.wikipedia.org/wiki/Guardian_Egyptian), [Christian Schwartz](https://www.christianschwartz.com/gdnegyp.shtml), [github.com/guardian/fonts](https://github.com/guardian/fonts).
- Source: Custom type is the common route to a distinct identity in magazines: Wired UK (Sawdust), NYT Magazine (47 fonts, serif drawing on a Stephenson Blake metal face), Vogue Brasil (Studio DRAMA, 2022), Bon Appétit (MCKL, "Aperitif", inspired by 1960s-70s cookbooks), The Atlantic (MCKL, display face drawn from early nameplates). [AIGA Eye on Design](https://eyeondesign.aiga.org/making-rules-breaking-rules-the-art-of-magazine-typography/), [D&AD NYT Magazine](https://www.dandad.org/work/d-ad-awards-archive/nyt-magazine-typefaces), [D&AD Vogue Brasil](https://www.dandad.org/work/annual-2023/behind-the-work/how-studio-drama-broke-the-type-design-rulebook-for-vogue-brasil), [MCKL Bon Appétit](https://www.mckltype.com/custom/bonappetit), [MCKL Atlantic](https://mckltype.com/custom/atlantic).
- Source: The Verge's 2022 redesign was by Vox Media's in-house team, with three new typefaces (names not confirmed by my search) and a feed that mixes full articles, links and posts. [Nieman Lab 2022](https://www.niemanlab.org/2022/09/the-verge-goes-back-to-bloggy-basics-with-a-new-redesign/), [Axios 2022](https://www.axios.com/2022/09/13/verge-goes-after-twitter-new-redesign), [Vox product blog](https://medium.com/vox-media-product-team/if-were-going-to-relaunch-the-verge-we-might-as-well-reinvent-the-whole-media-stack-d523ace2c3b1). Correction to an earlier hypothesis: a fan-made "design system" page names Polaris/Manuka; it is unreliable and must not be cited.
- Source: CNET's 2022 rebrand by Collins used a trimmed wordmark and print-journalism references. [It's Nice That](https://itsnicethat.com/news/collins-cnet-graphic-design-300522).
- Opinion: What these share is one or two ownable decisions (a headline face, a signature image treatment or a layout device), applied consistently, not a palette alone.
- Gap: I found no Fonts In Use entry for the Guardian headline face (only for Guardian Agate Sans), and nothing on WIRED's or Bloomberg Businessweek's current web identity.

## 2. Mobile: what is worth reading, immediately

- Source: The Verge's 21 April 2026 homepage relaunch puts top stories and "story sets" on the left and an uninterrupted chronological feed on the right, to stop important stories being lost in a fast feed. It is desktop-described; mobile behaviour is unverified. [Talking Biz News](https://talkingbiznews.com/media-news/the-verge-has-a-new-homepage/), [Digitrendz](https://digitrendz.blog/?p=171104).
- Source: NN/g's homepage guidance lists avoiding false floors, signalling scrolling clearly and building a distinct visual hierarchy; it calls auto-rotating carousels often annoying and error-prone. [NN/g homepages](https://www.nngroup.com/topic/homepages/), [NN/g mobile UX study guide](https://www.nngroup.com/articles/mobile-ux-study-guide/). Their 374-guideline mobile report is paid and was not read.
- Source: Google's News UX playbook (a summary of third-party research, not primary) cites grid-versus-list comparisons and recommends a secondary menu for less important content. [Google News UX playbook](https://services.google.com/fh/files/events/pdf_news_ux_playbook.pdf).
- Source: BBC's 2015 app redesign separated Top stories, Most watched and live coverage; later updates are undated in my results. [The Next Web](https://thenextweb.com/apps/2015/01/21/bbc-news-app-ios-android-gets-first-major-redesign-since-2010/).
- Gap: No source with measured eye-tracking or tap data on mobile news homepages was found.

## 3. Long-form after the first two screens

- Source: Pew/Parse.ly (2016): readers spend more time on long articles than short ones on phones. [Pew Research](https://www.pewresearch.org/journalism/2016/05/05/long-form-reading-shows-signs-of-life-in-our-mobile-news-world/). Dated, US-only.
- Source: Line length. Reviews converge on roughly 45-75 characters per line (about 66 as target); one study found 100 cpl read faster but readers preferred 45-72; Baymard (2022) recommends 50-75 and observed fatigue at 100+; one source suggests 30-50 on mobile. [Dyson via O'Reilly](https://oreilly.com/library/view/100-things-every/9780132658638/ch18.html), [Baymard](https://baymard.com/research-articles/line-length-readability), [Nanavati and Bias review](https://journals.uc.edu/index.php/vl/article/view/5765). Mostly older studies; screen-specific evidence is thin.
- Source: NN/g suggests midpoint summaries to counter fatigue in very long pieces. [NN/g](https://nngroup.com/articles/formatting-long-form-content).
- Source: A student usability case study argues that readers do not know a text's length, so progress indicators and landmarks help. Low weight: not a rigorous study. [UX Planet](https://uxplanet.org/usability-case-study-longform-reading-comprehension-in-mobile-interfaces-81f30f2fb1e1).
- Gap: Nothing rigorous found on pull quotes, sidenotes or mid-article image rhythm, or on how much ad interruption hurts reading. Treat those as design hypotheses to test, not facts.

## 4. Visible verification, rumour and corrections

- Source: Reuters separates "CORRECTED" (substantive errors), "REFILE" (minor fixes) and "REPEATS", and says it does not bury mistakes in later updates. [Poynter/IFCN material](https://poynter.org/?p=181508) (search summary; exact Reuters handbook page not opened).
- Source: Ethics guidance separates updates (information changed) from corrections (we were wrong); blurring them can distort the audience's sense of trust. [UW-Madison ethics](https://ethics.sjmc.wisc.edu/2024/12/13/correcting-the-record-experts-weigh-in-on-ethical-news-corrections).
- Source: PBS standards allow "EDITOR'S NOTE" or "CLARIFICATION" judiciously, not as euphemisms for corrections. [PBS](https://www.pbs.org/standards/blogs/standards-memos/issuing-corrections).
- Source: Trusting News publishes a step-by-step guide for corrections as a trust building block. [Trusting News](https://medium.com/trusting-news/make-corrections-a-building-block-of-trust-with-our-step-by-step-guide-3c7e96645a5c).
- Source: Engadget states affiliate links are disclosed on stories where they appear; its score is set by editors. [Engadget](https://www.engadget.com/how-we-test-and-ethics-statement-213125639.html).
- Gap: I found no example of a major outlet using a visual "confirmed / rumour / leak" label system. Opinion: this supports the DISCOVERY_REPORT 4.5 claim that it is open ground, but absence of search hits is not proof of absence.

## 5. Implications for the three new directions

1. Choose one or two ownable identity devices per direction (a headline face plus a signature image or layout device) rather than a palette-led identity. Basis: custom-type case studies (section 1). Recommendation.
2. Budget for typeface licensing now: custom or commercial display faces have licence limits (Guardian fonts restricted to its own sites). Check Romanian diacritics (ș ț ă î â) in every candidate before shortlisting. Recommendation.
3. Front page: a curated "read this first" block above an always-available chronological wire, with the split working in a single column at 390 px (the Verge pattern is described only for desktop). Basis: Talking Biz News, NN/g. Recommendation; mobile behaviour needs a prototype test.
4. Avoid auto-rotating carousels; make scroll cues obvious and give each of the first 3-5 mobile items an explicit label (type, time, verification state). Basis: NN/g. Recommendation.
5. Article body: set measure to about 50-75 characters on desktop and 35-50 on mobile (range from sources; the mobile figure is weakly sourced). Recommendation.
6. Add a lightweight progress cue and a midpoint summary on pieces over a set length; test both. Basis: NN/g, UX Planet (low weight). Recommendation, hypothesis.
7. Treat pull quotes, sidenotes and mid-article images as hypotheses to A/B in the prototype; no solid evidence exists in sources found. Recommendation.
8. Label verification state as a first-class component (Confirmed / Reported / Rumour / Leak) and keep "Updated" distinct from "Corrected", with a dated correction note at the top of the article. Basis: Reuters, ethics guidance, PBS. Recommendation.
9. Disclose commercial relationships next to review scores and buying links, not only on a policy page. Basis: Engadget practice. Recommendation.
10. Before the final choice among directions, run the D1 live inspection (D1_ACCESS_LIST.md) to replace the secondary sources above with first-hand evidence. Recommendation.

## Word-count note
Body is under about 1,800 words.
