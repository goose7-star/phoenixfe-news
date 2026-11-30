/* COLȚ shared helpers: language, theme, header, footer, pictures. Demo content is fictional. */
(function () {
  const q = new URLSearchParams(location.search);
  const lang = q.get('lang') === 'en' ? 'en' : 'ro';
  const D = PHX.lang(lang);
  document.documentElement.lang = lang;
  const T = {
    ro: { skip: 'Sari la conținut', worth: 'Merită citit', know: 'Ce știm, ce nu', brief: 'Pe scurt', toc: 'În articol', review: 'Recenzie',
      light: 'Luminos', dark: 'Întunecat', close: 'Închide', how: 'Cum am lucrat', summary: 'Afirmații după stare', backTo: 'Mergi la afirmația',
      cited: (n) => 'citat de ' + n + (n === 1 ? ' dată' : ' ori'), source: 'sursa', home: 'Prima pagină', midcap: 'Echipa a mutat proiectul pe un motor comercial. Imagine ilustrativă.',
      footSections: 'Secțiuni', footVerify: 'Cum verificăm', footLegal: 'Juridic', footLang: 'Limbă', verifyLinks: ['Taxonomia verificării', 'Politica de corecturi', 'Politica AI'],
      legal: ['Termeni', 'Confidențialitate', 'Cookie-uri'], progress: 'Progres citire', langName: 'Limba', mainNav: 'Navigație principală', hint: 'ghid', cs: '3D demo' },
    en: { skip: 'Skip to content', worth: 'Worth reading', know: 'What we know, what we don’t', brief: 'In brief', toc: 'In this article', review: 'Review',
      light: 'Light', dark: 'Dark', close: 'Close', how: 'How we worked', summary: 'Claims by status', backTo: 'Go to claim',
      cited: (n) => 'cited ' + n + (n === 1 ? ' time' : ' times'), source: 'source', home: 'Front page', midcap: 'The team moved the project to a commercial engine. Illustrative image.',
      footSections: 'Sections', footVerify: 'How we verify', footLegal: 'Legal', footLang: 'Language', verifyLinks: ['Verification taxonomy', 'Corrections policy', 'AI policy'],
      legal: ['Terms', 'Privacy', 'Cookies'], progress: 'Reading progress', langName: 'Language', mainNav: 'Main navigation', hint: 'guide', cs: '3D demo render' }
  }[lang];

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nb = (h) => h.replace(/([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/gu, '<span style="white-space:nowrap">$1</span>');
  const ti = (t) => nb(esc(t));
  const L = (page) => page + '?lang=' + lang;
  const storyHref = (id) => (id === 's1' ? L('article.html') : '#');

  /* glyphs: shape + word, never colour alone */
  const GL = {
    confirmed: '<rect x="1" y="1" width="14" height="14" fill="currentColor"/>',
    reported: '<rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"/><rect x="2" y="2" width="6" height="12" fill="currentColor"/>',
    rumour: '<path d="M5.2 5.6a2.9 2.9 0 1 1 4.4 2.5c-1 .6-1.6 1.1-1.6 2.3M8 13.2v1.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/>',
    leak: '<polyline points="1,11.5 4.5,4.5 8,11.5 11.5,4.5 15,11.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="miter"/>',
    unverified: '<rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"/>',
    review: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="8" r="2.4" fill="currentColor"/>'
  };
  const glyph = (st) => '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">' + GL[st || 'review'] + '</svg>';
  const stClass = (s) => 'st-' + (s.status || 'review');
  const stWord = (s) => s.statusLabel || T.review;
  const tab = (s) => '<span class="tab">' + glyph(s.status) + '<span>' + esc(stWord(s)) + '</span></span>';
  const sw = (s) => '<span class="sw">' + glyph(s.status) + '<span>' + esc(stWord(s)) + '</span></span>';
  const mins = (s) => s.minutes + ' min';

  /* pictures */
  function pic(img, type, o) {
    o = o || {};
    const b = '../shared/img/' + img.name;
    const sz = o.sizes || '100vw';
    const wide = '<source type="image/webp" srcset="' + b + '-800.webp 800w, ' + b + '-1600.webp 1600w" sizes="' + sz + '"><source srcset="' + b + '-800.jpg 800w, ' + b + '-1600.jpg 1600w" sizes="' + sz + '">';
    const port = (media) => '<source ' + (media ? 'media="(max-width: 640px)" ' : '') + 'type="image/webp" srcset="' + b + '-portrait-800.webp"><source ' + (media ? 'media="(max-width: 640px)" ' : '') + 'srcset="' + b + '-portrait-800.jpg">';
    let inner, src, w, h;
    if (type === 'resp') { inner = port(true) + wide; src = b + '-1600.jpg'; w = 1600; h = 1067; }
    else if (type === 'wide') { inner = wide; src = b + '-1600.jpg'; w = 1600; h = 1067; }
    else if (type === 'portrait') { inner = port(false); src = b + '-portrait-800.jpg'; w = 800; h = 1000; }
    else { inner = '<source type="image/webp" srcset="' + b + '-square-600.webp"><source srcset="' + b + '-square-600.jpg">'; src = b + '-square-600.jpg'; w = 600; h = 600; }
    const load = o.lead ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    const pos = o.pos ? ' style="object-position:' + o.pos + '"' : '';
    return '<picture>' + inner + '<img src="' + src + '" width="' + w + '" height="' + h + '" alt="' + esc(img.alt) + '" ' + load + pos + '></picture>';
  }
  /* fold frame with visible credit */
  function frame(s, type, ratio, fb, o) {
    o = o || {};
    const pos = o.chip || 'bot';
    const full = (extra) => '<span class="chip ' + pos + ' full ' + (extra || '') + '">' + esc(D.ui.imgCredit) + '</span>';
    const short = (extra) => '<span class="chip bot short ' + (extra || '') + '">' + esc(T.cs) + '</span>';
    const chip = o.credit === 'short' ? short() : o.credit === 'resp' ? full('r-d') + short('r-m') : o.credit === false ? '' : full();
    return '<div class="frame ' + ratio + '" style="--fb:' + fb + 'px">' + pic(s.img, type, o) + chip + '</div>';
  }
  const credit = (cls) => '<p class="credit ' + (cls || '') + '">' + esc(D.ui.imgCredit) + '</p>';
  const meta = (s, full) => mins(s) + (full ? ' · ' + s.sources + ' ' + D.ui.sources + ', ' + s.primary + ' ' + D.ui.primary + ' · ' + D.ui.updated + ' ' + s.updated : '');
  const kick = (s) => esc(s.format) + ' · ' + esc(s.verticalLabel);

  /* theme */
  function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem('phx-theme', t); } catch (e) {} }
  function curTheme() { return document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }

  const ICON = {
    sun: '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5.5 5.5" stroke="currentColor" stroke-width="2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="2.2" fill="none"/></svg>'
  };

  function header(opts) {
    opts = opts || {};
    const page = opts.page || 'index.html';
    const nav = D.ui.nav.map((n) => '<a href="#">' + esc(n) + '</a>').join('');
    const el = document.getElementById('hdr');
    if (opts.sticky) el.classList.add('sticky');
    el.innerHTML =
      '<div class="hdr-in">' +
      '<a class="mark" href="' + L('index.html') + '" aria-label="PHOENIXFE.RO, ' + esc(T.home) + '">PHOENIXFE<i>.</i>RO</a>' +
      '<nav class="nav" aria-label="' + esc(T.mainNav) + '">' + nav + '</nav>' +
      '<div class="tools">' +
      '<a class="ibtn search" href="#"> ' + ICON.search + '<span class="lbl">' + esc(D.ui.search) + '</span></a>' +
      '<div class="lang" role="group" aria-label="' + esc(T.langName) + '">' +
      '<a href="' + page + '?lang=ro" hreflang="ro" lang="ro"' + (lang === 'ro' ? ' aria-current="true"' : '') + '>RO</a>' +
      '<a href="' + page + '?lang=en" hreflang="en" lang="en"' + (lang === 'en' ? ' aria-current="true"' : '') + '>EN</a></div>' +
      '<button class="ibtn theme" type="button" id="themeBtn" aria-pressed="false">' + ICON.sun + ICON.moon + '<span class="lbl">' + esc(T.dark) + '</span><span class="vh mob">' + esc(T.dark) + '</span></button>' +
      '<button class="ibtn mbtn" type="button" id="menuBtn" aria-expanded="false" aria-controls="sheet">' + ICON.menu + '<span class="lbl">' + esc(D.ui.menu) + '</span></button>' +
      '</div></div>' +
      (opts.sticky ? '<div class="slim" id="slim" aria-hidden="true"><span>' + esc(D.stories.s1.title) + '</span></div><div class="prog" id="prog" role="progressbar" aria-label="' + esc(T.progress) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' : '');
    /* the visible label is the fixed word "Dark"; state is carried by aria-pressed */
    el.querySelector('.theme .vh').remove();
    const tb = document.getElementById('themeBtn');
    tb.setAttribute('aria-label', T.dark);
    const sync = () => tb.setAttribute('aria-pressed', curTheme() === 'dark' ? 'true' : 'false');
    sync();
    tb.addEventListener('click', () => { applyTheme(curTheme() === 'dark' ? 'light' : 'dark'); sync(); });
    matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync);

    /* menu sheet */
    const sheet = document.createElement('div');
    sheet.className = 'sheet'; sheet.id = 'sheet'; sheet.hidden = true; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', D.ui.menu);
    sheet.innerHTML = '<div class="sheet-top"><a class="mark" href="' + L('index.html') + '">PHOENIXFE<i>.</i>RO</a><button class="ibtn" type="button" id="closeBtn">' + esc(T.close) + '</button></div>' +
      '<nav aria-label="' + esc(T.mainNav) + '">' + D.ui.nav.map((n) => '<a href="#">' + esc(n) + '</a>').join('') + '<a href="#">' + esc(D.ui.search) + '</a></nav>';
    document.body.appendChild(sheet);
    const mb = document.getElementById('menuBtn');
    const open = (v) => { sheet.hidden = !v; mb.setAttribute('aria-expanded', v); document.body.style.overflow = v ? 'hidden' : ''; if (v) document.getElementById('closeBtn').focus(); else mb.focus(); };
    mb.addEventListener('click', () => open(true));
    document.getElementById('closeBtn').addEventListener('click', () => open(false));
    sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
    sheet.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => open(false)));
  }

  function footer() {
    const f = document.getElementById('ftr');
    f.className = 'ftr';
    const li = (arr) => arr.map((n) => '<li><a href="#">' + esc(n) + '</a></li>').join('');
    f.innerHTML = '<div class="wrap"><a class="mark" href="' + L('index.html') + '">PHOENIXFE<i>.</i>RO</a><div class="fcols">' +
      '<div><h2>' + esc(T.footSections) + '</h2><ul>' + li(D.ui.nav) + '</ul></div>' +
      '<div><h2>' + esc(T.footVerify) + '</h2><ul>' + li(T.verifyLinks) + '</ul></div>' +
      '<div><h2>' + esc(T.footLegal) + '</h2><ul>' + li(T.legal) + '</ul></div>' +
      '<div><h2>' + esc(T.footLang) + '</h2><ul><li><a href="?lang=ro" lang="ro">Română</a></li><li><a href="?lang=en" lang="en">English</a></li></ul></div></div>' +
      '<small>' + esc(D.ui.demo) + '. © PHOENIXFE.RO (demo)</small></div>';
  }

  function shell() {
    const d = document.createElement('div'); d.className = 'demo'; d.setAttribute('role', 'note'); d.textContent = D.ui.demo;
    const sk = document.createElement('a'); sk.className = 'skip'; sk.href = '#main'; sk.textContent = T.skip;
    document.body.prepend(d); document.body.prepend(sk);
    document.title = (document.body.dataset.title || '') + 'PHOENIXFE.RO · COLȚ';
  }

  function imgFallback() {
    document.querySelectorAll('.frame img').forEach((i) => {
      const hide = () => { i.style.visibility = 'hidden'; };
      i.addEventListener('error', hide);
      if (i.complete && i.naturalWidth === 0 && i.currentSrc) hide();
    });
  }

  window.COLT = { ti, nb, q, lang, D, T, esc, L, storyHref, glyph, stClass, stWord, tab, sw, mins, pic, frame, credit, meta, kick, header, footer, shell, imgFallback };
})();
