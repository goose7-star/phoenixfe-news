/* TUȘ shared helpers: language, theme, header/footer, figures, stamps. Fictional demo content only. */
(function () {
  const q = new URLSearchParams(location.search);
  const lang = q.get('lang') === 'en' ? 'en' : 'ro';
  const D = PHX.lang(lang);
  const root = document.documentElement;
  root.lang = lang;

  const T = {
    ro: { skip: 'Sari la conținut', main: 'Principal', worth: 'Merită citit', cert: 'Ce e confirmat, ce e zvon', wireH: 'Pe scurt', close: 'Închide', searchLbl: 'Caută în prototip',
      searchHint: 'Caută în cele 9 articole demonstrative.', noRes: 'Nimic găsit.', sect: 'Secțiuni', verify: 'Cum verificăm', verifyTxt: 'Fiecare știre poartă un cuvânt: ce știm sigur și ce nu.',
      language: 'Limbă', proto: 'Prototip', protoTxt: 'Conținut fictiv. În acest prototip doar analiza principală are pagină proprie.', wm: 'PHOENIXFE.RO', nav: 'Navigare principală',
      filter: 'Secțiune', intro: 'Introducere', secOf: (a, b) => `Secțiunea ${a} din ${b}`, cited: n => `citat în ${n} ${n === 1 ? 'loc' : 'locuri'}`, claimIn: 'Mergi la afirmația',
      colophon: 'Colofon surse', how: 'Cum am lucrat', corr: 'Corecturi', fictQ: 'citat fictiv', score: 'Nota', of10: '/10', themeLbl: 'Temă', themeDark: 'întunecată', themeLight: 'luminoasă', readMin: 'min de citit',
      sourceN: n => `sursa ${n}`, review: 'Recenzie', resultsFor: 'Rezultate pentru', none: 'Nu există articole în această secțiune în prototip.', mobileSearch: 'Caută', halftone: 'Zonă decorativă' },
    en: { skip: 'Skip to content', main: 'Main', worth: 'Worth reading', cert: 'What is confirmed, what is rumour', wireH: 'In brief', close: 'Close', searchLbl: 'Search the prototype',
      searchHint: 'Search the 9 demo articles.', noRes: 'Nothing found.', sect: 'Sections', verify: 'How we verify', verifyTxt: 'Every story carries a word: what we know for sure and what we do not.',
      language: 'Language', proto: 'Prototype', protoTxt: 'Fictional content. In this prototype only the lead analysis has its own page.', wm: 'PHOENIXFE.RO', nav: 'Main navigation',
      filter: 'Section', intro: 'Introduction', secOf: (a, b) => `Section ${a} of ${b}`, cited: n => `cited in ${n} ${n === 1 ? 'place' : 'places'}`, claimIn: 'Go to the claim',
      colophon: 'Source colophon', how: 'How we worked', corr: 'Corrections', fictQ: 'fictional quote', score: 'Score', of10: '/10', themeLbl: 'Theme', themeDark: 'dark', themeLight: 'light', readMin: 'min read',
      sourceN: n => `source ${n}`, review: 'Review', resultsFor: 'Results for', none: 'No articles in this section in the prototype.', mobileSearch: 'Search', halftone: 'Decorative area' }
  }[lang];
  const U = D.ui;

  /* theme */
  const mql = matchMedia('(prefers-color-scheme: dark)');
  let saved = null; try { saved = localStorage.getItem('phx-theme'); } catch (e) {}
  function setTheme(t, store) {
    root.dataset.theme = t;
    if (store) { try { localStorage.setItem('phx-theme', t); } catch (e) {} }
    const b = document.getElementById('themeBtn');
    if (b) b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  }
  setTheme(saved === 'dark' || saved === 'light' ? saved : (mql.matches ? 'dark' : 'light'));

  const KEYS = ['gaming', 'tech', 'ai', 'esports', 'reviews', 'guides'];
  const href = (page, extra) => `${page}?lang=${lang}${extra ? '&' + extra : ''}`;
  function langHref(l) { const p = new URLSearchParams(location.search); p.set('lang', l); return location.pathname.split('/').pop() + '?' + p.toString(); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const h = t => esc(t).replace(/([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/gu, '<span style="white-space:nowrap">$1</span>');
  function stamp(key, cls, label) {
    const l = label || D.status[key].label;
    return `<span class="stamp st-${key} ${cls || ''}"><i class="mk" aria-hidden="true"></i>${esc(l)}</span>`;
  }
  const storyStamp = (s, cls) => s.status ? stamp(s.status, cls) : stamp('review', cls, T.review).replace('st-review', 'st-review');
  const isUnc = s => ['rumour', 'leak', 'unverified'].includes(s.status);

  /* picture + figure */
  function pic(s, kind, opt) {
    opt = opt || {}; const n = s.img.name, p = '../shared/img/' + n;
    const alt = esc(s.img.alt); const lead = opt.lead;
    const loading = lead ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    const onerr = `onerror="this.closest('.duo').classList.add('missing')"`;
    let h = '<picture>';
    if (kind === 'sq') {
      h += `<source type="image/webp" srcset="${p}-square-600.webp"><img src="${p}-square-600.jpg" width="600" height="600" alt="${alt}" ${loading} ${onerr}>`;
    } else if (kind === 'p') {
      h += `<source type="image/webp" srcset="${p}-portrait-800.webp"><img src="${p}-portrait-800.jpg" width="800" height="1000" alt="${alt}" ${loading} ${onerr}>`;
    } else {
      const sz = opt.sizes || '100vw';
      if (opt.portraitMobile) h += `<source media="(max-width: 640px)" type="image/webp" srcset="${p}-portrait-800.webp"><source media="(max-width: 640px)" srcset="${p}-portrait-800.jpg">`;
      h += `<source type="image/webp" srcset="${p}-800.webp 800w, ${p}-1600.webp 1600w" sizes="${sz}"><source srcset="${p}-800.jpg 800w, ${p}-1600.jpg 1600w" sizes="${sz}">`;
      h += `<img src="${p}-1600.jpg" width="1600" height="1067" alt="${alt}" ${loading} ${onerr}>`;
    }
    return h + '</picture>';
  }
  function fig(s, kind, opt) {
    opt = opt || {};
    const unc = isUnc(s) || opt.unc;
    const cls = ['fig', unc ? 'unc' : '', s.status ? '' : 'neutral', opt.noblk ? 'noblk' : ''].join(' ');
    const ar = { sq: 'ar-sq', p: 'ar-p', w: 'ar-w', lead: 'ar-lead ar-w' }[opt.ar || kind] || 'ar-w';
    return `<div class="${cls}"><div class="duo ${ar}">${pic(s, kind === 'lead' ? 'w' : kind, opt)}<span class="credit">${esc(U.imgCredit)}</span></div></div>`;
  }

  /* chrome */
  function chrome(page, current) {
    const navLinks = U.nav.map((n, i) => `<a href="${href('index.html', 'v=' + KEYS[i])}"${current === KEYS[i] ? ' aria-current="page"' : ''}>${esc(n)}</a>`).join('');
    const bigLinks = U.nav.map((n, i) => `<a class="big" href="${href('index.html', 'v=' + KEYS[i])}">${esc(n)}</a>`).join('');
    const sun = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>';
    const mag = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>';
    const lg = l => `<a href="${langHref(l)}" lang="${l}"${lang === l ? ' aria-current="true"' : ''} hreflang="${l}">${l.toUpperCase()}</a>`;
    const top = `<div class="demo" role="note"><b>${esc(U.demo.split(' · ')[0])}</b> · ${esc(U.demo.split(' · ').slice(1).join(' · '))}</div>
<a class="skip" href="#main">${esc(T.skip)}</a>
<header class="hdr" id="top">
  <div class="hdr-in">
    <a class="wm" href="${href('index.html')}" aria-label="PHOENIXFE.RO">PHOENIXFE<i aria-hidden="true"></i>RO</a>
    <nav class="nav" aria-label="${esc(T.nav)}">${navLinks}</nav>
    <div class="hdr-r">
      <span class="secl" id="secLabel" aria-hidden="true"></span>
      <button class="btn sr" type="button" id="searchBtn" aria-haspopup="dialog">${mag}<span class="tx">${esc(U.search)}</span><span class="vh">${esc(U.search)}</span></button>
      <div class="lang" role="group" aria-label="${esc(T.language)}">${lg('ro')}${lg('en')}</div>
      <button class="btn th" type="button" id="themeBtn" aria-pressed="false" aria-label="${esc(T.themeLbl)}">${sun}<span class="tx">${esc(T.themeLbl)}</span></button>
      <button class="btn menu-btn" type="button" id="menuBtn" aria-haspopup="dialog">${esc(U.menu)}</button>
    </div>
  </div>
  ${page === 'article' ? '<div class="prog" aria-hidden="true"><i id="progBar"></i></div>' : ''}
</header>
<dialog class="menu" id="menuDlg" aria-label="${esc(U.menu)}">
  <div class="menu-in">
    <div class="menu-top"><span class="wm" style="font-size:19px">PHOENIXFE<i aria-hidden="true"></i>RO</span><button class="btn" type="button" id="menuClose">${esc(T.close)}</button></div>
    ${bigLinks}
    <a class="big" href="${href('index.html')}#certainty">${esc(T.verify)}</a>
    <button class="btn" type="button" id="menuSearch" style="align-self:flex-start;margin-top:20px">${esc(U.search)}</button>
  </div>
</dialog>
<dialog class="srch" id="srchDlg" aria-labelledby="srchLbl">
  <div class="srch-in">
    <div class="srch-top"><label for="srchIn" id="srchLbl">${esc(T.searchLbl)}</label><button class="btn" type="button" id="srchClose">${esc(T.close)}</button></div>
    <input id="srchIn" type="search" autocomplete="off" aria-describedby="srchHint">
    <p id="srchHint" class="dek-s" style="margin-top:8px">${esc(T.searchHint)}</p>
    <ul id="srchRes" aria-live="polite"></ul>
  </div>
</dialog>`;
    const secLinks = U.nav.map((n, i) => `<li><a href="${href('index.html', 'v=' + KEYS[i])}">${esc(n)}</a></li>`).join('');
    const stat = ['confirmed', 'reported', 'rumour', 'leak', 'unverified'].map(k => `<li><p class="st-d"><b>${esc(D.status[k].label)}</b> · ${esc(D.status[k].hint)}</p></li>`).join('');
    const foot = `<footer class="ftr">
  <div class="ht-strip halftone" aria-hidden="true"></div>
  <div class="wrap ftr-g">
    <div><a class="wm" href="${href('index.html')}" aria-label="PHOENIXFE.RO">PHOENIXFE<i aria-hidden="true"></i>RO</a><p class="st-d">${esc(T.protoTxt)}</p></div>
    <nav aria-label="${esc(T.sect)}"><h2>${esc(T.sect)}</h2><ul>${secLinks}</ul></nav>
    <div id="verify"><h2>${esc(T.verify)}</h2><p>${esc(T.verifyTxt)}</p><ul>${stat}</ul><a href="${href('index.html')}#certainty">${esc(T.cert)}</a></div>
    <div><h2>${esc(T.language)}</h2><ul><li><a href="${langHref('ro')}" lang="ro">Română</a></li><li><a href="${langHref('en')}" lang="en">English</a></li><li><a href="#top">↑ ${lang === 'ro' ? 'Sus' : 'Top'}</a></li></ul></div>
  </div>
  <div class="wrap"><p class="ftr-note">${esc(U.demo)}</p></div>
</footer>`;
    return { top, foot };
  }

  function wire(current) {
    const set = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    root.dataset.pageReady = '1';
    const tb = document.getElementById('themeBtn');
    tb.setAttribute('aria-pressed', root.dataset.theme === 'dark' ? 'true' : 'false');
    tb.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
    const menu = document.getElementById('menuDlg'), sr = document.getElementById('srchDlg');
    set('menuBtn', () => menu.showModal()); set('menuClose', () => menu.close());
    set('menuSearch', () => { menu.close(); openSearch(); });
    set('searchBtn', openSearch); set('srchClose', () => sr.close());
    const inp = document.getElementById('srchIn'), res = document.getElementById('srchRes');
    function openSearch() { sr.showModal(); inp.focus(); render(''); }
    function render(v) {
      const t = v.trim().toLowerCase();
      const list = Object.values(D.stories).filter(s => !t || (s.title + ' ' + s.dek + ' ' + s.verticalLabel).toLowerCase().includes(t));
      res.innerHTML = list.length ? list.map(s => `<li>${s.id === 's1' ? `<a href="${href('article.html')}">${esc(s.title)}</a>` : `<span class="t">${esc(s.title)}</span>`}${storyStamp(s, 'sm')}</li>`).join('') : `<li>${esc(T.noRes)}</li>`;
    }
    inp.addEventListener('input', () => render(inp.value));
    [menu, sr].forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
  }

  window.TUS = { lang, D, T, U, stamp, storyStamp, isUnc, pic, fig, chrome, wire, href, esc, h, KEYS, q };
})();
