(function () {
  'use strict';

  // ---------- Pomocné ----------
  const $app = document.getElementById('app');
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'class') el.className = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = n => String(n).padStart(2, '0');
  const dayStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dayStr(new Date());
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); };
  // Porovnanie odpovedí: bez ohľadu na veľké písmená, interpunkciu a diakritiku (ä = ae, é = e, ñ = n).
  const fold = s => String(s).toLowerCase().normalize('NFC').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`]/g, "'")
    .replace(/[.!?,;:…„“"¿¡]+/g, '').replace(/\s+/g, ' ').trim();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Obsah ----------
  const TRACKS = {
    de: { title: 'Nemčina', short: 'DE', icon: '🇩🇪', lang: 'de-DE', lessons: window.DE_LESSONS, keys: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'], daily: 12 },
    en: { title: 'Angličtina', short: 'EN', icon: '🇬🇧', lang: 'en-GB', lessons: window.EN_LESSONS, daily: 12 },
    es: { title: 'Španielčina', short: 'ES', icon: '🇪🇸', lang: 'es-ES', lessons: window.ES_LESSONS, keys: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'], daily: 12 },
    sql: { title: 'SQL', short: 'SQL', icon: '🗄️', lessons: window.SQL_LESSONS, daily: 8 },
  };
  // Krátke vysvetlenie pre lekcie, ktoré nemajú vlastný tip v dátach.
  const EXTRA_TIPS = {
    'de-prep': 'Zisťuješ, s akým pádom sa predložka viaže. Datív: aus, bei, mit, nach, seit, von, zu. Akuzatív: durch, für, gegen, ohne, um. Oboje (Wo? = datív, Wohin? = akuzatív): an, auf, hinter, in, neben, über, unter, vor, zwischen.',
    'de-verb': 'Doplníš správny tvar slovesa. Odlučiteľná predpona (an-, auf-, ein-, vor-…) ide na koniec vety: Ich rufe dich an. Modálne slovesá (können, müssen…) majú infinitív na konci.',
    'de-conn': 'Vyberáš spojku podľa významu vety. Po weil, dass, ob, obwohl, wenn ide sloveso na koniec; po denn a deshalb nie.',
    'de-adj': 'Doplníš koncovku prídavného mena. Po der/die/das: -e v nominatíve (a v akuzatíve pri die/das), inak -en. Po ein/eine: koncovka ukáže rod (-er, -e, -es). V datíve vždy -en.',
    'de-phr': 'Užitočné frázy do e-mailov a práce. Najprv spájaš dvojice, potom ich píšeš sám.',
    'sql-theory': 'Otázky na pochopenie: poradie vyhodnotenia, NULL, rozdiely funkcií. Pri chybe si prečítaj vysvetlenie – presne tieto pasce sa objavujú na pohovoroch.',
    'sql-fill': 'Doplníš chýbajúce kľúčové slovo do dotazu (napíš len to slovo, napr. GROUP BY).',
    'sql-order': 'Poskladáš dotaz alebo klauzuly v správnom poradí z pripravených dielcov.',
    'sql-joins': 'JOIN spája tabuľky cez spoločný stĺpec (customer_id, product_id…). INNER JOIN = len zhody, LEFT JOIN = všetko z ľavej tabuľky aj bez zhody.',
    'sql-agg': 'GROUP BY zlúči riadky do skupín, agregácie (COUNT, SUM, AVG…) počítajú za skupinu. Filter pred zlúčením = WHERE, po zlúčení = HAVING.',
    'sql-sub': 'Poddotaz je SELECT v SELECTe. CTE (WITH t AS (…)) je pomenovaný poddotaz – čitateľnejší a dá sa použiť viackrát.',
    'sql-misc': 'CASE WHEN = podmienka v dotaze, ISNULL/COALESCE nahradí NULL, dátumové funkcie YEAR, MONTH, DATEDIFF, DATEADD.',
    'en-pv': 'Phrasal verb = sloveso + častica, ktorá mení význam (look → look into = preskúmať). Uč sa ich v celých vetách.',
    'en-pass': 'Pasív: be (v správnom čase) + past participle. Nepriama reč: čas sa posúva o krok dozadu (am → was, will → would).',
    'en-mail': 'Ustálené frázy do e-mailov a porád. Spájaš dvojice a skladáš celé vety.',
    'en-data': 'Slovná zásoba z práce s dátami a z kancelárie. Pri písaní uznám aj synonymá (napr. decrease / decline).',
    'es-voc': 'Spájaš španielske slová s prekladom. Podstatné mená sa uč vždy s členom (el / la).',
    'es-q': 'Opytovacie slová: qué (čo), dónde (kde), cuándo (kedy), cómo (ako), cuánto (koľko), quién (kto), por qué (prečo).',
    'es-ord': 'Skladáš jednoduché vety. Slovosled je podobný slovenčine: podmet – sloveso – zvyšok. Zápor: no pred slovesom.',
  };
  const ITEMS = {}, LESSON_OF = {};
  for (const [tk, t] of Object.entries(TRACKS)) for (const l of t.lessons) {
    l.track = tk; l.gen = (window.GEN || {})[l.id]; l.tip = l.tip || EXTRA_TIPS[l.id];
    for (const it of l.items) { ITEMS[it.id] = it; LESSON_OF[it.id] = l; }
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- Stav a opakovanie (Leitner) ----------
  const LS = 'learnapp.v1';
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
  const MASTERED = 4;
  let S = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(LS)); if (s && s.items) return Object.assign({ gen: {}, days: {} }, s); } catch (e) { /* prázdny stav */ }
    return { v: 1, items: {}, gen: {}, xp: 0, streak: 0, lastDay: '', days: {}, updated: 0 };
  }
  let pushTimer = null, syncStatus = '';
  function save() {
    S.updated = Date.now();
    localStorage.setItem(LS, JSON.stringify(S));
    if (Sync.enabled()) {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => doSync(), 4000);
    }
  }
  async function doSync(rerender) {
    if (!Sync.enabled()) return;
    clearTimeout(pushTimer);
    try {
      syncStatus = 'Synchronizujem…';
      S = Object.assign({ gen: {}, days: {} }, await Sync.sync(S));
      localStorage.setItem(LS, JSON.stringify(S));
      syncStatus = 'Synchronizované ' + new Date().toLocaleTimeString('sk', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { syncStatus = 'Chyba synchronizácie: ' + e.message; }
    if (rerender) rerender();
  }

  function record(ex, grade) { // grade: good | hard | fail
    if (ex.gen) {
      const g = S.gen[ex.lesson.id] || (S.gen[ex.lesson.id] = { ok: 0, ko: 0 });
      grade === 'fail' ? g.ko++ : g.ok++;
    } else {
      const it = S.items[ex.id] || { b: 0, due: today(), ok: 0, ko: 0 };
      if (grade === 'good') { it.b = Math.min(it.b + 1, INTERVALS.length - 1); it.ok++; }
      else if (grade === 'hard') { it.b = Math.max(1, it.b); it.ok++; }
      else { it.b = 0; it.ko++; }
      it.due = addDays(grade === 'hard' ? 1 : INTERVALS[it.b]);
      it.t = Date.now();
      S.items[ex.id] = it;
    }
    const xp = { good: 10, hard: 5, fail: 1 }[grade];
    S.xp += xp;
    const d = today();
    S.days[d] = (S.days[d] || 0) + xp;
    if (S.lastDay !== d) { S.streak = S.lastDay === addDays(-1) ? S.streak + 1 : 1; S.lastDay = d; }
    save();
    return xp;
  }
  function levelNote(ex, grade) {
    if (ex.gen) return '♾️ Generovaná úloha – počíta sa do úspešnosti lekcie a XP.';
    const it = S.items[ex.id], lvl = Math.min(it.b, MASTERED);
    const days = grade === 'hard' ? 1 : INTERVALS[it.b];
    const dots = '●'.repeat(lvl) + '○'.repeat(MASTERED - lvl);
    if (grade === 'fail') return `📉 Úroveň ${dots} 0/${MASTERED} – úloha sa vráti ešte dnes a potom znova od začiatku.`;
    if (it.b >= MASTERED) return `🏅 Zvládnuté ${dots} – zopakuješ ${inDays(days)}, aby si nezabudol.`;
    return `📈 Úroveň ${dots} ${lvl}/${MASTERED} – zopakuješ ${inDays(days)}. Zvládnutá bude po ${MASTERED} správnych odpovediach v rôznych dňoch.`;
  }
  const isDue = id => S.items[id] && S.items[id].due <= today();
  // Pokrok: každá správna odpoveď posúva úlohu o úroveň (0–4). Zvládnutá = úroveň 4 (4× správne s rozostupmi dní).
  const lessonStats = l => {
    let m = 0, due = 0, seen = 0, pts = 0;
    for (const it of l.items) {
      const r = S.items[it.id];
      if (r) { seen++; pts += Math.min(r.b, MASTERED); if (r.b >= MASTERED) m++; if (r.due <= today()) due++; }
    }
    const g = S.gen[l.id] || { ok: 0, ko: 0 }, total = l.items.length;
    return { m, due, seen, total, pct: Math.round(pts / (MASTERED * total) * 100), mPct: Math.round(m / total * 100),
      gTotal: g.ok + g.ko, gAcc: g.ok + g.ko ? Math.round(g.ok / (g.ok + g.ko) * 100) : null };
  };
  const progressBar = st => h('span', { class: 'bar two', title: `Pokrok ${st.pct} % · zvládnuté ${st.m}/${st.total}` },
    h('span', { class: 'p', style: `width:${st.pct}%` }), h('span', { class: 'm', style: `width:${st.mPct}%` }));
  const levelOf = id => Math.min((S.items[id] || { b: 0 }).b, MASTERED);
  const inDays = d => d <= 0 ? 'ešte dnes' : d === 1 ? 'zajtra' : `o ${d} ${d < 5 ? 'dni' : 'dní'}`;

  let genCounter = 0;
  function generate(lessons) {
    const l = pick(lessons);
    const ex = l.gen();
    return Object.assign(ex, { id: `g:${l.id}:${++genCounter}`, gen: true, lesson: l });
  }
  const stat = id => Object.assign(ITEMS[id], { lesson: LESSON_OF[id] });

  // Zostaví kolo: najprv položky na zopakovanie, potom nové, potom generované (alebo najslabšie staré).
  function buildQueue(spec) {
    const { lessons, size, mode } = spec;
    const genLessons = lessons.filter(l => l.gen);
    if (mode === 'gen') return Array.from({ length: size }, () => generate(genLessons));
    const ids = lessons.flatMap(l => l.items.map(i => i.id));
    const due = shuffle(ids.filter(isDue)).sort((a, b) => S.items[a].due.localeCompare(S.items[b].due));
    let fresh = ids.filter(id => !S.items[id]);
    if (spec.daily) { // v dennom tréningu len pár nových z každej oblasti
      const per = spec.daily === 'mix' ? 2 : 6;
      fresh = Object.keys(TRACKS).flatMap(t => fresh.filter(id => LESSON_OF[id].track === t).slice(0, per));
    }
    const picks = [...due, ...fresh].slice(0, size).map(stat);
    if (picks.length < size) {
      // Precvičené lekcie s generátorom → nové generované úlohy, inak najslabšie zvládnuté položky.
      const started = genLessons.filter(l => l.items.some(i => S.items[i.id]));
      const pool = started.length ? started : genLessons;
      if (pool.length) while (picks.length < size) picks.push(generate(pool));
      else {
        const rest = shuffle(ids.filter(id => S.items[id] && !isDue(id))).sort((a, b) => S.items[a].b - S.items[b].b);
        picks.push(...rest.slice(0, size - picks.length).map(stat));
      }
    }
    return shuffle(picks);
  }
  const dueCount = track => TRACKS[track].lessons.reduce((n, l) => n + lessonStats(l).due, 0);
  function dailySpec(track) {
    const tracks = track === 'mix' ? Object.keys(TRACKS) : [track];
    return { title: track === 'mix' ? 'Mix – denný tréning' : TRACKS[track].title + ' – denný tréning', daily: track,
      lessons: tracks.flatMap(t => TRACKS[t].lessons), size: track === 'mix' ? 14 : TRACKS[track].daily, mode: 'smart' };
  }

  // ---------- Obrazovky ----------
  let tab = localStorage.getItem('learnapp.tab') || 'de';
  let cleanup = null;
  function mount(el) { if (cleanup) { cleanup(); cleanup = null; } $app.replaceChildren(el); window.scrollTo(0, 0); }

  function header(extra) {
    return h('header', { class: 'top' },
      h('div', { class: 'brand' }, h('span', { class: 'logo' }, 'L'), 'LearnLab'),
      h('div', { class: 'stats' },
        h('span', { class: 'pill', title: 'Séria dní' }, '🔥 ', String(S.lastDay === today() || S.lastDay === addDays(-1) ? S.streak : 0)),
        h('span', { class: 'pill', title: 'XP dnes / spolu' }, '⚡ ', `${S.days[today()] || 0} / ${S.xp}`),
        extra));
  }

  function home() {
    if (!TRACKS[tab]) tab = 'de';
    const t = TRACKS[tab];
    const dues = Object.fromEntries(Object.keys(TRACKS).map(k => [k, dueCount(k)]));
    const dueAll = Object.values(dues).reduce((a, b) => a + b, 0);
    const view = h('div', { class: 'screen' },
      header(h('button', { class: 'icon-btn', title: 'Nastavenia', onclick: settings }, '⚙️')),
      h('section', { class: 'card hero' },
        h('h2', {}, 'Dnešný tréning'),
        h('p', { class: 'muted' }, dueAll ? `Na zopakovanie čaká ${dueAll} položiek.` : 'Všetko zopakované – dostaneš nové a generované úlohy.'),
        h('div', { class: 'row hero-btns' },
          ...Object.entries(TRACKS).map(([k, t]) => h('button', { class: 'btn primary', onclick: () => startSession(dailySpec(k)) },
            t.icon + ' ' + t.title, dues[k] ? h('span', { class: 'badge' }, dues[k]) : null)),
          h('button', { class: 'btn', onclick: () => startSession(dailySpec('mix')) }, '🔀 Mix'))),
      h('nav', { class: 'tabs' }, ...Object.entries(TRACKS).map(([k, v]) =>
        h('button', { class: 'tab' + (k === tab ? ' active' : ''), onclick: () => { tab = k; localStorage.setItem('learnapp.tab', k); home(); } },
          v.icon, h('span', { class: 'tab-long' }, ' ' + v.title), h('span', { class: 'tab-short' }, ' ' + v.short)))),
      h('ul', { class: 'lessons' }, ...t.lessons.map(l => {
        const st = lessonStats(l);
        return h('li', {},
          h('button', { class: 'lesson', onclick: () => lessonView(l) },
            h('span', { class: 'licon' }, l.icon),
            h('span', { class: 'lbody' },
              h('span', { class: 'ltitle' }, l.title, l.gen ? h('span', { class: 'inf', title: 'Má generátor nekonečných úloh' }, '♾️') : null),
              progressBar(st),
              h('span', { class: 'lmeta' }, `${st.pct} % · precvičené ${st.seen}/${st.total}` + (st.m ? ` · zvládnuté ${st.m}` : '') + (st.gTotal ? ` · ♾️ ${st.gTotal}× (${st.gAcc} %)` : ''))),
            st.due ? h('span', { class: 'badge' }, st.due) : h('span', { class: 'chev' }, '›')));
      })),
      tab === 'sql' ? h('button', { class: 'btn ghost wide', onclick: sandbox }, '🧪 Voľné SQL pieskovisko') : null,
      h('p', { class: 'foot muted' }, Sync.enabled() ? (syncStatus || 'Synchronizácia zapnutá') : 'Pokrok sa ukladá v tomto zariadení. Synchronizáciu zapneš v ⚙️.'));
    mount(view);
  }

  function lessonView(l) {
    const st = lessonStats(l);
    const counts = {};
    for (const it of l.items) counts[it.type] = (counts[it.type] || 0) + 1;
    const TYPE = { choice: 'výber', input: 'vpisovanie', order: 'zoraďovanie', match: 'spájanie', sql: 'písanie SQL' };
    mount(h('div', { class: 'screen' },
      h('div', { class: 'sbar' }, h('button', { class: 'icon-btn', onclick: home }, '←'), h('h2', {}, l.icon + ' ' + l.title)),
      l.tip ? h('div', { class: 'tip' }, '💡 ', l.tip) : null,
      h('section', { class: 'card' },
        h('div', { class: 'kpis' },
          h('div', {}, h('b', {}, `${st.pct} %`), h('span', { class: 'muted small' }, 'pokrok')),
          h('div', {}, h('b', {}, `${st.seen}/${st.total}`), h('span', { class: 'muted small' }, 'precvičené')),
          h('div', {}, h('b', {}, `${st.m}/${st.total}`), h('span', { class: 'muted small' }, 'zvládnuté')),
          h('div', {}, h('b', {}, String(st.due)), h('span', { class: 'muted small' }, 'na zopakovanie')),
          l.gen ? h('div', {}, h('b', {}, st.gAcc == null ? '–' : st.gAcc + ' %'), h('span', { class: 'muted small' }, `úspešnosť ♾️ (${st.gTotal})`)) : null),
        progressBar(st),
        h('p', { class: 'muted small' }, 'Typy úloh: ' + Object.entries(counts).map(([k, v]) => `${TYPE[k]} ${v}`).join(' · '))),
      h('details', { class: 'card howto' }, h('summary', {}, 'ℹ️ Ako funguje cvičenie a pokrok'),
        h('ul', { class: 'small' },
          h('li', {}, 'Kolo má 10 úloh: najprv tie, ktoré treba zopakovať, potom nové. Pri každej úlohe je napísané, čo máš urobiť.'),
          h('li', {}, `Každá správna odpoveď posunie úlohu o úroveň (●○○○ → ●●●●) a pokrok lekcie rastie. Chyba vráti úlohu na začiatok a ešte v tom istom kole ju dostaneš znova.`),
          h('li', {}, `Úloha je zvládnutá po ${MASTERED} správnych odpovediach v rôznych dňoch (dnes, o 1, 3 a 7 dní) – tak sa učivo dostane do dlhodobej pamäte. Preto sa svetlý pruh plní hneď, tmavý (zvládnuté) postupne.`),
          l.gen ? h('li', {}, '♾️ Nekonečný tréning vytvára stále nové úlohy z rovnakej témy. Do pokroku sa nepočítajú, ale merajú tvoju úspešnosť.') : null)),
      h('div', { class: 'stack' },
        h('button', { class: 'btn primary wide', onclick: () => startSession({ title: l.title, lessons: [l], size: 10, mode: 'smart', lesson: l }) },
          st.seen < st.total || st.due ? '▶ Precvičiť' : '▶ Precvičiť znova',
          h('span', { class: 'btn-sub' }, st.due ? `${st.due} na zopakovanie` : st.seen < st.total ? 'nové úlohy' : l.gen ? 'doplní generované' : 'najslabšie položky')),
        l.gen ? h('button', { class: 'btn wide', onclick: () => startSession({ title: l.title + ' ♾️', lessons: [l], size: 10, mode: 'gen', lesson: l }) },
          '♾️ Nekonečný tréning', h('span', { class: 'btn-sub' }, 'vždy nové generované úlohy')) : null)));
  }

  // ---------- Session ----------
  async function startSession(spec) {
    if (spec.lessons.some(l => l.track === 'sql')) {
      if (!SqlEngine.peek()) $app.replaceChildren(h('p', { class: 'loading' }, 'Načítavam databázu…'));
      try { await SqlEngine.getDb(); } catch (e) { /* úlohy ukážu chybu samé */ }
    }
    const order = buildQueue(spec);
    if (!order.length) { alert('Žiadne položky.'); return; }
    const { title, lesson } = spec;
    const before = lesson ? lessonStats(lesson).pct : null;
    const queue = order.map(ex => ({ ex, retry: false }));
    const res = { good: 0, hard: 0, fail: 0, xp: 0, total: order.length };
    let pos = 0, done = 0;

    const progress = h('div', { class: 'bar big' }, h('span', { style: 'width:0%' }));
    const counter = h('span', { class: 'counter muted' }, `0/${res.total}`);
    const body = h('main', { class: 'ex' });
    const footer = h('footer', { class: 'actions' });
    const view = h('div', { class: 'screen session' },
      h('div', { class: 'sbar' }, h('button', { class: 'icon-btn', title: 'Ukončiť', onclick: () => { if (done === 0 || confirm('Ukončiť cvičenie? Doterajší pokrok zostane uložený.')) home(); } }, '✕'), progress, counter),
      body, footer);
    mount(view);

    let keyHandler = null;
    const onKey = e => keyHandler && keyHandler(e);
    document.addEventListener('keydown', onKey);
    cleanup = () => document.removeEventListener('keydown', onKey);
    const tipShown = new Set();
    const setProgress = () => { progress.firstChild.style.width = Math.round(done / res.total * 100) + '%'; counter.textContent = `${done}/${res.total}`; };

    function next() {
      setProgress();
      if (pos >= queue.length) return finish();
      const q = queue[pos++];
      const ex = q.ex, L = ex.lesson;
      body.replaceChildren();
      footer.replaceChildren();
      footer.classList.remove('has-fb');
      keyHandler = null;
      if (!q.retry && L.tip && !tipShown.has(L.id) && (ex.gen ? !lesson : !S.items[ex.id])) { tipShown.add(L.id); body.append(h('div', { class: 'tip' }, '💡 ', L.tip)); }
      const tags = [];
      if (!lesson) tags.push(h('span', {}, L.icon + ' ' + L.title));
      if (ex.gen) tags.push(h('span', { class: 'tag' }, '♾️ generované'));
      if (q.retry) tags.push(h('span', { class: 'tag retry' }, '↻ opakovanie'));
      if (tags.length) body.append(h('div', { class: 'ctx muted' }, ...tags));
      if (localStorage.getItem('learnapp.howto') !== '0') body.append(h('div', { class: 'how' }, HOWTO(ex)));
      if (location.hash === '#test') window.__ex = ex; // len pre automatické testy
      const r = RENDER[ex.type](ex, grade => feedback(q, ex, grade));
      body.append(r.el);
      if (r.check) {
        footer.append(h('button', { class: 'btn primary wide', onclick: () => r.check() }, 'Skontrolovať', h('kbd', { class: 'hk' }, ex.type === 'sql' ? 'Ctrl+Enter' : 'Enter')));
        keyHandler = e => { if (e.key === 'Enter' && !e.shiftKey && !(e.target.tagName === 'TEXTAREA' && !e.ctrlKey && !e.metaKey)) { e.preventDefault(); r.check(); } };
      }
      if (r.keys) { const k = keyHandler; keyHandler = e => { r.keys(e); k && k(e); }; }
      if (r.focus && matchMedia('(hover: hover)').matches) setTimeout(r.focus, 30);
    }

    function feedback(q, ex, out) { // out: {grade, correct?: html, note?: html}
      if (!q.retry) {
        res[out.grade]++; res.xp += record(ex, out.grade); done++;
        if (out.grade === 'fail') queue.splice(Math.min(pos + 2, queue.length), 0, { ex, retry: true });
      } else if (out.grade === 'fail' && queue.filter(x => x.ex === ex).length < 3) {
        queue.push({ ex, retry: true });
      }
      setProgress();
      const ok = out.grade !== 'fail';
      if (!ok && navigator.vibrate) navigator.vibrate(60);
      const msgs = { good: ['Výborne!', 'Správne!', 'Super!', 'Presne tak!', 'Sehr gut!', 'Perfekt!'], hard: ['Správne, s pomocou.'], fail: ['Nie celkom.', 'Tentoraz nie.'] }[out.grade];
      footer.classList.add('has-fb');
      footer.replaceChildren(
        h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') },
          h('div', { class: 'fbtitle' }, (ok ? '✓ ' : '✗ ') + msgs[Math.floor(Math.random() * msgs.length)]),
          out.correct ? h('div', { class: 'fbline', html: 'Správne: ' + out.correct }) : null,
          ex.explain ? h('div', { class: 'fbline muted', html: ex.explain }) : null,
          out.note ? h('div', { class: 'fbline', html: out.note }) : null,
          sayBtn(ex),
          !q.retry ? h('div', { class: 'fbline small level' }, levelNote(ex, out.grade)) : null,
          !ok && !q.retry ? h('div', { class: 'fbline small muted' }, '↻ Táto úloha sa o chvíľu vráti.') : null,
          h('button', { class: 'btn wide ' + (ok ? 'success' : 'danger'), onclick: next }, 'Pokračovať', h('kbd', { class: 'hk' }, 'Enter'))));
      keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); next(); } };
      if (localStorage.getItem('learnapp.autosay') === '1') speak(ex);
      document.activeElement && document.activeElement.blur && document.activeElement.blur();
      footer.scrollIntoView({ block: 'end', behavior: 'smooth' });
    }

    function finish() {
      keyHandler = null;
      const pct = Math.round((res.good + res.hard) / res.total * 100);
      const goal = 50, todayXp = S.days[today()] || 0;
      mount(h('div', { class: 'screen center' },
        h('div', { class: 'card result' },
          h('div', { class: 'big-emoji' }, pct >= 90 ? '🏆' : pct >= 60 ? '💪' : '📚'),
          h('h2', {}, title),
          h('p', { class: 'score' }, pct + ' %'),
          h('p', { class: 'muted' }, `Správne ${res.good} · s pomocou ${res.hard} · chyby ${res.fail}`),
          h('p', {}, `+${res.xp} XP · 🔥 séria ${S.streak} ${S.streak === 1 ? 'deň' : S.streak < 5 ? 'dni' : 'dní'}`),
          lesson && spec.mode !== 'gen' ? h('div', { class: 'goal' }, progressBar(lessonStats(lesson)),
            h('span', { class: 'small muted' }, `Pokrok lekcie: ${before} % → ${lessonStats(lesson).pct} %`)) : null,
          h('div', { class: 'goal' }, h('span', { class: 'bar' }, h('span', { style: `width:${Math.min(100, todayXp / goal * 100)}%` })),
            h('span', { class: 'small muted' }, todayXp >= goal ? `🎯 Denný cieľ ${goal} XP splnený!` : `Denný cieľ: ${todayXp}/${goal} XP`)),
          h('div', { class: 'row' },
            h('button', { class: 'btn primary', onclick: () => startSession(spec) }, 'Ďalšie kolo'),
            lesson && lesson.gen && spec.mode !== 'gen' ? h('button', { class: 'btn', onclick: () => startSession({ ...spec, mode: 'gen', title: lesson.title + ' ♾️' }) }, '♾️ Generované') : null,
            h('button', { class: 'btn', onclick: home }, 'Domov')))));
    }
    next();
  }

  // ---------- Návod k úlohe ----------
  const touch = matchMedia('(hover: none)').matches;
  function HOWTO(ex) {
    const blank = /___/.test(ex.q || '');
    switch (ex.type) {
      case 'choice': return blank
        ? `👆 Vyber možnosť, ktorá patrí na miesto ___ vo vete.${touch ? '' : ' Môžeš stlačiť aj klávesy 1–' + ex.options.length + '.'}`
        : `👆 Vyber jednu správnu odpoveď.${touch ? '' : ' Môžeš stlačiť aj klávesy 1–' + ex.options.length + '.'}`;
      case 'input': return blank
        ? '⌨️ Napíš do poľa len to, čo patrí na miesto ___ (nie celú vetu), a stlač Skontrolovať' + (touch ? '.' : ' alebo Enter.')
        : '⌨️ Napíš odpoveď do poľa a stlač Skontrolovať' + (touch ? '.' : ' alebo Enter.') + ' Veľké písmená ani chýbajúca diakritika nevadia.';
      case 'order': return ex.code
        ? '🧱 Poskladaj dielce do správneho poradia: ťukaj na ne v poradí, v akom idú za sebou (alebo ich potiahni). Ťuknutím na dielec hore ho vrátiš späť.'
        : '🧱 Poskladaj vetu: ťukaj na slová v poradí, v akom idú vo vete (alebo ich potiahni na správne miesto). Ťuknutím na slovo hore ho vrátiš späť.';
      case 'match': return '🔗 Ťukni na výraz vľavo a potom na jeho preklad / význam vpravo. Správny pár zozelenie, kým nespojíš všetky.';
      case 'sql': return '🗄️ Napíš SQL dotaz nad cvičnou databázou (tabuľky nájdeš v „Schéma databázy“). ▶ Spustiť ukáže tvoj výsledok, Skontrolovať ho porovná s očakávaným. ' +
        'Stĺpce vráť v poradí, v akom sú uvedené tučne – na ich názvoch nezáleží. Ak niečo chýba, skús Nápovedu.';
      default: return '';
    }
  }

  // ---------- Čítanie nahlas (Web Speech API) ----------
  const strip = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };
  function sayText(ex) {
    if (ex.say) return ex.say;
    if (ex.type === 'order') return ex.words.join(' ');
    const b = (ex.q || '').match(/<b>([\s\S]*?)<\/b>/);
    if (b && b[1].includes('___') && ex.answer) return strip(b[1]).replace('___', [].concat(ex.answer)[0]).replace(/\s*\(.*?\)\s*$/, '');
    return null;
  }
  const canSpeak = 'speechSynthesis' in window;
  function speak(ex) {
    const T = TRACKS[ex.lesson.track], text = sayText(ex);
    if (!canSpeak || !T.lang || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = T.lang; u.rate = T.lang.startsWith('es') ? 0.85 : 0.95;
    const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith(T.lang.slice(0, 2)) && x.lang.replace('_', '-') === T.lang)
      || speechSynthesis.getVoices().find(x => x.lang.startsWith(T.lang.slice(0, 2)));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  function sayBtn(ex) {
    if (!canSpeak || !TRACKS[ex.lesson.track].lang || !sayText(ex)) return null;
    return h('button', { class: 'btn ghost small say', type: 'button', onclick: () => speak(ex) }, '🔊 ', sayText(ex));
  }
  if (canSpeak) speechSynthesis.getVoices();

  // ---------- Typy cvičení ----------
  const RENDER = {};

  RENDER.choice = (ex, done) => {
    const opts = ex.options.length > 3 || !['der', 'die', 'das'].includes(ex.options[0]) ? shuffle(ex.options) : ex.options;
    let answered = false;
    const pickOpt = (o, btn) => {
      if (answered) return; answered = true;
      const ok = o === ex.answer;
      for (const b of list.children) { b.disabled = true; if (b.dataset.v === ex.answer) b.classList.add('correct'); }
      if (!ok) btn.classList.add('wrong');
      done({ grade: ok ? 'good' : 'fail', correct: ok ? null : esc(ex.answer) });
    };
    const list = h('div', { class: 'choices' + (opts.every(o => o.length < 12) ? ' compact' : '') },
      ...opts.map((o, i) => { const b = h('button', { class: 'choice' + (ex.code ? ' mono' : ''), 'data-v': o }, h('kbd', {}, i + 1), o); b.onclick = () => pickOpt(o, b); return b; }));
    return {
      el: h('div', {}, h('p', { class: 'q', html: ex.q }), list),
      keys: e => { const n = parseInt(e.key, 10); if (n >= 1 && n <= opts.length && e.target.tagName !== 'INPUT') list.children[n - 1].click(); },
    };
  };

  RENDER.input = (ex, done) => {
    const T = TRACKS[ex.lesson.track];
    const inp = h('input', { class: 'text' + (ex.code ? ' mono' : ''), type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Napíš odpoveď…', lang: (T.lang || 'en').slice(0, 2) });
    const insert = ch => { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + ch + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + ch.length, s + ch.length); };
    const keys = T.keys && !ex.code ? h('div', { class: 'umlauts' }, ...T.keys.map(c => h('button', { class: 'key', type: 'button', onmousedown: e => e.preventDefault(), onclick: () => insert(c) }, c))) : null;
    let answered = false;
    return {
      el: h('div', {}, h('p', { class: 'q', html: ex.q }), inp, keys),
      focus: () => inp.focus(),
      check() {
        if (answered) return;
        const v = inp.value.trim();
        if (!v) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
        answered = true; inp.disabled = true;
        const exact = ex.answer.some(a => a.replace(/[.!?]$/, '') === v.replace(/[.!?]$/, ''));
        const close = ex.answer.some(a => fold(a) === fold(v));
        inp.classList.add(close ? 'correct' : 'wrong');
        const exactCI = ex.answer.some(a => a.toLowerCase().replace(/[.!?]$/, '') === v.toLowerCase().replace(/[.!?]$/, ''));
        done({ grade: close ? 'good' : 'fail', correct: exact ? null : esc(ex.answer[0]),
          note: close && !exact ? (exactCI ? 'Pozor na veľké písmená.' : 'Uznané, ale pozor na diakritiku / pravopis.') : null });
      },
    };
  };

  RENDER.order = (ex, done) => {
    const tokens = ex.words.map((w, i) => ({ w, i }));
    let bank = shuffle(tokens);
    if (bank.every((t, i) => t.i === i) && bank.length > 1) bank = [...bank.slice(1), bank[0]];
    const answer = [];
    const ansZone = h('div', { class: 'zone answer' });
    const caret = h('span', { class: 'caret' });
    const bankZone = h('div', { class: 'zone bank' });
    let answered = false;

    function chip(t, where) {
      const c = h('span', { class: 'chip' + (ex.code ? ' mono' : ''), 'data-i': t.i }, t.w);
      c.addEventListener('pointerdown', e => startDrag(e, t, where, c));
      return c;
    }
    function render() {
      ansZone.replaceChildren(...answer.map(t => chip(t, 'answer')));
      if (!answer.length) ansZone.append(h('span', { class: 'placeholder muted' }, 'Ťukni alebo potiahni slová sem'));
      bankZone.replaceChildren(...bank.map(t => { const c = chip(t, 'bank'); if (answer.includes(t)) c.classList.add('used'); return c; }));
    }
    function move(t, from, idx) {
      if (answered) return;
      const cur = answer.indexOf(t);
      if (cur >= 0) answer.splice(cur, 1);
      if (idx == null) { if (from === 'bank') answer.push(t); }
      else answer.splice(Math.min(idx, answer.length), 0, t);
      render();
    }
    function dropIndex(x, y) {
      const chips = [...ansZone.querySelectorAll('.chip:not(.dragging)')];
      for (let i = 0; i < chips.length; i++) {
        const r = chips[i].getBoundingClientRect();
        if (y < r.top) return i;
        if (y <= r.bottom && x < r.left + r.width / 2) return i;
      }
      return chips.length;
    }
    function startDrag(e, t, where, el) {
      if (answered || el.classList.contains('used')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      let ghost = null;
      const mv = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        if (!ghost) { ghost = el.cloneNode(true); ghost.classList.add('ghost'); document.body.append(ghost); el.classList.add('dragging'); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        const r = ansZone.getBoundingClientRect();
        const over = ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top - 20 && ev.clientY < r.bottom + 20;
        ansZone.classList.toggle('over', over);
        caret.remove();
        if (over) {
          const chips = [...ansZone.querySelectorAll('.chip:not(.dragging)')];
          const i = dropIndex(ev.clientX, ev.clientY);
          if (i < chips.length) ansZone.insertBefore(caret, chips[i]); else ansZone.append(caret);
        }
      };
      const up = ev => {
        document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
        ansZone.classList.remove('over');
        const idx = caret.isConnected ? [...ansZone.querySelectorAll('.chip:not(.dragging), .caret')].indexOf(caret) : null;
        caret.remove();
        if (!ghost) { // ťuknutie
          if (where === 'bank') move(t, 'bank'); else { answer.splice(answer.indexOf(t), 1); render(); }
          return;
        }
        ghost.remove();
        const r = ansZone.getBoundingClientRect();
        const inside = ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top - 20 && ev.clientY < r.bottom + 20;
        if (inside) move(t, where, idx != null && idx >= 0 ? idx : dropIndex(ev.clientX, ev.clientY));
        else if (where === 'answer') { answer.splice(answer.indexOf(t), 1); render(); }
        else render();
      };
      document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
    }
    render();
    return {
      el: h('div', {}, h('p', { class: 'q', html: ex.q }), ansZone, bankZone),
      check() {
        if (answered) return;
        if (answer.length < tokens.length) { ansZone.classList.add('shake'); setTimeout(() => ansZone.classList.remove('shake'), 400); return; }
        answered = true;
        const ok = answer.map(t => t.w).join(' ') === ex.words.join(' ');
        ansZone.classList.add(ok ? 'correct' : 'wrong');
        done({ grade: ok ? 'good' : 'fail', correct: ok ? null : `<span class="${ex.code ? 'mono' : ''}">${esc(ex.words.join(' '))}</span>` });
      },
      keys: e => { if (e.key === 'Backspace' && answer.length && document.activeElement.tagName !== 'INPUT') { answer.pop(); render(); } },
    };
  };

  RENDER.match = (ex, done) => {
    const left = shuffle(ex.pairs.map((p, i) => ({ t: p[0], i })));
    const right = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
    let sel = null, mistakes = 0, matched = 0;
    const col = (arr, side) => h('div', { class: 'mcol' }, ...arr.map(o => {
      const b = h('button', { class: 'mitem', 'data-i': o.i, 'data-side': side }, o.t);
      b.onclick = () => tap(b, side, o.i);
      return b;
    }));
    const grid = h('div', { class: 'match' }, col(left, 'L'), col(right, 'R'));
    function tap(b, side, i) {
      if (b.classList.contains('done')) return;
      if (!sel || sel.side === side) {
        grid.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); sel = { b, side, i }; return;
      }
      if (sel.i === i) {
        [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); });
        matched++;
        if (matched === ex.pairs.length) done({ grade: mistakes === 0 ? 'good' : mistakes <= 2 ? 'hard' : 'fail', note: mistakes ? `Chyby: ${mistakes}` : null });
      } else {
        mistakes++;
        const a = sel.b; [a, b].forEach(x => x.classList.add('wrong'));
        setTimeout(() => [a, b].forEach(x => x.classList.remove('wrong', 'sel')), 450);
      }
      sel = null;
    }
    return { el: h('div', {}, h('p', { class: 'q', html: ex.q }), grid) };
  };

  function resultTable(r, max = 50) {
    if (!r.columns.length) return h('p', { class: 'muted' }, 'Dotaz nevrátil žiadne riadky.');
    return h('div', { class: 'tablewrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ...r.columns.map(c => h('th', {}, c)))),
      h('tbody', {}, ...r.values.slice(0, max).map(row => h('tr', {}, ...row.map(v => h('td', { class: v == null ? 'null' : typeof v === 'number' ? 'num' : '' },
        v == null ? 'NULL' : typeof v === 'number' && !Number.isInteger(v) ? v.toFixed(2) : String(v))))))),
      r.values.length > max ? h('p', { class: 'muted small' }, `… a ďalších ${r.values.length - max} riadkov`) : null);
  }

  // Zalomí vzorové riešenie pred hlavnými klauzulami (mimo OVER(…) a reťazcov).
  function fmtSql(sql) {
    const KW = /^(WITH|SELECT|FROM|WHERE|GROUP BY|HAVING|ORDER BY|LEFT JOIN|RIGHT JOIN|INNER JOIN|FULL OUTER JOIN|CROSS JOIN|JOIN|UNION ALL|UNION)\b/i;
    let out = '', stack = [], q = false;
    for (let i = 0; i < sql.length; i++) {
      const ch = sql[i];
      if (ch === "'") q = !q;
      if (!q) {
        if (ch === '(') stack.push(/OVER\s*$/i.test(sql.slice(0, i)) || stack.includes('o') ? 'o' : 'p');
        if (ch === ')') stack.pop();
        const m = !stack.includes('o') && /\s/.test(sql[i - 1] || ' ') && sql.slice(i).match(KW);
        const before = sql.slice(0, i);
        if (m && i > 0 && !(m[1].toUpperCase() === 'SELECT' && /\(\s*$/.test(before)) && !/\b(LEFT|RIGHT|INNER|OUTER|FULL|CROSS)\s+$/i.test(before)) {
          out = out.replace(/\s+$/, '') + '\n' + '  '.repeat(stack.length);
        }
      }
      out += ch;
    }
    return out.replace(/\(\s*\n\s*/g, '(');
  }

  function schemaBox() {
    return h('details', { class: 'schema' }, h('summary', {}, '📋 Schéma databázy'),
      h('div', { class: 'mono small' }, ...Object.entries(window.SQL_DB.TABLES).map(([t, c]) => h('div', {}, h('b', {}, t), ' (', c, ')'))));
  }

  function sqlEditor(initial) {
    const ta = h('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', rows: 6, placeholder: 'SELECT …' });
    ta.value = initial || '';
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); insert('    '); }
    });
    function insert(txt) {
      const s = ta.selectionStart, en = ta.selectionEnd;
      ta.value = ta.value.slice(0, s) + txt + ta.value.slice(en); ta.focus(); ta.setSelectionRange(s + txt.length, s + txt.length);
    }
    const kw = ['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT JOIN', 'ON', 'GROUP BY', 'HAVING', 'ORDER BY', 'DESC', 'AS', 'AND', 'COUNT(', 'SUM(', 'AVG(', 'OVER (', 'PARTITION BY', 'WITH', 'CASE WHEN', 'THEN', 'ELSE', 'END', 'IS NULL', '*', ',', '(', ')', '=', "'"];
    const bar = h('div', { class: 'kwbar' }, ...kw.map(k => h('button', { class: 'key mono', type: 'button', onmousedown: e => e.preventDefault(),
      onclick: () => insert(/^[A-Z]/.test(k) && !k.endsWith('(') ? (ta.value && !/\s$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : '') + k + ' ' : k) }, k)));
    return { ta, bar };
  }

  RENDER.sql = (ex, done) => {
    const { ta, bar } = sqlEditor();
    const out = h('div', { class: 'sqlout' });
    const status = h('div', { class: 'sqlstatus' }, 'Načítavam databázu…');
    let db = null, mismatches = 0, answered = false, expected = null;
    SqlEngine.getDb().then(d => { db = d; expected = SqlEngine.run(db, ex.solution); status.textContent = ex.ordered ? 'Na poradí riadkov záleží.' : 'Na poradí riadkov nezáleží.'; })
      .catch(e => { status.textContent = 'Databázu sa nepodarilo načítať: ' + e.message; });

    function exec() {
      if (!db) return null;
      try { const r = SqlEngine.run(db, ta.value); out.replaceChildren(resultTable(r)); return r; }
      catch (e) { out.replaceChildren(h('div', { class: 'err' }, '⚠️ ', e.message)); return null; }
    }
    const giveUp = h('button', { class: 'btn ghost small', onclick: () => {
      if (answered) return; answered = true; ta.readOnly = true;
      out.replaceChildren(h('p', { class: 'muted' }, 'Očakávaný výsledok:'), resultTable(expected));
      done({ grade: 'fail', correct: `<pre class="sol">${esc(fmtSql(ex.solution))}</pre>` });
    } }, 'Ukázať riešenie');
    const hintBtn = ex.hint ? h('button', { class: 'btn ghost small', onclick: e => { e.target.replaceWith(h('span', { class: 'hint' }, '💡 ' + ex.hint)); mismatches = Math.max(mismatches, 1); } }, 'Nápoveda') : null;
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); e.stopPropagation(); api.check(); } });

    const api = {
      el: h('div', {},
        h('p', { class: 'q', html: ex.q }), schemaBox(), ta, bar,
        h('div', { class: 'row tight' }, h('button', { class: 'btn small', onclick: exec }, '▶ Spustiť'), hintBtn, giveUp),
        status, out),
      focus: () => ta.focus(),
      check() {
        if (answered || !db) return;
        const r = exec();
        if (!r) return;
        const c = SqlEngine.compare(r, expected, ex.ordered);
        if (c.ok) {
          answered = true; ta.readOnly = true;
          done({ grade: mismatches ? 'hard' : 'good', note: `Vzorové riešenie:<pre class="sol">${esc(fmtSql(ex.solution))}</pre>` });
        } else {
          mismatches++;
          const cmp = h('button', { class: 'btn ghost small', onclick: () => {
            mismatches = Math.max(mismatches, 2);
            cmp.replaceWith(h('div', { class: 'cmp' },
              h('div', {}, h('p', { class: 'small muted' }, `Tvoj výsledok (${r.values.length} r.)`), resultTable(r, 15)),
              h('div', {}, h('p', { class: 'small muted' }, `Očakávaný (${expected.values.length} r.)`), resultTable(expected, 15))));
          } }, '🔍 Porovnať s očakávaným');
          out.prepend(h('div', { class: 'err' }, '✗ ', c.reason, ' Skús to upraviť.'), cmp);
        }
      },
    };
    return api;
  };

  // ---------- Pieskovisko ----------
  function sandbox() {
    const { ta, bar } = sqlEditor('SELECT TOP 5 * FROM orders ORDER BY order_date DESC');
    const out = h('div', { class: 'sqlout' });
    const run = () => SqlEngine.getDb().then(db => {
      try { out.replaceChildren(resultTable(SqlEngine.run(db, ta.value), 200)); } catch (e) { out.replaceChildren(h('div', { class: 'err' }, '⚠️ ', e.message)); }
    });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } });
    mount(h('div', { class: 'screen' },
      h('div', { class: 'sbar' }, h('button', { class: 'icon-btn', onclick: home }, '←'), h('h2', {}, 'SQL pieskovisko')),
      h('p', { class: 'muted' }, 'Ľubovoľné dotazy nad cvičnou databázou. Ctrl+Enter spustí. Podporované T-SQL: TOP, ISNULL, LEN, LEFT/RIGHT, YEAR/MONTH/DAY, GETDATE, CHARINDEX, STRING_AGG, window funkcie, CTE.'),
      schemaBox(), ta, bar,
      h('div', { class: 'row tight' }, h('button', { class: 'btn primary small', onclick: run }, '▶ Spustiť')),
      out));
  }

  // ---------- Nastavenia ----------
  function settings() {
    const tokenInp = h('input', { class: 'text mono', type: 'password', placeholder: 'ghp_… alebo github_pat_…', autocomplete: 'off' });
    const msg = h('p', { class: 'muted small' }, syncStatus);
    const refresh = () => settings();
    const syncBox = Sync.enabled()
      ? h('div', {},
        h('p', {}, '✅ Synchronizácia je zapnutá.'), msg,
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: async () => { msg.textContent = 'Synchronizujem…'; await doSync(); msg.textContent = syncStatus; } }, 'Synchronizovať teraz'),
          h('button', { class: 'btn', onclick: () => { Sync.disconnect(); refresh(); } }, 'Odpojiť')))
      : h('div', {},
        h('p', { html: 'Pokrok sa uloží do tvojho <b>súkromného GitHub Gistu</b>, takže ho máš na PC aj mobile.' }),
        h('ol', { class: 'small' },
          h('li', { html: 'Otvor <a target="_blank" rel="noopener" href="https://github.com/settings/tokens/new?scopes=gist&description=LearnLab%20sync">vytvorenie tokenu</a> (classic, oprávnenie <b>gist</b>, platnosť „No expiration“ alebo podľa seba).' }),
          h('li', {}, 'Token vlož sem a klikni Pripojiť. To isté sprav na druhom zariadení (rovnaký token).')),
        tokenInp, msg,
        h('button', { class: 'btn primary', onclick: async () => {
          if (!tokenInp.value.trim()) return;
          msg.textContent = 'Pripájam…';
          try { await Sync.connect(tokenInp.value, S); await doSync(); refresh(); }
          catch (e) { msg.textContent = '⚠️ ' + e.message; }
        } }, 'Pripojiť'));

    const file = h('input', { type: 'file', accept: 'application/json', style: 'display:none', onchange: async e => {
      const f = e.target.files[0]; if (!f) return;
      try { S = Object.assign({ gen: {}, days: {} }, Sync.merge(S, JSON.parse(await f.text()))); save(); alert('Pokrok importovaný.'); } catch (err) { alert('Neplatný súbor.'); }
    } });

    mount(h('div', { class: 'screen' },
      h('div', { class: 'sbar' }, h('button', { class: 'icon-btn', onclick: home }, '←'), h('h2', {}, 'Nastavenia')),
      h('section', { class: 'card' }, h('h3', {}, '☁️ Synchronizácia'), syncBox),
      h('section', { class: 'card' }, h('h3', {}, '🔊 Výslovnosť'),
        h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: localStorage.getItem('learnapp.autosay') === '1',
          onchange: e => localStorage.setItem('learnapp.autosay', e.target.checked ? '1' : '0') }), ' Automaticky prečítať správnu odpoveď (nemčina, angličtina, španielčina)'),
        h('p', { class: 'muted small' }, canSpeak ? 'Používa hlasy zabudované v prehliadači/telefóne. Ak hlas chýba, doinštaluj jazyk v nastaveniach systému.' : 'Tento prehliadač nepodporuje čítanie nahlas.')),
      h('section', { class: 'card' }, h('h3', {}, 'ℹ️ Návody'),
        h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: localStorage.getItem('learnapp.howto') !== '0',
          onchange: e => localStorage.setItem('learnapp.howto', e.target.checked ? '1' : '0') }), ' Zobrazovať pri každej úlohe, čo treba urobiť')),
      h('section', { class: 'card' }, h('h3', {}, '💾 Záloha'),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: () => {
            const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })), download: `learnlab-${today()}.json` }); a.click();
          } }, 'Exportovať'),
          h('button', { class: 'btn', onclick: () => file.click() }, 'Importovať'), file)),
      h('section', { class: 'card' }, h('h3', {}, '📈 Štatistika'), statsView()),
      h('section', { class: 'card' }, h('h3', {}, '⚠️ Reset'),
        h('button', { class: 'btn danger', onclick: () => {
          if (!confirm('Naozaj vymazať celý pokrok v tomto zariadení?')) return;
          S = { v: 1, items: {}, gen: {}, xp: 0, streak: 0, lastDay: '', days: {}, updated: Date.now() };
          localStorage.setItem(LS, JSON.stringify(S)); home();
        } }, 'Vymazať pokrok'),
        Sync.enabled() ? h('p', { class: 'muted small' }, 'Pozn.: pri ďalšej synchronizácii sa pokrok z Gistu opäť zlúči. Najprv sa odpoj.') : null)));
  }

  function statsView() {
    const days = [];
    for (let i = 13; i >= 0; i--) days.push(addDays(-i));
    const max = Math.max(10, ...days.map(d => S.days[d] || 0));
    const tot = k => Object.keys(ITEMS).filter(i => i.startsWith(k));
    const mastered = k => tot(k).filter(i => S.items[i] && S.items[i].b >= MASTERED).length;
    return h('div', {},
      h('div', { class: 'chart', title: 'XP za posledných 14 dní' }, ...days.map(d =>
        h('div', { class: 'col', title: `${d}: ${S.days[d] || 0} XP` }, h('span', { style: `height:${Math.round((S.days[d] || 0) / max * 100)}%` }), h('i', {}, d.slice(8))))),
      h('div', { class: 'small' }, ...Object.entries(TRACKS).map(([k, t]) => {
        const g = t.lessons.reduce((a, l) => a + (S.gen[l.id] ? S.gen[l.id].ok + S.gen[l.id].ko : 0), 0);
        return h('div', {}, `${t.icon} ${t.title}: ${mastered(k + '-')}/${tot(k + '-').length} zvládnuté` + (g ? ` · ♾️ ${g} generovaných` : ''));
      })));
  }

  // ---------- Štart ----------
  home();
  if (Sync.enabled()) doSync(() => { if ($app.querySelector('.lessons')) home(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && Sync.enabled() && pushTimer) doSync(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
})();
