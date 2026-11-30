/* PHOENIXFE.RO — shared demonstration content for design review v2.
   ALL names, companies, products, events, people, prices and quotes below are FICTIONAL.
   Every direction renders exactly this content so the designs can be compared fairly.
   Usage: window.PHX.lang('ro'|'en') returns the localized dataset. */
(function () {
  // Verification taxonomy. Shown as text labels, never as colour alone.
  const STATUS = {
    confirmed: { ro: 'Confirmat', en: 'Confirmed', hint: { ro: 'Sursă primară oficială', en: 'Official primary source' } },
    reported:  { ro: 'Raportat',  en: 'Reported',  hint: { ro: 'O sursă credibilă, fără confirmare oficială', en: 'One credible outlet, no official confirmation' } },
    rumour:    { ro: 'Zvon',      en: 'Rumour',    hint: { ro: 'Surse anonime, necoroborat', en: 'Anonymous sources, uncorroborated' } },
    leak:      { ro: 'Scurgere',  en: 'Leak',      hint: { ro: 'Material neoficial, autenticitate neverificată', en: 'Unofficial material, authenticity unverified' } },
    unverified:{ ro: 'Neverificat', en: 'Unverified', hint: { ro: 'Afirmație a companiei, netestată independent', en: 'Company claim, not independently tested' } }
  };

  const IMG = (name, alt) => ({ name, alt }); // files: ../shared/img/<name>-{1600,800}.{webp,jpg}, <name>-portrait-800.*, <name>-square-600.*

  const stories = {
    s1: {
      vertical: 'gaming', format: { ro: 'Analiză', en: 'Analysis' }, status: 'confirmed', minutes: 9,
      sources: 4, primary: 3, time: '09:00', updated: '11:40',
      title: { ro: 'Studioul din Cluj care și-a aruncat motorul grafic și a luat-o de la zero', en: 'The Cluj studio that threw away its engine and started again' },
      dek: { ro: 'Studio Brâna a pierdut un an de muncă, iar decizia i-a salvat jocul. Ce spune povestea despre felul în care studiourile mici își planifică tehnologia.', en: 'Studio Brâna lost a year of work, and the decision saved its game. What the story says about how small studios plan their technology.' },
      author: 'Ioana Demo', img: IMG('s1-forge', { ro: 'Randare 3D originală: un atelier întunecat luminat de un monitor portocaliu', en: 'Original 3D render: a dark workshop lit by an orange monitor' })
    },
    s2: {
      vertical: 'tech', format: { ro: 'Știre', en: 'News' }, status: 'confirmed', minutes: 3,
      sources: 2, primary: 1, time: '14:52',
      title: { ro: 'Kestrel K70 ajunge pe 14 ianuarie, la 2.999 de lei', en: 'Kestrel K70 arrives on 14 January at 2,999 lei' },
      dek: { ro: 'Producătorul a confirmat data și prețul pentru România. Performanța rămâne de testat.', en: 'The maker confirmed the date and Romanian price. Performance is still to be tested.' },
      author: 'Andrei Demo', img: IMG('s2-gpu', { ro: 'Randare 3D originală: radiatorul unei plăci video, în lumină laterală', en: 'Original 3D render: a graphics card heatsink in side light' })
    },
    s3: {
      vertical: 'gaming', format: { ro: 'Știre', en: 'News' }, status: 'rumour', minutes: 2,
      sources: 1, primary: 0, time: '14:20',
      title: { ro: 'O consolă portabilă Nimbus ar fi în teste la doi dezvoltatori', en: 'A Nimbus handheld is said to be in testing at two developers' },
      dek: { ro: 'Informația vine dintr-o singură sursă anonimă. Producătorul nu a comentat.', en: 'The claim comes from a single anonymous source. The maker did not comment.' },
      author: 'Andrei Demo', img: IMG('s3-handheld', { ro: 'Randare 3D originală: siluetă de consolă portabilă în ceață', en: 'Original 3D render: a handheld console silhouette in fog' })
    },
    s4: {
      vertical: 'tech', format: { ro: 'Știre', en: 'News' }, status: 'leak', minutes: 3,
      sources: 1, primary: 0, time: '13:47',
      title: { ro: 'Specificații scurse pentru procesorul Arvo 9: 16 nuclee, încă neconfirmate', en: 'Leaked Arvo 9 processor specs: 16 cores, still unconfirmed' },
      dek: { ro: 'Un tabel apărut pe un forum circulă de ieri. Nu am putut verifica autenticitatea lui.', en: 'A table posted on a forum has circulated since yesterday. We could not verify it.' },
      author: 'Andrei Demo'
    },
    s5: {
      vertical: 'ai', format: { ro: 'Ghid', en: 'Guide' }, status: 'confirmed', minutes: 11,
      sources: 5, primary: 5, time: '12:30',
      title: { ro: 'Ce poate rula, realist, un PC de gaming cu 16 GB de memorie video', en: 'What a gaming PC with 16 GB of video memory can realistically run' },
      dek: { ro: 'Modele locale, cerințe de memorie și ce înseamnă „rulează” în practică, explicat fără promisiuni de marketing.', en: 'Local models, memory needs and what “it runs” means in practice, explained without the marketing.' },
      author: 'Mara Demo', img: IMG('s5-silicon', { ro: 'Randare 3D originală: macro pe suprafața unui cip', en: 'Original 3D render: macro view of a chip surface' })
    },
    s6: {
      vertical: 'esports', format: { ro: 'Știre', en: 'News' }, status: 'confirmed', minutes: 2,
      sources: 2, primary: 2, time: '12:05',
      title: { ro: 'Finala Carpathian Masters se mută la București', en: 'The Carpathian Masters final moves to Bucharest' },
      dek: { ro: 'Organizatorii au anunțat sala și data. Biletele se pun în vânzare în decembrie.', en: 'Organisers announced the venue and date. Tickets go on sale in December.' },
      author: 'Radu Demo', img: IMG('s6-arena', { ro: 'Randare 3D originală: scenă de arenă cu fascicule de lumină', en: 'Original 3D render: arena stage with light beams' })
    },
    s7: {
      vertical: 'gaming', format: { ro: 'Recenzie', en: 'Review' }, status: null, minutes: 8, score: 8, platform: 'PC',
      sources: 0, primary: 0, time: '10:00',
      title: { ro: 'Lowland Saga: un RPG care știe când să tacă', en: 'Lowland Saga: an RPG that knows when to be quiet' },
      dek: { ro: 'Treizeci de ore într-o lume care nu te grăbește. Am jucat versiunea de PC primită de la editor.', en: 'Thirty hours in a world that never rushes you. Played on a PC review copy from the publisher.' },
      author: 'Ioana Demo', img: IMG('s7-lowland', { ro: 'Randare 3D originală: peisaj de câmpie la apus, în ceață', en: 'Original 3D render: lowland landscape at dusk, in fog' })
    },
    s8: {
      vertical: 'gaming', format: { ro: 'Știre', en: 'News' }, status: 'confirmed', minutes: 4,
      sources: 1, primary: 1, time: '11:30',
      title: { ro: 'Driftline 2.4: lista completă a modificărilor, pe scurt', en: 'Driftline 2.4: the full patch notes, summarised' },
      dek: { ro: 'Rezumat al notelor oficiale publicate de dezvoltator.', en: 'A summary of the official notes published by the developer.' },
      author: 'Radu Demo'
    },
    s9: {
      vertical: 'ai', format: { ro: 'Știre', en: 'News' }, status: 'unverified', minutes: 3,
      sources: 1, primary: 1, time: '10:15',
      title: { ro: 'Laboratorul Lumen spune că noul său model bate concurența. Nimeni nu a verificat încă', en: 'Lumen lab says its new model beats rivals. Nobody has checked yet' },
      dek: { ro: 'Rezultatele vin doar de la companie. Le vom testa când modelul devine public.', en: 'The results come only from the company. We will test them when the model is public.' },
      author: 'Mara Demo'
    }
  };

  const verticals = {
    gaming: { ro: 'Gaming', en: 'Gaming' }, tech: { ro: 'Hardware', en: 'Hardware' },
    ai: { ro: 'AI', en: 'AI' }, esports: { ro: 'Esports', en: 'Esports' }
  };

  // Lead article body (s1). Claims carry a verification state and a source reference.
  const article = {
    ro: {
      byline: 'De Ioana Demo · Publicat 30 noiembrie 2026, 09:00 · Actualizat 11:40',
      disclosure: 'Cum am lucrat: am folosit asistență AI pentru căutarea surselor și transcriere. Textul a fost scris și verificat de redacție. Studio Brâna nu a văzut articolul înainte de publicare.',
      sections: [
        { p: [
          'În martie 2025, echipa Studio Brâna avea un joc aproape jucabil, un trailer gata de lansare și o problemă pe care nu o mai putea ascunde: motorul grafic construit în casă nu ducea lumea pe care o desenaseră.',
          { text: 'Directorul tehnic, Mihai Demo, a decis atunci să renunțe la aproape un an de cod și să mute proiectul pe un motor comercial.', claim: 'confirmed', ref: 1 },
          'Decizia a costat timp și bani. Dar, spun cei doisprezece oameni ai studioului, fără ea jocul nu ar fi apărut deloc.'
        ]},
        { h: 'Un an aruncat la gunoi', p: [
          { text: 'Potrivit jurnalului de dezvoltare publicat de studio, prima versiune a jocului rula sub 30 de cadre pe secundă pe plăcile video din gama medie.', claim: 'confirmed', ref: 2 },
          'Lumea deschisă, inspirată de satele de pe Valea Arieșului, avea nevoie de distanțe mari de vizibilitate și de vegetație densă. Exact lucrurile pe care un motor scris de patru programatori le face cel mai greu.',
          { text: 'Două persoane apropiate de proiect ne-au spus că bugetul inițial nu prevedea deloc o schimbare de motor.', claim: 'reported', ref: 3 }
        ]},
        { quote: { text: '„Cel mai scump cod este cel pe care îl păstrezi din mândrie.”', who: 'Mihai Demo, director tehnic (citat fictiv, demonstrativ)' } },
        { h: 'Ce s-a schimbat după mutare', p: [
          { text: 'Studioul spune că a recuperat performanța în patru luni și că jocul rulează acum la 60 de cadre pe secundă pe aceeași configurație.', claim: 'unverified', ref: 2 },
          'Nu am putut testa încă afirmația: versiunea de presă nu este disponibilă. O vom verifica înainte de recenzie.',
          'Mutarea a schimbat și felul în care lucrează echipa. Artiștii pot vedea modificările direct în editor, fără să aștepte o compilare de douăzeci de minute.'
        ], image: true },
        { h: 'De ce contează pentru studiourile mici', p: [
          { text: 'Conform unui raport al asociației fictive a dezvoltatorilor de jocuri din România, aproape jumătate dintre studiourile locale lucrează pe motoare comerciale.', claim: 'confirmed', ref: 4 },
          'Pentru o echipă mică, motorul propriu promite control. În practică, poate deveni produsul principal în locul jocului.',
          'Povestea Studio Brâna nu este un argument împotriva tehnologiei proprii. Este un argument pentru a decide devreme ce construiești singur și ce cumperi.'
        ]},
        { h: 'Ce urmează', p: [
          { text: 'Lansarea este programată pentru primăvara lui 2027, pe PC.', claim: 'confirmed', ref: 1 },
          { text: 'O versiune pentru console ar fi în discuție, potrivit unei singure surse.', claim: 'rumour', ref: 3 },
          'Vom actualiza articolul când studioul confirmă sau infirmă.'
        ]}
      ],
      sources: [
        { n: 1, kind: 'Primară', text: 'Comunicatul Studio Brâna, 28.11.2026 (demonstrativ)' },
        { n: 2, kind: 'Primară', text: 'Jurnalul de dezvoltare Studio Brâna, nr. 14 (demonstrativ)' },
        { n: 3, kind: 'Anonimă', text: 'Două surse apropiate de proiect, identitate cunoscută de redacție (demonstrativ)' },
        { n: 4, kind: 'Primară', text: 'Raportul anual al asociației fictive a dezvoltatorilor, 2026 (demonstrativ)' }
      ],
      updates: [
        { time: '30.11.2026, 11:40', text: 'Am adăugat precizarea că afirmația despre 60 de cadre pe secundă nu a fost testată independent.' }
      ],
      corrections: 'Nicio corectură până acum.'
    },
    en: {
      byline: 'By Ioana Demo · Published 30 November 2026, 09:00 · Updated 11:40',
      disclosure: 'How we worked: AI assistance was used to find sources and transcribe. The text was written and checked by editors. Studio Brâna did not see the article before publication.',
      sections: [
        { p: [
          'In March 2025, Studio Brâna had an almost playable game, a trailer ready to go and a problem it could no longer hide: its in-house engine could not carry the world the team had drawn.',
          { text: 'Technical director Mihai Demo decided to drop almost a year of code and move the project to a commercial engine.', claim: 'confirmed', ref: 1 },
          'The decision cost time and money. But, say the studio’s twelve people, without it the game would not have shipped at all.'
        ]},
        { h: 'A year in the bin', p: [
          { text: 'According to the studio’s development log, the first version ran below 30 frames per second on mid-range graphics cards.', claim: 'confirmed', ref: 2 },
          'The open world, inspired by villages along the Arieș valley, needed long draw distances and dense vegetation. Exactly what an engine written by four programmers handles worst.',
          { text: 'Two people close to the project told us the original budget had no room for an engine change.', claim: 'reported', ref: 3 }
        ]},
        { quote: { text: '“The most expensive code is the code you keep out of pride.”', who: 'Mihai Demo, technical director (fictional demo quote)' } },
        { h: 'What changed after the move', p: [
          { text: 'The studio says it recovered performance in four months and the game now runs at 60 frames per second on the same machine.', claim: 'unverified', ref: 2 },
          'We could not test this yet: the press build is not available. We will check it before our review.',
          'The move also changed how the team works. Artists see changes in the editor straight away instead of waiting twenty minutes for a build.'
        ], image: true },
        { h: 'Why it matters for small studios', p: [
          { text: 'A report by a fictional Romanian game developers’ association says nearly half of local studios use commercial engines.', claim: 'confirmed', ref: 4 },
          'For a small team, an own engine promises control. In practice it can become the main product instead of the game.',
          'Studio Brâna’s story is not an argument against in-house technology. It is an argument for deciding early what you build and what you buy.'
        ]},
        { h: 'What comes next', p: [
          { text: 'Release is planned for spring 2027 on PC.', claim: 'confirmed', ref: 1 },
          { text: 'A console version is reportedly under discussion, according to a single source.', claim: 'rumour', ref: 3 },
          'We will update this article when the studio confirms or denies it.'
        ]}
      ],
      sources: [
        { n: 1, kind: 'Primary', text: 'Studio Brâna press release, 28 Nov 2026 (demo)' },
        { n: 2, kind: 'Primary', text: 'Studio Brâna development log no. 14 (demo)' },
        { n: 3, kind: 'Anonymous', text: 'Two people close to the project, known to the editors (demo)' },
        { n: 4, kind: 'Primary', text: 'Annual report of a fictional developers’ association, 2026 (demo)' }
      ],
      updates: [
        { time: '30 Nov 2026, 11:40', text: 'Added that the 60 frames per second claim has not been independently tested.' }
      ],
      corrections: 'No corrections so far.'
    }
  };

  const ui = {
    ro: { demo: 'Prototip de design · conținut fictiv, demonstrativ · nu sunt știri reale', latest: 'Ultimele', search: 'Caută', theme: 'Temă', menu: 'Meniu',
      read: 'min de citit', sources: 'surse', primary: 'primare', updated: 'Actualizat', allNews: 'Toate știrile', sourcesH: 'Surse', updatesH: 'Actualizări',
      correctionsH: 'Corecturi', related: 'Citește și', howWeVerify: 'Cum verificăm', other: 'English', imgCredit: 'Vizual original PHOENIXFE.RO · randare 3D demonstrativă',
      claimLegend: 'Marcaje în text', nav: ['Gaming', 'Hardware', 'AI', 'Esports', 'Recenzii', 'Ghiduri'], score: 'Nota', reviewCopy: 'Copie de presă de la editor' },
    en: { demo: 'Design prototype · fictional demonstration content · not real news', latest: 'Latest', search: 'Search', theme: 'Theme', menu: 'Menu',
      read: 'min read', sources: 'sources', primary: 'primary', updated: 'Updated', allNews: 'All news', sourcesH: 'Sources', updatesH: 'Updates',
      correctionsH: 'Corrections', related: 'Read next', howWeVerify: 'How we verify', other: 'Română', imgCredit: 'Original PHOENIXFE.RO visual · demonstration 3D render',
      claimLegend: 'Markers in the text', nav: ['Gaming', 'Hardware', 'AI', 'Esports', 'Reviews', 'Guides'], score: 'Score', reviewCopy: 'Review copy from the publisher' }
  };

  // Homepage ordering is identical in every direction.
  const home = { lead: 's1', top: ['s2', 's5', 's7', 's6'], wire: ['s2', 's3', 's4', 's6', 's8', 's9'], certainty: ['s2', 's9', 's3', 's4'] };

  function pick(v, l) { return v && typeof v === 'object' && (v.ro !== undefined || v.en !== undefined) ? v[l] : v; }
  function lang(l) {
    const s = {};
    for (const [id, st] of Object.entries(stories)) {
      s[id] = { id, ...st, title: st.title[l], dek: st.dek[l], format: st.format[l],
        verticalLabel: verticals[st.vertical][l], statusLabel: st.status ? STATUS[st.status][l] : null,
        statusHint: st.status ? STATUS[st.status].hint[l] : null, img: st.img ? { name: st.img.name, alt: st.img.alt[l] } : null };
    }
    const art = article[l];
    return { lang: l, ui: ui[l], stories: s, home, article: art, status: Object.fromEntries(Object.entries(STATUS).map(([k, v]) => [k, { label: v[l], hint: v.hint[l] }])), pick: (v) => pick(v, l) };
  }
  window.PHX = { lang, STATUS };
})();
