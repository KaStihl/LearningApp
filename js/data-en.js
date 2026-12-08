// Angličtina B1–B2 (práca, dáta/BI): ručne písané lekcie + generátory
(function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const ch = (id, q, options, answer, explain) => ({ id: 'en-' + id, type: 'choice', q, options, answer, explain });
  const inp = (id, q, answer, explain) => ({ id: 'en-' + id, type: 'input', q, answer: [].concat(answer), explain });
  const ord = (id, sk, en, explain) => ({ id: 'en-' + id, type: 'order', q: `Zoraď vetu: <b>${sk}</b>`, words: en.split(' '), explain });

  // ---------- Časy ----------
  const tenses = [
    ch('t1', '<b>I ___ the report yesterday.</b>', ['finished', 'have finished', 'was finishing'], 'finished', 'Konkrétny čas v minulosti (yesterday) → Past Simple.'),
    ch('t2', '<b>I ___ the report, so you can check it now.</b>', ['finished', 'have finished', 'had finished'], 'have finished', 'Výsledok je dôležitý teraz → Present Perfect.'),
    ch('t3', '<b>We ___ here since 2021.</b>', ['work', 'worked', 'have worked'], 'have worked', 'since/for + trvá dodnes → Present Perfect (Slováci často chybne použijú prítomný čas).'),
    ch('t4', '<b>She ___ on a new dashboard at the moment.</b>', ['works', 'is working', 'has worked'], 'is working', 'Práve prebieha → Present Continuous.'),
    ch('t5', '<b>The meeting usually ___ at 9 a.m.</b>', ['starts', 'is starting', 'has started'], 'starts', 'Pravidelný dej → Present Simple.'),
    ch('t6', '<b>___ you ever ___ Power BI?</b>', ['Did / use', 'Have / used', 'Do / use'], 'Have / used', 'ever = kedykoľvek v živote → Present Perfect.'),
    ch('t7', '<b>I ___ my laptop when the screen went black.</b>', ['used', 'was using', 'have used'], 'was using', 'Prebiehajúci dej prerušený iným → Past Continuous.'),
    ch('t8', '<b>When I arrived, the meeting ___ already ___.</b>', ['has / started', 'had / started', 'was / starting'], 'had / started', 'Dej pred iným minulým dejom → Past Perfect.'),
    ch('t9', '<b>Don\'t worry, I ___ you the file after lunch.</b>', ['send', 'will send', 'am sending'], 'will send', 'Spontánne rozhodnutie/sľub → will.'),
    ch('t10', '<b>Look at these numbers! Sales ___ drop this quarter.</b>', ['will', 'are going to', 'are dropping to'], 'are going to', 'Predpoveď na základe dôkazov → going to.'),
    ch('t11', '<b>I ___ the client tomorrow at 10. It\'s in my calendar.</b>', ['meet', 'am meeting', 'will have met'], 'am meeting', 'Dohodnutý plán → Present Continuous.'),
    ch('t12', '<b>How long ___ you ___ for this company?</b>', ['do / work', 'have / been working', 'are / working'], 'have / been working', 'Ako dlho + trvá dodnes → Present Perfect (Continuous).'),
    ch('t13', '<b>I ___ him last week, but he hasn\'t replied yet.</b>', ['emailed', 'have emailed', 'had emailed'], 'emailed', 'last week → Past Simple.'),
    ch('t14', '<b>By the end of the year, we ___ the migration.</b>', ['complete', 'will have completed', 'are completing'], 'will have completed', 'By + budúci čas → Future Perfect.'),
  ];

  // ---------- Členy ----------
  const articles = [
    ch('a1', '<b>She is ___ data analyst.</b>', ['a', 'an', 'the', '–'], 'a', 'Povolanie → a/an. „data“ začína spoluhláskou.'),
    ch('a2', '<b>It was ___ honest mistake.</b>', ['a', 'an', 'the', '–'], 'an', 'an pred samohláskovým zvukom: honest [ɒnɪst].'),
    ch('a3', '<b>He works at ___ university in Vienna.</b>', ['a', 'an', 'the', '–'], 'a', 'university [juː…] začína zvukom „j“ → a.'),
    ch('a4', '<b>___ data in this table is wrong.</b>', ['A', 'An', 'The', '–'], 'The', 'Konkrétne dáta (v tejto tabuľke) → the.'),
    ch('a5', '<b>___ information is power.</b>', ['A', 'An', 'The', '–'], '–', 'Všeobecne, nepočítateľné → bez člena.'),
    ch('a6', '<b>Can you send me ___ report we discussed?</b>', ['a', 'an', 'the', '–'], 'the', 'Obaja vieme, o ktorý ide → the.'),
    ch('a7', '<b>I go to ___ work by bus.</b>', ['a', 'the', '–'], '–', 'Ustálené: go to work, at home, by bus.'),
    ch('a8', '<b>We need ___ new laptop for the intern.</b>', ['a', 'an', 'the', '–'], 'a', 'Nejaký (prvá zmienka) → a.'),
    ch('a9', '<b>It takes about ___ hour.</b>', ['a', 'an', 'the', '–'], 'an', 'hour – h sa nevyslovuje → an.'),
    ch('a10', '<b>___ customers usually pay within 30 days.</b>', ['A', 'The', '–'], '–', 'Všeobecne o zákazníkoch → bez člena.'),
    ch('a11', '<b>He is ___ best developer in our team.</b>', ['a', 'the', '–'], 'the', 'Superlatív → the.'),
    ch('a12', '<b>I have ___ meeting at 3 and ___ meeting is online.</b>', ['a / the', 'the / a', 'a / a'], 'a / the', 'Prvá zmienka a, potom už the.'),
  ];

  // ---------- Predložky ----------
  const preps = [
    inp('p1', 'Doplň predložku: <b>The meeting is ___ Monday.</b>', 'on', 'Dni → on.'),
    inp('p2', 'Doplň predložku: <b>The meeting is ___ 10 o\'clock.</b>', 'at', 'Presný čas → at.'),
    inp('p3', 'Doplň predložku: <b>I started here ___ 2021.</b>', 'in', 'Roky, mesiace → in.'),
    inp('p4', 'Doplň predložku: <b>See you ___ the weekend.</b>', ['at', 'on'], 'Britsky at the weekend, americky on the weekend.'),
    inp('p5', 'Doplň predložku: <b>Please reply ___ Friday.</b>', 'by', 'by = najneskôr do.'),
    inp('p6', 'Doplň predložku: <b>I\'ll be in the office ___ 5 p.m.</b> (a potom odídem)', 'until', 'until = až do (trvanie).'),
    inp('p7', 'Doplň predložku: <b>She is responsible ___ the budget.</b>', 'for', 'responsible for'),
    inp('p8', 'Doplň predložku: <b>It depends ___ the data.</b>', 'on', 'depend on (nie „of“!)'),
    inp('p9', 'Doplň predložku: <b>I\'m interested ___ machine learning.</b>', 'in', 'interested in'),
    inp('p10', 'Doplň predložku: <b>Let\'s focus ___ the main KPIs.</b>', 'on', 'focus on'),
    inp('p11', 'Doplň predložku: <b>He applied ___ the job.</b>', 'for', 'apply for a job'),
    inp('p12', 'Doplň predložku: <b>I agree ___ you.</b>', 'with', 'agree with somebody'),
    inp('p13', 'Doplň predložku: <b>We are waiting ___ the approval.</b>', 'for', 'wait for'),
    inp('p14', 'Doplň predložku: <b>She is good ___ SQL.</b>', 'at', 'good at'),
  ];

  // ---------- Phrasal verbs ----------
  const PV = [
    ['set up', 'zriadiť, nastaviť', 'We need to set ___ a meeting with the client.', 'up'],
    ['follow up', 'nadviazať, pripomenúť sa', 'I\'ll follow ___ on this next week.', 'up'],
    ['look into', 'preskúmať', 'I\'ll look ___ the issue and let you know.', 'into'],
    ['carry out', 'vykonať', 'We carried ___ a customer survey.', 'out'],
    ['put off', 'odložiť', 'Let\'s put ___ the meeting until Friday.', 'off'],
    ['figure out', 'prísť na to', 'I can\'t figure ___ why the query is so slow.', 'out'],
    ['run out of', 'minúť sa', 'We\'ve run ___ of time, let\'s continue tomorrow.', 'out'],
    ['bring up', 'nadhodiť (tému)', 'She brought ___ an interesting point.', 'up'],
    ['come up with', 'vymyslieť', 'We need to come up ___ a better solution.', 'with'],
    ['fill in', 'vyplniť', 'Please fill ___ this form.', 'in'],
    ['get back to', 'ozvať sa späť', 'I\'ll get back ___ you tomorrow.', 'to'],
    ['sort out', 'vyriešiť, dať do poriadku', 'Can you sort ___ the access problem?', 'out'],
    ['call off', 'zrušiť', 'They called ___ the meeting because of the strike.', 'off'],
    ['deal with', 'zaoberať sa, vybaviť', 'I\'ll deal ___ it after lunch.', 'with'],
    ['point out', 'upozorniť na', 'He pointed ___ a mistake in the report.', 'out'],
    ['take over', 'prevziať', 'Who will take ___ the project when Anna leaves?', 'over'],
    ['look forward to', 'tešiť sa na', 'I look forward ___ hearing from you.', 'to'],
    ['catch up', 'dobehnúť, porozprávať sa', 'Let\'s catch ___ after the holidays.', 'up'],
    ['turn down', 'odmietnuť', 'They turned ___ our offer.', 'down'],
    ['go through', 'prejsť (dokument)', 'Let\'s go ___ the agenda.', 'through'],
    ['hand in', 'odovzdať', 'Please hand ___ your report by Friday.', 'in'],
    ['back up', 'zálohovať', 'Don\'t forget to back ___ the database.', 'up'],
    ['drop off', 'klesnúť', 'Sales dropped ___ in March.', 'off'],
    ['work out', 'vypočítať, vyriešiť', 'Can you work ___ the total cost?', 'out'],
    ['find out', 'zistiť', 'I need to find ___ who has access.', 'out'],
    ['break down', 'rozpísať, rozdeliť', 'Can you break ___ the sales by region?', 'down'],
    ['roll out', 'zaviesť, nasadiť', 'We will roll ___ the new version next month.', 'out'],
    ['scale up', 'rozšíriť, zväčšiť', 'We need to scale ___ the infrastructure.', 'up'],
  ];
  const pvMatch = [];
  for (let i = 0; i < 16; i += 4) pvMatch.push({ id: 'en-pvm' + i / 4, type: 'match', q: 'Spoj phrasal verb s významom', pairs: PV.slice(i, i + 4).map(p => [p[0], p[1]]) });
  const pvStatic = PV.slice(0, 12).map((p, i) => inp('pv' + i, `Doplň časticu (${p[1]}): <b>${p[2]}</b>`, p[3], `<b>${p[0]}</b> = ${p[1]}`));

  // ---------- Podmienky ----------
  const cond = [
    ch('c1', '<b>If you heat ice, it ___.</b>', ['melts', 'will melt', 'would melt'], 'melts', '0. podmienka – vždy platí: if + present, present.'),
    ch('c2', '<b>If the data is ready, I ___ the report today.</b>', ['send', 'will send', 'would send'], 'will send', '1. podmienka – reálna: if + present, will.'),
    ch('c3', '<b>If I ___ more time, I would learn Python.</b>', ['have', 'had', 'would have'], 'had', '2. podmienka – nereálna teraz: if + past, would.'),
    ch('c4', '<b>If we had tested it, we ___ the bug.</b>', ['would find', 'would have found', 'found'], 'would have found', '3. podmienka – minulosť: if + past perfect, would have + pp.'),
    ch('c5', '<b>If I ___ you, I would ask for a raise.</b>', ['am', 'was', 'were'], 'were', 'If I were you – ustálené (formálne were).'),
    ch('c6', '<b>___ you need anything, let me know.</b>', ['Should', 'Would', 'Will'], 'Should', 'Should you… = If you… (formálny e-mail).'),
    ch('c7', '<b>We won\'t finish on time ___ we get more people.</b>', ['if', 'unless', 'when'], 'unless', 'unless = if not.'),
    ch('c8', '<b>I\'ll call you as soon as I ___ the results.</b>', ['get', 'will get', 'got'], 'get', 'Po časových spojkách (when, as soon as) nie je will.'),
    inp('c9', 'Doplň (2. podmienka): <b>If it ___ (be) cheaper, we would buy it.</b>', ['was', 'were'], 'If + past simple.'),
    inp('c10', 'Doplň (3. podmienka): <b>If you had told me, I ___ ___ (help) you.</b> – napíš 3 slová', ['would have helped', "would've helped"], 'would have + past participle'),
  ];

  // ---------- Pasív a nepriama reč ----------
  const pass = [
    inp('s1', 'Prepíš do pasívu: <b>They update the data every night.</b> → The data ___ every night.', ['is updated'], 'Present Simple passive: is/are + pp.'),
    inp('s2', 'Prepíš do pasívu: <b>Someone has deleted the file.</b> → The file ___.', ['has been deleted'], 'Present Perfect passive: has been + pp.'),
    inp('s3', 'Prepíš do pasívu: <b>They will announce the results tomorrow.</b> → The results ___ tomorrow.', ['will be announced'], 'Future passive: will be + pp.'),
    inp('s4', 'Prepíš do pasívu: <b>We are testing the new feature.</b> → The new feature ___.', ['is being tested'], 'Continuous passive: is being + pp.'),
    inp('s5', 'Prepíš do pasívu: <b>The intern wrote the script.</b> → The script ___ by the intern.', ['was written'], 'Past passive: was/were + pp.'),
    ch('s6', 'Nepriama reč: <b>„I am busy.“</b> → She said that she ___ busy.', ['is', 'was', 'has been'], 'was', 'Posun času: am → was.'),
    ch('s7', 'Nepriama reč: <b>„We will finish it.“</b> → They said they ___ finish it.', ['will', 'would', 'had'], 'would', 'will → would.'),
    ch('s8', 'Nepriama reč: <b>„Did you send it?“</b> → He asked me ___ it.', ['did I send', 'if I had sent', 'if I sent it'], 'if I had sent', 'Otázka bez do/did, slovosled oznamovacej vety, posun času.'),
    ch('s9', 'Správne: <b>She ___ me that the deadline was moved.</b>', ['said', 'told', 'talked'], 'told', 'tell somebody / say something.'),
    ch('s10', 'Správne: <b>He ___ that he would be late.</b>', ['said', 'told', 'spoke'], 'said', 'say (that) … bez osoby.'),
  ];

  // ---------- E-maily a meetingy ----------
  const mailPairs = [
    ['Dear Mr Smith,', 'Vážený pán Smith,'], ['Kind regards,', 'S pozdravom,'], ['Please find attached …', 'V prílohe posielam …'],
    ['I look forward to hearing from you.', 'Teším sa na vašu odpoveď.'], ['Could you please confirm …?', 'Mohli by ste prosím potvrdiť …?'],
    ['Sorry for the late reply.', 'Prepáčte neskorú odpoveď.'], ['As discussed, …', 'Ako sme sa dohodli, …'], ['Let me know if you have any questions.', 'Daj vedieť, ak máš otázky.'],
    ['Let\'s get started.', 'Poďme začať.'], ['Can everyone hear me?', 'Počujete ma všetci?'], ['Could you share your screen?', 'Môžeš zdieľať obrazovku?'],
    ['Let\'s take this offline.', 'Prediskutujme to mimo porady.'], ['To sum up, …', 'Na záver / zhrnutie, …'], ['Any other business?', 'Ešte niečo?'],
    ['I\'m afraid I disagree.', 'Obávam sa, že nesúhlasím.'], ['That\'s a good point.', 'To je dobrá poznámka.'],
  ];
  const mailMatch = [];
  for (let i = 0; i < mailPairs.length; i += 4) mailMatch.push({ id: 'en-mm' + i / 4, type: 'match', q: 'Spoj frázu s významom', pairs: mailPairs.slice(i, i + 4) });
  const mailOrder = [
    ord('mo1', 'Píšem vám ohľadom faktúry.', 'I am writing to you regarding the invoice.'),
    ord('mo2', 'Mohli by ste mi prosím poslať aktualizovanú verziu?', 'Could you please send me the updated version?'),
    ord('mo3', 'Ospravedlňujem sa za akékoľvek nepríjemnosti.', 'I apologise for any inconvenience.'),
    ord('mo4', 'Dajte mi vedieť, či vám to vyhovuje.', 'Let me know if that works for you.'),
    ord('mo5', 'Chcel by som presunúť našu poradu na štvrtok.', 'I would like to move our meeting to Thursday.'),
  ];

  // ---------- Dáta & BI slovník ----------
  const VOC = [
    ['termín (uzávierka)', 'deadline'], ['tržby', 'revenue'], ['zisk', 'profit'], ['faktúra', 'invoice'], ['dodávateľ', 'supplier'],
    ['požiadavka', 'requirement'], ['prognóza', 'forecast'], ['rozpočet', 'budget'], ['poznatok, zistenie', 'insight'], ['odľahlá hodnota', 'outlier'],
    ['zdroj dát', 'data source'], ['dotaz', 'query'], ['stĺpec', 'column'], ['riadok', 'row'], ['obnoviť (dáta)', 'refresh'],
    ['štvrťrok', 'quarter'], ['medziročne', 'year over year'], ['rast', 'growth'], ['pokles', 'decrease', 'decline', 'drop'], ['nárast', 'increase'],
    ['priemer', 'average', 'mean'], ['podiel', 'share'], ['cieľ (číselný)', 'target'], ['zápisnica', 'minutes'], ['príloha', 'attachment'],
    ['spätná väzba', 'feedback'], ['zmluva', 'contract'], ['výpovedná lehota', 'notice period'], ['PN (práceneschopnosť)', 'sick leave'], ['nadčasy', 'overtime'],
    ['pracovné vyťaženie', 'workload'], ['pohovor', 'interview', 'job interview'], ['povýšenie', 'promotion'], ['zvýšenie platu', 'raise', 'pay rise', 'salary increase'], ['zodpovednosť', 'responsibility'],
    ['nasadenie (softvéru)', 'deployment'], ['prístup', 'access'], ['oprávnenie', 'permission'], ['presnosť', 'accuracy'], ['spoľahlivý', 'reliable'],
    ['dostupný', 'available'], ['naliehavý', 'urgent'], ['schváliť', 'approve'], ['odložiť', 'postpone', 'put off'], ['zrušiť', 'cancel'],
    ['potvrdiť', 'confirm'], ['priradiť', 'assign'], ['odhadnúť', 'estimate'], ['vyjednávať', 'negotiate'], ['dosiahnuť', 'achieve'],
    ['znížiť', 'reduce', 'decrease'], ['zlepšiť', 'improve'], ['zainteresovaná strana', 'stakeholder'], ['dodať (výsledky)', 'deliver'], ['porovnať', 'compare'],
    ['rozsah projektu', 'scope'], ['míľnik', 'milestone'], ['úloha s najvyššou prioritou', 'top priority'], ['zákazník', 'customer', 'client'], ['dovolenka', 'holiday', 'vacation', 'leave'],
  ];
  const vocMatch = [];
  for (let i = 0; i < 16; i += 4) vocMatch.push({ id: 'en-vm' + i / 4, type: 'match', q: 'Spoj slovo s prekladom', pairs: VOC.slice(i, i + 4).map(v => [v[1], v[0]]) });
  const vocStatic = VOC.slice(16, 40).map((v, i) => inp('v' + i, `Prelož do angličtiny: <b>${v[0]}</b>`, v.slice(1), v.slice(1).join(' / ')));
  vocStatic.forEach((x, i) => { x.say = VOC[16 + i][1]; });

  // ---------- Typické chyby ----------
  const mist = [
    ch('m1', '<b>Can you ___ me a favour?</b>', ['make', 'do'], 'do', 'do a favour'),
    ch('m2', '<b>We need to ___ a decision today.</b>', ['make', 'do'], 'make', 'make a decision'),
    ch('m3', '<b>I ___ a mistake in the formula.</b>', ['made', 'did'], 'made', 'make a mistake'),
    ch('m4', '<b>The ___ version of the report is on SharePoint.</b> (aktuálna)', ['actual', 'current'], 'current', 'actual = skutočný. Aktuálny = current.'),
    ch('m5', '<b>___, we decided to change the supplier.</b> (Nakoniec)', ['Eventually', 'Possibly'], 'Eventually', 'eventually = nakoniec (nie „eventuálne“, to je possibly).'),
    ch('m6', '<b>I\'ve been working here ___ three years.</b>', ['since', 'for'], 'for', 'for + dĺžka, since + začiatok.'),
    ch('m7', '<b>He ___ me the truth.</b>', ['said', 'told'], 'told', 'tell somebody something.'),
    ch('m8', '<b>Can I ___ you a question?</b>', ['ask', 'tell', 'make'], 'ask', 'ask a question'),
    ch('m9', '<b>I\'m looking forward to ___ you.</b>', ['meet', 'meeting'], 'meeting', 'look forward to + -ing'),
    ch('m10', '<b>I have ___ experience with Tableau.</b> (trochu)', ['a little', 'a few'], 'a little', 'experience (skúsenosti všeobecne) je nepočítateľné → a little. A few len pri počítateľných.'),
    ch('m11', '<b>She is ___ person in the team.</b> (najskúsenejšia)', ['the most experienced', 'the experiencedest', 'most experienced'], 'the most experienced', 'Dlhé prídavné meno → the most …'),
    ch('m12', '<b>There ___ a lot of data in this table.</b>', ['is', 'are'], 'is', 'data sa v biznise bežne používa ako nepočítateľné → is.'),
    ch('m13', '<b>I don\'t have ___ information.</b>', ['many', 'much', 'a lot'], 'much', 'information je nepočítateľné → much.'),
    ch('m14', '<b>Please, ___ the presentation to the team.</b> (predstaviť, prezentovať)', ['present', 'introduce'], 'present', 'introduce = predstaviť osobu/novinku; present = prezentovať.'),
  ];

  // ---------- Nepravidelné slovesá ----------
  const IRR = [
    ['be', 'was/were', 'been'], ['become', 'became', 'become'], ['begin', 'began', 'begun'], ['break', 'broke', 'broken'], ['bring', 'brought', 'brought'],
    ['build', 'built', 'built'], ['buy', 'bought', 'bought'], ['catch', 'caught', 'caught'], ['choose', 'chose', 'chosen'], ['come', 'came', 'come'],
    ['cost', 'cost', 'cost'], ['cut', 'cut', 'cut'], ['deal', 'dealt', 'dealt'], ['do', 'did', 'done'], ['draw', 'drew', 'drawn'],
    ['drink', 'drank', 'drunk'], ['drive', 'drove', 'driven'], ['eat', 'ate', 'eaten'], ['fall', 'fell', 'fallen'], ['feel', 'felt', 'felt'],
    ['find', 'found', 'found'], ['fly', 'flew', 'flown'], ['forget', 'forgot', 'forgotten'], ['forgive', 'forgave', 'forgiven'], ['freeze', 'froze', 'frozen'],
    ['get', 'got', 'got/gotten'], ['give', 'gave', 'given'], ['go', 'went', 'gone'], ['grow', 'grew', 'grown'], ['have', 'had', 'had'],
    ['hear', 'heard', 'heard'], ['hide', 'hid', 'hidden'], ['hit', 'hit', 'hit'], ['hold', 'held', 'held'], ['hurt', 'hurt', 'hurt'],
    ['keep', 'kept', 'kept'], ['know', 'knew', 'known'], ['lead', 'led', 'led'], ['leave', 'left', 'left'], ['lend', 'lent', 'lent'],
    ['let', 'let', 'let'], ['lose', 'lost', 'lost'], ['make', 'made', 'made'], ['mean', 'meant', 'meant'], ['meet', 'met', 'met'],
    ['pay', 'paid', 'paid'], ['put', 'put', 'put'], ['quit', 'quit', 'quit'], ['read', 'read', 'read'], ['ride', 'rode', 'ridden'],
    ['rise', 'rose', 'risen'], ['run', 'ran', 'run'], ['say', 'said', 'said'], ['see', 'saw', 'seen'], ['seek', 'sought', 'sought'],
    ['sell', 'sold', 'sold'], ['send', 'sent', 'sent'], ['set', 'set', 'set'], ['shake', 'shook', 'shaken'], ['show', 'showed', 'shown'],
    ['shut', 'shut', 'shut'], ['sing', 'sang', 'sung'], ['sit', 'sat', 'sat'], ['sleep', 'slept', 'slept'], ['speak', 'spoke', 'spoken'],
    ['spend', 'spent', 'spent'], ['spread', 'spread', 'spread'], ['stand', 'stood', 'stood'], ['steal', 'stole', 'stolen'], ['swim', 'swam', 'swum'],
    ['take', 'took', 'taken'], ['teach', 'taught', 'taught'], ['tell', 'told', 'told'], ['think', 'thought', 'thought'], ['throw', 'threw', 'thrown'],
    ['understand', 'understood', 'understood'], ['wake', 'woke', 'woken'], ['wear', 'wore', 'worn'], ['win', 'won', 'won'], ['write', 'wrote', 'written'],
    ['withdraw', 'withdrew', 'withdrawn'], ['overcome', 'overcame', 'overcome'], ['undertake', 'undertook', 'undertaken'], ['arise', 'arose', 'arisen'], ['bite', 'bit', 'bitten'],
  ];
  const irrStatic = IRR.slice(0, 20).map((v, i) => inp('irr' + i, `Napíš <b>past simple</b> a <b>past participle</b> slovesa <b>${v[0]}</b> (napr. „went gone“)`,
    variants(v[1]).flatMap(a => variants(v[2]).map(b => `${a} ${b}`)), `${v[0]} – ${v[1]} – ${v[2]}`));
  function variants(s) { return s.split('/'); }

  // ---------- Slovosled ----------
  const order = [
    ord('o1', 'Mohli by ste mi povedať, kde je zasadačka?', 'Could you tell me where the meeting room is?', 'Nepriama otázka: slovosled oznamovacej vety (… where the room is).'),
    ord('o2', 'Viete, kedy začína porada?', 'Do you know when the meeting starts?', 'Nepriama otázka → bez does: when the meeting starts.'),
    ord('o3', 'Takmer nikdy nepracujem cez víkend.', 'I hardly ever work at the weekend.', 'Príslovky frekvencie stoja pred plnovýznamovým slovesom.'),
    ord('o4', 'Ona je vždy dochvíľna.', 'She is always on time.', 'Po slovese be ide príslovka frekvencie za neho.'),
    ord('o5', 'Ešte som ten report nedokončil.', 'I haven\'t finished the report yet.', 'yet na konci zápornej vety.'),
    ord('o6', 'Práve som ti poslal e-mail.', 'I have just sent you an email.', 'just medzi have a príčastie.'),
    ord('o7', 'Kto zodpovedá za tento projekt?', 'Who is responsible for this project?', 'Otázka na podmet – bez pomocného do.'),
    ord('o8', 'Ako dlho tu pracuješ?', 'How long have you been working here?', 'How long + Present Perfect Continuous.'),
    ord('o9', 'Nikdy predtým som Python nepoužil.', 'I have never used Python before.', 'never pred príčastím.'),
    ord('o10', 'Nevieme, prečo zlyhal refresh.', 'We don\'t know why the refresh failed.', 'Nepriama otázka → oznamovací slovosled.'),
  ];

  // ================= Generátory =================
  // [base, 3. os., -ing, past, pp, predmet]
  const VERBS = [
    ['work', 'works', 'working', 'worked', 'worked', 'on the budget'], ['send', 'sends', 'sending', 'sent', 'sent', 'the invoice'],
    ['meet', 'meets', 'meeting', 'met', 'met', 'the client'], ['write', 'writes', 'writing', 'wrote', 'written', 'the documentation'],
    ['fix', 'fixes', 'fixing', 'fixed', 'fixed', 'the bug'], ['call', 'calls', 'calling', 'called', 'called', 'the supplier'],
    ['prepare', 'prepares', 'preparing', 'prepared', 'prepared', 'the presentation'], ['review', 'reviews', 'reviewing', 'reviewed', 'reviewed', 'the code'],
    ['update', 'updates', 'updating', 'updated', 'updated', 'the dashboard'], ['test', 'tests', 'testing', 'tested', 'tested', 'the new feature'],
    ['finish', 'finishes', 'finishing', 'finished', 'finished', 'the report'], ['check', 'checks', 'checking', 'checked', 'checked', 'the data'],
    ['build', 'builds', 'building', 'built', 'built', 'a new data model'], ['run', 'runs', 'running', 'ran', 'run', 'the monthly report'],
    ['lead', 'leads', 'leading', 'led', 'led', 'the project'], ['plan', 'plans', 'planning', 'planned', 'planned', 'the next sprint'],
    ['discuss', 'discusses', 'discussing', 'discussed', 'discussed', 'the budget'], ['write', 'writes', 'writing', 'wrote', 'written', 'a new SQL query'],
    ['do', 'does', 'doing', 'did', 'done', 'the backup'], ['teach', 'teaches', 'teaching', 'taught', 'taught', 'the new colleagues'],
  ];
  // [podmet, osoba: 1s | 3s | pl]
  const SUBJ = [['I', '1s'], ['you', 'pl'], ['she', '3s'], ['he', '3s'], ['we', 'pl'], ['they', 'pl'], ['the team', '3s'], ['our manager', '3s'], ['my colleagues', 'pl']];
  const BE = { '1s': 'am', '3s': 'is', pl: 'are' }, WAS = { '1s': 'was', '3s': 'was', pl: 'were' }, HAVE = { '1s': 'have', '3s': 'has', pl: 'have' };
  const TENSE_KIND = [
    { name: 'Past Simple', markers: ['yesterday', 'last week', 'two days ago', 'in 2023', 'last Monday'], form: (v) => [v[3]], why: 'Ukončený dej s konkrétnym časom v minulosti → Past Simple.' },
    { name: 'Present Simple', markers: ['every Monday', 'once a week', 'every morning', 'twice a month'], form: (v, p) => [p === '3s' ? v[1] : v[0]], why: 'Opakovaný/pravidelný dej → Present Simple (pozor na -s v 3. osobe).' },
    { name: 'Present Continuous', markers: ['right now', 'at the moment'], form: (v, p) => [`${BE[p]} ${v[2]}`], why: 'Práve prebieha → Present Continuous (am/is/are + -ing).' },
    { name: 'Present Perfect', markers: ['already', 'twice this month', 'recently'], form: (v, p) => [`${HAVE[p]} ${v[4]}`], why: 'Výsledok/skúsenosť bez konkrétneho času → Present Perfect (have/has + pp).' },
    { name: 'Present Perfect (zápor)', markers: ['yet'], neg: true, form: (v, p) => [`${HAVE[p]}n't ${v[4]}`, `${HAVE[p]} not ${v[4]}`], why: 'Zápor s yet → haven\'t/hasn\'t + pp.' },
    { name: 'Past Continuous', markers: ['when the boss called', 'when the server crashed'], form: (v, p) => [`${WAS[p]} ${v[2]}`], why: 'Prebiehajúci dej prerušený iným dejom → Past Continuous (was/were + -ing).' },
    { name: 'Present Perfect Continuous', markers: ['since 9 a.m.', 'for three hours'], cont: true, form: (v, p) => [`${HAVE[p]} been ${v[2]}`], why: 'Trvá od minulosti dodnes (since/for) → Present Perfect Continuous.' },
  ];
  function genTense() {
    const k = pick(TENSE_KIND), s = pick(SUBJ), m = pick(k.markers);
    let v = pick(VERBS);
    if (k.cont) v = pick(VERBS.filter(x => ['work', 'write', 'review', 'test', 'check', 'prepare', 'update', 'build', 'plan', 'discuss'].includes(x[0])));
    const ans = k.form(v, s[1]).map(a => (s[0] === 'I' && a.startsWith('am ') ? a : a));
    const hint = k.neg ? `${v[0]}, zápor` : v[0];
    const sentence = `${cap(s[0])} ___ ${v[5]} ${m}.`;
    return { type: 'input', q: `Doplň správny tvar (<b>${hint}</b>):<br><b>${sentence}</b>`, answer: ans,
      explain: `<b>${k.name}</b>: ${k.why}`, say: `${cap(s[0])} ${ans[0]} ${v[5]} ${m}.` };
  }
  function genIrr() {
    const v = pick(IRR), r = Math.random();
    if (r < 0.4) return { type: 'input', q: `Past simple slovesa <b>${v[0]}</b>:`, answer: variants(v[1]), explain: `${v[0]} – ${v[1]} – ${v[2]}`, say: v[1].replace('/', ', ') };
    if (r < 0.8) return { type: 'input', q: `Past participle (3. tvar) slovesa <b>${v[0]}</b>:`, answer: variants(v[2]), explain: `${v[0]} – ${v[1]} – ${v[2]}`, say: v[2].replace('/', ', ') };
    // typické chyby pre to isté sloveso: pravidelné -ed, minulý tvar namiesto príčastia
    const ans = v[2].split('/')[0];
    const opts = [ans, v[0].replace(/e$/, '') + 'ed', v[1].split('/')[0], v[0]].filter((x, i, a) => a.indexOf(x) === i);
    return { type: 'choice', q: `Správny 3. tvar (past participle) slovesa <b>${v[0]}</b>:`, options: opts, answer: ans, explain: `${v[0]} – ${v[1]} – ${v[2]}`, say: `${v[0]}, ${v[1].replace('/', ', ')}, ${ans}` };
  }
  const DEP = [
    ['responsible', 'for', 'She is responsible ___ the budget.'], ['interested', 'in', 'Are you interested ___ data science?'], ['good', 'at', 'He is very good ___ negotiating.'],
    ['depend', 'on', 'The price depends ___ the volume.'], ['focus', 'on', 'Let\'s focus ___ the key metrics.'], ['apply', 'for', 'I want to apply ___ this position.'],
    ['aware', 'of', 'Are you aware ___ the risks?'], ['familiar', 'with', 'Are you familiar ___ DAX?'], ['involved', 'in', 'She was involved ___ the migration.'],
    ['in charge', 'of', 'Who is in charge ___ this project?'], ['according', 'to', 'According ___ the report, sales grew by 5 %.'], ['similar', 'to', 'This chart is similar ___ the old one.'],
    ['different', 'from', 'The new process is different ___ the old one.'], ['result', 'in', 'The change resulted ___ lower costs.'], ['consist', 'of', 'The team consists ___ five people.'],
    ['rely', 'on', 'We can\'t rely ___ this data source.'], ['invest', 'in', 'The company invested ___ new servers.'], ['complain', 'about', 'Customers complained ___ the delay.'],
    ['ask', 'for', 'Don\'t be afraid to ask ___ help.'], ['wait', 'for', 'We are waiting ___ the approval.'], ['belong', 'to', 'This laptop belongs ___ IT.'],
    ['participate', 'in', 'Ten people participated ___ the training.'], ['refer', 'to', 'Please refer ___ the attached document.'], ['respond', 'to', 'Please respond ___ this email by Friday.'],
    ['contribute', 'to', 'Everyone contributed ___ the success.'], ['capable', 'of', 'The system is capable ___ handling big data.'], ['proud', 'of', 'We are proud ___ our results.'],
    ['satisfied', 'with', 'The client is satisfied ___ the dashboard.'], ['worried', 'about', 'I\'m worried ___ the deadline.'], ['excited', 'about', 'We are excited ___ the new project.'],
    ['agree', 'with', 'I completely agree ___ you.'], ['succeed', 'in', 'We succeeded ___ reducing costs.'], ['insist', 'on', 'The client insisted ___ a discount.'],
    ['comment', 'on', 'Could you comment ___ the results?'], ['congratulate', 'on', 'Congratulations ___ your promotion!'], ['specialise', 'in', 'They specialise ___ cloud solutions.'],
  ];
  function genPrep() {
    if (Math.random() < 0.3) {
      const T = [['on', 'Monday', 'dni → on'], ['on', '5 May', 'dátumy → on'], ['at', '9 o\'clock', 'presný čas → at'], ['at', 'noon', 'at noon/midnight/night'], ['in', 'March', 'mesiace → in'],
        ['in', '2026', 'roky → in'], ['in', 'the morning', 'časti dňa → in the morning/afternoon/evening'], ['in', 'the summer', 'ročné obdobia → in'], ['at', 'the end of the month', 'at the end of'], ['on', 'Friday afternoon', 'konkrétny deň + časť dňa → on']];
      const t = pick(T), ev = pick(['The meeting is', 'The release is planned', 'The training starts', 'Let\'s meet', 'The deadline is']);
      return { type: 'input', q: `Doplň predložku: <b>${ev} ___ ${t[1]}.</b>`, answer: [t[0]], explain: t[2], say: `${ev} ${t[0]} ${t[1]}.` };
    }
    const d = pick(DEP);
    return { type: 'input', q: `Doplň predložku: <b>${d[2]}</b>`, answer: [d[1]], explain: `<b>${d[0]} ${d[1]}</b>`, say: d[2].replace('___', d[1]) };
  }
  function genPhrasal() {
    const p = pick(PV);
    if (Math.random() < 0.55) return { type: 'input', q: `Doplň časticu (${p[1]}): <b>${p[2]}</b>`, answer: [p[3]], explain: `<b>${p[0]}</b> = ${p[1]}`, say: p[2].replace('___', p[3]) };
    const others = new Set(); while (others.size < 3) { const o = pick(PV); if (o[0] !== p[0]) others.add(o[1]); }
    return { type: 'choice', q: `Čo znamená <b>${p[0]}</b>?<br><span class="muted">${p[2].replace('___', p[3])}</span>`, options: [p[1], ...others], answer: p[1], explain: `${p[0]} = ${p[1]}`, say: p[2].replace('___', p[3]) };
  }
  function genVoc() {
    const v = pick(VOC);
    if (Math.random() < 0.5) return { type: 'input', q: `Prelož do angličtiny: <b>${v[0]}</b>`, answer: v.slice(1), explain: v.slice(1).join(' / '), say: v[1] };
    const others = new Set(); while (others.size < 3) { const o = pick(VOC); if (o[0] !== v[0]) others.add(o[0]); }
    return { type: 'choice', q: `Čo znamená <b>${v[1]}</b>?`, options: [v[0], ...others], answer: v[0], explain: `${v[1]} = ${v[0]}`, say: v[1] };
  }
  const MAKE = ['a decision', 'a mistake', 'a phone call', 'progress', 'money', 'an effort', 'sure', 'a suggestion', 'an appointment', 'a profit', 'a loss', 'changes', 'an offer', 'a complaint'];
  const DO = ['business', 'a favour', 'research', 'your best', 'a course', 'the shopping', 'an analysis', 'homework', 'damage', 'the paperwork', 'a good job', 'some work'];
  const SAYTELL = [['say', 'goodbye'], ['say', 'something'], ['say', 'sorry'], ['tell', 'a story'], ['tell', 'the truth'], ['tell', 'somebody a secret'], ['tell', 'a lie'], ['say', 'yes']];
  function genMist() {
    const r = Math.random();
    if (r < 0.65) {
      const isMake = Math.random() < 0.55, c = isMake ? pick(MAKE) : pick(DO);
      return { type: 'choice', q: `make alebo do? <b>to ___ ${c}</b>`, options: ['make', 'do'], answer: isMake ? 'make' : 'do',
        explain: `<b>${isMake ? 'make' : 'do'} ${c}</b>. Make = vytvoriť niečo nové/výsledok; do = činnosť, práca.`, say: `${isMake ? 'make' : 'do'} ${c}` };
    }
    if (r < 0.85) {
      const s = pick(SAYTELL);
      return { type: 'choice', q: `say alebo tell? <b>to ___ ${s[1]}</b>`, options: ['say', 'tell'], answer: s[0], explain: `<b>${s[0]} ${s[1]}</b>`, say: `${s[0]} ${s[1]}` };
    }
    const sf = Math.random() < 0.5, val = sf ? pick(['2020', 'Monday', 'last year', 'January', '9 o\'clock']) : pick(['three years', 'two weeks', 'a long time', 'ages', 'six months']);
    return { type: 'choice', q: `since alebo for? <b>I have worked here ___ ${val}.</b>`, options: ['since', 'for'], answer: sf ? 'since' : 'for',
      explain: 'since + začiatok (bod v čase), for + dĺžka trvania.', say: `I have worked here ${sf ? 'since' : 'for'} ${val}.` };
  }

  window.GEN = Object.assign(window.GEN || {}, {
    'en-tense': genTense, 'en-irr': genIrr, 'en-prep': genPrep, 'en-pv': genPhrasal, 'en-data': genVoc, 'en-mist': genMist,
  });

  window.EN_LESSONS = [
    { id: 'en-tense', title: 'Časy v praxi', icon: '⏱️', items: tenses,
      tip: 'Konkrétny čas v minulosti → Past Simple. Výsledok teraz / since / for / ever → Present Perfect. Práve prebieha → Continuous.' },
    { id: 'en-irr', title: 'Nepravidelné slovesá', icon: '🔁', items: irrStatic, tip: 'Tvary sa učia v trojici: go – went – gone. Pri „get“ platí britské got aj americké gotten.' },
    { id: 'en-art', title: 'Členy a / an / the', icon: '🅰️', items: articles,
      tip: 'a/an = jeden z mnohých, prvá zmienka. the = konkrétny, obaja vieme ktorý. Bez člena = všeobecne (množné č., nepočítateľné).' },
    { id: 'en-prep', title: 'Predložky', icon: '📍', items: preps, tip: 'Čas: at 9, on Monday, in March. Väzby sa uč ako celok: responsible for, depend on, interested in.' },
    { id: 'en-pv', title: 'Phrasal verbs v práci', icon: '🧷', items: [...pvMatch, ...pvStatic] },
    { id: 'en-cond', title: 'Podmienkové vety', icon: '🔀', items: cond, tip: '1.: if + present, will · 2.: if + past, would · 3.: if + past perfect, would have + pp.' },
    { id: 'en-pass', title: 'Pasív a nepriama reč', icon: '🗣️', items: pass },
    { id: 'en-mail', title: 'E-maily a porady', icon: '📧', items: [...mailMatch, ...mailOrder] },
    { id: 'en-data', title: 'Slovník: práca, dáta, BI', icon: '📊', items: [...vocMatch, ...vocStatic] },
    { id: 'en-mist', title: 'Typické chyby Slovákov', icon: '⚠️', items: mist, tip: 'make vs do, say vs tell, since vs for, actual ≠ aktuálny, eventually ≠ eventuálne.' },
    { id: 'en-ord', title: 'Slovosled a otázky', icon: '🧩', items: order, tip: 'Nepriama otázka má slovosled oznamovacej vety: Do you know where he IS? (nie where is he)' },
  ];
})();
