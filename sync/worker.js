// LinoTrip - שרת סנכרון "קוד טיול" + מעקב שימוש אנונימי. Cloudflare Worker + D1 (משתנה DB)
// POST /t                 -> יוצר קוד טיול חדש. גוף: {data}
// GET  /t/CODE            -> {data, ver, t}
// PUT  /t/CODE            -> גוף: {data, base}. אם הגרסה בשרת שונה מ-base מחזיר 409 עם הנוכחית, והלקוח ממזג ושולח שוב
// POST /e                 -> אירועי שימוש: [{k,l,v,p}] + sid + dev. בלי שם, מייל, טלפון או IP
// POST /e  גוף יכול לכלול site: 'lt' (LinoTrip, ברירת מחדל) או 'ks' (KohSher)
// GET  /admin             -> דשבורד. הנתונים (/admin/data) רק עם המפתח ADMIN_KEY שמוגדר כ-Secret ב-Cloudflare
// לא נשמרים שם, מייל או טלפון. רק הבחירות בטיול.
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // בלי 0/O ו-1/I/L שמתבלבלים
const MAX = 200000; // תווים
const ORIGINS = ['https://linotrip.com', 'https://www.linotrip.com', 'https://kohsher.com', 'https://www.kohsher.com', 'https://eliranashuri-creator.github.io'];
const SITES = { lt: 'LinoTrip', ks: 'KohSher' };
let MIG = false; // הוספת עמודת site לטבלה (פעם אחת)
const cut = (x, n) => String(x == null ? '' : x).slice(0, n);
async function same(a, b) { // השוואה בזמן קבוע
  const e = new TextEncoder(); const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', e.encode(a)), crypto.subtle.digest('SHA-256', e.encode(b))]);
  const A = new Uint8Array(x), B = new Uint8Array(y); let d = 0; for (let i = 0; i < A.length; i++) d |= A[i] ^ B[i]; return d === 0;
}
export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    const okO = ORIGINS.includes(o) || /^https:\/\/([a-z0-9-]+\.)?(linotrip|kohsher)\.com$/.test(o);
    const H = {
      'Access-Control-Allow-Origin': okO ? o : ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET,PUT,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin',
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    };
    const J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const u = new URL(req.url);
    if (u.pathname === '/admin') return new Response(ADMIN, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } });
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS trips (code TEXT PRIMARY KEY, data TEXT NOT NULL, ver INTEGER NOT NULL, t INTEGER NOT NULL)').run();
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS ev (ts INTEGER NOT NULL, day TEXT NOT NULL, sid TEXT, dev TEXT, k TEXT, l TEXT, v TEXT, p TEXT)').run();
    if (!MIG) { try { await env.DB.prepare('ALTER TABLE ev ADD COLUMN site TEXT').run(); } catch (e) {} MIG = true; }
    const body = async () => { const t = await req.text(); if (t.length > MAX) throw 413; try { return JSON.parse(t); } catch (e) { throw 400; } };
    try {
      if (req.method === 'POST' && u.pathname === '/e') {
        if (!okO) return J({ err: 'origin' }, 403);
        if (/bot|crawl|spider|headless|lighthouse/i.test(req.headers.get('User-Agent') || '')) return J({ ok: 1 });
        const t = await req.text(); if (t.length > 20000) return J({ err: 'big' }, 413);
        let b; try { b = JSON.parse(t); } catch (e) { return J({ err: 'bad' }, 400); }
        const E = Array.isArray(b.e) ? b.e.slice(0, 60) : [];
        if (!E.length) return J({ ok: 1 });
        const now = Date.now(); const day = new Date(now + 2 * 3600e3).toISOString().slice(0, 10); // שעון ישראל (בקירוב)
        const sid = cut(b.sid, 16), dev = cut(b.dev, 8);
        const site = SITES[b.site] ? b.site : (/kohsher\.com$/.test(o) ? 'ks' : 'lt');
        const st = env.DB.prepare('INSERT INTO ev (ts,day,sid,dev,k,l,v,p,site) VALUES (?,?,?,?,?,?,?,?,?)');
        await env.DB.batch(E.map(x => st.bind(now, day, sid, dev, cut(x.k, 16), cut(x.l, 80), cut(x.v, 120), cut(x.p, 40), site)));
        return J({ ok: 1 });
      }
      if (u.pathname === '/admin/data') {
        const key = req.headers.get('X-Key') || '';
        const AH = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
        if (!env.ADMIN_KEY || key.length < 12 || !(await same(key, env.ADMIN_KEY))) return new Response('{"err":"key"}', { status: 401, headers: AH });
        await env.DB.prepare('DELETE FROM ev WHERE ts<?').bind(Date.now() - 395 * 864e5).run(); // נשמר עד 13 חודשים
        const days = Math.min(365, Math.max(1, parseInt(u.searchParams.get('days') || '30', 10) || 30));
        const from = Date.now() - days * 864e5;
        const site = SITES[u.searchParams.get('site')] ? u.searchParams.get('site') : 'all';
        const q = (s, ...a) => env.DB.prepare(s.replace('ts>=?', "ts>=? AND (?='all' OR COALESCE(site,'lt')=?)")).bind(from, site, site, ...a).all().then(r => r.results);
        const [tot, byDay, dev, top, out, views, recent, bySite] = await Promise.all([
          q("SELECT COUNT(*) n, COUNT(DISTINCT sid) s, SUM(k='out') o, SUM(k='view') vw FROM ev WHERE ts>=?"),
          q("SELECT day, COUNT(DISTINCT sid) s, COUNT(*) n, SUM(k='out') o FROM ev WHERE ts>=? GROUP BY day ORDER BY day"),
          q("SELECT dev, COUNT(DISTINCT sid) s FROM ev WHERE ts>=? GROUP BY dev"),
          q("SELECT l, COUNT(*) n, COUNT(DISTINCT sid) s FROM ev WHERE ts>=? AND k='click' GROUP BY l ORDER BY n DESC LIMIT 40"),
          q("SELECT v, l, COUNT(*) n FROM ev WHERE ts>=? AND k='out' GROUP BY v, l ORDER BY n DESC LIMIT 40"),
          q("SELECT l, COUNT(*) n, COUNT(DISTINCT sid) s FROM ev WHERE ts>=? AND k='view' GROUP BY l ORDER BY n DESC LIMIT 30"),
          q("SELECT ts, dev, k, l, v, p, COALESCE(site,'lt') site FROM ev WHERE ts>=? ORDER BY ts DESC LIMIT 100"),
          q("SELECT COALESCE(site,'lt') site, COUNT(DISTINCT sid) s, SUM(k='out') o FROM ev WHERE ts>=? GROUP BY COALESCE(site,'lt')")
        ]);
        return new Response(JSON.stringify({ days, site, tot: tot[0], byDay, dev, top, out, views, recent, bySite }), { headers: AH });
      }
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
      if (!m) return J({ ok: 1, svc: 'linotrip-sync' });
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
const ADMIN = `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>מעקב - LinoTrip ו-KohSher</title>
<style>
:root{--bg:#06242a;--card:#0b3238;--ed:#1d4a50;--ink:#f3efe6;--mut:#9fb8b6;--gold:#f4a52a;--g2:#5fc4a8}
[hidden]{display:none!important}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;padding:16px max(4vw,16px) 40px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:17px;margin:26px 0 8px}.mut{color:var(--mut);font-size:13px}
.top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between}
select,input,button{font:inherit;font-size:16px;border-radius:10px;border:1px solid var(--ed);background:var(--card);color:var(--ink);padding:8px 12px;min-height:44px}
button{background:var(--gold);color:#1a1a1a;border:0;font-weight:700;cursor:pointer}
.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(9em,1fr));gap:10px;margin-top:14px}.k div{background:var(--card);border:1px solid var(--ed);border-radius:14px;padding:12px}.k b{display:block;font-size:30px;font-variant-numeric:tabular-nums}.k span{color:var(--mut);font-size:13px}
.ch{display:flex;align-items:flex-end;gap:3px;height:150px;background:var(--card);border:1px solid var(--ed);border-radius:14px;padding:12px;overflow-x:auto}.ch i{flex:1 0 8px;background:var(--g2);border-radius:3px 3px 0 0;position:relative;min-height:2px}.ch i:hover::after{content:attr(title);position:absolute;bottom:100%;right:0;background:#000;padding:2px 6px;border-radius:6px;font-size:12px;white-space:nowrap;font-style:normal}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:16px}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:7px 6px;border-bottom:1px solid var(--ed);text-align:right;vertical-align:top}th{color:var(--mut);font-weight:500}td.n{font-variant-numeric:tabular-nums;white-space:nowrap;text-align:left}
.bar{height:6px;background:var(--gold);border-radius:3px;margin-top:4px}.w{overflow-x:auto}#login{max-width:420px;margin:12vh auto;display:grid;gap:10px}#err{color:#ff9d8f}
</style></head><body>
<form id="login" hidden><h1>מעקב - LinoTrip ו-KohSher</h1><p class="mut">הכניסה רק עם המפתח שהגדרת ב-Cloudflare (ADMIN_KEY). הוא נשמר רק בדפדפן הזה.</p><input id="key" type="password" autocomplete="current-password" placeholder="המפתח"><button>כניסה</button><p id="err"></p></form>
<main id="app" hidden><div class="top"><div><h1 id="ttl">מעקב שימוש</h1><p class="mut" id="sub"></p></div><div><select id="site" aria-label="אתר"><option value="all">כל האתרים</option><option value="lt">LinoTrip</option><option value="ks">KohSher</option></select> <select id="days" aria-label="תקופה"><option value="1">היום</option><option value="7">7 ימים</option><option value="30" selected>30 יום</option><option value="90">90 יום</option><option value="365">שנה</option></select> <button type="button" id="out">יציאה</button></div></div>
<div class="k" id="kpi"></div><div class="k" id="sites"></div><h2>ביקורים לפי יום</h2><div class="ch" id="ch"></div>
<div class="g"><section><h2>קליקים יוצאים לשותפים</h2><div class="w" id="o"></div></section><section><h2>מסכים ויעדים שנצפו</h2><div class="w" id="vw"></div></section></div>
<section><h2>הכפתורים שלוחצים עליהם הכי הרבה</h2><div class="w" id="tp"></div></section>
<section><h2>100 האירועים האחרונים</h2><div class="w" id="rc"></div></section></main>
<script>{
const $=s=>document.querySelector(s);const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const KK='lt_admin';let key='';try{key=localStorage.getItem(KK)||''}catch(e){}
const nf=n=>Number(n||0).toLocaleString('he-IL');
const tbl=(h,rows)=>rows.length?'<table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table>':'<p class="mut">עדיין אין נתונים</p>';
const host=u=>{try{return new URL(u).hostname.replace(/^www\\./,'')}catch(e){return u}};
async function load(){const r=await fetch('/admin/data?days='+$('#days').value+'&site='+$('#site').value,{headers:{'X-Key':key}});
 if(r.status===401){$('#app').hidden=true;$('#login').hidden=false;$('#err').textContent=key?'המפתח לא נכון':'';return;}
 const d=await r.json();$('#login').hidden=true;$('#app').hidden=false;const t=d.tot||{};
 $('#sub').textContent='עודכן '+new Date().toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'})+' · בלי פרטים מזהים';
 const SN={lt:'LinoTrip',ks:'KohSher'};$('#ttl').textContent='מעקב שימוש - '+(SN[d.site]||'כל האתרים');
 $('#sites').innerHTML=d.site==='all'?(d.bySite||[]).map(x=>'<div><b>'+nf(x.s)+'</b><span>'+esc(SN[x.site]||x.site)+': ביקורים · '+nf(x.o)+' קליקים לשותפים</span></div>').join(''):'';
 const mob=(d.dev.find(x=>x.dev==='m')||{}).s||0,all=d.dev.reduce((a,x)=>a+x.s,0)||1;
 $('#kpi').innerHTML=[[t.s,'ביקורים'],[t.vw,'צפיות במסכים'],[t.n,'כל האירועים'],[t.o,'קליקים לשותפים'],[Math.round(mob/all*100)+'%','מהנייד']].map(x=>'<div><b>'+esc(typeof x[0]==='string'?x[0]:nf(x[0]))+'</b><span>'+x[1]+'</span></div>').join('');
 const mx=Math.max(1,...d.byDay.map(x=>x.s));$('#ch').innerHTML=d.byDay.map(x=>'<i style="height:'+Math.max(2,x.s/mx*100)+'%" title="'+esc(x.day)+': '+x.s+' ביקורים, '+x.o+' לשותפים"></i>').join('')||'<p class="mut">עדיין אין נתונים</p>';
 const om=Math.max(1,...d.out.map(x=>x.n));$('#o').innerHTML=tbl(['לאן','מאיזה כפתור','קליקים'],d.out.map(x=>'<tr><td>'+esc(host(x.v))+'<div class="bar" style="width:'+x.n/om*100+'%"></div></td><td>'+esc(x.l)+'</td><td class="n">'+nf(x.n)+'</td></tr>'));
 $('#vw').innerHTML=tbl(['מסך','צפיות','ביקורים'],d.views.map(x=>'<tr><td>'+esc(x.l)+'</td><td class="n">'+nf(x.n)+'</td><td class="n">'+nf(x.s)+'</td></tr>'));
 $('#tp').innerHTML=tbl(['כפתור','קליקים','ביקורים'],d.top.map(x=>'<tr><td>'+esc(x.l)+'</td><td class="n">'+nf(x.n)+'</td><td class="n">'+nf(x.s)+'</td></tr>'));
 $('#rc').innerHTML=tbl(['מתי','אתר','מכשיר','סוג','מה','מסך'],d.recent.map(x=>'<tr><td class="n">'+new Date(x.ts).toLocaleString('he-IL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})+'</td><td>'+esc(SN[x.site]||x.site)+'</td><td>'+(x.dev==='m'?'נייד':'מחשב')+'</td><td>'+esc({click:'קליק',out:'יציאה',view:'מסך'}[x.k]||x.k)+'</td><td>'+esc(x.l)+(x.v?' <span class="mut">'+esc(host(x.v))+'</span>':'')+'</td><td>'+esc(x.p)+'</td></tr>'));}
$('#login').onsubmit=e=>{e.preventDefault();key=$('#key').value.trim();try{localStorage.setItem(KK,key)}catch(x){}load();};
$('#out').onclick=()=>{key='';try{localStorage.removeItem(KK)}catch(x){}$('#key').value='';$('#app').hidden=true;$('#login').hidden=false;};
$('#days').onchange=load;try{$('#site').value=localStorage.getItem('lt_admin_site')||'all'}catch(x){}$('#site').onchange=()=>{try{localStorage.setItem('lt_admin_site',$('#site').value)}catch(x){}load();};if(key)load();else $('#login').hidden=false;setInterval(()=>{if(key&&!document.hidden)load()},60000);
}</script></body></html>`;
