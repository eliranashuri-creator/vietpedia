/* תפריט נגישות - נטען בכל העמודים, בונה את עצמו. ההגדרות נשמרות בדפדפן של המשתמש בלבד. */
(function(){
  if (window.__a11y) return; window.__a11y = 1;
  var d = document, root = d.documentElement, KEY = 'a11y-v1';
  var L = (root.lang || 'he').slice(0, 2);
  var T = {
    he: {menu:'תפריט נגישות', title:'נגישות', smaller:'הקטנת טקסט', bigger:'הגדלת טקסט', contrast:'ניגודיות גבוהה', links:'הדגשת קישורים', font:'גופן קריא', still:'עצירת אנימציות', reset:'איפוס', stmt:'הצהרת נגישות', close:'סגירה'},
    en: {menu:'Accessibility menu', title:'Accessibility', smaller:'Smaller text', bigger:'Larger text', contrast:'High contrast', links:'Highlight links', font:'Readable font', still:'Stop animations', reset:'Reset', stmt:'Accessibility statement', close:'Close'},
    fr: {menu:"Menu d'accessibilité", title:'Accessibilité', smaller:'Texte plus petit', bigger:'Texte plus grand', contrast:'Contraste élevé', links:'Souligner les liens', font:'Police lisible', still:'Arrêter les animations', reset:'Réinitialiser', stmt:"Déclaration d'accessibilité", close:'Fermer'}
  }[L] || null;
  if (!T) T = {menu:'תפריט נגישות', title:'נגישות', smaller:'הקטנת טקסט', bigger:'הגדלת טקסט', contrast:'ניגודיות גבוהה', links:'הדגשת קישורים', font:'גופן קריא', still:'עצירת אנימציות', reset:'איפוס', stmt:'הצהרת נגישות', close:'סגירה'};
  var cs = d.currentScript, STMT = (cs && cs.getAttribute('data-stmt')) || '/accessibility/';
  var POS = (cs && cs.getAttribute('data-pos')) || 'bottom:16px;inset-inline-start:16px';
  var MB = (cs && cs.getAttribute('data-mobile-bottom')) || '';
  var st = {scale:100, contrast:false, links:false, font:false, still:false};
  try { var s0 = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s0) for (var k in s0) st[k] = s0[k]; } catch(e) {}

  var css = d.createElement('style');
  css.textContent =
    '.a11y-btn{position:fixed;'+POS+';z-index:2147483000;width:46px;height:46px;border-radius:50%;border:2px solid #fff;background:#0b5cad;color:#fff;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer;padding:0}' +
    '.a11y-btn:focus-visible,.a11y-panel button:focus-visible,.a11y-panel a:focus-visible{outline:3px solid #ffbf47;outline-offset:2px}' +
    '.a11y-panel{position:fixed;'+POS.replace(/bottom:(\d+)px/, function(m,n){return 'bottom:'+(+n+56)+'px'})+';z-index:2147483001;width:min(260px,calc(100vw - 32px));background:#fff;color:#111;border:1px solid #c9d1d6;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:14px;display:grid;gap:6px;font:15px/1.3 Arial,Helvetica,sans-serif;direction:'+(L==='he'?'rtl':'ltr')+';text-align:start}' +
    '.a11y-panel[hidden]{display:none}' +
    '.a11y-panel h2{font:700 18px Arial,Helvetica,sans-serif;margin:0 0 4px;color:#111}' +
    '.a11y-panel button,.a11y-panel a{min-height:42px;border:1px solid #c9d1d6;border-radius:10px;background:#f3f6f8;color:#111;font:500 15px Arial,Helvetica,sans-serif;text-align:start;padding:6px 12px;cursor:pointer}' +
    '.a11y-panel a{display:flex;align-items:center;text-decoration:underline}' +
    '.a11y-panel button[aria-pressed=true]{background:#111;color:#fff;border-color:#111}' +
    '.a11y-row{display:flex;align-items:center;gap:6px}.a11y-row button{flex:1;text-align:center;font-weight:700}.a11y-row span{min-width:52px;text-align:center;font-weight:700}' +
    (MB ? '@media(max-width:760px){.a11y-btn{bottom:'+MB+'px}.a11y-panel{bottom:'+(+MB+56)+'px}}' : '') +
    'html.a11y-contrast body,html.a11y-contrast body *:not(img):not(svg):not(svg *):not(video):not(canvas):not(.a11y-panel):not(.a11y-panel *):not(.a11y-btn):not(.a11y-btn *):not(a):not(a *){background-color:#000!important;background-image:none!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}' +
    'html.a11y-contrast body a:not(.a11y-panel a),html.a11y-contrast body a:not(.a11y-panel a) *:not(img):not(svg){color:#ffe600!important;background-color:#000!important;background-image:none!important;border-color:#ffe600!important}' +
    'html.a11y-links body a:not(.a11y-panel a){text-decoration:underline!important;text-underline-offset:3px;outline:1px dashed currentColor;outline-offset:2px}' +
    'html.a11y-font body,html.a11y-font body *:not(.a11y-panel *){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em;word-spacing:.08em}' +
    'html.a11y-still *,html.a11y-still *::before,html.a11y-still *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}';
  d.head.appendChild(css);

  function el(t, a, h){ var e = d.createElement(t); for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  var btn = el('button', {type:'button', 'class':'a11y-btn', 'aria-expanded':'false', 'aria-controls':'a11yPanel', 'aria-label':T.menu, title:T.menu},
    '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 7.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 8.7v5.1m0 0-3 7m3-7 3 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  var p = el('div', {id:'a11yPanel', 'class':'a11y-panel', role:'dialog', 'aria-modal':'false', 'aria-labelledby':'a11yTitle', hidden:''},
    '<h2 id="a11yTitle">'+T.title+'</h2>' +
    '<div class="a11y-row"><button type="button" data-a11y="smaller" aria-label="'+T.smaller+'">A-</button><span id="a11yScale" aria-live="polite">100%</span><button type="button" data-a11y="bigger" aria-label="'+T.bigger+'">A+</button></div>' +
    '<button type="button" data-a11y="contrast" aria-pressed="false">'+T.contrast+'</button>' +
    '<button type="button" data-a11y="links" aria-pressed="false">'+T.links+'</button>' +
    '<button type="button" data-a11y="font" aria-pressed="false">'+T.font+'</button>' +
    '<button type="button" data-a11y="still" aria-pressed="false">'+T.still+'</button>' +
    '<button type="button" data-a11y="reset">'+T.reset+'</button>' +
    '<a href="'+STMT+'">'+T.stmt+'</a>');

  function apply(){
    root.style.zoom = st.scale === 100 ? '' : (st.scale/100);
    ['contrast','links','font','still'].forEach(function(k){ root.classList.toggle('a11y-'+k, !!st[k]); var b = p.querySelector('[data-a11y="'+k+'"]'); if (b) b.setAttribute('aria-pressed', String(!!st[k])); });
    var sc = p.querySelector('#a11yScale'); if (sc) sc.textContent = st.scale + '%';
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e) {}
  }
  function open(o){ p.hidden = !o; btn.setAttribute('aria-expanded', String(o)); if (o) { var f = p.querySelector('button'); if (f) f.focus(); } }
  btn.addEventListener('click', function(){ open(p.hidden); });
  p.addEventListener('click', function(ev){
    var b = ev.target.closest('[data-a11y]'); if (!b) return; var a = b.getAttribute('data-a11y');
    if (a === 'bigger') st.scale = Math.min(150, st.scale + 10);
    else if (a === 'smaller') st.scale = Math.max(80, st.scale - 10);
    else if (a === 'reset') st = {scale:100, contrast:false, links:false, font:false, still:false};
    else st[a] = !st[a];
    apply();
  });
  d.addEventListener('keydown', function(ev){ if (ev.key === 'Escape' && !p.hidden) { open(false); btn.focus(); } });
  d.addEventListener('click', function(ev){ if (!p.hidden && !p.contains(ev.target) && !btn.contains(ev.target)) open(false); });
  function mount(){ d.body.appendChild(btn); d.body.appendChild(p); apply(); }
  if (d.body) mount(); else d.addEventListener('DOMContentLoaded', mount);
})();
