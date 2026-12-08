// Obsah: nemčina A2–B1 (práca + bežná reč)
// Typy cvičení: choice, input, order, match
(function () {
  const nouns = [
    ['der', 'Termin', 'termín, schôdzka'], ['die', 'Besprechung', 'porada'], ['die', 'Rechnung', 'faktúra, účet'],
    ['der', 'Vertrag', 'zmluva'], ['der', 'Kollege', 'kolega'], ['die', 'Abteilung', 'oddelenie'],
    ['das', 'Büro', 'kancelária'], ['das', 'Gehalt', 'plat'], ['der', 'Urlaub', 'dovolenka'],
    ['der', 'Bericht', 'správa, report'], ['die', 'Aufgabe', 'úloha'], ['das', 'Unternehmen', 'podnik, firma'],
    ['der', 'Kunde', 'zákazník'], ['die', 'Lieferung', 'dodávka'], ['das', 'Angebot', 'ponuka'],
    ['der', 'Mitarbeiter', 'zamestnanec'], ['das', 'Gespräch', 'rozhovor'], ['das', 'Ergebnis', 'výsledok'],
    ['der', 'Zeitplan', 'harmonogram'], ['die', 'Lösung', 'riešenie'], ['die', 'Erfahrung', 'skúsenosť'],
    ['das', 'Ziel', 'cieľ'], ['die', 'Frist', 'lehota, termín'], ['die', 'Daten', 'dáta (mn. č.)'],
    ['der', 'Bildschirm', 'obrazovka'], ['die', 'Anfrage', 'dopyt, požiadavka'], ['das', 'Problem', 'problém'],
    ['die', 'Woche', 'týždeň'], ['der', 'Monat', 'mesiac'], ['das', 'Jahr', 'rok'],
    ['die', 'Stunde', 'hodina'], ['das', 'Mädchen', 'dievča'], ['die', 'Zeitung', 'noviny'],
    ['der', 'Schlüssel', 'kľúč'], ['das', 'Fenster', 'okno'], ['die', 'Tür', 'dvere'],
    ['die', 'Bestellung', 'objednávka'], ['der', 'Vorschlag', 'návrh'], ['die', 'Rückmeldung', 'spätná väzba'],
    ['das', 'Werkzeug', 'nástroj'], ['der', 'Auftrag', 'zákazka'], ['der', 'Umsatz', 'obrat, tržby']
  ];

  const articleEx = nouns.map(([art, word, sk], i) => ({
    id: 'de-art-' + i, type: 'choice',
    q: `Aký je člen? <b>___ ${word}</b> <span class="muted">(${sk})</span>`,
    options: ['der', 'die', 'das'], answer: art,
    explain: `${art} ${word}` + (word.endsWith('ung') ? ' — slová na -ung sú vždy <b>die</b>.' :
      word.endsWith('chen') ? ' — zdrobneniny na -chen sú vždy <b>das</b>.' :
      word.endsWith('nis') ? ' — slová na -nis sú väčšinou <b>das</b>.' : '')
  }));

  const vocabEx = nouns.slice(0, 30).map(([art, word, sk], i) => ({
    id: 'de-voc-' + i, type: 'input',
    q: `Prelož aj s členom: <b>${sk}</b>`, answer: [`${art} ${word}`],
    explain: `${art} ${word}`
  }));

  const casesEx = [
    ['Ich habe ___ Termin um 10 Uhr.', 'einen', 'haben + akuzatív, mužský rod: ein → einen'],
    ['Wir treffen ___ Kunden morgen.', 'den', 'treffen + akuzatív: der Kunde → den Kunden'],
    ['Ich gebe ___ Kollegin das Dokument.', 'der', 'komu? → datív, ženský rod: die → der'],
    ['Kannst du ___ Chef bitte anrufen?', 'den', 'anrufen + akuzatív: der Chef → den Chef'],
    ['Ich fahre mit ___ Auto zur Arbeit.', 'dem', 'mit + vždy datív: das Auto → dem Auto'],
    ['Nach ___ Besprechung gehen wir essen.', 'der', 'nach + vždy datív: die Besprechung → der'],
    ['Das Geschenk ist für ___ Chef.', 'den', 'für + vždy akuzatív'],
    ['Ich arbeite seit ___ Jahr hier.', 'einem', 'seit + datív: ein Jahr → einem Jahr'],
    ['Ich lege den Bericht auf ___ Tisch.', 'den', 'Wohin? (pohyb) → akuzatív'],
    ['Der Bericht liegt auf ___ Tisch.', 'dem', 'Wo? (miesto) → datív'],
    ['Wir gehen ohne ___ Kollegen.', 'den', 'ohne + vždy akuzatív'],
    ['Ich wohne bei ___ Eltern.', 'meinen', 'bei + datív, množné číslo: meine → meinen'],
    ['Er hängt das Bild an ___ Wand.', 'die', 'Wohin? → akuzatív, die Wand ostáva die'],
    ['Das Bild hängt an ___ Wand.', 'der', 'Wo? → datív: die Wand → der Wand'],
    ['Ich danke ___ für Ihre Hilfe.', 'Ihnen', 'danken + datív: Sie → Ihnen'],
    ['Das Büro gehört ___ Firma.', 'der', 'gehören + datív'],
    ['Er kommt aus ___ Schweiz.', 'der', 'aus + datív, die Schweiz → der Schweiz'],
    ['Wir sprechen über ___ Projekt.', 'das', 'sprechen über + akuzatív'],
  ].map(([q, a, ex], i) => ({ id: 'de-case-' + i, type: 'input', q: `Doplň: <b>${q}</b>`, answer: [a], explain: ex }));

  const prepEx = [
    ['mit', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'datív'],
    ['für', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'akuzatív'],
    ['auf', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'oboje (Wo/Wohin)'],
    ['nach', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'datív'],
    ['durch', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'akuzatív'],
    ['in', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'oboje (Wo/Wohin)'],
    ['von', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'datív'],
    ['gegen', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'akuzatív'],
    ['zwischen', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'oboje (Wo/Wohin)'],
    ['zu', ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], 'datív'],
  ].map(([p, o, a], i) => ({ id: 'de-prep-' + i, type: 'choice', q: `Predložka <b>${p}</b> sa viaže s:`, options: o, answer: a,
    explain: 'Datív: aus, bei, mit, nach, seit, von, zu · Akuzatív: durch, für, gegen, ohne, um · Oboje: an, auf, hinter, in, neben, über, unter, vor, zwischen' }));

  const perfektAux = [
    ['Ich ___ gestern nach Wien gefahren.', ['bin', 'habe'], 'bin', 'pohyb z miesta na miesto → sein'],
    ['Wir ___ den Vertrag unterschrieben.', ['haben', 'sind'], 'haben', 'väčšina slovies → haben'],
    ['Sie ___ heute früh aufgestanden.', ['hat', 'ist'], 'ist', 'zmena stavu (aufstehen) → sein'],
    ['Er ___ lange im Büro geblieben.', ['hat', 'ist'], 'ist', 'bleiben → vždy sein'],
    ['___ du die E-Mail schon geschickt?', ['Hast', 'Bist'], 'Hast', 'schicken → haben'],
    ['Das Meeting ___ um 9 Uhr begonnen.', ['hat', 'ist'], 'hat', 'beginnen → haben'],
    ['Was ___ passiert?', ['hat', 'ist'], 'ist', 'passieren → sein'],
    ['Ich ___ meinen Kollegen getroffen.', ['habe', 'bin'], 'habe', 'treffen → haben'],
  ].map(([q, o, a, ex], i) => ({ id: 'de-aux-' + i, type: 'choice', q: `Doplň pomocné sloveso: <b>${q}</b>`, options: o, answer: a, explain: ex }));

  const partizip = [
    ['arbeiten', 'gearbeitet'], ['schreiben', 'geschrieben'], ['anrufen', 'angerufen'], ['besprechen', 'besprochen'],
    ['verstehen', 'verstanden'], ['telefonieren', 'telefoniert'], ['schicken', 'geschickt'], ['bekommen', 'bekommen'],
    ['vergessen', 'vergessen'], ['gehen', 'gegangen'], ['treffen', 'getroffen'], ['beginnen', 'begonnen'],
    ['nehmen', 'genommen'], ['bringen', 'gebracht'], ['denken', 'gedacht'], ['einladen', 'eingeladen'],
    ['vorbereiten', 'vorbereitet'], ['finden', 'gefunden'], ['sprechen', 'gesprochen'], ['abschließen', 'abgeschlossen'],
    ['erklären', 'erklärt'], ['kaufen', 'gekauft'], ['essen', 'gegessen'], ['fahren', 'gefahren'],
  ].map(([inf, p2], i) => ({ id: 'de-p2-' + i, type: 'input', q: `Príčastie minulé (Partizip II): <b>${inf}</b>`, answer: [p2],
    explain: `${inf} → ${p2}` + (/^(be|ver|er|ent|zer|ge|emp)/.test(inf) ? ' (neodlučiteľná predpona → bez ge-)' : inf.endsWith('ieren') ? ' (-ieren → bez ge-)' : '') }));

  const order = [
    ['Zajtra mám poradu.', 'Morgen habe ich eine Besprechung.', 'Sloveso je vždy na 2. mieste.'],
    ['Prídem neskôr, pretože mám termín.', 'Ich komme später, weil ich einen Termin habe.', 'Po weil ide sloveso na koniec.'],
    ['Neviem, či dnes príde.', 'Ich weiß nicht, ob er heute kommt.', 'ob → sloveso na koniec.'],
    ['Môžete mi prosím poslať faktúru?', 'Können Sie mir bitte die Rechnung schicken?', 'Modálne sloveso na 2. mieste, infinitív na konci.'],
    ['Projekt sme dokončili minulý týždeň.', 'Wir haben das Projekt letzte Woche abgeschlossen.', 'Perfekt: haben na 2. mieste, príčastie na konci.'],
    ['Zavolám vám zajtra späť.', 'Ich rufe Sie morgen zurück.', 'Odlučiteľná predpona (zurück) ide na koniec.'],
    ['Keď mám čas, pomôžem ti.', 'Wenn ich Zeit habe, helfe ich dir.', 'Vedľajšia veta na začiatku → hlavná veta začína slovesom.'],
    ['Myslím, že stretnutie je dôležité.', 'Ich denke, dass das Meeting wichtig ist.', 'dass → sloveso na koniec.'],
    ['Musím dnes dlhšie pracovať.', 'Ich muss heute länger arbeiten.', 'Modálne sloveso + infinitív na konci.'],
    ['Hoci som bol chorý, išiel som do práce.', 'Obwohl ich krank war, bin ich zur Arbeit gegangen.', 'Vedľajšia veta prvá → sloveso hlavnej vety hneď za čiarkou.'],
    ['Kedy začína porada?', 'Wann beginnt die Besprechung?', 'W-otázka: opytovacie slovo + sloveso.'],
    ['Ešte som nedostal e-mail.', 'Ich habe die E-Mail noch nicht bekommen.', 'nicht stojí pred príčastím.'],
    ['Musíme ten problém rýchlo vyriešiť.', 'Wir müssen das Problem schnell lösen.', 'Infinitív na konci.'],
    ['Mohli by ste mi to vysvetliť?', 'Könnten Sie mir das erklären?', 'Zdvorilá prosba: Könnten Sie …?'],
  ].map(([sk, de, ex], i) => ({ id: 'de-ord-' + i, type: 'order', q: `Zoraď vetu: <b>${sk}</b>`, words: de.split(' '), explain: ex }));

  const separable = [
    ['Der Zug ___ um 8 Uhr an. (ankommen)', 'kommt'],
    ['Ich ___ dich morgen an. (anrufen)', 'rufe'],
    ['Wann ___ das Meeting an? (anfangen)', 'fängt'],
    ['Wir ___ die Präsentation vor. (vorbereiten)', 'bereiten'],
    ['Sie ___ heute früh auf. (aufstehen)', 'steht'],
    ['Er ___ seine Kollegen zum Essen ein. (einladen)', 'lädt'],
    ['Ich ___ dir morgen die Unterlagen schicken. (môcť → können, ich)', 'kann'],
    ['Du ___ das Formular ausfüllen. (musieť → müssen, du)', 'musst'],
    ['___ Sie mir helfen? (môcť – zdvorilo → können, kondicionál)', 'Könnten'],
    ['Wir ___ den Bericht bis Freitag fertig machen. (mať → sollen, wir)', 'sollen'],
    ['Ich ___ einen Kaffee, bitte. (chcieť zdvorilo → möchten, ich)', 'möchte'],
    ['Er ___ heute nicht kommen. (nemôcť → können, er)', 'kann'],
  ];
  const verbEx = separable.map(([q, a], i) => ({ id: 'de-verb-' + i, type: 'input', q: `Doplň správny tvar: <b>${q}</b>`, answer: [a], explain: a }));

  const conn = [
    ['Ich bleibe zu Hause, ___ ich krank bin.', ['weil', 'deshalb', 'obwohl', 'dass'], 'weil', 'weil = pretože (sloveso na koniec)'],
    ['Ich bin krank, ___ bleibe ich zu Hause.', ['weil', 'deshalb', 'obwohl', 'denn'], 'deshalb', 'deshalb = preto (sloveso hneď za ním)'],
    ['___ es regnet, gehe ich spazieren.', ['Obwohl', 'Weil', 'Dass', 'Ob'], 'Obwohl', 'obwohl = hoci'],
    ['Ich hoffe, ___ das Projekt pünktlich fertig ist.', ['dass', 'ob', 'wenn', 'weil'], 'dass', 'dass = že'],
    ['Weißt du, ___ er heute im Büro ist?', ['ob', 'dass', 'wenn', 'als'], 'ob', 'ob = či'],
    ['___ ich Zeit habe, rufe ich dich an.', ['Wenn', 'Als', 'Ob', 'Dass'], 'Wenn', 'wenn = keď/ak (opakovane alebo v budúcnosti)'],
    ['___ ich ein Kind war, wohnte ich in Košice.', ['Als', 'Wenn', 'Ob', 'Weil'], 'Als', 'als = keď (jednorazovo v minulosti)'],
    ['Ich komme nicht, ___ ich habe keine Zeit.', ['denn', 'weil', 'dass', 'obwohl'], 'denn', 'denn = lebo (normálny slovosled)'],
    ['Es ist spät, ___ arbeitet er noch.', ['trotzdem', 'deshalb', 'weil', 'obwohl'], 'trotzdem', 'trotzdem = napriek tomu'],
    ['Ich lerne Deutsch, ___ ich in Österreich arbeiten kann.', ['damit', 'deshalb', 'ob', 'denn'], 'damit', 'damit = aby'],
  ].map(([q, o, a, ex], i) => ({ id: 'de-conn-' + i, type: 'choice', q: `Vyber spojku: <b>${q}</b>`, options: o, answer: a, explain: ex }));

  const phrasesPairs = [
    ['Sehr geehrte Damen und Herren', 'Vážené dámy a páni'], ['Mit freundlichen Grüßen', 'S pozdravom'],
    ['im Anhang', 'v prílohe'], ['Vielen Dank im Voraus', 'Vopred ďakujem'],
    ['Ich melde mich bei Ihnen', 'Ozvem sa vám'], ['Leider', 'Žiaľ'],
    ['Wie besprochen', 'Ako sme sa dohodli'], ['Bitte um Rückmeldung', 'Prosím o spätnú väzbu'],
    ['Könnten Sie bitte …?', 'Mohli by ste prosím …?'], ['Ich bin heute nicht erreichbar', 'Dnes nie som k zastihnutiu'],
    ['der Feierabend', 'koniec pracovného dňa'], ['die Überstunden', 'nadčasy'],
    ['krankgeschrieben sein', 'byť na PN'], ['sich bewerben', 'uchádzať sa (o prácu)'],
    ['erledigen', 'vybaviť'], ['verschieben', 'presunúť (termín)'],
  ];
  const matchEx = [];
  for (let i = 0; i < phrasesPairs.length; i += 4) {
    matchEx.push({ id: 'de-match-' + i / 4, type: 'match', q: 'Spoj dvojice', pairs: phrasesPairs.slice(i, i + 4) });
  }
  const phraseInput = [
    ['S pozdravom (koniec e-mailu)', 'Mit freundlichen Grüßen'], ['v prílohe', 'im Anhang'],
    ['presunúť (termín)', 'verschieben'], ['vybaviť (úlohu)', 'erledigen'],
    ['nadčasy', 'die Überstunden'], ['Ozvem sa vám.', 'Ich melde mich bei Ihnen.'],
    ['koniec pracovného dňa', 'der Feierabend'], ['Vopred ďakujem.', 'Vielen Dank im Voraus.'],
  ].map(([sk, de], i) => ({ id: 'de-phr-' + i, type: 'input', q: `Napíš po nemecky: <b>${sk}</b>`, answer: [de], explain: de }));

  const adj = [
    ['Das ist ein gut___ Vorschlag.', 'er', 'ein + mužský rod, nominatív → -er'],
    ['Wir haben einen neu___ Kunden.', 'en', 'akuzatív mužský rod → vždy -en'],
    ['Die neu___ Kollegin ist sehr nett.', 'e', 'die + nominatív → -e'],
    ['Ich arbeite in einem groß___ Unternehmen.', 'en', 'datív → vždy -en'],
    ['Das ist eine wichtig___ Aufgabe.', 'e', 'eine + nominatív/akuzatív → -e'],
    ['Er hat ein klein___ Büro.', 'es', 'ein + stredný rod → -es'],
    ['Mit den neu___ Kollegen gehe ich essen.', 'en', 'množné číslo s členom → -en'],
    ['Der alt___ Computer ist kaputt.', 'e', 'der + nominatív → -e'],
  ].map(([q, a, ex], i) => ({ id: 'de-adj-' + i, type: 'input', q: `Doplň koncovku prídavného mena: <b>${q}</b>`, answer: [a], explain: ex }));

  window.DE_LESSONS = [
    { id: 'de-art', title: 'Členy der/die/das', icon: '🔤', items: articleEx,
      tip: 'Pravidlá: -ung, -heit, -keit, -ion → die · -chen, -lein, -ment → das · dni, mesiace, ročné obdobia → der.' },
    { id: 'de-voc', title: 'Slovná zásoba: práca', icon: '💼', items: vocabEx,
      tip: 'Podstatné mená sa vždy uč spolu s členom. Prehlásky môžeš písať aj ako ae/oe/ue/ss.' },
    { id: 'de-prep', title: 'Predložky a pády', icon: '🧭', items: prepEx },
    { id: 'de-case', title: 'Akuzatív a datív', icon: '🎯', items: casesEx,
      tip: 'Akuzatív: der→den, ein→einen (zvyšok sa nemení). Datív: der/das→dem, die→der, mn. č.→den (+n).' },
    { id: 'de-perf', title: 'Perfekt (minulý čas)', icon: '⏪', items: [...perfektAux, ...partizip],
      tip: 'sein: pohyb (gehen, fahren) a zmena stavu (aufstehen, werden) + bleiben, sein, passieren. Ostatné → haben.' },
    { id: 'de-verb', title: 'Odlučiteľné a modálne slovesá', icon: '🧩', items: verbEx },
    { id: 'de-ord', title: 'Slovosled', icon: '🔀', items: order,
      tip: 'Hlavná veta: sloveso na 2. mieste. Vedľajšia veta (weil, dass, ob, wenn, obwohl): sloveso na konci.' },
    { id: 'de-conn', title: 'Spojky', icon: '🔗', items: conn },
    { id: 'de-adj', title: 'Skloňovanie prídavných mien', icon: '🎨', items: adj },
    { id: 'de-phr', title: 'Frázy do práce a e-mailov', icon: '✉️', items: [...matchEx, ...phraseInput] },
  ];
})();
