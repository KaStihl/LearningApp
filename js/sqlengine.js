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
    s = s.replace(/\bGETDATE\s*\(\s*\)/gi, "datetime('now')");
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
    db.create_function('CONCAT', (...a) => a.map(x => (x == null ? '' : x)).join(''));
  }

  function getDb() {
    if (!dbPromise) {
      dbPromise = initSqlJs({ locateFile: f => 'vendor/' + f }).then(SQL => {
        const db = new SQL.Database();
        registerFunctions(db);
        db.exec(window.SQL_DB.SCHEMA);
        return db;
      });
    }
    return dbPromise;
  }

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

  window.SqlEngine = { getDb, run, compare, tsqlToSqlite };
})();
