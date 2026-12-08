// Generátory nemeckých cvičení – z lexikónu a gramatických tabuliek vytvárajú stále nové úlohy.
(function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // [rod m/f/n, slovo, preklad, slabé skloňovanie (n-Deklination) – tvar v A/D]
  const L = [
    ['m', 'Termin', 'termín'], ['m', 'Vertrag', 'zmluva'], ['m', 'Kollege', 'kolega', 'Kollegen'], ['m', 'Urlaub', 'dovolenka'],
    ['m', 'Bericht', 'správa, report'], ['m', 'Kunde', 'zákazník', 'Kunden'], ['m', 'Mitarbeiter', 'zamestnanec'], ['m', 'Zeitplan', 'harmonogram'],
    ['m', 'Bildschirm', 'obrazovka'], ['m', 'Schlüssel', 'kľúč'], ['m', 'Vorschlag', 'návrh'], ['m', 'Auftrag', 'zákazka'],
    ['m', 'Umsatz', 'obrat'], ['m', 'Chef', 'šéf'], ['m', 'Computer', 'počítač'], ['m', 'Drucker', 'tlačiareň'],
    ['m', 'Tisch', 'stôl'], ['m', 'Stuhl', 'stolička'], ['m', 'Kaffee', 'káva'], ['m', 'Zug', 'vlak'],
    ['m', 'Bahnhof', 'stanica'], ['m', 'Flughafen', 'letisko'], ['m', 'Fehler', 'chyba'], ['m', 'Preis', 'cena'],
    ['m', 'Lohn', 'mzda'], ['m', 'Erfolg', 'úspech'], ['m', 'Plan', 'plán'], ['m', 'Kurs', 'kurz'],
    ['m', 'Brief', 'list'], ['m', 'Anruf', 'telefonát'], ['m', 'Kalender', 'kalendár'], ['m', 'Ordner', 'šanón, priečinok'],
    ['m', 'Raum', 'miestnosť'], ['m', 'Nachbar', 'sused', 'Nachbarn'], ['m', 'Arzt', 'lekár'], ['m', 'Schreibtisch', 'písací stôl'],
    ['m', 'Lieferant', 'dodávateľ', 'Lieferanten'], ['m', 'Praktikant', 'praktikant', 'Praktikanten'], ['m', 'Hinweis', 'upozornenie'],
    ['m', 'Entwurf', 'koncept, návrh'], ['m', 'Gewinn', 'zisk'], ['m', 'Verlust', 'strata'], ['m', 'Vortrag', 'prednáška'],
    ['m', 'Antrag', 'žiadosť'], ['m', 'Schrank', 'skriňa'], ['m', 'Monat', 'mesiac'], ['m', 'Vertrieb', 'predaj (oddelenie)'],
    ['f', 'Besprechung', 'porada'], ['f', 'Rechnung', 'faktúra'], ['f', 'Abteilung', 'oddelenie'], ['f', 'Aufgabe', 'úloha'],
    ['f', 'Lieferung', 'dodávka'], ['f', 'Lösung', 'riešenie'], ['f', 'Erfahrung', 'skúsenosť'], ['f', 'Frist', 'lehota'],
    ['f', 'Anfrage', 'dopyt'], ['f', 'Woche', 'týždeň'], ['f', 'Stunde', 'hodina'], ['f', 'Tür', 'dvere'],
    ['f', 'Bestellung', 'objednávka'], ['f', 'Rückmeldung', 'spätná väzba'], ['f', 'Firma', 'firma'], ['f', 'Kollegin', 'kolegyňa'],
    ['f', 'Kundin', 'zákazníčka'], ['f', 'Chefin', 'šéfka'], ['f', 'Präsentation', 'prezentácia'], ['f', 'Tabelle', 'tabuľka'],
    ['f', 'Datenbank', 'databáza'], ['f', 'Abfrage', 'dotaz (DB)'], ['f', 'Nachricht', 'správa'], ['f', 'E-Mail', 'e-mail'],
    ['f', 'Sitzung', 'zasadnutie'], ['f', 'Pause', 'prestávka'], ['f', 'Kantine', 'jedáleň'], ['f', 'Stelle', 'pracovné miesto'],
    ['f', 'Bewerbung', 'žiadosť o prácu'], ['f', 'Liste', 'zoznam'], ['f', 'Adresse', 'adresa'], ['f', 'Unterschrift', 'podpis'],
    ['f', 'Schulung', 'školenie'], ['f', 'Reise', 'cesta'], ['f', 'Wohnung', 'byt'], ['f', 'Straße', 'ulica'],
    ['f', 'Möglichkeit', 'možnosť'], ['f', 'Entscheidung', 'rozhodnutie'], ['f', 'Verantwortung', 'zodpovednosť'], ['f', 'Kündigung', 'výpoveď'],
    ['f', 'Vereinbarung', 'dohoda'], ['f', 'Auswertung', 'vyhodnotenie'], ['f', 'Ware', 'tovar'], ['f', 'Qualität', 'kvalita'],
    ['f', 'Zahl', 'číslo'], ['f', 'Telefonnummer', 'telefónne číslo'], ['f', 'Ablage', 'odkladací priestor'], ['f', 'Gelegenheit', 'príležitosť'],
    ['n', 'Büro', 'kancelária'], ['n', 'Gehalt', 'plat'], ['n', 'Unternehmen', 'podnik'], ['n', 'Angebot', 'ponuka'],
    ['n', 'Gespräch', 'rozhovor'], ['n', 'Ergebnis', 'výsledok'], ['n', 'Ziel', 'cieľ'], ['n', 'Problem', 'problém'],
    ['n', 'Werkzeug', 'nástroj'], ['n', 'Fenster', 'okno'], ['n', 'Projekt', 'projekt'], ['n', 'Team', 'tím'],
    ['n', 'Meeting', 'stretnutie'], ['n', 'Dokument', 'dokument'], ['n', 'Formular', 'formulár'], ['n', 'Programm', 'program'],
    ['n', 'Handy', 'mobil'], ['n', 'Telefon', 'telefón'], ['n', 'Auto', 'auto'], ['n', 'Haus', 'dom'],
    ['n', 'Zimmer', 'izba'], ['n', 'Gebäude', 'budova'], ['n', 'Essen', 'jedlo'], ['n', 'Wetter', 'počasie'],
    ['n', 'Thema', 'téma'], ['n', 'Konto', 'účet (bankový)'], ['n', 'Budget', 'rozpočet'], ['n', 'Produkt', 'produkt'],
    ['n', 'Lager', 'sklad'], ['n', 'Protokoll', 'zápisnica'], ['n', 'Beispiel', 'príklad'], ['n', 'Ende', 'koniec'],
    ['n', 'Mittagessen', 'obed'], ['n', 'Paket', 'balík'], ['n', 'Passwort', 'heslo'], ['n', 'Netzwerk', 'sieť'],
    ['n', 'Verfahren', 'postup, konanie'], ['n', 'Ticket', 'tiket, lístok'], ['n', 'Hotel', 'hotel'], ['n', 'Regal', 'regál, polica'],
    ['n', 'Jahr', 'rok'], ['n', 'Mädchen', 'dievča'], ['n', 'Datum', 'dátum'],
  ];
  const ART = { m: 'der', f: 'die', n: 'das' };
  const isPerson = w => ['Kollege', 'Kunde', 'Mitarbeiter', 'Chef', 'Nachbar', 'Arzt', 'Lieferant', 'Praktikant', 'Kollegin', 'Kundin', 'Chefin'].includes(w);
  const nounForm = (n, c) => (n[3] && c !== 'N' ? n[3] : n[1]);

  // člen podľa typu, rodu a pádu (N/A/D)
  const DET = {
    def: { N: { m: 'der', f: 'die', n: 'das' }, A: { m: 'den', f: 'die', n: 'das' }, D: { m: 'dem', f: 'der', n: 'dem' } },
    indef: { N: { m: 'ein', f: 'eine', n: 'ein' }, A: { m: 'einen', f: 'eine', n: 'ein' }, D: { m: 'einem', f: 'einer', n: 'einem' } },
    mein: { N: { m: 'mein', f: 'meine', n: 'mein' }, A: { m: 'meinen', f: 'meine', n: 'mein' }, D: { m: 'meinem', f: 'meiner', n: 'meinem' } },
    unser: { N: { m: 'unser', f: 'unsere', n: 'unser' }, A: { m: 'unseren', f: 'unsere', n: 'unser' }, D: { m: 'unserem', f: 'unserer', n: 'unserem' } },
    kein: { N: { m: 'kein', f: 'keine', n: 'kein' }, A: { m: 'keinen', f: 'keine', n: 'kein' }, D: { m: 'keinem', f: 'keiner', n: 'keinem' } },
  };
  const CASE_SK = { N: 'nominatív', A: 'akuzatív', D: 'datív' };

  function genArticle() {
    const n = pick(L);
    const a = ART[n[0]];
    let why = '';
    if (/(ung|heit|keit|ion|tät|schaft)$/.test(n[1])) why = ' Prípony -ung, -heit, -keit, -ion, -tät, -schaft → vždy die.';
    else if (/(chen|lein|ment)$/.test(n[1])) why = ' Prípony -chen, -lein, -ment → das.';
    else if (/in$/.test(n[1]) && n[0] === 'f') why = ' Ženské tvary na -in → die.';
    return { type: 'choice', q: `Aký je člen? <b>___ ${n[1]}</b> <span class="muted">(${n[2]})</span>`, options: ['der', 'die', 'das'], answer: a, explain: `${a} ${n[1]}.${why}` };
  }

  function genVocab() {
    const n = pick(L);
    if (Math.random() < 0.5) {
      return { type: 'input', q: `Prelož aj s členom: <b>${n[2]}</b>`, answer: [`${ART[n[0]]} ${n[1]}`], explain: `${ART[n[0]]} ${n[1]}` };
    }
    const others = [];
    while (others.length < 3) { const o = pick(L); if (o[2] !== n[2] && !others.includes(o[2])) others.push(o[2]); }
    return { type: 'choice', q: `Čo znamená <b>${ART[n[0]]} ${n[1]}</b>?`, options: [n[2], ...others], answer: n[2], explain: `${ART[n[0]]} ${n[1]} = ${n[2]}` };
  }

  // Vety s pevným pádom: [šablóna, pád, len osoby?, vysvetlenie]
  const CASE_T = [
    ['Ich brauche ___ {N}.', 'A', 0, 'brauchen + akuzatív'], ['Wir suchen ___ {N}.', 'A', 0, 'suchen + akuzatív'],
    ['Hast du ___ {N} gesehen?', 'A', 0, 'sehen + akuzatív'], ['Das ist für ___ {N}.', 'A', 0, 'für + vždy akuzatív'],
    ['Ohne ___ {N} geht es nicht.', 'A', 0, 'ohne + vždy akuzatív'], ['Wir sprechen über ___ {N}.', 'A', 0, 'sprechen über + akuzatív'],
    ['Ich warte auf ___ {N}.', 'A', 0, 'warten auf + akuzatív'], ['Ich denke an ___ {N}.', 'A', 0, 'denken an + akuzatív'],
    ['Ich habe nichts gegen ___ {N}.', 'A', 0, 'gegen + vždy akuzatív'], ['Er kümmert sich um ___ {N}.', 'A', 0, 'sich kümmern um + akuzatív'],
    ['Ich habe ein Problem mit ___ {N}.', 'D', 0, 'mit + vždy datív'], ['Wir sind zufrieden mit ___ {N}.', 'D', 0, 'zufrieden mit + datív'],
    ['Die Frage kommt von ___ {N}.', 'D', 1, 'von + vždy datív'], ['Ich bin gerade bei ___ {N}.', 'D', 1, 'bei + vždy datív'],
    ['Was hältst du von ___ {N}?', 'D', 0, 'halten von + datív'], ['Ich bin gegen ___ {N}.', 'A', 0, 'gegen + vždy akuzatív'],
    ['Ich helfe ___ {N}.', 'D', 1, 'helfen + datív'], ['Das Handy gehört ___ {N}.', 'D', 1, 'gehören + datív'],
    ['Ich danke ___ {N}.', 'D', 1, 'danken + datív'], ['Kannst du ___ {N} anrufen?', 'A', 1, 'anrufen + akuzatív'],
    ['Ich frage ___ {N}.', 'A', 1, 'fragen + akuzatív'], ['Ich schicke ___ {N} eine E-Mail.', 'D', 1, 'komu? (schicken jemandem etwas) → datív'],
    ['___ {N} ist heute nicht da.', 'N', 1, 'podmet → nominatív'], ['___ {N} ist sehr wichtig.', 'N', 0, 'podmet → nominatív'],
  ];
  function genCase() {
    const t = pick(CASE_T);
    const pool = t[2] ? L.filter(n => isPerson(n[1])) : L.filter(n => !isPerson(n[1]));
    const n = pick(pool);
    const det = pick(t[2] ? ['def', 'def', 'mein', 'unser'] : t[1] === 'N' ? ['def', 'indef', 'mein'] : ['def', 'def', 'indef', 'mein', 'unser']);
    let ans = DET[det][t[1]][n[0]];
    const start = t[0].startsWith('___');
    if (start) ans = cap(ans);
    const form = nounForm(n, t[1]);
    const hint = { def: 'určitý člen', indef: 'neurčitý člen', mein: 'môj/moja/moje', unser: 'náš/naša/naše' }[det];
    const q = t[0].replace('{N}', form);
    return { type: 'input', q: `Doplň (${hint}): <b>${q}</b> <span class="muted">(${ART[n[0]]} ${n[1]})</span>`, answer: [ans],
      explain: `${t[3]} → <b>${ans} ${form}</b>` + (n[3] && t[1] !== 'N' ? ` (slabé podstatné meno: ${n[1]} → ${n[3]})` : '') };
  }

  // Wo? / Wohin? s dvojitými predložkami
  const PLACES = L.filter(n => ['Tisch', 'Schreibtisch', 'Regal', 'Schrank', 'Stuhl', 'Drucker', 'Computer', 'Fenster', 'Tür', 'Ablage'].includes(n[1]));
  const THINGS = [['den Ordner', 'Der Ordner', 'liegt'], ['das Handy', 'Das Handy', 'liegt'], ['die Rechnung', 'Die Rechnung', 'liegt'],
    ['den Schlüssel', 'Der Schlüssel', 'liegt'], ['die Lampe', 'Die Lampe', 'steht'], ['das Paket', 'Das Paket', 'steht']];
  const PREPS2 = ['auf', 'neben', 'unter', 'hinter', 'vor'];
  function genWoWohin() {
    const p = pick(PLACES), th = pick(THINGS), pr = pick(PREPS2);
    const wohin = Math.random() < 0.5;
    const verb = th[2] === 'liegt' ? ['lege', 'liegt'] : ['stelle', 'steht'];
    const c = wohin ? 'A' : 'D';
    const ans = DET.def[c][p[0]];
    const q = wohin ? `Ich ${verb[0]} ${th[0]} ${pr} ___ ${p[1]}.` : `${th[1]} ${verb[1]} ${pr} ___ ${p[1]}.`;
    return { type: 'input', q: `Doplň člen: <b>${q}</b>`, answer: [ans],
      explain: wohin ? `Wohin? (pohyb, legen/stellen) → akuzatív: <b>${ans} ${p[1]}</b>` : `Wo? (miesto, liegen/stehen) → datív: <b>${ans} ${p[1]}</b>` };
  }

  // Prítomný čas: ich du er wir ihr sie
  const PRON = [['ich', 0], ['du', 1], ['er', 2], ['sie', 2, 'ona'], ['der Chef', 2], ['meine Kollegin', 2], ['wir', 3], ['ihr', 4], ['sie', 5, 'oni'], ['Sie', 5, 'vy – zdvorilo'], ['die Kunden', 5]];
  const CONJ = {
    arbeiten: ['arbeite arbeitest arbeitet arbeiten arbeitet arbeiten', 'heute im Büro'],
    machen: ['mache machst macht machen macht machen', 'jetzt eine Pause'],
    haben: ['habe hast hat haben habt haben', 'morgen einen Termin'],
    sein: ['bin bist ist sind seid sind', 'heute im Homeoffice'],
    werden: ['werde wirst wird werden werdet werden', 'langsam müde'],
    fahren: ['fahre fährst fährt fahren fahrt fahren', 'morgen nach Wien'],
    sprechen: ['spreche sprichst spricht sprechen sprecht sprechen', 'gut Deutsch'],
    nehmen: ['nehme nimmst nimmt nehmen nehmt nehmen', 'den Bus zur Arbeit'],
    geben: ['gebe gibst gibt geben gebt geben', 'dem Kunden ein Angebot'],
    sehen: ['sehe siehst sieht sehen seht sehen', 'das Problem nicht'],
    lesen: ['lese liest liest lesen lest lesen', 'jeden Morgen die E-Mails'],
    essen: ['esse isst isst essen esst essen', 'mittags in der Kantine'],
    wissen: ['weiß weißt weiß wissen wisst wissen', 'die Antwort nicht'],
    treffen: ['treffe triffst trifft treffen trefft treffen', 'heute einen Kunden'],
    helfen: ['helfe hilfst hilft helfen helft helfen', 'dem neuen Kollegen'],
    schlafen: ['schlafe schläfst schläft schlafen schlaft schlafen', 'vor Präsentationen schlecht'],
    laufen: ['laufe läufst läuft laufen lauft laufen', 'schnell zum Bahnhof'],
    tragen: ['trage trägst trägt tragen tragt tragen', 'die Verantwortung für das Projekt'],
    vergessen: ['vergesse vergisst vergisst vergessen vergesst vergessen', 'oft das Passwort'],
    finden: ['finde findest findet finden findet finden', 'den Fehler nicht'],
    warten: ['warte wartest wartet warten wartet warten', 'auf die Lieferung'],
    schicken: ['schicke schickst schickt schicken schickt schicken', 'die Rechnung per E-Mail'],
    brauchen: ['brauche brauchst braucht brauchen braucht brauchen', 'mehr Zeit für die Aufgabe'],
    können: ['kann kannst kann können könnt können', 'das heute erledigen'],
    müssen: ['muss musst muss müssen müsst müssen', 'heute länger bleiben'],
    wollen: ['will willst will wollen wollt wollen', 'nächstes Jahr Deutsch lernen'],
    dürfen: ['darf darfst darf dürfen dürft dürfen', 'hier nicht parken'],
    sollen: ['soll sollst soll sollen sollt sollen', 'den Bericht bis Freitag schicken'],
    möchten: ['möchte möchtest möchte möchten möchtet möchten', 'einen Kaffee trinken'],
    anrufen: ['rufe rufst ruft rufen ruft rufen', 'den Lieferanten morgen an'],
    anfangen: ['fange fängst fängt fangen fangt fangen', 'um acht Uhr an'],
    einladen: ['lade lädst lädt laden ladet laden', 'die Kollegen zum Essen ein'],
    aufstehen: ['stehe stehst steht stehen steht stehen', 'jeden Tag um sechs Uhr auf'],
  };
  function genConj() {
    const verb = pick(Object.keys(CONJ));
    const [forms, rest] = CONJ[verb];
    const p = pick(PRON);
    const f = forms.split(' ')[p[1]];
    const sep = /^(anrufen|anfangen|einladen|aufstehen)$/.test(verb);
    return { type: 'input', q: `Doplň tvar slovesa <b>${verb}</b>${p[2] ? ` <span class="muted">(${p[0]} = ${p[2]})</span>` : ''}:<br><b>${cap(p[0])} ___ ${rest}.</b>`, answer: [f],
      explain: `${cap(p[0])} <b>${f}</b> ${rest}.` + (sep ? ' Odlučiteľná predpona ide na koniec vety.' : '') + (forms.split(' ')[1].match(/[äi]/) && !verb.match(/[äi]/) ? ' Pozor: zmena kmeňovej samohlásky v 2. a 3. osobe.' : '') };
  }

  // Perfekt: [inf, aux h/s, Partizip II, doplnok]
  const PERF = [
    ['arbeiten', 'h', 'gearbeitet', 'gestern lange'], ['fahren', 's', 'gefahren', 'nach Wien'], ['gehen', 's', 'gegangen', 'früh nach Hause'],
    ['kommen', 's', 'gekommen', 'zu spät'], ['bleiben', 's', 'geblieben', 'lange im Büro'], ['schreiben', 'h', 'geschrieben', 'eine E-Mail'],
    ['lesen', 'h', 'gelesen', 'den Bericht'], ['sprechen', 'h', 'gesprochen', 'mit dem Chef'], ['treffen', 'h', 'getroffen', 'einen Kunden'],
    ['schicken', 'h', 'geschickt', 'die Rechnung'], ['anrufen', 'h', 'angerufen', 'den Lieferanten'], ['vergessen', 'h', 'vergessen', 'das Passwort'],
    ['finden', 'h', 'gefunden', 'den Fehler'], ['aufstehen', 's', 'aufgestanden', 'um sechs Uhr'], ['fliegen', 's', 'geflogen', 'nach Berlin'],
    ['essen', 'h', 'gegessen', 'in der Kantine'], ['bekommen', 'h', 'bekommen', 'eine Antwort'], ['verstehen', 'h', 'verstanden', 'das Problem'],
    ['vorbereiten', 'h', 'vorbereitet', 'die Präsentation'], ['einkaufen', 'h', 'eingekauft', 'im Supermarkt'], ['besuchen', 'h', 'besucht', 'eine Schulung'],
    ['werden', 's', 'geworden', 'krank'], ['umziehen', 's', 'umgezogen', 'nach Graz'], ['teilnehmen', 'h', 'teilgenommen', 'an der Besprechung'],
    ['erledigen', 'h', 'erledigt', 'die Aufgabe'], ['helfen', 'h', 'geholfen', 'dem Kollegen'], ['bringen', 'h', 'gebracht', 'die Unterlagen'],
    ['beginnen', 'h', 'begonnen', 'mit dem Projekt'], ['laufen', 's', 'gelaufen', 'zum Bahnhof'], ['kaufen', 'h', 'gekauft', 'ein neues Handy'],
    ['mitbringen', 'h', 'mitgebracht', 'Kuchen'], ['ankommen', 's', 'angekommen', 'pünktlich'], ['einladen', 'h', 'eingeladen', 'die Kollegen'],
    ['erklären', 'h', 'erklärt', 'die Aufgabe'], ['telefonieren', 'h', 'telefoniert', 'mit dem Kunden'], ['passieren', 's', 'passiert', null],
  ].filter(p => p[3]);
  const AUX = { h: 'habe hast hat haben habt haben'.split(' '), s: 'bin bist ist sind seid sind'.split(' ') };
  function genPerfekt() {
    const v = pick(PERF), p = pick(PRON.filter(x => x[0] !== 'die Kunden'));
    const aux = AUX[v[1]][p[1]];
    if (Math.random() < 0.35) {
      return { type: 'choice', q: `haben alebo sein? <b>${cap(p[0])} ___ ${v[3]} ${v[2]}.</b>`, options: [AUX.h[p[1]], AUX.s[p[1]]], answer: aux,
        explain: v[1] === 's' ? `${v[0]} → sein (pohyb alebo zmena stavu)` : `${v[0]} → haben` };
    }
    return { type: 'input', q: `Doplň Perfekt slovesa <b>${v[0]}</b> (obe slová, napr. „habe gemacht“):<br><b>${cap(p[0])} ___ ${v[3]} ___.</b>`,
      answer: [`${aux} ${v[2]}`], explain: `${cap(p[0])} <b>${aux}</b> ${v[3]} <b>${v[2]}</b>.` };
  }

  // Prídavné mená
  // len prídavné mená, ktoré dávajú zmysel pri takmer každom podstatnom mene
  const ADJ = ['neu', 'alt', 'groß', 'klein', 'wichtig', 'gut', 'modern', 'aktuell'];
  const END = { def: { N: { m: 'e', f: 'e', n: 'e' }, A: { m: 'en', f: 'e', n: 'e' }, D: { m: 'en', f: 'en', n: 'en' } },
    indef: { N: { m: 'er', f: 'e', n: 'es' }, A: { m: 'en', f: 'e', n: 'es' }, D: { m: 'en', f: 'en', n: 'en' } } };
  const ADJ_T = { N: ['{X} ist hier.', '{X} ist wirklich gut.'], A: ['Ich brauche {X}.', 'Wir haben {X}.', 'Kennst du {X}?'], D: ['Ich arbeite mit {X}.', 'Wir sprechen von {X}.', 'Das gehört {X}.'] };
  function genAdj() {
    const c = pick(['N', 'A', 'A', 'D', 'D']), det = pick(['def', 'indef']);
    const n = pick(L.filter(x => !isPerson(x[1]) && !['Wetter', 'Ende', 'Datum', 'Essen', 'Mittagessen', 'Monat', 'Jahr'].includes(x[1])));
    const adj = pick(ADJ), end = END[det][c][n[0]];
    const t = pick(ADJ_T[c]);
    let art = DET[det][c][n[0]];
    if (t.startsWith('{X}')) art = cap(art);
    const phrase = `${art} ${adj}___ ${nounForm(n, c)}`;
    return { type: 'input', q: `Doplň koncovku (${CASE_SK[c]}): <b>${t.replace('{X}', phrase)}</b>`, answer: [end],
      explain: `${art} <b>${adj}${end}</b> ${nounForm(n, c)} — ` + (det === 'def' ? 'po určitom člene: -e v nominatíve (a A pri f/n), inak -en' : 'po neurčitom člene: koncovka ukazuje rod (-er/-e/-es), v datíve -en') };
  }

  // Slovosled
  const SUB = [ // vedľajšia veta: podmet, stred, sloveso(á) na konci
    ['ich', 'einen Termin', 'habe'], ['der Kunde', 'heute', 'anruft'], ['die Lieferung', 'morgen', 'kommt'],
    ['er', 'krank', 'ist'], ['das Meeting', 'um zehn Uhr', 'beginnt'], ['sie', 'die Rechnung schon', 'geschickt hat'],
    ['du', 'mir', 'helfen kannst'], ['der Bericht', 'bis Freitag fertig', 'sein muss'], ['wir', 'mehr Zeit', 'brauchen'],
    ['der Zug', 'Verspätung', 'hat'], ['ich', 'heute länger', 'arbeiten muss'], ['die Präsentation', 'gut', 'gelaufen ist'],
    ['der Chef', 'im Urlaub', 'ist'], ['wir', 'das Projekt rechtzeitig', 'abschließen'], ['ich', 'die E-Mail noch nicht', 'gelesen habe'],
  ];
  const MAIN_BY = {
    weil: ['Ich komme heute später', 'Ich bleibe zu Hause', 'Wir müssen die Besprechung verschieben', 'Ich kann nicht kommen'],
    dass: ['Ich glaube', 'Der Chef sagt', 'Ich hoffe', 'Es ist wichtig'],
    ob: ['Ich weiß nicht', 'Er fragt', 'Ich bin nicht sicher'],
    obwohl: ['Ich gehe zur Arbeit', 'Wir sind zufrieden', 'Er bleibt ruhig'],
  };
  const MAINS = [ // podmet, sloveso, stred, koniec (pre inverziu)
    ['ich', 'habe', 'eine Besprechung', ''], ['wir', 'treffen', 'den Kunden', ''], ['ich', 'rufe', 'den Lieferanten', 'an'],
    ['wir', 'müssen', 'den Bericht', 'schreiben'], ['der Chef', 'kommt', 'ins Büro', ''], ['ich', 'kann', 'dir', 'helfen'],
    ['die Schulung', 'fängt', 'um neun Uhr', 'an'], ['ich', 'arbeite', 'im Homeoffice', ''], ['wir', 'bereiten', 'die Präsentation', 'vor'],
  ];
  const TIMES = ['Morgen', 'Heute', 'Am Montag', 'Nächste Woche', 'Danach', 'Leider'];
  const toWords = s => s.split(' ').filter(Boolean);
  function sentenceEx(sentence, kind) {
    return { type: 'order', q: `Zoraď do správnej nemeckej vety <span class="muted">(${kind})</span>`, words: toWords(sentence), explain: '' };
  }
  function genOrder() {
    const r = Math.random();
    if (r < 0.45) {
      const conn = pick(Object.keys(MAIN_BY)), m = pick(MAIN_BY[conn]), s = pick(SUB);
      const ex = sentenceEx(`${m}, ${conn} ${s[0]} ${s[1]} ${s[2]}.`, 'vedľajšia veta so spojkou ' + conn);
      ex.explain = `Po <b>${conn}</b> ide sloveso na koniec: …, ${conn} ${s[0]} ${s[1]} <b>${s[2]}</b>.`;
      return ex;
    }
    if (r < 0.75) {
      const t = pick(TIMES), m = pick(MAINS);
      const s = `${t} ${m[1]} ${m[0]} ${m[2]}${m[3] ? ' ' + m[3] : ''}.`;
      const ex = sentenceEx(s, 'inverzia');
      ex.explain = `Sloveso je na 2. mieste: ${t} <b>${m[1]}</b> ${m[0]} …` + (m[3] ? ` · „${m[3]}“ ide na koniec.` : '');
      return ex;
    }
    const s = pick(SUB.filter(x => !/(kannst|muss)$/.test(x[2]))), m = pick(MAINS);
    const sent = `Wenn ${s[0]} ${s[1]} ${s[2]}, ${m[1]} ${m[0]} ${m[2]}${m[3] ? ' ' + m[3] : ''}.`;
    const ex = sentenceEx(sent, 'vedľajšia veta na začiatku');
    ex.explain = `Vedľajšia veta je na 1. mieste, preto hlavná veta začína slovesom: …, <b>${m[1]}</b> ${m[0]} …`;
    return ex;
  }
  // Hlavné vety vybrané tak, aby bola správna práve jedna z ponúknutých spojok.
  const CONN_MAIN = {
    weil: [['Ich komme heute später', 'Ich bleibe zu Hause', 'Wir müssen die Besprechung verschieben'], ['weil', 'dass', 'ob', 'denn']],
    obwohl: [['Ich gehe zur Arbeit', 'Wir sind zufrieden', 'Er bleibt ruhig'], ['obwohl', 'dass', 'ob', 'denn']],
    dass: [['Ich glaube', 'Ich hoffe', 'Ich bin sicher', 'Es ist klar'], ['dass', 'ob', 'weil', 'denn']],
    ob: [['Wir prüfen', 'Er fragt'], ['ob', 'dass', 'denn', 'als']],
  };
  function genConn() {
    const conn = pick(Object.keys(CONN_MAIN)), m = pick(CONN_MAIN[conn][0]), s = pick(SUB);
    const opts = CONN_MAIN[conn][1];
    const sk = { weil: 'pretože', dass: 'že', ob: 'či', obwohl: 'hoci' };
    return { type: 'choice', q: `Vyber spojku: <b>${m}, ___ ${s[0]} ${s[1]} ${s[2]}.</b>`, options: opts, answer: conn,
      explain: `${conn} = ${sk[conn]}. ` + (conn === 'dass' ? 'Po glauben, hoffen, sicher sein → dass. ' : conn === 'ob' ? 'Nepriama otázka (áno/nie) → ob. ' : '') +
        'Spojka <b>denn</b> by vyžadovala normálny slovosled (sloveso na 2. mieste), tu je sloveso na konci.' };
  }

  const PREP_CASE = { aus: 'datív', bei: 'datív', mit: 'datív', nach: 'datív', seit: 'datív', von: 'datív', zu: 'datív', gegenüber: 'datív',
    durch: 'akuzatív', für: 'akuzatív', gegen: 'akuzatív', ohne: 'akuzatív', um: 'akuzatív', bis: 'akuzatív',
    an: 'oboje (Wo/Wohin)', auf: 'oboje (Wo/Wohin)', hinter: 'oboje (Wo/Wohin)', in: 'oboje (Wo/Wohin)', neben: 'oboje (Wo/Wohin)', über: 'oboje (Wo/Wohin)', unter: 'oboje (Wo/Wohin)', vor: 'oboje (Wo/Wohin)', zwischen: 'oboje (Wo/Wohin)' };
  function genPrep() {
    if (Math.random() < 0.6) return Math.random() < 0.5 ? genWoWohin() : genCase();
    const p = pick(Object.keys(PREP_CASE));
    return { type: 'choice', q: `Predložka <b>${p}</b> sa viaže s:`, options: ['akuzatív', 'datív', 'oboje (Wo/Wohin)'], answer: PREP_CASE[p],
      explain: 'Datív: aus, bei, mit, nach, seit, von, zu · Akuzatív: durch, für, gegen, ohne, um · Oboje: an, auf, hinter, in, neben, über, unter, vor, zwischen' };
  }

  window.GEN = Object.assign(window.GEN || {}, {
    'de-art': genArticle,
    'de-voc': genVocab,
    'de-prep': genPrep,
    'de-case': () => (Math.random() < 0.7 ? genCase() : genWoWohin()),
    'de-perf': genPerfekt,
    'de-verb': genConj,
    'de-ord': genOrder,
    'de-conn': genConn,
    'de-adj': genAdj,
  });
  window.DE_LEXICON = L;
})();
