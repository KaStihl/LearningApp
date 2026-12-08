// Obsah: T-SQL, stredne pokročilý. Úlohy typu 'sql' sa spúšťajú nad reálnou DB (SQLite v prehliadači).
(function () {
  const SCHEMA = `
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT, city TEXT, country TEXT, signup_date TEXT);
CREATE TABLE products (product_id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, status TEXT);
CREATE TABLE order_items (order_id INTEGER, product_id INTEGER, quantity INTEGER, unit_price REAL);
CREATE TABLE employees (employee_id INTEGER PRIMARY KEY, name TEXT, department TEXT, manager_id INTEGER, salary REAL, hire_date TEXT);

INSERT INTO customers VALUES
 (1,'Alfa s.r.o.','Bratislava','SK','2023-01-15'),
 (2,'Beta GmbH','Wien','AT','2023-02-20'),
 (3,'Gama a.s.','Košice','SK','2023-03-05'),
 (4,'Delta AG','München','DE','2023-04-11'),
 (5,'Epsilon s.r.o.',NULL,'SK','2023-06-30'),
 (6,'Zeta GmbH','Graz','AT','2023-08-02'),
 (7,'Eta KG','Berlin','DE','2024-01-09'),
 (8,'Theta s.r.o.','Žilina','SK','2024-02-14'),
 (9,'Iota GmbH','Wien','AT','2024-05-21'),
 (10,'Kappa AG','Hamburg','DE','2024-07-01');

INSERT INTO products VALUES
 (1,'Notebook Pro','Hardware',1200),(2,'Monitor 27','Hardware',300),(3,'Klávesnica','Hardware',50),
 (4,'Myš','Hardware',25),(5,'Office licencia','Software',150),(6,'Power BI Pro','Software',120),
 (7,'Antivírus','Software',40),(8,'Školenie SQL','Služby',500),(9,'Konzultácia','Služby',90),
 (10,'Dokovacia stanica','Hardware',180),
 (11,'Tablet','Hardware',450),(12,'Cloud záloha','Software',60);

INSERT INTO orders VALUES
 (1,1,'2024-01-10','Doručená'),(2,2,'2024-01-15','Doručená'),(3,1,'2024-02-03','Doručená'),
 (4,3,'2024-02-18','Doručená'),(5,4,'2024-03-01','Zrušená'),(6,2,'2024-03-12','Doručená'),
 (7,6,'2024-03-25','Doručená'),(8,7,'2024-04-02','Doručená'),(9,1,'2024-04-20','Doručená'),
 (10,3,'2024-05-05','Doručená'),(11,4,'2024-05-17','Doručená'),(12,8,'2024-06-01','Doručená'),
 (13,2,'2024-06-15','Zrušená'),(14,6,'2024-07-04','Doručená'),(15,7,'2024-07-22','Doručená'),
 (16,1,'2024-08-09','Doručená'),(17,9,'2024-08-30','Doručená'),(18,3,'2024-09-14','Doručená'),
 (19,4,'2024-10-01','Spracováva sa'),(20,8,'2024-10-19','Doručená'),(21,2,'2024-11-05','Doručená'),
 (22,9,'2024-11-23','Spracováva sa'),(23,1,'2024-12-02','Spracováva sa'),(24,6,'2024-12-15','Doručená');

INSERT INTO order_items VALUES
 (1,1,2,1200),(1,4,2,25),(2,5,10,150),(2,7,10,40),(3,2,3,300),(3,3,3,50),
 (4,8,1,500),(4,9,4,90),(5,1,1,1200),(6,6,5,120),(6,9,2,90),(7,2,2,300),
 (7,10,2,180),(8,1,3,1150),(8,2,3,290),(9,6,8,120),(10,3,10,50),(10,4,10,25),
 (11,8,2,500),(12,1,1,1200),(12,5,1,150),(13,7,20,40),(14,9,6,90),(15,10,4,180),
 (15,4,4,25),(16,1,1,1200),(16,8,1,500),(17,5,3,150),(17,6,3,120),(18,2,1,300),
 (19,1,5,1100),(20,9,3,90),(21,6,10,115),(21,8,1,500),(22,2,4,300),(23,3,6,50),(24,7,15,40);

INSERT INTO employees VALUES
 (1,'Jana Nováková','Vedenie',NULL,5000,'2018-03-01'),
 (2,'Peter Horváth','Predaj',1,3200,'2019-05-15'),
 (3,'Lucia Kováčová','Predaj',2,2400,'2021-02-01'),
 (4,'Martin Varga','Predaj',2,2600,'2020-09-10'),
 (5,'Eva Tóthová','IT',1,3800,'2019-01-20'),
 (6,'Tomáš Baláž','IT',5,3000,'2022-04-04'),
 (7,'Zuzana Molnárová','IT',5,3000,'2023-06-12'),
 (8,'Michal Szabó','Financie',1,3500,'2020-11-30'),
 (9,'Katarína Kollárová','Financie',8,2300,'2024-01-08'),
 (10,'Ján Lukáč','Predaj',2,2400,'2024-03-18');
`;

  const TABLES = {
    customers: 'customer_id, name, city, country, signup_date',
    products: 'product_id, name, category, price',
    orders: 'order_id, customer_id, order_date, status',
    order_items: 'order_id, product_id, quantity, unit_price',
    employees: 'employee_id, name, department, manager_id, salary, hire_date',
  };

  let n = 0;
  const sql = (q, solution, opts = {}) => ({ id: 'sql-q-' + (opts.key || n++), type: 'sql', q, solution, ordered: !!opts.ordered, hint: opts.hint, explain: opts.explain });

  const basics = [
    sql('Vypíš <b>name</b> a <b>price</b> všetkých produktov z kategórie <b>Hardware</b>.',
      "SELECT name, price FROM products WHERE category = 'Hardware'", { key: 'b1' }),
    sql('Vypíš 3 najdrahšie produkty (<b>name, price</b>), od najdrahšieho.',
      'SELECT TOP 3 name, price FROM products ORDER BY price DESC', { key: 'b2', ordered: true, hint: 'TOP 3 … ORDER BY … DESC' }),
    sql('Vypíš zákazníkov (<b>name</b>), ktorí nemajú vyplnené mesto.',
      'SELECT name FROM customers WHERE city IS NULL', { key: 'b3', hint: 'NULL sa neporovnáva cez =, ale IS NULL' }),
    sql('Vypíš zákazníkov (<b>name, country</b>) z Rakúska (AT) alebo Nemecka (DE).',
      "SELECT name, country FROM customers WHERE country IN ('AT','DE')", { key: 'b4', hint: 'IN (…)' }),
    sql('Vypíš produkty (<b>name, price</b>) s cenou od 100 do 500 vrátane.',
      'SELECT name, price FROM products WHERE price BETWEEN 100 AND 500', { key: 'b5' }),
    sql('Vypíš objednávky (<b>order_id, order_date</b>) z roku 2024, mesiac jún až august, zoradené podľa dátumu.',
      "SELECT order_id, order_date FROM orders WHERE order_date >= '2024-06-01' AND order_date < '2024-09-01' ORDER BY order_date",
      { key: 'b6', ordered: true, hint: "Dátumy sú text 'YYYY-MM-DD', dajú sa porovnávať." }),
    sql('Vypíš zákazníkov (<b>name</b>), ktorých názov končí na <b>GmbH</b>.',
      "SELECT name FROM customers WHERE name LIKE '%GmbH'", { key: 'b7' }),
    sql('Vypíš zoznam rôznych krajín (<b>country</b>) zákazníkov.',
      'SELECT DISTINCT country FROM customers', { key: 'b8' }),
  ];

  const joins = [
    sql('Vypíš <b>order_id</b>, <b>order_date</b> a <b>meno zákazníka</b> pre všetky objednávky.',
      'SELECT o.order_id, o.order_date, c.name FROM orders o JOIN customers c ON c.customer_id = o.customer_id', { key: 'j1' }),
    sql('Vypíš všetkých zákazníkov (<b>name</b>) a počet ich objednávok – aj tých s 0 objednávkami.',
      'SELECT c.name, COUNT(o.order_id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.customer_id GROUP BY c.customer_id, c.name',
      { key: 'j2', hint: 'LEFT JOIN a COUNT(o.order_id), nie COUNT(*)' }),
    sql('Vypíš zákazníkov (<b>name</b>), ktorí <b>nemajú žiadnu</b> objednávku.',
      'SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.customer_id WHERE o.order_id IS NULL',
      { key: 'j3', hint: 'LEFT JOIN … WHERE o.order_id IS NULL, alebo NOT EXISTS' }),
    sql('Vypíš meno zamestnanca a meno jeho nadriadeného (<b>employee, manager</b>). Riaditeľa bez nadriadeného vynechaj.',
      'SELECT e.name, m.name FROM employees e JOIN employees m ON m.employee_id = e.manager_id', { key: 'j4', hint: 'Self-join: employees e JOIN employees m' }),
    sql('Vypíš produkty (<b>name</b>), ktoré sa ešte nikdy nepredali.',
      'SELECT p.name FROM products p WHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id)', { key: 'j5' }),
    sql('Pre každú položku objednávky vypíš <b>order_id</b>, <b>názov produktu</b>, <b>quantity</b> a hodnotu položky (<b>quantity * unit_price</b>).',
      'SELECT oi.order_id, p.name, oi.quantity, oi.quantity * oi.unit_price FROM order_items oi JOIN products p ON p.product_id = oi.product_id', { key: 'j6' }),
  ];

  const agg = [
    sql('Vypíš počet zákazníkov podľa krajiny (<b>country, počet</b>).',
      'SELECT country, COUNT(*) FROM customers GROUP BY country', { key: 'a1' }),
    sql('Vypíš priemerný plat (<b>department, avg</b>) podľa oddelenia.',
      'SELECT department, AVG(salary) FROM employees GROUP BY department', { key: 'a2' }),
    sql('Vypíš oddelenia, ktoré majú <b>viac ako 2</b> zamestnancov (<b>department, počet</b>).',
      'SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) > 2', { key: 'a3', hint: 'Filter po agregácii → HAVING' }),
    sql('Vypíš celkové tržby (<b>SUM(quantity*unit_price)</b>) za každý produkt (<b>name, tržby</b>), zoradené od najväčších.',
      'SELECT p.name, SUM(oi.quantity * oi.unit_price) AS revenue FROM order_items oi JOIN products p ON p.product_id = oi.product_id GROUP BY p.product_id, p.name ORDER BY revenue DESC',
      { key: 'a4', ordered: true }),
    sql('Vypíš tržby podľa mesiaca roku 2024 (<b>mesiac ako číslo, tržby</b>) – len doručené objednávky, zoradené podľa mesiaca.',
      "SELECT MONTH(o.order_date) AS m, SUM(oi.quantity * oi.unit_price) FROM orders o JOIN order_items oi ON oi.order_id = o.order_id WHERE o.status = 'Doručená' GROUP BY MONTH(o.order_date) ORDER BY m",
      { key: 'a5', ordered: true, hint: 'MONTH(order_date), filter status = \'Doručená\'' }),
    sql('Koľko <b>rôznych</b> zákazníkov si niečo objednalo? (jedno číslo)',
      'SELECT COUNT(DISTINCT customer_id) FROM orders', { key: 'a6' }),
    sql('Vypíš zákazníkov (<b>name, tržby</b>), ktorých celkové tržby (zo všetkých objednávok) presahujú <b>3000</b>.',
      'SELECT c.name, SUM(oi.quantity * oi.unit_price) FROM customers c JOIN orders o ON o.customer_id = c.customer_id JOIN order_items oi ON oi.order_id = o.order_id GROUP BY c.customer_id, c.name HAVING SUM(oi.quantity * oi.unit_price) > 3000',
      { key: 'a7' }),
  ];

  const sub = [
    sql('Vypíš zamestnancov (<b>name, salary</b>), ktorí zarábajú viac ako je priemerný plat firmy.',
      'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees)', { key: 's1' }),
    sql('Vypíš zamestnancov (<b>name, department, salary</b>), ktorí zarábajú viac ako priemer <b>ich oddelenia</b>.',
      'SELECT e.name, e.department, e.salary FROM employees e WHERE e.salary > (SELECT AVG(salary) FROM employees x WHERE x.department = e.department)',
      { key: 's2', hint: 'Korelovaný poddotaz alebo CTE s priemerom oddelení' }),
    sql('Pomocou <b>CTE</b> spočítaj hodnotu každej objednávky a vypíš objednávky (<b>order_id, hodnota</b>) s hodnotou nad 1000.',
      'WITH t AS (SELECT order_id, SUM(quantity * unit_price) AS total FROM order_items GROUP BY order_id) SELECT order_id, total FROM t WHERE total > 1000',
      { key: 's3', hint: 'WITH t AS (SELECT …) SELECT … FROM t' }),
    sql('Vypíš zákazníkov (<b>name</b>), ktorí majú aspoň jednu <b>zrušenú</b> objednávku.',
      "SELECT name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = 'Zrušená')", { key: 's4' }),
    sql('Vypíš priemernú hodnotu objednávky (jedno číslo). Hodnota objednávky = súčet jej položiek.',
      'WITH t AS (SELECT order_id, SUM(quantity * unit_price) AS total FROM order_items GROUP BY order_id) SELECT AVG(total) FROM t', { key: 's5' }),
  ];

  const win = [
    sql('Vypíš zamestnancov (<b>name, department, salary, poradie</b>), kde poradie = <b>ROW_NUMBER</b> podľa platu zostupne v rámci oddelenia (pri rovnakom plate rozhoduje nižšie employee_id).',
      'SELECT name, department, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC, employee_id) FROM employees',
      { key: 'w1', hint: 'ROW_NUMBER() OVER (PARTITION BY … ORDER BY …)', explain: 'Pri rovnakom plate rozhoduje ďalší stĺpec v ORDER BY (tu employee_id).' }),
    sql('Pre každé oddelenie vypíš najlepšie plateného zamestnanca (<b>department, name, salary</b>). Pri zhode vypíš všetkých.',
      'WITH r AS (SELECT department, name, salary, RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rk FROM employees) SELECT department, name, salary FROM r WHERE rk = 1',
      { key: 'w2', hint: 'RANK() v CTE, potom WHERE rk = 1' }),
    sql('Vypíš doručené objednávky (<b>order_id, order_date, hodnota, kumulatívny súčet</b>) zoradené podľa dátumu, s priebežným súčtom tržieb.',
      "WITH t AS (SELECT o.order_id, o.order_date, SUM(oi.quantity * oi.unit_price) AS total FROM orders o JOIN order_items oi ON oi.order_id = o.order_id WHERE o.status = 'Doručená' GROUP BY o.order_id, o.order_date) SELECT order_id, order_date, total, SUM(total) OVER (ORDER BY order_date) FROM t ORDER BY order_date",
      { key: 'w3', ordered: true, hint: 'SUM(total) OVER (ORDER BY order_date)' }),
    sql('Pre každú objednávku zákazníka 1 vypíš <b>order_id, order_date</b> a dátum jeho <b>predchádzajúcej</b> objednávky (LAG).',
      'SELECT order_id, order_date, LAG(order_date) OVER (ORDER BY order_date) FROM orders WHERE customer_id = 1 ORDER BY order_date',
      { key: 'w4', ordered: true }),
    sql('Vypíš zamestnancov (<b>name, salary, podiel</b>), kde podiel = plat / súčet platov oddelenia (ako desatinné číslo).',
      'SELECT name, salary, salary / SUM(salary) OVER (PARTITION BY department) FROM employees', { key: 'w5', hint: 'SUM(salary) OVER (PARTITION BY department)' }),
    sql('Vypíš produkty (<b>name, price, DENSE_RANK</b>) zoradené podľa ceny zostupne.',
      'SELECT name, price, DENSE_RANK() OVER (ORDER BY price DESC) AS dr FROM products ORDER BY dr, name', { key: 'w6', ordered: false }),
  ];

  const VAL = 'SELECT order_id, SUM(quantity * unit_price) AS total FROM order_items GROUP BY order_id';
  const win2 = [
    sql('Rozdeľ produkty podľa ceny (zostupne) do <b>4 skupín</b> pomocou NTILE (<b>name, price, skupina</b>).',
      'SELECT name, price, NTILE(4) OVER (ORDER BY price DESC) FROM products', { key: 'x1', hint: 'NTILE(4) OVER (ORDER BY price DESC)' }),
    sql('Pre objednávky zákazníka 2 vypíš <b>order_id, order_date</b> a dátum jeho <b>nasledujúcej</b> objednávky (LEAD), zoradené podľa dátumu.',
      'SELECT order_id, order_date, LEAD(order_date) OVER (ORDER BY order_date) FROM orders WHERE customer_id = 2 ORDER BY order_date', { key: 'x2', ordered: true }),
    sql('Pre každú objednávku vypíš <b>customer_id, order_id, order_date</b> a <b>počet dní</b> od predchádzajúcej objednávky toho istého zákazníka. Prvá objednávka zákazníka má NULL.',
      'SELECT customer_id, order_id, order_date, DATEDIFF(day, LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date), order_date) FROM orders',
      { key: 'x3', hint: 'DATEDIFF(day, LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date), order_date)' }),
    sql('Vypíš doručené objednávky (<b>order_id, order_date, hodnota, kĺzavý priemer</b>) zoradené podľa dátumu. Kĺzavý priemer = priemer hodnoty aktuálnej a <b>2 predchádzajúcich</b> objednávok.',
      `WITH t AS (SELECT o.order_id, o.order_date, v.total FROM orders o JOIN (${VAL}) v ON v.order_id = o.order_id WHERE o.status = 'Doručená') SELECT order_id, order_date, total, AVG(total) OVER (ORDER BY order_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) FROM t ORDER BY order_date`,
      { key: 'x4', ordered: true, hint: 'AVG(…) OVER (ORDER BY … ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)' }),
    sql('Pre každého zákazníka vypíš <b>customer_id, order_id, order_date, hodnota</b> objednávky a <b>priebežný súčet</b> jeho objednávok v čase (všetky stavy).',
      `WITH t AS (SELECT o.customer_id, o.order_id, o.order_date, v.total FROM orders o JOIN (${VAL}) v ON v.order_id = o.order_id) SELECT customer_id, order_id, order_date, total, SUM(total) OVER (PARTITION BY customer_id ORDER BY order_date) FROM t`,
      { key: 'x5', hint: 'SUM(total) OVER (PARTITION BY customer_id ORDER BY order_date)' }),
    sql('Pre každého zamestnanca vypíš <b>name, department, salary</b> a meno <b>najlepšie plateného</b> v jeho oddelení (FIRST_VALUE).',
      'SELECT name, department, salary, FIRST_VALUE(name) OVER (PARTITION BY department ORDER BY salary DESC) FROM employees', { key: 'x6' }),
    sql('Pre každého zamestnanca vypíš <b>name, department, salary</b> a <b>najnižší plat</b> v oddelení pomocou <b>LAST_VALUE</b> s ORDER BY salary DESC. Pozor na rámec okna!',
      'SELECT name, department, salary, LAST_VALUE(salary) OVER (PARTITION BY department ORDER BY salary DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) FROM employees',
      { key: 'x7', hint: 'Predvolený rámec končí na CURRENT ROW – treba ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING',
        explain: 'S ORDER BY je predvolený rámec RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, takže LAST_VALUE by vrátil aktuálny riadok.' }),
    sql('Vypíš <b>name, department, salary</b> a rozdiel platu oproti <b>priemeru oddelenia</b> (salary − priemer).',
      'SELECT name, department, salary, salary - AVG(salary) OVER (PARTITION BY department) FROM employees', { key: 'x8' }),
    sql('Vypíš <b>2 najdrahšie</b> produkty v každej kategórii (<b>category, name, price</b>).',
      'WITH r AS (SELECT category, name, price, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn FROM products) SELECT category, name, price FROM r WHERE rn <= 2',
      { key: 'x9', hint: 'Window funkciu nemožno dať do WHERE → CTE a potom WHERE rn <= 2' }),
    sql('Vypíš <b>poslednú objednávku</b> každého zákazníka (<b>customer_id, order_id, order_date</b>).',
      'WITH r AS (SELECT customer_id, order_id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn FROM orders) SELECT customer_id, order_id, order_date FROM r WHERE rn = 1',
      { key: 'x10', hint: 'ROW_NUMBER() … ORDER BY order_date DESC, potom rn = 1' }),
    sql('Vypíš tržby doručených objednávok po mesiacoch (<b>mesiac, tržby, rozdiel oproti predchádzajúcemu mesiacu</b>), zoradené podľa mesiaca. Prvý mesiac má rozdiel NULL.',
      "WITH m AS (SELECT MONTH(o.order_date) AS mesiac, SUM(oi.quantity * oi.unit_price) AS trzby FROM orders o JOIN order_items oi ON oi.order_id = o.order_id WHERE o.status = 'Doručená' GROUP BY MONTH(o.order_date)) SELECT mesiac, trzby, trzby - LAG(trzby) OVER (ORDER BY mesiac) FROM m ORDER BY mesiac",
      { key: 'x11', ordered: true, hint: 'CTE s mesačnými tržbami, potom trzby - LAG(trzby) OVER (ORDER BY mesiac)' }),
    sql('Vypíš podiel každej kategórie na celkových tržbách (<b>category, tržby, podiel</b> ako číslo 0–1).',
      'SELECT p.category, SUM(oi.quantity * oi.unit_price), SUM(oi.quantity * oi.unit_price) / SUM(SUM(oi.quantity * oi.unit_price)) OVER () FROM order_items oi JOIN products p ON p.product_id = oi.product_id GROUP BY p.category',
      { key: 'x12', hint: 'SUM(SUM(x)) OVER () – window funkcia nad agregáciou' }),
    sql('Pareto: vypíš produkty podľa tržieb zostupne (<b>name, tržby, kumulatívny podiel</b> na celkových tržbách). Len predané produkty.',
      'WITH t AS (SELECT p.name, SUM(oi.quantity * oi.unit_price) AS r FROM order_items oi JOIN products p ON p.product_id = oi.product_id GROUP BY p.name) SELECT name, r, SUM(r) OVER (ORDER BY r DESC ROWS UNBOUNDED PRECEDING) / SUM(r) OVER () FROM t ORDER BY r DESC',
      { key: 'x13', ordered: true }),
    sql('Pre každú objednávku vypíš <b>order_id, customer_id</b> a <b>celkový počet objednávok</b> daného zákazníka (bez GROUP BY).',
      'SELECT order_id, customer_id, COUNT(*) OVER (PARTITION BY customer_id) FROM orders', { key: 'x14', hint: 'COUNT(*) OVER (PARTITION BY …)' }),
    sql('Nájdi prípady, keď medzi dvoma po sebe idúcimi objednávkami zákazníka uplynulo <b>viac ako 90 dní</b> (<b>customer_id, predchádzajúci dátum, order_date, dni</b>).',
      'WITH t AS (SELECT customer_id, order_date, LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date) AS prev FROM orders) SELECT customer_id, prev, order_date, DATEDIFF(day, prev, order_date) FROM t WHERE DATEDIFF(day, prev, order_date) > 90',
      { key: 'x15' }),
    sql('Vypíš zamestnancov (<b>name, salary, CUME_DIST</b>) podľa platu vzostupne – aký podiel zamestnancov má plat menší alebo rovný.',
      'SELECT name, salary, CUME_DIST() OVER (ORDER BY salary) FROM employees', { key: 'x16' }),
  ];
  const winTheory = [
    { id: 'sql-c-wt1', type: 'choice', q: 'Aký je <b>predvolený rámec</b> okna, ak má OVER klauzulu ORDER BY?', options: ['RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW', 'ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING', 'Celá partícia'], answer: 'RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW', explain: 'Preto SUM() OVER (ORDER BY …) dáva priebežný súčet a LAST_VALUE „nefunguje“.' },
    { id: 'sql-c-wt2', type: 'choice', q: 'Môžeš napísať <code>WHERE ROW_NUMBER() OVER (…) = 1</code>?', options: ['Nie, treba CTE alebo poddotaz', 'Áno', 'Len v SQL Server 2022'], answer: 'Nie, treba CTE alebo poddotaz', explain: 'Window funkcie sa vyhodnocujú v SELECT, teda až po WHERE. (QUALIFY existuje v Snowflake/Databricks, nie v T-SQL.)' },
    { id: 'sql-c-wt3', type: 'choice', q: 'Rozdiel <b>ROWS</b> vs <b>RANGE</b> pri priebežnom súčte, ak sú v ORDER BY duplicitné hodnoty:', options: ['RANGE spočíta rovnaké hodnoty naraz', 'ROWS spočíta rovnaké hodnoty naraz', 'Žiadny'], answer: 'RANGE spočíta rovnaké hodnoty naraz', explain: 'RANGE berie „peers“ (rovnaké hodnoty ORDER BY) ako jeden krok. ROWS ide riadok po riadku.' },
    { id: 'sql-c-wt4', type: 'choice', q: '<code>NTILE(4)</code> nad 10 riadkami vytvorí skupiny veľkosti:', options: ['3, 3, 2, 2', '2, 2, 3, 3', '3, 3, 3, 1', '2, 2, 2, 4'], answer: '3, 3, 2, 2', explain: 'Väčšie skupiny sú na začiatku.' },
    { id: 'sql-c-wt5', type: 'choice', q: 'Čo vráti <code>SUM(salary) OVER ()</code>?', options: ['Súčet všetkých platov v každom riadku', 'Priebežný súčet', 'Chybu'], answer: 'Súčet všetkých platov v každom riadku', explain: 'Prázdne OVER () = celá množina výsledkov ako jedno okno.' },
    { id: 'sql-c-wt6', type: 'choice', q: 'Čo robí tretí parameter v <code>LAG(sales, 1, 0)</code>?', options: ['Predvolená hodnota namiesto NULL', 'Posun o 0 riadkov', 'Počet riadkov dopredu'], answer: 'Predvolená hodnota namiesto NULL', explain: 'Prvý riadok tak dostane 0 namiesto NULL.' },
    { id: 'sql-c-wt7', type: 'choice', q: 'Ktorá funkcia dá pri platoch 100, 90, 90, 80 výsledok <b>1, 2, 3, 4</b>?', options: ['ROW_NUMBER', 'RANK', 'DENSE_RANK', 'NTILE'], answer: 'ROW_NUMBER', explain: 'ROW_NUMBER čísluje vždy jedinečne. Pri zhode je poradie nedeterministické, ak nepridáš ďalší stĺpec do ORDER BY.' },
    { id: 'sql-c-wt8', type: 'choice', q: 'Kĺzavý priemer za posledných 7 riadkov vrátane aktuálneho:', options: ['ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', 'ROWS BETWEEN 7 PRECEDING AND CURRENT ROW', 'RANGE 7 PRECEDING'], answer: 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', explain: '6 predchádzajúcich + aktuálny = 7.' },
    { id: 'sql-o-w1', type: 'order', code: true, q: 'Poskladaj kĺzavý súčet za 3 riadky:', words: ['SUM(amount)', 'OVER', '(ORDER BY', 'order_date', 'ROWS BETWEEN', '2 PRECEDING', 'AND', 'CURRENT ROW)'] },
    { id: 'sql-o-w2', type: 'order', code: true, q: 'Poskladaj top-1 na skupinu:', words: ['WITH r AS', '(SELECT *, ROW_NUMBER() OVER', '(PARTITION BY category', 'ORDER BY price DESC) AS rn', 'FROM products)', 'SELECT * FROM r', 'WHERE rn = 1'] },
    { id: 'sql-i-w1', type: 'input', code: true, q: 'Doplň funkciu pre nasledujúci riadok: <code>___(order_date) OVER (ORDER BY order_date)</code>', answer: ['LEAD'], explain: '' },
    { id: 'sql-i-w2', type: 'input', code: true, q: 'Doplň: <code>SUM(x) OVER (ORDER BY d ROWS BETWEEN ___ PRECEDING AND CURRENT ROW)</code> – od začiatku', answer: ['UNBOUNDED'], explain: '' },
  ];

  const misc = [
    sql("Vypíš produkty (<b>name, price, cenová skupina</b>): pod 100 = 'Lacné', 100–499 = 'Stredné', inak 'Drahé'.",
      "SELECT name, price, CASE WHEN price < 100 THEN 'Lacné' WHEN price < 500 THEN 'Stredné' ELSE 'Drahé' END FROM products", { key: 'm1' }),
    sql("Vypíš zákazníkov (<b>name, city</b>), kde chýbajúce mesto nahradíš textom <b>'Neznáme'</b>.",
      "SELECT name, ISNULL(city, 'Neznáme') FROM customers", { key: 'm2', hint: 'ISNULL(stĺpec, náhrada) alebo COALESCE' }),
    sql('Vypíš počet zákazníkov podľa roku registrácie (<b>rok, počet</b>).',
      'SELECT YEAR(signup_date), COUNT(*) FROM customers GROUP BY YEAR(signup_date)', { key: 'm3' }),
    sql('Vypíš pre každé oddelenie počet zamestnancov s platom ≥ 3000 a počet s platom pod 3000 (<b>department, vysoký, nízky</b>) — v jednom riadku na oddelenie.',
      'SELECT department, SUM(CASE WHEN salary >= 3000 THEN 1 ELSE 0 END), SUM(CASE WHEN salary < 3000 THEN 1 ELSE 0 END) FROM employees GROUP BY department',
      { key: 'm4', hint: 'Podmienená agregácia: SUM(CASE WHEN … THEN 1 ELSE 0 END)' }),
    sql('Vypíš mená produktov a dĺžku ich názvu (<b>name, LEN</b>), len tie s názvom dlhším ako 10 znakov.',
      'SELECT name, LEN(name) FROM products WHERE LEN(name) > 10', { key: 'm5' }),
  ];

  const choice = (key, q, options, answer, explain) => ({ id: 'sql-c-' + key, type: 'choice', q, options, answer, explain });
  const theory = [
    choice('t1', 'V akom <b>logickom poradí</b> SQL Server vyhodnocuje klauzuly? Čo sa vyhodnotí skôr?', ['WHERE', 'SELECT'], 'WHERE',
      'Poradie: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Preto alias zo SELECT nejde použiť vo WHERE.'),
    choice('t2', 'Môžeš použiť alias stĺpca zo SELECT v klauzule <b>ORDER BY</b>?', ['Áno', 'Nie'], 'Áno', 'ORDER BY sa vyhodnocuje až po SELECT.'),
    choice('t3', 'Čo vráti <code>SELECT COUNT(city) FROM customers</code>, ak má 1 z 10 zákazníkov city = NULL?', ['10', '9', 'NULL'], '9',
      'COUNT(stĺpec) ignoruje NULL hodnoty, COUNT(*) počíta riadky.'),
    choice('t4', 'Aký je rozdiel medzi <b>RANK</b> a <b>DENSE_RANK</b> pri hodnotách 100, 90, 90, 80?', ['1,2,2,4 vs 1,2,2,3', '1,2,3,4 vs 1,2,2,3', '1,2,2,3 vs 1,2,2,4'], '1,2,2,4 vs 1,2,2,3',
      'RANK vynechá poradie po zhode, DENSE_RANK nie. ROW_NUMBER by dal 1,2,3,4.'),
    choice('t5', 'Výsledok <code>WHERE city = NULL</code> je:', ['riadky s city NULL', 'žiadne riadky', 'chyba'], 'žiadne riadky',
      'Porovnanie s NULL dáva UNKNOWN. Treba IS NULL.'),
    choice('t6', 'Kde patrí podmienka <code>SUM(sales) > 1000</code>?', ['WHERE', 'HAVING', 'ON'], 'HAVING', 'Podmienky na agregáty → HAVING.'),
    choice('t7', 'Čo je výsledok <code>SELECT 7 / 2</code> v T-SQL?', ['3.5', '3', '4'], '3', 'Celočíselné delenie. Pre 3.5 použi 7 / 2.0 alebo CAST.'),
    choice('t8', 'Ktorý JOIN vráti všetky riadky z oboch tabuliek, aj bez zhody?', ['INNER JOIN', 'LEFT JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'], 'FULL OUTER JOIN', ''),
    choice('t9', '<code>UNION</code> vs <code>UNION ALL</code>:', ['UNION odstraňuje duplicity', 'UNION ALL odstraňuje duplicity', 'Sú rovnaké'], 'UNION odstraňuje duplicity',
      'UNION ALL je rýchlejší – nerobí DISTINCT.'),
    choice('t10', 'Čo robí <code>LEFT JOIN … WHERE b.id IS NULL</code>?', ['Vráti riadky z A bez zhody v B', 'Vráti zhodné riadky', 'Vráti riadky z B bez zhody v A'], 'Vráti riadky z A bez zhody v B', 'Tzv. anti-join.'),
  ];

  const ord = (key, q, words, explain) => ({ id: 'sql-o-' + key, type: 'order', q, words, explain, code: true });
  const orderEx = [
    ord('o1', 'Zoraď klauzuly do správneho poradia v zápise dotazu:', ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'], 'Zápis: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.'),
    ord('o2', 'Zoraď klauzuly podľa <b>logického poradia vyhodnotenia</b>:', ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY'], 'Vyhodnotenie začína FROM, SELECT je až piaty.'),
    ord('o3', 'Poskladaj dotaz: počet zamestnancov podľa oddelenia', ['SELECT', 'department,', 'COUNT(*)', 'FROM', 'employees', 'GROUP BY', 'department']),
    ord('o4', 'Poskladaj window funkciu:', ['ROW_NUMBER()', 'OVER', '(PARTITION BY', 'department', 'ORDER BY', 'salary DESC)']),
    ord('o5', 'Poskladaj CTE:', ['WITH', 't', 'AS', '(SELECT … )', 'SELECT', '*', 'FROM', 't']),
    ord('o6', 'Poskladaj anti-join:', ['SELECT c.name', 'FROM customers c', 'LEFT JOIN orders o', 'ON o.customer_id = c.customer_id', 'WHERE o.order_id', 'IS NULL']),
  ];

  const inp = (key, q, answer, explain) => ({ id: 'sql-i-' + key, type: 'input', q, answer, explain, code: true });
  const fill = [
    inp('i1', 'Doplň: <code>SELECT department, COUNT(*) FROM employees ___ department</code>', ['GROUP BY'], ''),
    inp('i2', 'Doplň: <code>SELECT name FROM customers WHERE city ___ NULL</code>', ['IS'], ''),
    inp('i3', 'Doplň: <code>SELECT name, SUM(salary) ___ (PARTITION BY department) FROM employees</code>', ['OVER'], ''),
    inp('i4', 'Doplň: <code>SELECT ___ 5 * FROM orders ORDER BY order_date DESC</code> (T-SQL, prvých 5)', ['TOP'], 'V T-SQL TOP, v iných dialektoch LIMIT.'),
    inp('i5', 'Doplň: <code>___ cte AS (SELECT 1 AS x) SELECT * FROM cte</code>', ['WITH'], ''),
    inp('i6', 'Doplň funkciu pre predchádzajúci riadok: <code>___(order_date) OVER (ORDER BY order_date)</code>', ['LAG'], 'LEAD je nasledujúci riadok.'),
    inp('i7', 'Doplň: <code>SELECT name FROM products WHERE name ___ \'%Pro%\'</code>', ['LIKE'], ''),
    inp('i8', 'Doplň: <code>SELECT COALESCE(city, \'?\') …</code> — T-SQL ekvivalent pre 2 argumenty je ___', ['ISNULL'], ''),
  ];

  window.SQL_DB = { SCHEMA, TABLES };
  window.SQL_LESSONS = [
    { id: 'sql-basics', title: 'Základy: SELECT, WHERE, TOP', icon: '🔎', items: basics, tip: 'Úlohy sa spúšťajú nad skutočnou databázou. Názvy stĺpcov vo výsledku nie sú dôležité, kontroluje sa obsah.' },
    { id: 'sql-theory', title: 'Teória a pasce', icon: '🧠', items: theory },
    { id: 'sql-fill', title: 'Doplň kľúčové slovo', icon: '✏️', items: fill },
    { id: 'sql-order', title: 'Poskladaj dotaz', icon: '🧱', items: orderEx },
    { id: 'sql-joins', title: 'JOIN-y', icon: '🔗', items: joins },
    { id: 'sql-agg', title: 'Agregácie, GROUP BY, HAVING', icon: '📊', items: agg },
    { id: 'sql-sub', title: 'Poddotazy a CTE', icon: '🪆', items: sub },
    { id: 'sql-win', title: 'Window funkcie I: poradie a súčty', icon: '🪟', items: win,
      tip: 'Window funkcia = výpočet nad skupinou riadkov bez ich zlúčenia. OVER (PARTITION BY = skupina, ORDER BY = poradie, ROWS/RANGE = rámec).' },
    { id: 'sql-win2', title: 'Window funkcie II: rámce a analytika', icon: '📈', items: [...win2, ...winTheory],
      tip: 'Predvolený rámec s ORDER BY je RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. Funguje DATEDIFF(day, a, b) aj DATEADD.' },
    { id: 'sql-misc', title: 'CASE, NULL, funkcie', icon: '🛠️', items: misc },
  ];
})();
