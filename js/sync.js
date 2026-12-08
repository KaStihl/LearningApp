// Synchronizácia pokroku cez súkromný GitHub Gist (token sa ukladá iba v tomto zariadení).
(function () {
  const FILE = 'learningapp-progress.json';
  const API = 'https://api.github.com';
  const LS_TOKEN = 'learnapp.token', LS_GIST = 'learnapp.gist';

  const headers = () => ({
    Authorization: 'Bearer ' + localStorage.getItem(LS_TOKEN),
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  });

  async function api(path, opts = {}) {
    const r = await fetch(API + path, { ...opts, headers: headers() });
    if (!r.ok) {
      const msg = r.status === 401 ? 'Neplatný token.' : r.status === 403 ? 'Token nemá oprávnenie „gist“.' : 'GitHub chyba ' + r.status;
      throw new Error(msg);
    }
    return r.json();
  }

  function merge(a, b) {
    if (!a) return b; if (!b) return a;
    const out = { ...a, items: { ...a.items }, days: { ...(a.days || {}) } };
    for (const [id, it] of Object.entries(b.items || {})) {
      if (!out.items[id] || (it.t || 0) > (out.items[id].t || 0)) out.items[id] = it;
    }
    for (const [d, x] of Object.entries(b.days || {})) out.days[d] = Math.max(out.days[d] || 0, x);
    out.gen = { ...(a.gen || {}) };
    for (const [k, g] of Object.entries(b.gen || {})) {
      const cur = out.gen[k];
      if (!cur || g.ok + g.ko > cur.ok + cur.ko) out.gen[k] = g;
    }
    out.xp = Math.max(a.xp || 0, b.xp || 0);
    if ((b.lastDay || '') > (a.lastDay || '')) { out.lastDay = b.lastDay; out.streak = b.streak; }
    else if (b.lastDay === a.lastDay) out.streak = Math.max(a.streak || 0, b.streak || 0);
    out.updated = Math.max(a.updated || 0, b.updated || 0);
    return out;
  }

  async function findOrCreate(state) {
    let id = localStorage.getItem(LS_GIST);
    if (id) return id;
    for (let page = 1; page <= 5; page++) {
      const list = await api(`/gists?per_page=100&page=${page}`);
      const g = list.find(g => g.files && g.files[FILE]);
      if (g) { id = g.id; break; }
      if (list.length < 100) break;
    }
    if (!id) {
      const g = await api('/gists', { method: 'POST', body: JSON.stringify({
        description: 'LearningApp – pokrok (nemčina + SQL)', public: false,
        files: { [FILE]: { content: JSON.stringify(state) } } }) });
      id = g.id;
    }
    localStorage.setItem(LS_GIST, id);
    return id;
  }

  async function pull() {
    const id = localStorage.getItem(LS_GIST);
    const g = await api('/gists/' + id);
    const f = g.files[FILE];
    if (!f) return null;
    let content = f.content;
    if (f.truncated) content = await (await fetch(f.raw_url)).text();
    return JSON.parse(content);
  }

  async function push(state) {
    const id = localStorage.getItem(LS_GIST);
    await api('/gists/' + id, { method: 'PATCH', body: JSON.stringify({ files: { [FILE]: { content: JSON.stringify(state) } } }) });
  }

  window.Sync = {
    enabled: () => !!localStorage.getItem(LS_TOKEN),
    async connect(token, state) {
      localStorage.setItem(LS_TOKEN, token.trim());
      localStorage.removeItem(LS_GIST);
      try { await findOrCreate(state); } catch (e) { localStorage.removeItem(LS_TOKEN); throw e; }
    },
    disconnect() { localStorage.removeItem(LS_TOKEN); localStorage.removeItem(LS_GIST); },
    // Stiahne, zlúči s lokálnym a výsledok nahrá späť.
    async sync(local) {
      await findOrCreate(local);
      const remote = await pull();
      const merged = merge(local, remote);
      await push(merged);
      return merged;
    },
    push, merge,
  };
})();
