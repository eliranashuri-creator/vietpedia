// LinoTrip - שרת סנכרון "קוד טיול". Cloudflare Worker + D1 (משתנה DB)
// POST /t                 -> יוצר קוד טיול חדש. גוף: {data}
// GET  /t/CODE            -> {data, ver, t}
// PUT  /t/CODE            -> גוף: {data, base}. אם הגרסה בשרת שונה מ-base מחזיר 409 עם הנוכחית, והלקוח ממזג ושולח שוב
// לא נשמרים שם, מייל או טלפון. רק הבחירות בטיול.
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // בלי 0/O ו-1/I/L שמתבלבלים
const MAX = 200000; // תווים
const ORIGINS = ['https://linotrip.com', 'https://www.linotrip.com', 'https://eliranashuri-creator.github.io'];
export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    const H = {
      'Access-Control-Allow-Origin': ORIGINS.includes(o) || /^https:\/\/([a-z0-9-]+\.)?globemaestro\.[a-z]+$/.test(o) ? o : ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET,PUT,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin',
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    };
    const J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const u = new URL(req.url);
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS trips (code TEXT PRIMARY KEY, data TEXT NOT NULL, ver INTEGER NOT NULL, t INTEGER NOT NULL)').run();
    const body = async () => { const t = await req.text(); if (t.length > MAX) throw 413; try { return JSON.parse(t); } catch (e) { throw 400; } };
    try {
      if (req.method === 'POST' && u.pathname === '/t') {
        const b = await body(); if (!b || typeof b.data !== 'object') return J({ err: 'bad' }, 400);
        for (let k = 0; k < 6; k++) {
          const a = crypto.getRandomValues(new Uint8Array(6)); const code = [...a].map(x => ABC[x % ABC.length]).join('');
          const r = await env.DB.prepare('INSERT OR IGNORE INTO trips (code,data,ver,t) VALUES (?,?,1,?)').bind(code, JSON.stringify(b.data), Date.now()).run();
          if (r.meta.changes) return J({ code, ver: 1 });
        }
        return J({ err: 'busy' }, 503);
      }
      const m = u.pathname.match(/^\/t\/([A-Z0-9]{6})$/);
      if (!m) return J({ ok: 1, svc: 'globemaestro-sync' });
      const code = m[1];
      if (req.method === 'GET') {
        const r = await env.DB.prepare('SELECT data,ver,t FROM trips WHERE code=?').bind(code).first();
        return r ? J({ data: JSON.parse(r.data), ver: r.ver, t: r.t }) : J({ err: 'notfound' }, 404);
      }
      if (req.method === 'PUT') {
        const b = await body(); if (!b || typeof b.data !== 'object' || !Number.isInteger(b.base)) return J({ err: 'bad' }, 400);
        const r = await env.DB.prepare('UPDATE trips SET data=?, ver=ver+1, t=? WHERE code=? AND ver=?').bind(JSON.stringify(b.data), Date.now(), code, b.base).run();
        if (r.meta.changes) return J({ ver: b.base + 1 });
        const c = await env.DB.prepare('SELECT data,ver,t FROM trips WHERE code=?').bind(code).first();
        return c ? J({ err: 'conflict', data: JSON.parse(c.data), ver: c.ver, t: c.t }, 409) : J({ err: 'notfound' }, 404);
      }
      return J({ err: 'method' }, 405);
    } catch (e) { return J({ err: 'bad' }, typeof e === 'number' ? e : 500); }
  }
};
