// Generátory SQL úloh: šablóna + náhodné parametre. Správny výsledok vždy vypočíta databáza zo vzorového riešenia.
(function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const CATS = ['Hardware', 'Software', 'Služby'];
  const COUNTRIES = [['SK', 'Slovenska'], ['AT', 'Rakúska'], ['DE', 'Nemecka']];
  const DEPTS = ['Predaj', 'IT', 'Financie'];
  const CUST = [[1, 'Alfa s.r.o.'], [2, 'Beta GmbH'], [3, 'Gama a.s.'], [4, 'Delta AG'], [6, 'Zeta GmbH'], [7, 'Eta KG'], [8, 'Theta s.r.o.'], [9, 'Iota GmbH']];
  const STATUS = ['Doručená', 'Zrušená', 'Spracováva sa'];
  const MONTHS = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
  const VAL = 'SELECT order_id, SUM(quantity * unit_price) AS total FROM order_items GROUP BY order_id';
  const REV = 'oi.quantity * oi.unit_price';
  const T = (q, solution, o = {}) => ({ type: 'sql', q, solution, ordered: !!o.ordered, hint: o.hint, explain: o.explain });
  const pad = n => String(n).padStart(2, '0');

  const basics = [
    () => { const c = pick(CATS), p = pick([40, 50, 100, 120, 150, 300]);
      return T(`Vypíš produkty (<b>name, price</b>) z kategórie <b>${c}</b> s cenou <b>nad ${p}</b>.`, `SELECT name, price FROM products WHERE category = '${c}' AND price > ${p}`); },
    () => { const [c, n] = pick(COUNTRIES);
      return T(`Vypíš zákazníkov (<b>name, city</b>) zo ${n} (${c}), zoradených podľa názvu.`, `SELECT name, city FROM customers WHERE country = '${c}' ORDER BY name`, { ordered: true }); },
    () => { const n = rnd(2, 5), dir = pick([['DESC', 'najdrahších'], ['ASC', 'najlacnejších']]);
      return T(`Vypíš ${n} ${dir[1]} produktov (<b>name, price</b>), zoradených podľa ceny.`, `SELECT TOP ${n} name, price FROM products ORDER BY price ${dir[0]}`, { ordered: true, hint: `TOP ${n} … ORDER BY price ${dir[0]}` }); },
    () => { const st = pick(STATUS), m1 = rnd(1, 9), m2 = m1 + rnd(1, 3);
      return T(`Vypíš objednávky (<b>order_id, order_date</b>) so stavom <b>${st}</b> od ${m1}. do ${m2}. mesiaca 2024 vrátane.`,
        `SELECT order_id, order_date FROM orders WHERE status = '${st}' AND MONTH(order_date) BETWEEN ${m1} AND ${m2}`, { hint: 'MONTH(order_date) BETWEEN …' }); },
    () => { const s = pick(['a', 'e', 'o', 'Pro', 'ka']);
      return T(`Vypíš produkty (<b>name</b>), ktorých názov obsahuje „<b>${s}</b>“.`, `SELECT name FROM products WHERE name LIKE '%${s}%'`); },
  ];

  const joins = [
    () => { const [id, n] = pick(CUST);
      return T(`Vypíš objednávky zákazníka <b>${n}</b> (<b>order_id, order_date, status</b>) – zákazníka hľadaj podľa názvu, nie ID.`,
        `SELECT o.order_id, o.order_date, o.status FROM orders o JOIN customers c ON c.customer_id = o.customer_id WHERE c.name = '${n}'`); },
    () => { const [, n] = pick(CUST);
      return T(`Ktoré rôzne produkty (<b>name</b>) si kúpil zákazník <b>${n}</b>?`,
        `SELECT DISTINCT p.name FROM customers c JOIN orders o ON o.customer_id = c.customer_id JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id WHERE c.name = '${n}'`,
        { hint: 'customers → orders → order_items → products' }); },
    () => { const c = pick(CATS);
      return T(`Vypíš zákazníkov (<b>name</b>), ktorí si niekedy objednali niečo z kategórie <b>${c}</b> (každého raz).`,
        `SELECT DISTINCT c.name FROM customers c JOIN orders o ON o.customer_id = c.customer_id JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id WHERE p.category = '${c}'`); },
    () => { const d = pick(DEPTS);
      return T(`Vypíš zamestnancov oddelenia <b>${d}</b> a ich nadriadených (<b>zamestnanec, nadriadený</b>).`,
        `SELECT e.name, m.name FROM employees e JOIN employees m ON m.employee_id = e.manager_id WHERE e.department = '${d}'`, { hint: 'Self-join' }); },
    () => { const c = pick(CATS);
      return T(`Vypíš zákazníkov (<b>name</b>), ktorí si <b>nikdy</b> neobjednali nič z kategórie <b>${c}</b>.`,
        `SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id WHERE o.customer_id = c.customer_id AND p.category = '${c}')`,
        { hint: 'NOT EXISTS (…)' }); },
  ];

  const agg = [
    () => { const [c, n] = pick(COUNTRIES);
      return T(`Vypíš tržby podľa kategórie produktu (<b>category, tržby</b>) pre zákazníkov zo ${n} (${c}).`,
        `SELECT p.category, SUM(${REV}) FROM customers c JOIN orders o ON o.customer_id = c.customer_id JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id WHERE c.country = '${c}' GROUP BY p.category`); },
    () => { const k = rnd(1, 4);
      return T(`Vypíš zákazníkov (<b>name, počet objednávok</b>), ktorí majú <b>aspoň ${k + 1}</b> objednávky.`,
        `SELECT c.name, COUNT(*) FROM customers c JOIN orders o ON o.customer_id = c.customer_id GROUP BY c.customer_id, c.name HAVING COUNT(*) >= ${k + 1}`, { hint: 'HAVING COUNT(*) >= …' }); },
    () => { const f = pick([['MAX', 'najvyšší'], ['MIN', 'najnižší'], ['AVG', 'priemerný'], ['SUM', 'celkový']]);
      return T(`Vypíš ${f[1]} plat (<b>department, hodnota</b>) v každom oddelení.`, `SELECT department, ${f[0]}(salary) FROM employees GROUP BY department`); },
    () => { const q = rnd(1, 4);
      return T(`Vypíš tržby (<b>mesiac, tržby</b>) za ${q}. štvrťrok 2024 po mesiacoch (všetky stavy), zoradené podľa mesiaca.`,
        `SELECT MONTH(o.order_date) AS m, SUM(${REV}) FROM orders o JOIN order_items oi ON oi.order_id = o.order_id WHERE MONTH(o.order_date) BETWEEN ${q * 3 - 2} AND ${q * 3} GROUP BY MONTH(o.order_date) ORDER BY m`, { ordered: true }); },
    () => { const st = pick(STATUS);
      return T(`Koľko objednávok a za akú sumu (<b>počet, suma</b>) je v stave <b>${st}</b>?`,
        `SELECT COUNT(DISTINCT o.order_id), SUM(${REV}) FROM orders o JOIN order_items oi ON oi.order_id = o.order_id WHERE o.status = '${st}'`, { hint: 'COUNT(DISTINCT o.order_id) – po JOIN-e sú objednávky viackrát' }); },
    () => { const x = pick([1000, 2000, 3000, 5000]);
      return T(`Vypíš produkty (<b>name, tržby</b>) s celkovými tržbami nad <b>${x}</b>, zoradené od najväčších.`,
        `SELECT p.name, SUM(${REV}) AS r FROM products p JOIN order_items oi ON oi.product_id = p.product_id GROUP BY p.product_id, p.name HAVING SUM(${REV}) > ${x} ORDER BY r DESC`, { ordered: true }); },
  ];

  const win = [
    () => { const f = pick(['ROW_NUMBER', 'RANK', 'DENSE_RANK']), part = Math.random() < 0.6;
      return T(`Vypíš <b>name, department, salary</b> a <b>${f}</b> podľa platu zostupne ${part ? '<b>v rámci oddelenia</b>' : 'v celej firme'}${f === 'ROW_NUMBER' ? ' (pri zhode rozhoduje nižšie employee_id)' : ''}.`,
        `SELECT name, department, salary, ${f}() OVER (${part ? 'PARTITION BY department ' : ''}ORDER BY salary DESC${f === 'ROW_NUMBER' ? ', employee_id' : ''}) FROM employees`); },
    () => { const n = rnd(1, 3), dir = pick([['DESC', 'najdrahšie'], ['ASC', 'najlacnejšie']]);
      const what = n === 1 ? `<b>${dir[0] === 'DESC' ? 'najdrahší' : 'najlacnejší'}</b> produkt` : `<b>${n} ${dir[1]}</b> produkty`;
      return T(`Vypíš ${what} v každej kategórii (<b>category, name, price</b>).`,
        `WITH r AS (SELECT category, name, price, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price ${dir[0]}) AS rn FROM products) SELECT category, name, price FROM r WHERE rn <= ${n}`,
        { hint: 'ROW_NUMBER() v CTE, potom WHERE rn <= n' }); },
    () => { const [id, n] = pick(CUST);
      return T(`Pre zákazníka <b>${n}</b> (id ${id}) vypíš jeho objednávky (<b>order_id, order_date, hodnota, priebežný súčet</b>) zoradené podľa dátumu.`,
        `WITH t AS (SELECT o.order_id, o.order_date, v.total FROM orders o JOIN (${VAL}) v ON v.order_id = o.order_id WHERE o.customer_id = ${id}) SELECT order_id, order_date, total, SUM(total) OVER (ORDER BY order_date) FROM t ORDER BY order_date`,
        { ordered: true, hint: 'SUM(total) OVER (ORDER BY order_date)' }); },
    () => { const [id, n] = pick(CUST), lead = Math.random() < 0.5;
      return T(`Pre zákazníka <b>${n}</b> (id ${id}) vypíš <b>order_id, order_date</b>, dátum ${lead ? 'nasledujúcej' : 'predchádzajúcej'} objednávky a <b>počet dní</b> medzi nimi, zoradené podľa dátumu.`,
        lead ? `SELECT order_id, order_date, LEAD(order_date) OVER (ORDER BY order_date), DATEDIFF(day, order_date, LEAD(order_date) OVER (ORDER BY order_date)) FROM orders WHERE customer_id = ${id} ORDER BY order_date`
          : `SELECT order_id, order_date, LAG(order_date) OVER (ORDER BY order_date), DATEDIFF(day, LAG(order_date) OVER (ORDER BY order_date), order_date) FROM orders WHERE customer_id = ${id} ORDER BY order_date`,
        { ordered: true, hint: `${lead ? 'LEAD' : 'LAG'}(order_date) OVER (ORDER BY order_date) a DATEDIFF(day, od, do)` }); },
    () => { const k = rnd(2, 4), f = pick([['AVG', 'kĺzavý priemer'], ['SUM', 'kĺzavý súčet']]);
      return T(`Vypíš doručené objednávky (<b>order_id, order_date, hodnota, ${f[1]}</b>) zoradené podľa dátumu, kde ${f[1]} počíta aktuálnu a <b>${k - 1}</b> predchádzajúc${k - 1 === 1 ? 'u' : 'e'} objednávk${k - 1 === 1 ? 'u' : 'y'}.`,
        `WITH t AS (SELECT o.order_id, o.order_date, v.total FROM orders o JOIN (${VAL}) v ON v.order_id = o.order_id WHERE o.status = 'Doručená') SELECT order_id, order_date, total, ${f[0]}(total) OVER (ORDER BY order_date ROWS BETWEEN ${k - 1} PRECEDING AND CURRENT ROW) FROM t ORDER BY order_date`,
        { ordered: true, hint: `ROWS BETWEEN ${k - 1} PRECEDING AND CURRENT ROW` }); },
    () => { const k = rnd(2, 5);
      return T(`Rozdeľ zamestnancov do <b>${k}</b> skupín podľa platu zostupne (<b>name, salary, skupina</b>). Pri zhode rozhoduje nižšie employee_id.`,
        `SELECT name, salary, NTILE(${k}) OVER (ORDER BY salary DESC, employee_id) FROM employees`); },
    () => Math.random() < 0.5
      ? T('Vypíš <b>name, department, salary</b> a podiel platu na súčte platov <b>oddelenia</b> (0–1).', 'SELECT name, department, salary, salary / SUM(salary) OVER (PARTITION BY department) FROM employees')
      : T('Vypíš produkty (<b>category, name, tržby</b>) a ich podiel na tržbách <b>svojej kategórie</b> (0–1). Len predané produkty.',
        `SELECT p.category, p.name, SUM(${REV}), SUM(${REV}) / SUM(SUM(${REV})) OVER (PARTITION BY p.category) FROM order_items oi JOIN products p ON p.product_id = oi.product_id GROUP BY p.category, p.name`,
        { hint: 'SUM(SUM(x)) OVER (PARTITION BY category)' }),
    () => { const [c, n] = pick(COUNTRIES), first = Math.random() < 0.5;
      return T(`Vypíš <b>${first ? 'prvú' : 'poslednú'}</b> objednávku každého zákazníka zo ${n} (<b>name, order_id, order_date</b>).`,
        `WITH r AS (SELECT c.name, o.order_id, o.order_date, ROW_NUMBER() OVER (PARTITION BY c.customer_id ORDER BY o.order_date ${first ? 'ASC' : 'DESC'}) AS rn FROM customers c JOIN orders o ON o.customer_id = c.customer_id WHERE c.country = '${c}') SELECT name, order_id, order_date FROM r WHERE rn = 1`); },
    () => { const f = pick([['MAX', 'od najvyššieho platu oddelenia (MAX − salary)', 'MAX(salary) OVER (PARTITION BY department) - salary'], ['MIN', 'nad najnižším platom oddelenia (salary − MIN)', 'salary - MIN(salary) OVER (PARTITION BY department)']]);
      return T(`Vypíš <b>name, department, salary</b> a rozdiel ${f[1]}.`, `SELECT name, department, salary, ${f[2]} FROM employees`); },
    () => { const lag = rnd(1, 2);
      return T(`Tržby doručených objednávok po mesiacoch (<b>mesiac, tržby, tržby pred ${lag} mesiac${lag > 1 ? 'mi' : 'om'}</b>), zoradené podľa mesiaca. Chýbajúcu hodnotu nahraď <b>0</b>.`,
        `WITH m AS (SELECT MONTH(o.order_date) AS mesiac, SUM(${REV}) AS trzby FROM orders o JOIN order_items oi ON oi.order_id = o.order_id WHERE o.status = 'Doručená' GROUP BY MONTH(o.order_date)) SELECT mesiac, trzby, LAG(trzby, ${lag}, 0) OVER (ORDER BY mesiac) FROM m ORDER BY mesiac`,
        { ordered: true, hint: `LAG(trzby, ${lag}, 0)` }); },
  ];

  const PRODUCTS = ['Notebook Pro', 'Monitor 27', 'Klávesnica', 'Myš', 'Office licencia', 'Power BI Pro', 'Antivírus', 'Školenie SQL', 'Konzultácia', 'Dokovacia stanica'];
  const sub = [
    () => { const d = pick(DEPTS);
      return T(`Vypíš zamestnancov (<b>name, department, salary</b>), ktorí zarábajú viac ako je <b>priemerný plat oddelenia ${d}</b>.`,
        `SELECT name, department, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees WHERE department = '${d}')`, { hint: 'Skalárny poddotaz vo WHERE' }); },
    () => { const dir = pick([['>', 'drahšie'], ['<', 'lacnejšie']]);
      return T(`Vypíš produkty (<b>category, name, price</b>), ktoré sú ${dir[1]} ako priemer <b>ich kategórie</b>.`,
        `SELECT category, name, price FROM products p WHERE price ${dir[0]} (SELECT AVG(price) FROM products x WHERE x.category = p.category)`, { hint: 'Korelovaný poddotaz: … WHERE x.category = p.category' }); },
    () => { const x = pick([500, 1000, 1500, 2000]);
      return T(`Pomocou <b>CTE</b> spočítaj hodnotu objednávok a vypíš objednávky (<b>order_id, customer_id, hodnota</b>) s hodnotou <b>pod ${x}</b>.`,
        `WITH t AS (${VAL}) SELECT o.order_id, o.customer_id, t.total FROM orders o JOIN t ON t.order_id = o.order_id WHERE t.total < ${x}`); },
    () => { const pr = pick(PRODUCTS);
      return T(`Vypíš zákazníkov (<b>name</b>), ktorí si kúpili produkt <b>${pr}</b> – použi <b>IN</b> s poddotazom.`,
        `SELECT name FROM customers WHERE customer_id IN (SELECT o.customer_id FROM orders o JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id WHERE p.name = '${pr}')`); },
    () => T('Vypíš zákazníkov (<b>name, tržby</b>), ktorých celkové tržby sú <b>nad priemerom</b> tržieb zákazníkov (CTE).',
      `WITH c AS (SELECT o.customer_id, SUM(${REV}) AS r FROM orders o JOIN order_items oi ON oi.order_id = o.order_id GROUP BY o.customer_id) SELECT cu.name, c.r FROM c JOIN customers cu ON cu.customer_id = c.customer_id WHERE c.r > (SELECT AVG(r) FROM c)`,
      { hint: 'WITH c AS (tržby podľa zákazníka) … WHERE c.r > (SELECT AVG(r) FROM c)' }),
    () => { const st = pick(['Zrušená', 'Spracováva sa']);
      return T(`Vypíš zákazníkov (<b>name</b>), ktorí <b>nemajú</b> žiadnu objednávku v stave <b>${st}</b> (ale majú aspoň jednu objednávku).`,
        `SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = '${st}')`); },
  ];

  const misc = [
    () => { const a = pick([50, 100, 150]), b = pick([300, 500]);
      return T(`Vypíš produkty (<b>name, skupina</b>): cena pod ${a} = 'Lacné', pod ${b} = 'Stredné', inak 'Drahé'.`,
        `SELECT name, CASE WHEN price < ${a} THEN 'Lacné' WHEN price < ${b} THEN 'Stredné' ELSE 'Drahé' END FROM products`); },
    () => T('Pre každého zákazníka s objednávkou vypíš <b>name</b> a <b>počet dní</b> od registrácie (signup_date) po prvú objednávku.',
      'SELECT c.name, DATEDIFF(day, c.signup_date, MIN(o.order_date)) FROM customers c JOIN orders o ON o.customer_id = c.customer_id GROUP BY c.customer_id, c.name, c.signup_date',
      { hint: 'DATEDIFF(day, signup_date, MIN(order_date))' }),
    () => { const n = rnd(1, 6);
      return T(`Vypíš objednávky (<b>order_id, order_date, termín splatnosti</b>), kde splatnosť = dátum objednávky + <b>${n * 7} dní</b>, len za ${MONTHS[n - 1]} až ${MONTHS[n + 1]} 2024.`,
        `SELECT order_id, order_date, DATEADD(day, ${n * 7}, order_date) FROM orders WHERE order_date >= '2024-${pad(n)}-01' AND order_date < '2024-${pad(n + 3)}-01'`, { hint: `DATEADD(day, ${n * 7}, order_date)` }); },
    () => T("Vypíš oddelenia (<b>department, vysoký, nízky</b>) – počet platov ≥ 3000 a < 3000 (podmienená agregácia).",
      'SELECT department, SUM(CASE WHEN salary >= 3000 THEN 1 ELSE 0 END), SUM(CASE WHEN salary < 3000 THEN 1 ELSE 0 END) FROM employees GROUP BY department'),
    () => { const n = rnd(2, 4);
      return T(`Vypíš <b>name</b> zákazníka a prvé <b>${n}</b> znaky jeho názvu (LEFT), mesto alebo 'N/A' ak chýba (ISNULL).`,
        `SELECT name, LEFT(name, ${n}), ISNULL(city, 'N/A') FROM customers`); },
  ];

  // Úloha s prázdnym výsledkom nič nenaučí – vygeneruj inú.
  const nonEmpty = t => {
    const db = window.SqlEngine && SqlEngine.peek();
    if (!db) return true;
    try { return SqlEngine.run(db, t.solution).values.length > 0; } catch (e) { return false; }
  };
  const mk = list => () => { let t; for (let i = 0; i < 12; i++) { t = pick(list)(); if (nonEmpty(t)) break; } return t; };
  window.GEN = Object.assign(window.GEN || {}, {
    'sql-basics': mk(basics), 'sql-joins': mk(joins), 'sql-agg': mk(agg),
    'sql-sub': mk(sub), 'sql-win': mk(win.slice(0, 7)), 'sql-win2': mk(win), 'sql-misc': mk(misc),
  });
  window.SQL_GEN_ALL = [...basics, ...joins, ...agg, ...sub, ...win, ...misc];
})();
