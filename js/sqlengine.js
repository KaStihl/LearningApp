// Tenká vrstva nad sql.js: emulácia bežných T-SQL konštrukcií a porovnávanie výsledkov.
(function () {
  let dbPromise = null;

  function tsqlToSqlite(q) {
    let s = q.trim().replace(/;\s*$/, '');
    // SELECT TOP n / TOP (n) [PERCENT nepodporované] → LIMIT n na konci
    const m = s.match(/\bSELECT\s+(DISTINCT\s+)?TOP\s*\(?\s*(\d+)\s*\)?\s+/i);
    if (m && !/\bLIMIT\b/i.test(s)) {
      s = s.replace(m[0], 'SELECT ' + (m[1] || '')) + ' LIMIT ' + m[2];
    }
    // T-SQL funkcie LEFT/RIGHT kolidujú s kľúčovými slovami JOIN-ov
    s = s.replace(/\bLEFT\s*\(/gi, 'TSQL_LEFT(').replace(/\bRIGHT\s*\(/gi, 'TSQL_RIGHT(').replace(/\bISNULL\s*\(/gi, 'TSQL_ISNULL(');
    s = s.replace(/\bGETDATE\s*\(\s*\)/gi, "date('now')");
    // DATEDIFF(day, a, b) / DATEADD(month, n, d) – časť dátumu je v T-SQL bez úvodzoviek
    s = s.replace(/\b(DATEDIFF|DATEADD|DATEPART)\s*\(\s*(year|yy|yyyy|quarter|qq|month|mm|m|week|wk|ww|day|dd|d)\s*,/gi,
      (_, fn, part) => `TSQL_${fn.toUpperCase()}('${part.toLowerCase()}',`);
    s = s.replace(/\bEOMONTH\s*\(/gi, 'TSQL_EOMONTH(');
    return s;
  }

  function registerFunctions(db) {
    const d = v => (v == null ? null : new Date(String(v).slice(0, 10) + 'T00:00:00Z'));
    db.create_function('TSQL_ISNULL', (a, b) => (a == null ? b : a));
    db.create_function('LEN', s => (s == null ? null : String(s).replace(/\s+$/, '').length));
    db.create_function('YEAR', v => (v == null ? null : d(v).getUTCFullYear()));
    db.create_function('MONTH', v => (v == null ? null : d(v).getUTCMonth() + 1));
    db.create_function('DAY', v => (v == null ? null : d(v).getUTCDate()));
    db.create_function('TSQL_LEFT', (s, n) => (s == null ? null : String(s).slice(0, n)));
    db.create_function('TSQL_RIGHT', (s, n) => (s == null ? null : n <= 0 ? '' : String(s).slice(-n)));
    db.create_function('CHARINDEX', (sub, s) => (s == null ? null : String(s).indexOf(sub) + 1));
    const unit = p => ({ yy: 'year', yyyy: 'year', qq: 'quarter', mm: 'month', m: 'month', wk: 'week', ww: 'week', dd: 'day', d: 'day' }[p] || p);
    const iso = dt => dt.toISOString().slice(0, 10);
    db.create_function('TSQL_DATEDIFF', (p, a, b) => {
      if (a == null || b == null) return null;
      const x = d(a), y = d(b), u = unit(p);
      if (u === 'day') return Math.round((y - x) / 86400000);
      if (u === 'week') return Math.floor((y - x) / 86400000 / 7);
      const months = (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + y.getUTCMonth() - x.getUTCMonth();
      return u === 'month' ? months : u === 'quarter' ? Math.floor(y.getUTCMonth() / 3) - Math.floor(x.getUTCMonth() / 3) + (y.getUTCFullYear() - x.getUTCFullYear()) * 4 : y.getUTCFullYear() - x.getUTCFullYear();
    });
    db.create_function('TSQL_DATEADD', (p, n, v) => {
      if (v == null) return null;
      const x = d(v), u = unit(p);
      if (u === 'day') x.setUTCDate(x.getUTCDate() + n);
      else if (u === 'week') x.setUTCDate(x.getUTCDate() + 7 * n);
      else if (u === 'month') x.setUTCMonth(x.getUTCMonth() + n);
      else if (u === 'quarter') x.setUTCMonth(x.getUTCMonth() + 3 * n);
      else x.setUTCFullYear(x.getUTCFullYear() + n);
      return iso(x);
    });
    db.create_function('TSQL_DATEPART', (p, v) => {
      if (v == null) return null;
      const x = d(v), u = unit(p);
      return u === 'year' ? x.getUTCFullYear() : u === 'month' ? x.getUTCMonth() + 1 : u === 'quarter' ? Math.floor(x.getUTCMonth() / 3) + 1 : u === 'day' ? x.getUTCDate() : null;
    });
    db.create_function('TSQL_EOMONTH', v => (v == null ? null : iso(new Date(Date.UTC(d(v).getUTCFullYear(), d(v).getUTCMonth() + 1, 0)))));
    db.create_function('CONCAT', (...a) => a.map(x => (x == null ? '' : x)).join(''));
  }

  let dbReady = null;
  function getDb() {
    if (!dbPromise) {
      dbPromise = initSqlJs({ locateFile: f => 'vendor/' + f }).then(SQL => {
        const db = new SQL.Database();
        registerFunctions(db);
        db.exec(window.SQL_DB.SCHEMA);
        dbReady = db;
        return db;
      });
    }
    return dbPromise;
  }
  // Vráti databázu synchrónne, ak je už načítaná (inak null).
  const peek = () => dbReady;

  function run(db, query) {
    const res = db.exec(tsqlToSqlite(query));
    if (!res.length) return { columns: [], values: [] };
    return res[res.length - 1];
  }

  function norm(v) {
    if (v == null) return 'NULL';
    if (typeof v === 'number') return (Math.round(v * 100) / 100).toString();
    if (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v)) return (Math.round(Number(v) * 100) / 100).toString();
    return String(v).trim();
  }

  function compare(user, expected, ordered) {
    if (user.columns.length !== expected.columns.length)
      return { ok: false, reason: `Počet stĺpcov: ${user.columns.length}, očakávaných ${expected.columns.length}.` };
    if (user.values.length !== expected.values.length)
      return { ok: false, reason: `Počet riadkov: ${user.values.length}, očakávaných ${expected.values.length}.` };
    const a = user.values.map(r => r.map(norm).join('\u0001'));
    const b = expected.values.map(r => r.map(norm).join('\u0001'));
    if (!ordered) { a.sort(); b.sort(); }
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return { ok: false, reason: ordered ? 'Hodnoty alebo poradie riadkov sa nezhodujú.' : 'Hodnoty sa nezhodujú.' };
    }
    return { ok: true };
  }

  window.SqlEngine = { getDb, peek, run, compare, tsqlToSqlite };
})();
