// ויאטפדיה - עבודה גם בלי אינטרנט: שומר את האתר ואת התמונות שנצפו
const V='vp-db0d7b77';
const CORE=['./','index.html','manifest.json','bundle.js?v=db0d7b77','app.min.css?v=db0d7b77','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='vp-img').map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 // מפות, מזג אוויר ושירותים חיצוניים - תמיד מהרשת
 if(/openfreemap|amazonaws|gibs|met\.no|aviasales|booking|google/.test(u.host))return;
 const isImg=/\.(webp|jpe?g|png)$/i.test(u.pathname);
 if(isImg){e.respondWith(caches.open('vp-img').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r;}catch(x){return hit||Response.error();}}));return;}
 // קוד ודפים: רשת קודם, תמיד בבדיקה מול השרת (לא ממטמון הדפדפן), ובלי רשת - מהמטמון
 const same=u.origin===location.origin;e.respondWith((same?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{if(r.ok){const cl=r.clone();caches.open(V).then(c=>c.put(e.request,cl));}return r;}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
