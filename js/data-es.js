// Španielčina od nuly (A1): ručne písané lekcie + generátory
(function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const ch = (id, q, options, answer, explain, say) => ({ id: 'es-' + id, type: 'choice', q, options, answer, explain, say });
  const inp = (id, q, answer, explain, say) => ({ id: 'es-' + id, type: 'input', q, answer: [].concat(answer), explain, say });
  const ord = (id, sk, es, explain) => ({ id: 'es-' + id, type: 'order', q: `Zoraď vetu: <b>${sk}</b>`, words: es.split(' '), explain });
  const others = (pool, correct, n = 3) => { const s = new Set(); let guard = 0; while (s.size < n && guard++ < 200) { const o = pick(pool); if (o !== correct) s.add(o); } return [...s]; };

  // ---------- Pozdravy ----------
  const GREET = [
    ['Hola', 'Ahoj'], ['Buenos días', 'Dobré ráno / Dobrý deň'], ['Buenas tardes', 'Dobré popoludnie'], ['Buenas noches', 'Dobrý večer / Dobrú noc'],
    ['Adiós', 'Zbohom'], ['Hasta luego', 'Uvidíme sa'], ['Por favor', 'Prosím'], ['Gracias', 'Ďakujem'],
    ['De nada', 'Nie je za čo'], ['Perdón', 'Prepáč / Pardon'], ['Lo siento', 'Je mi to ľúto'], ['¿Cómo estás?', 'Ako sa máš?'],
    ['Muy bien', 'Veľmi dobre'], ['Me llamo …', 'Volám sa …'], ['Mucho gusto', 'Teší ma'], ['No entiendo', 'Nerozumiem'],
    ['¿Hablas inglés?', 'Hovoríš po anglicky?'], ['Sí', 'Áno'], ['No', 'Nie'], ['¿Cuánto cuesta?', 'Koľko to stojí?'],
  ];
  const greetMatch = [];
  for (let i = 0; i < 16; i += 4) greetMatch.push({ id: 'es-gm' + i / 4, type: 'match', q: 'Spoj frázu s prekladom', pairs: GREET.slice(i, i + 4) });
  const greetChoice = GREET.map((g, i) => ch('gc' + i, `Čo znamená <b>${g[0]}</b>?`, [g[1], ...others(GREET.map(x => x[1]), g[1])], g[1], `${g[0]} = ${g[1]}`, g[0]));
  const greetInp = [
    inp('gi1', 'Napíš po španielsky: <b>Ďakujem</b>', 'Gracias', 'Gracias', 'Gracias'),
    inp('gi2', 'Napíš po španielsky: <b>Prosím</b> (keď o niečo žiadaš)', 'Por favor', 'Por favor', 'Por favor'),
    inp('gi3', 'Napíš po španielsky: <b>Ahoj</b>', 'Hola', 'h sa nevyslovuje: [ola]', 'Hola'),
    inp('gi4', 'Napíš po španielsky: <b>Volám sa Peter.</b>', ['Me llamo Peter', 'Soy Peter'], 'Me llamo Peter.', 'Me llamo Peter.'),
    inp('gi5', 'Napíš po španielsky: <b>Nerozumiem.</b>', 'No entiendo', 'No entiendo.', 'No entiendo.'),
  ];

  // ---------- Čísla ----------
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis',
    'veintisiete', 'veintiocho', 'veintinueve'];
  const TENS = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
  const numWord = n => n < 30 ? NUM[n] : n === 100 ? 'cien' : TENS[n - n % 10] + (n % 10 ? ' y ' + NUM[n % 10] : '');
  const numStatic = [0, 1, 2, 3, 5, 7, 10, 11, 12, 15, 16, 20, 21, 30, 50, 100].map((n, i) =>
    i % 2 ? inp('n' + i, `Napíš slovom: <b>${n}</b>`, numWord(n), `${n} = ${numWord(n)}`, numWord(n))
      : ch('n' + i, `Ktoré číslo je <b>${numWord(n)}</b>?`, [String(n), ...others(['4', '6', '8', '9', '13', '14', '17', '25', '40', '60', '70', '90'], String(n))], String(n), `${numWord(n)} = ${n}`, numWord(n)));

  // ---------- Podstatné mená: [rod, slovo, množné číslo, preklad] ----------
  const N = [
    ['m', 'libro', 'libros', 'kniha'], ['f', 'casa', 'casas', 'dom'], ['m', 'coche', 'coches', 'auto'], ['f', 'mesa', 'mesas', 'stôl'],
    ['m', 'día', 'días', 'deň'], ['f', 'mano', 'manos', 'ruka'], ['m', 'problema', 'problemas', 'problém'], ['m', 'mapa', 'mapas', 'mapa'],
    ['f', 'ciudad', 'ciudades', 'mesto'], ['f', 'calle', 'calles', 'ulica'], ['m', 'trabajo', 'trabajos', 'práca'], ['f', 'oficina', 'oficinas', 'kancelária'],
    ['m', 'ordenador', 'ordenadores', 'počítač'], ['f', 'empresa', 'empresas', 'firma'], ['m', 'amigo', 'amigos', 'priateľ'], ['f', 'amiga', 'amigas', 'priateľka'],
    ['m', 'hermano', 'hermanos', 'brat'], ['f', 'hermana', 'hermanas', 'sestra'], ['m', 'padre', 'padres', 'otec'], ['f', 'madre', 'madres', 'matka'],
    ['m', 'hijo', 'hijos', 'syn'], ['f', 'hija', 'hijas', 'dcéra'], ['m', 'perro', 'perros', 'pes'], ['m', 'gato', 'gatos', 'mačka'],
    ['f', 'playa', 'playas', 'pláž'], ['m', 'mar', 'mares', 'more'], ['m', 'sol', 'soles', 'slnko'], ['m', 'café', 'cafés', 'káva'],
    ['f', 'leche', 'leches', 'mlieko'], ['m', 'pan', 'panes', 'chlieb'], ['f', 'fruta', 'frutas', 'ovocie'], ['f', 'manzana', 'manzanas', 'jablko'],
    ['m', 'queso', 'quesos', 'syr'], ['m', 'pescado', 'pescados', 'ryba (jedlo)'], ['f', 'carne', 'carnes', 'mäso'], ['m', 'vino', 'vinos', 'víno'],
    ['f', 'cerveza', 'cervezas', 'pivo'], ['m', 'restaurante', 'restaurantes', 'reštaurácia'], ['m', 'hotel', 'hoteles', 'hotel'], ['f', 'habitación', 'habitaciones', 'izba'],
    ['f', 'llave', 'llaves', 'kľúč'], ['f', 'puerta', 'puertas', 'dvere'], ['f', 'ventana', 'ventanas', 'okno'], ['f', 'cocina', 'cocinas', 'kuchyňa'],
    ['m', 'tren', 'trenes', 'vlak'], ['m', 'avión', 'aviones', 'lietadlo'], ['m', 'autobús', 'autobuses', 'autobus'], ['f', 'estación', 'estaciones', 'stanica'],
    ['m', 'aeropuerto', 'aeropuertos', 'letisko'], ['m', 'billete', 'billetes', 'lístok'], ['m', 'dinero', 'dineros', 'peniaze'], ['f', 'tienda', 'tiendas', 'obchod'],
    ['m', 'mercado', 'mercados', 'trh'], ['f', 'semana', 'semanas', 'týždeň'], ['m', 'mes', 'meses', 'mesiac'], ['m', 'año', 'años', 'rok'],
    ['f', 'hora', 'horas', 'hodina'], ['f', 'noche', 'noches', 'noc'], ['f', 'mañana', 'mañanas', 'ráno'], ['m', 'país', 'países', 'krajina'],
    ['m', 'idioma', 'idiomas', 'jazyk'], ['f', 'canción', 'canciones', 'pieseň'], ['f', 'foto', 'fotos', 'fotka'], ['m', 'hospital', 'hospitales', 'nemocnica'],
    ['m', 'médico', 'médicos', 'lekár'], ['f', 'universidad', 'universidades', 'univerzita'], ['m', 'teléfono', 'teléfonos', 'telefón'], ['f', 'ropa', 'ropas', 'oblečenie'],
    ['m', 'zapato', 'zapatos', 'topánka'], ['f', 'camisa', 'camisas', 'košeľa'], ['f', 'cuenta', 'cuentas', 'účet'], ['f', 'reunión', 'reuniones', 'porada'],
    ['m', 'correo', 'correos', 'e-mail, pošta'], ['f', 'pregunta', 'preguntas', 'otázka'], ['f', 'respuesta', 'respuestas', 'odpoveď'], ['m', 'niño', 'niños', 'chlapec, dieťa'],
    ['f', 'niña', 'niñas', 'dievča'], ['m', 'agua', 'aguas', 'voda'], ['f', 'moto', 'motos', 'motorka'], ['m', 'cumpleaños', 'cumpleaños', 'narodeniny'],
  ].filter(x => x[1] !== 'agua'); // agua: ženský rod, ale „el agua“ – pre začiatočníka zbytočný chaos
  const EXC = { día: 'Výnimka: končí na -a, ale je mužského rodu.', problema: 'Slová z gréčtiny na -ma sú mužského rodu.', idioma: 'Slová na -ma (z gréčtiny) sú mužského rodu.', mapa: 'Výnimka: el mapa.',
    mano: 'Výnimka: končí na -o, ale je ženského rodu.', foto: 'Skratka z la fotografía → ženský rod.', moto: 'Skratka z la motocicleta → ženský rod.' };
  const DEF = { m: 'el', f: 'la' }, DEFP = { m: 'los', f: 'las' }, IND = { m: 'un', f: 'una' };
  const genderWhy = n => EXC[n[1]] || (/(ción|sión|dad|tad)$/.test(n[1]) ? '-ción, -sión, -dad → ženský rod.' : /a$/.test(n[1]) ? 'Na -a → väčšinou ženský rod.' : /o$/.test(n[1]) ? 'Na -o → väčšinou mužský rod.' : 'Ostatné koncovky sa treba naučiť so slovom.');
  const artStatic = N.slice(0, 16).map((n, i) => ch('a' + i, `Aký je člen? <b>___ ${n[1]}</b> <span class="muted">(${n[3]})</span>`, ['el', 'la'], DEF[n[0]], `${DEF[n[0]]} ${n[1]} – ${genderWhy(n)}`, `${DEF[n[0]]} ${n[1]}`));

  // ---------- Slovesá ----------
  const PRON = [['yo', 0, 'ja'], ['tú', 1, 'ty'], ['él', 2, 'on'], ['ella', 2, 'ona'], ['usted', 2, 'vy – zdvorilo, 1 osoba'], ['nosotros', 3, 'my'], ['vosotros', 4, 'vy (Španielsko)'], ['ellos', 5, 'oni'], ['ellas', 5, 'ony'], ['ustedes', 5, 'vy – viacerí']];
  const END = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
  const REG = [ // [infinitív, preklad, doplnok]
    ['hablar', 'hovoriť', 'español'], ['trabajar', 'pracovať', 'en una oficina'], ['estudiar', 'študovať', 'inglés'], ['comprar', 'kupovať', 'pan'],
    ['tomar', 'piť, dať si', 'un café'], ['necesitar', 'potrebovať', 'ayuda'], ['cocinar', 'variť', 'la cena'], ['escuchar', 'počúvať', 'música'],
    ['viajar', 'cestovať', 'a España'], ['llegar', 'prísť, doraziť', 'tarde'], ['comer', 'jesť', 'paella'], ['beber', 'piť', 'agua'],
    ['aprender', 'učiť sa', 'español'], ['leer', 'čítať', 'un libro'], ['vender', 'predávať', 'coches'], ['correr', 'behať', 'en el parque'],
    ['vivir', 'bývať, žiť', 'en Bratislava'], ['escribir', 'písať', 'un correo'], ['abrir', 'otvárať', 'la ventana'], ['recibir', 'dostávať', 'muchos correos'],
  ];
  const conjReg = inf => { const stem = inf.slice(0, -2), e = END[inf.slice(-2)]; return e.map(x => stem + x); };
  const IRR = { // [tvary, preklad, doplnok]
    ser: ['soy eres es somos sois son', 'byť (kto/aký)', 'de Eslovaquia'],
    estar: ['estoy estás está estamos estáis están', 'byť (kde/ako sa cíti)', 'en casa'],
    tener: ['tengo tienes tiene tenemos tenéis tienen', 'mať', 'mucho trabajo'],
    ir: ['voy vas va vamos vais van', 'ísť', 'al trabajo'],
    hacer: ['hago haces hace hacemos hacéis hacen', 'robiť', 'deporte'],
    querer: ['quiero quieres quiere queremos queréis quieren', 'chcieť', 'un café'],
    poder: ['puedo puedes puede podemos podéis pueden', 'môcť', 'venir mañana'],
    venir: ['vengo vienes viene venimos venís vienen', 'prísť', 'a la fiesta'],
    decir: ['digo dices dice decimos decís dicen', 'povedať', 'la verdad'],
    salir: ['salgo sales sale salimos salís salen', 'odchádzať, vyjsť', 'de casa a las ocho'],
    ver: ['veo ves ve vemos veis ven', 'vidieť, pozerať', 'una película'],
    saber: ['sé sabes sabe sabemos sabéis saben', 'vedieť', 'la respuesta'],
    dormir: ['duermo duermes duerme dormimos dormís duermen', 'spať', 'ocho horas'],
    preferir: ['prefiero prefieres prefiere preferimos preferís prefieren', 'mať radšej', 'el té'],
    conocer: ['conozco conoces conoce conocemos conocéis conocen', 'poznať', 'Madrid'],
    jugar: ['juego juegas juega jugamos jugáis juegan', 'hrať (hru, šport)', 'al fútbol'],
  };
  const formsOf = v => (IRR[v] ? IRR[v][0].split(' ') : conjReg(v));
  const conjQ = (v, p, rest, tr) => ({ q: `Doplň tvar slovesa <b>${v}</b> <span class="muted">(${tr})</span>:<br><b>${cap(p[0])} ___ ${rest}.</b> <span class="muted">(${p[0]} = ${p[2]})</span>`,
    answer: formsOf(v)[p[1]] });

  const serStatic = PRON.filter((_, i) => i !== 3 && i !== 8).map((p, i) => inp('ser' + i, conjQ('ser', p, 'de Eslovaquia', 'byť').q, formsOf('ser')[p[1]],
    'ser: soy, eres, es, somos, sois, son', `${cap(p[0])} ${formsOf('ser')[p[1]]} de Eslovaquia.`));
  const pronMatch = [{ id: 'es-pm0', type: 'match', q: 'Spoj zámeno s prekladom', pairs: [['yo', 'ja'], ['tú', 'ty'], ['nosotros', 'my'], ['ellos', 'oni']] },
    { id: 'es-pm1', type: 'match', q: 'Spoj zámeno s prekladom', pairs: [['él', 'on'], ['ella', 'ona'], ['usted', 'vy (zdvorilo)'], ['vosotros', 'vy (kamaráti)']] }];

  // ---------- Ser vs estar ----------
  const SE = [ // [veta s ___, správny tvar, nesprávny tvar, sloveso, dôvod]
    ['Madrid ___ en España.', 'está', 'es', 'estar', 'miesto (kde je) → estar'], ['Yo ___ eslovaco.', 'soy', 'estoy', 'ser', 'národnosť → ser'],
    ['La sopa ___ fría.', 'está', 'es', 'estar', 'dočasný stav → estar'], ['Mi hermana ___ médica.', 'es', 'está', 'ser', 'povolanie → ser'],
    ['Hoy (yo) ___ cansado.', 'estoy', 'soy', 'estar', 'ako sa cítim → estar'], ['La casa ___ grande.', 'es', 'está', 'ser', 'trvalá vlastnosť → ser'],
    ['¿Dónde ___ el baño?', 'está', 'es', 'estar', 'miesto → estar'], ['Nosotros ___ de Bratislava.', 'somos', 'estamos', 'ser', 'pôvod → ser'],
    ['Ellos ___ en la oficina.', 'están', 'son', 'estar', 'miesto → estar'], ['___ las tres.', 'Son', 'Están', 'ser', 'čas → ser'],
    ['El café ___ muy caliente.', 'está', 'es', 'estar', 'stav → estar'], ['Ana ___ muy simpática.', 'es', 'está', 'ser', 'povaha → ser'],
    ['¿Cómo ___ (tú)?', 'estás', 'eres', 'estar', 'ako sa máš → estar'], ['Hoy ___ lunes.', 'es', 'está', 'ser', 'deň → ser'],
    ['La tienda ___ cerrada.', 'está', 'es', 'estar', 'stav (zatvorené) → estar'],
  ];
  const serEstar = SE.map(([sent, a, b, v, why], i) =>
    ch('se' + i, `ser alebo estar? <b>${sent}</b>`, [a, b].sort(), a, `<b>${v}</b>: ${why}`, sent.replace('___', a).replace(/ ?\((tú|yo)\)/, '')));

  // ---------- Pravidelné / nepravidelné ----------
  const regStatic = [['hablar', 0], ['hablar', 1], ['hablar', 2], ['hablar', 5], ['comer', 0], ['comer', 3], ['vivir', 0], ['vivir', 3], ['trabajar', 2], ['escribir', 1]]
    .map(([v, pi], i) => { const r = REG.find(x => x[0] === v), p = PRON.find(x => x[1] === pi); const c = conjQ(v, p, r[2], r[1]);
      return inp('reg' + i, c.q, c.answer, `${v}: ${formsOf(v).join(', ')}`, `${cap(p[0])} ${c.answer} ${r[2]}.`); });
  const irrStatic = [['tener', 0], ['tener', 1], ['ir', 0], ['ir', 3], ['hacer', 0], ['querer', 2], ['poder', 0], ['estar', 0], ['estar', 2], ['venir', 0]]
    .map(([v, pi], i) => { const p = PRON.find(x => x[1] === pi); const c = conjQ(v, p, IRR[v][2], IRR[v][1]);
      return inp('irr' + i, c.q, c.answer, `${v}: ${formsOf(v).join(', ')}`, `${cap(p[0])} ${c.answer} ${IRR[v][2]}.`); });
  irrStatic.push(ch('hay', '<b>___ un restaurante cerca.</b> (Je tu / Nachádza sa)', ['Hay', 'Está', 'Es'], 'Hay', 'hay = je/sú (existuje). Pre všetky počty: hay un café, hay dos cafés.', 'Hay un restaurante cerca.'));

  // ---------- Slovná zásoba ----------
  const vocMatch = [];
  for (let i = 0; i < 20; i += 4) vocMatch.push({ id: 'es-vm' + i / 4, type: 'match', q: 'Spoj slovo s prekladom', pairs: N.slice(i + 20, i + 24).map(n => [`${DEF[n[0]]} ${n[1]}`, n[3]]) });

  // ---------- Otázky ----------
  const QW = [['¿Qué?', 'Čo?'], ['¿Dónde?', 'Kde?'], ['¿Cuándo?', 'Kedy?'], ['¿Cómo?', 'Ako?'], ['¿Cuánto?', 'Koľko?'], ['¿Quién?', 'Kto?'], ['¿Por qué?', 'Prečo?'], ['¿Cuál?', 'Ktorý?']];
  const questions = [
    { id: 'es-qm0', type: 'match', q: 'Spoj opytovacie slovo', pairs: QW.slice(0, 4) }, { id: 'es-qm1', type: 'match', q: 'Spoj opytovacie slovo', pairs: QW.slice(4) },
    ch('q1', '<b>¿___ te llamas?</b> (Ako sa voláš?)', ['Cómo', 'Qué', 'Dónde'], 'Cómo', '¿Cómo te llamas?', '¿Cómo te llamas?'),
    ch('q2', '<b>¿___ vives?</b> (Kde bývaš?)', ['Dónde', 'Cuándo', 'Quién'], 'Dónde', '¿Dónde vives?', '¿Dónde vives?'),
    ch('q3', '<b>¿___ cuesta?</b> (Koľko to stojí?)', ['Cuánto', 'Cómo', 'Qué'], 'Cuánto', '¿Cuánto cuesta?', '¿Cuánto cuesta?'),
    ch('q4', '<b>¿___ años tienes?</b> (Koľko máš rokov?)', ['Cuántos', 'Cuánto', 'Qué'], 'Cuántos', 'Vek sa vyjadruje slovesom tener: Tengo 30 años.', '¿Cuántos años tienes?'),
    ch('q5', '<b>¿___ es?</b> (Kto je to?)', ['Quién', 'Qué', 'Cuál'], 'Quién', '¿Quién es?', '¿Quién es?'),
    ch('q6', '<b>¿___ hora es?</b> (Koľko je hodín?)', ['Qué', 'Cuánta', 'Cuál'], 'Qué', '¿Qué hora es?', '¿Qué hora es?'),
    ch('q7', '<b>¿___ estudias español?</b> (Prečo?)', ['Por qué', 'Porque', 'Qué'], 'Por qué', '¿Por qué? = prečo · porque = pretože', '¿Por qué estudias español?'),
    ch('q8', 'Ako sa píše španielska otázka?', ['¿Dónde está?', 'Dónde está?', '¿Donde esta?'], '¿Dónde está?', 'Otáznik aj na začiatku (¿) a opytovacie slová majú prízvuk.', '¿Dónde está?'),
  ];

  // ---------- Čas, dni, mesiace ----------
  const DAYS = [['lunes', 'pondelok'], ['martes', 'utorok'], ['miércoles', 'streda'], ['jueves', 'štvrtok'], ['viernes', 'piatok'], ['sábado', 'sobota'], ['domingo', 'nedeľa']];
  const MONTHS = [['enero', 'január'], ['febrero', 'február'], ['marzo', 'marec'], ['abril', 'apríl'], ['mayo', 'máj'], ['junio', 'jún'], ['julio', 'júl'], ['agosto', 'august'], ['septiembre', 'september'], ['octubre', 'október'], ['noviembre', 'november'], ['diciembre', 'december']];
  const MIN = { 5: 'cinco', 10: 'diez', 15: 'cuarto', 20: 'veinte', 25: 'veinticinco', 30: 'media' };
  function timeEs(h, m) {
    let hh = h, conn = 'y', mm = m;
    if (m > 30) { hh = h % 12 + 1; conn = 'menos'; mm = 60 - m; }
    const hour = hh === 1 ? 'la una' : 'las ' + NUM[hh];
    return `${hh === 1 ? 'Es' : 'Son'} ${hour}` + (mm ? ` ${conn} ${MIN[mm]}` : '');
  }
  const timeStatic = [
    { id: 'es-dm0', type: 'match', q: 'Spoj dni', pairs: DAYS.slice(0, 4) }, { id: 'es-dm1', type: 'match', q: 'Spoj dni', pairs: DAYS.slice(3) },
    { id: 'es-mm0', type: 'match', q: 'Spoj mesiace', pairs: MONTHS.slice(0, 4) }, { id: 'es-mm1', type: 'match', q: 'Spoj mesiace', pairs: MONTHS.slice(4, 8) }, { id: 'es-mm2', type: 'match', q: 'Spoj mesiace', pairs: MONTHS.slice(8) },
    ...[[1, 0], [3, 0], [2, 30], [4, 15], [8, 45]].map(([h, m], i) => { const t = timeEs(h, m);
      return ch('t' + i, `Koľko je hodín? <b>${h}:${String(m).padStart(2, '0')}</b>`, [t, timeEs(h % 12 + 1, m), timeEs(h, (m + 15) % 60)].filter((x, j, a) => a.indexOf(x) === j), t,
        'Es la una (1), inak Son las … · y cuarto = 15, y media = 30, menos cuarto = bez štvrť', t); }),
  ];

  // ---------- Prvé vety ----------
  const sentences = [
    ord('o1', 'Volám sa Peter a som zo Slovenska.', 'Me llamo Peter y soy de Eslovaquia.'),
    ord('o2', 'Bývam v Bratislave.', 'Vivo en Bratislava.', 'Zámeno (yo) sa väčšinou vynecháva – je jasné zo slovesa.'),
    ord('o3', 'Hovoríš po anglicky?', '¿Hablas inglés?'),
    ord('o4', 'Chcel by som kávu, prosím.', 'Quiero un café, por favor.'),
    ord('o5', 'Kde je stanica?', '¿Dónde está la estación?'),
    ord('o6', 'Mám jedného brata a jednu sestru.', 'Tengo un hermano y una hermana.'),
    ord('o7', 'Pracujem v kancelárii.', 'Trabajo en una oficina.'),
    ord('o8', 'Dnes som veľmi unavený.', 'Hoy estoy muy cansado.'),
    ord('o9', 'Nerozumiem, môžeš to zopakovať?', 'No entiendo, ¿puedes repetir?'),
    ord('o10', 'Moja sestra je lekárka.', 'Mi hermana es médica.'),
  ];

  // ================= Generátory =================
  function genArt() {
    const n = pick(N), r = Math.random();
    if (r < 0.45) return { type: 'choice', q: `Aký je člen? <b>___ ${n[1]}</b> <span class="muted">(${n[3]})</span>`, options: ['el', 'la'], answer: DEF[n[0]], explain: `${DEF[n[0]]} ${n[1]} – ${genderWhy(n)}`, say: `${DEF[n[0]]} ${n[1]}` };
    if (r < 0.7) return { type: 'choice', q: `Neurčitý člen: <b>___ ${n[1]}</b> <span class="muted">(${n[3]})</span>`, options: ['un', 'una'], answer: IND[n[0]], explain: `${IND[n[0]]} ${n[1]} – ${genderWhy(n)}`, say: `${IND[n[0]]} ${n[1]}` };
    if (n[1] === n[2]) return genArt();
    return { type: 'input', q: `Napíš v množnom čísle aj s členom: <b>${DEF[n[0]]} ${n[1]}</b>`, answer: [`${DEFP[n[0]]} ${n[2]}`],
      explain: `${DEFP[n[0]]} ${n[2]} – samohláska → +s, spoluhláska → +es` + (/(ión|ús)$/.test(n[1]) ? ' (prízvuk zmizne)' : ''), say: `${DEFP[n[0]]} ${n[2]}` };
  }
  function genVoc() {
    const n = pick(N);
    if (Math.random() < 0.5) return { type: 'choice', q: `Čo znamená <b>${DEF[n[0]]} ${n[1]}</b>?`, options: [n[3], ...others(N.map(x => x[3]), n[3])], answer: n[3], explain: `${DEF[n[0]]} ${n[1]} = ${n[3]}`, say: `${DEF[n[0]]} ${n[1]}` };
    return { type: 'input', q: `Prelož aj s členom (el/la): <b>${n[3]}</b>`, answer: [`${DEF[n[0]]} ${n[1]}`], explain: `${DEF[n[0]]} ${n[1]}`, say: `${DEF[n[0]]} ${n[1]}` };
  }
  function genNum() {
    const n = Math.random() < 0.5 ? Math.floor(Math.random() * 31) : Math.floor(Math.random() * 101);
    const w = numWord(n);
    if (Math.random() < 0.5) return { type: 'input', q: `Napíš slovom: <b>${n}</b>`, answer: [w], explain: `${n} = ${w}` + (n > 15 && n < 30 ? ' (16–29 sa píšu jedným slovom)' : n > 30 && n % 10 ? ' (od 31: desiatky + y + jednotky)' : ''), say: w };
    const opts = [String(n), ...others([...Array(101).keys()].map(String).filter(x => Math.abs(+x - n) <= 12 || +x % 10 === n % 10), String(n))];
    return { type: 'choice', q: `Ktoré číslo je <b>${w}</b>?`, options: opts, answer: String(n), explain: `${w} = ${n}`, say: w };
  }
  function genConj(onlyReg) {
    const reg = onlyReg === true || (onlyReg !== false && Math.random() < 0.5);
    const p = pick(PRON);
    if (reg) { const r = pick(REG), c = conjQ(r[0], p, r[2], r[1]);
      return { type: 'input', q: c.q, answer: [c.answer], explain: `${r[0]} (-${r[0].slice(-2)}): ${formsOf(r[0]).join(', ')}`, say: `${cap(p[0])} ${c.answer} ${r[2]}.` }; }
    const v = pick(Object.keys(IRR)), c = conjQ(v, p, IRR[v][2], IRR[v][1]);
    return { type: 'input', q: c.q, answer: [c.answer], explain: `${v}: ${formsOf(v).join(', ')}`, say: `${cap(p[0])} ${c.answer} ${IRR[v][2]}.` };
  }
  // ser/estar so striedaním podmetu
  const SE_GEN = [ // [doplnok jedn. č., doplnok mn. č., sloveso, dôvod]
    ['en la oficina', 'en la oficina', 'estar', 'miesto → estar'], ['de España', 'de España', 'ser', 'pôvod → ser'],
    ['cansado', 'cansados', 'estar', 'ako sa cítim → estar'], ['muy alto', 'muy altos', 'ser', 'trvalá vlastnosť → ser'],
    ['profesor', 'profesores', 'ser', 'povolanie → ser'], ['en casa', 'en casa', 'estar', 'miesto → estar'],
    ['contento', 'contentos', 'estar', 'nálada → estar'], ['simpático', 'simpáticos', 'ser', 'povaha → ser'],
    ['enfermo', 'enfermos', 'estar', 'dočasný stav → estar'], ['ingeniero', 'ingenieros', 'ser', 'povolanie → ser'],
    ['en Madrid', 'en Madrid', 'estar', 'miesto → estar'], ['eslovaco', 'eslovacos', 'ser', 'národnosť → ser'],
    ['listo para salir', 'listos para salir', 'estar', 'stav (pripravený) → estar'], ['nervioso hoy', 'nerviosos hoy', 'estar', 'dočasný pocit → estar'],
    ['joven', 'jóvenes', 'ser', 'vlastnosť → ser'], ['de vacaciones', 'de vacaciones', 'estar', 'dočasná situácia → estar'],
  ];
  function genSerEstar() {
    const s = pick(SE_GEN), p = pick(PRON.filter(x => !['ella', 'ellas'].includes(x[0])));
    const comp = p[1] >= 3 ? s[1] : s[0];
    const a = formsOf(s[2])[p[1]], b = formsOf(s[2] === 'ser' ? 'estar' : 'ser')[p[1]];
    return { type: 'choice', q: `ser alebo estar? <b>${cap(p[0])} ___ ${comp}.</b> <span class="muted">(${p[2]})</span>`, options: [a, b].sort(), answer: a,
      explain: `<b>${s[2]}</b>: ${s[3]}`, say: `${cap(p[0])} ${a} ${comp}.` };
  }
  function genTime() {
    const h = 1 + Math.floor(Math.random() * 12), m = pick([0, 0, 5, 10, 15, 20, 25, 30, 30, 35, 40, 45, 45, 50, 55]);
    const t = timeEs(h, m), dig = `${h}:${String(m).padStart(2, '0')}`;
    if (Math.random() < 0.35) {
      const d = pick(Math.random() < 0.5 ? DAYS : MONTHS);
      return Math.random() < 0.5
        ? { type: 'input', q: `Napíš po španielsky: <b>${d[1]}</b>`, answer: [d[0]], explain: `${d[1]} = ${d[0]} (malým písmenom)`, say: d[0] }
        : { type: 'choice', q: `Čo znamená <b>${d[0]}</b>?`, options: [d[1], ...others((DAYS.includes(d) ? DAYS : MONTHS).map(x => x[1]), d[1])], answer: d[1], explain: `${d[0]} = ${d[1]}`, say: d[0] };
    }
    const opts = [t, timeEs(h % 12 + 1, m), timeEs(h, (m + 30) % 60), timeEs(h === 1 ? 12 : h - 1, m)].filter((x, i, a) => a.indexOf(x) === i);
    return { type: 'choice', q: `Koľko je hodín? <b>${dig}</b>`, options: opts, answer: t,
      explain: m > 30 ? 'Po polhodine sa hovorí „menos“ od nasledujúcej hodiny.' : 'Es la una, inak Son las … · y cuarto, y media.', say: t };
  }
  function genOrder() {
    const v = Math.random() < 0.5 ? pick(REG)[0] : pick(Object.keys(IRR).filter(x => x !== 'ser' && x !== 'estar'));
    const p = pick(PRON.filter(x => !['usted', 'ustedes', 'vosotros'].includes(x[0])));
    const rest = IRR[v] ? IRR[v][2] : REG.find(r => r[0] === v)[2];
    const f = formsOf(v)[p[1]];
    const neg = Math.random() < 0.3;
    const time = ['trabajar', 'estudiar', 'comprar', 'tomar', 'cocinar', 'llegar', 'comer', 'ir', 'hacer', 'salir', 'venir', 'ver', 'escribir'].includes(v) ? pick(['', 'hoy']) : '';
    const s = `${cap(p[0])} ${neg ? 'no ' : ''}${f} ${rest}${time ? ' ' + time : ''}.`;
    return { type: 'order', q: 'Zoraď do správnej španielskej vety', words: s.split(' '),
      explain: neg ? 'Zápor: no tesne pred slovesom.' : 'Podmet – sloveso – zvyšok vety. Podmet sa často vynecháva.', say: s };
  }

  window.GEN = Object.assign(window.GEN || {}, {
    'es-hola': () => { const g = pick(GREET); return Math.random() < 0.6
      ? { type: 'choice', q: `Čo znamená <b>${g[0]}</b>?`, options: [g[1], ...others(GREET.map(x => x[1]), g[1])], answer: g[1], explain: `${g[0]} = ${g[1]}`, say: g[0] }
      : { type: 'choice', q: `Ako sa povie <b>${g[1]}</b>?`, options: [g[0], ...others(GREET.map(x => x[0]), g[0])], answer: g[0], explain: `${g[1]} = ${g[0]}`, say: g[0] }; },
    'es-num': genNum, 'es-art': genArt, 'es-voc': genVoc, 'es-ser': () => genConj(false), 'es-estar': genSerEstar,
    'es-reg': () => genConj(true), 'es-irr': () => genConj(false), 'es-time': genTime, 'es-ord': genOrder,
  });

  window.ES_LESSONS = [
    { id: 'es-hola', title: 'Pozdravy a prvé frázy', icon: '👋', items: [...greetMatch, ...greetChoice.slice(0, 10), ...greetInp],
      tip: 'Výslovnosť: h je nemé (hola = ola), j = ch, ll = j, ñ = ň, c pred e/i a z = anglické th (v Španielsku). Prízvuk na označenej samohláske.' },
    { id: 'es-num', title: 'Čísla 0 – 100', icon: '🔢', items: numStatic, tip: '16–29 jedným slovom (dieciséis, veintidós), od 31 s „y“: treinta y uno. 100 = cien.' },
    { id: 'es-art', title: 'Členy a rod (el / la)', icon: '🚹', items: artStatic,
      tip: 'Na -o väčšinou mužský (el), na -a ženský (la). -ción, -dad → la. Výnimky: el día, el problema, la mano. Množné: los / las.' },
    { id: 'es-ser', title: 'Zámená a sloveso ser', icon: '🙋', items: [...pronMatch, ...serStatic], tip: 'ser = byť: soy, eres, es, somos, sois, son. Zámeno (yo, tú…) sa často vynecháva.' },
    { id: 'es-estar', title: 'Ser vs. estar', icon: '⚖️', items: serEstar,
      tip: 'ser = kto/aký je (povolanie, pôvod, povaha, čas). estar = kde je a ako sa má (miesto, nálada, dočasný stav).' },
    { id: 'es-reg', title: 'Pravidelné slovesá -ar, -er, -ir', icon: '🔧', items: regStatic,
      tip: '-ar: o, as, a, amos, áis, an · -er: o, es, e, emos, éis, en · -ir: o, es, e, imos, ís, en.' },
    { id: 'es-irr', title: 'Nepravidelné: tener, ir, hacer…', icon: '🌀', items: irrStatic, tip: 'Najčastejšie slovesá sú nepravidelné – oplatí sa ich naučiť ako prvé. hay = je/sú (existuje).' },
    { id: 'es-voc', title: 'Slovná zásoba', icon: '📚', items: vocMatch },
    { id: 'es-q', title: 'Otázky', icon: '❓', items: questions, tip: 'Otázka sa píše ¿…? a opytovacie slová majú prízvuk: qué, dónde, cómo.' },
    { id: 'es-time', title: 'Dni, mesiace, hodiny', icon: '🕐', items: timeStatic, tip: 'Dni a mesiace sa píšu malým písmenom. ¿Qué hora es? – Son las tres y media.' },
    { id: 'es-ord', title: 'Prvé vety', icon: '💬', items: sentences },
  ];
  window.ES_TIME = timeEs; window.ES_NUM = numWord; // pre testy
})();
