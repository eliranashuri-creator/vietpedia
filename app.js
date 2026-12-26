// ויאטפדיה - שלב 1: שאלון, מפה תלת-ממדית, פאנל יעד
{
const $=s=>document.querySelector(s);
let curView='map',RET=null;
function setView(v){if(v!==curView&&typeof coachHide==='function'){coachHide();coachPeek(null);}if(v!=='now'&&typeof GOIMP!=='undefined'&&GOIMP&&MODE==='go'&&R.stops.length){GOIMP=0;setMode('plan',false);}const was=/^plan/.test(curView);curView=v;if(v!=='plan2')document.body.classList.remove('rview');const now=/^plan/.test(v);document.body.classList.toggle('planning',now);if(was!==now&&typeof map!=='undefined'&&map&&map.resize)setTimeout(()=>{try{map.resize();if(now&&R.stops.length&&map.fitBounds){const b=new maplibregl.LngLatBounds();R.stops.forEach(x=>b.extend(byId(x.id).ll));map.fitBounds(b,{padding:innerWidth<980?{top:60,bottom:Math.round(innerHeight*.5),left:30,right:30}:{top:70,bottom:50,left:50,right:50},maxZoom:8,duration:600});}else if(!now&&curView==='map'&&map.easeTo){map.easeTo({...homeCam(),duration:600});}}catch(e){}},450);}
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const ld=(k,def,ok)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');if(v!==null&&(!ok||ok(v)))return v;if(v!==null)localStorage.removeItem(k);}catch(e){try{localStorage.removeItem(k)}catch(x){}}return def;};
let PS=ld('vp_steps',{},isObj);
// סנכרון קוד טיול (מוגדר כאן כי המסכים בודקים אותו כבר בטעינה)
let SY=ld('vp_sync',null,v=>v&&typeof v.code==='string'&&isObj(v.ts));
['done','booked','prep','legs'].forEach(k=>{if(!isObj(PS[k]))PS[k]={};});
const bd=t=>esc(t).replace(/(?<![&#\w])([A-Za-z][A-Za-z0-9.\-\/:]*[A-Za-z0-9])(?!;)/g,'<bdi dir="ltr">$1</bdi>');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=window.VP_DEST, TAGS=window.VP_TAGS;

/* ---------- אייקונים ---------- */
const P={
 city:'<path d="M3 21h18M5 21V9l5-3v15M10 21V4l7 3v14M14 9h1M14 12h1M14 15h1M7 12h1M7 15h1"/>',
 bay:'<path d="M2 18c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"/><path d="M5 15c0-6 1-9 2-9s2 4 2 9M11 15c0-4 1-7 2-7s2 3 2 7M16 15c0-5 1-8 2-8s1 4 1 8"/>',
 karst:'<path d="M2 20h20M4 20c0-8 2-12 3-12s3 4 3 12M10 20c0-10 2-15 3-15s3 6 3 15M16 20c0-6 1-9 2-9s2 3 2 9"/>',
 mountain:'<path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7 11l2 1 2-1"/>',
 road:'<path d="M4 21c4-4 0-8 4-12s8 0 12-6"/><path d="M8 21c4-4 0-8 4-12s6-1 8-3" opacity=".5"/>',
 waterfall:'<path d="M4 4h16M7 4v12M11 4v14M15 4v12M19 4v10"/><path d="M3 20c3-2 6-2 9 0s6 2 9 0"/>',
 cave:'<path d="M3 20V12a9 9 0 0 1 18 0v8z"/><path d="M8 20v-5a4 4 0 0 1 8 0v5"/>',
 temple:'<path d="M3 21h18M5 21v-8M19 21v-8M3 13h18L12 6zM8 9L12 3l4 6M10 21v-4h4v4"/>',
 beach:'<path d="M3 20c3-2 6-2 9 0s6 2 9 0"/><circle cx="17" cy="7" r="3"/><path d="M4 16l6-9 3 5"/>',
 lantern:'<path d="M12 2v3M9 5h6M8 7c-2 3-2 7 0 10h8c2-3 2-7 0-10zM9 19h6M12 19v3"/>',
 island:'<path d="M2 19c3-2 6-2 10 0s7 2 10 0"/><path d="M8 16c1-3 3-4 6-4s4 2 4 4"/><path d="M13 12V5M13 5c-3 0-5 1-6 3M13 5c3 0 5 1 6 3"/>',
 pine:'<path d="M12 2l5 7h-3l4 6h-4l3 5H7l3-5H6l4-6H7z"/><path d="M12 20v2"/>',
 dune:'<path d="M2 19c4-6 8-6 11-2s6 3 9-1"/><path d="M2 15c3-4 6-4 8-2"/><circle cx="18" cy="6" r="2.5"/>',
 river:'<path d="M3 6c4 0 4 4 9 4s5-4 9-4M3 13c4 0 4 4 9 4s5-4 9-4"/><path d="M6 20l3-3h6l3 3"/>',
 palm:'<path d="M12 22c0-6 1-10 3-13"/><path d="M15 9c-3-3-7-3-10-1M15 9c1-4 4-6 7-5M15 9c3-1 6 0 7 3M15 9c-1 4-4 6-7 6"/>',
 turtle:'<ellipse cx="12" cy="13" rx="6" ry="5"/><path d="M18 13h3M6 13H3M8 17l-2 3M16 17l2 3M8 9L6 6M16 9l2-3M10 11l2 2 2-2"/>',
 // שאלון
 solo:'<circle cx="12" cy="6" r="3"/><path d="M8 22v-6l-2-1 2-6h8l2 6-2 1v6"/><rect x="15" y="9" width="5" height="7" rx="1"/>',
 backpack:'<rect x="6" y="6" width="12" height="15" rx="3"/><path d="M9 6V4h6v2M6 13h12M10 13v3h4v-3"/>',
 heart:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
 couple:'<circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="6" r="2.5"/><path d="M4 21v-7a4 4 0 0 1 8 0M12 14a4 4 0 0 1 8 0v7"/>',
 family:'<circle cx="7" cy="5" r="2.5"/><circle cx="17" cy="5" r="2.5"/><circle cx="12" cy="11" r="2"/><path d="M3 21v-6a4 4 0 0 1 8 0M13 21v-6a4 4 0 0 1 8 0M10 21v-4a2 2 0 0 1 4 0v4"/>',
 friends:'<circle cx="6" cy="7" r="2.3"/><circle cx="12" cy="5" r="2.3"/><circle cx="18" cy="7" r="2.3"/><path d="M2 20v-5a4 4 0 0 1 7-2M8 20v-6a4 4 0 0 1 8 0v6M15 13a4 4 0 0 1 7 2v5"/>',
 senior:'<circle cx="10" cy="5" r="2.5"/><path d="M7 22l2-8-2-3 3-3h2l3 4M17 12v10"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
 food:'<path d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4M7 20h10"/>',
 moon:'<path d="M20 15A8 8 0 1 1 9 4a6 6 0 0 0 11 11z"/>',
 leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',
 snail:'<path d="M3 18h14a4 4 0 0 0 0-8 4 4 0 0 0-8 0v8"/><path d="M13 14a2 2 0 1 1 0-4M19 10l2-4M17 10l0-4"/>',
 bike:'<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8M10 9l2 8M14 6h3"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10c0-1 1-2 2.5-2s2.5.8 2.5 2-1 1.6-2.5 2-2.5 1-2.5 2 1 2 2.5 2 2.5-1 2.5-2"/>',
 case:'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M4 12h16"/>',
 gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 9v12"/>',
 road2:'<path d="M8 21l2-18M16 21l-2-18M12 5v2M12 11v2M12 17v2"/>',
 veg:'<path d="M7 21c-2-4 0-9 5-12 5 3 7 8 5 12z"/><path d="M12 9V3M9 4l3 2 3-2"/>',
 fish:'<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0zM18 12l3-3v6z"/><circle cx="8" cy="11" r=".8"/>',
 seal:'<circle cx="12" cy="10" r="6"/><path d="M9 10l2 2 4-4M8 15l-2 7 6-3 6 3-2-7"/>',
 plane:'<path d="M2 16l20-7-2-2-7 2-5-5H6l3 6-4 1-2-2H2l1 4z"/>',
 train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
 bus:'<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 10h16M7 21v-3M17 21v-3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',
 car:'<path d="M3 16v-4l2-5h14l2 5v4z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M3 12h18"/>',
 boat:'<path d="M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6"/>',
 moto:'<circle cx="5.5" cy="16" r="3.2"/><circle cx="18.5" cy="16" r="3.2"/><path d="M5.5 16l5-6h5l3 6M10 10l-2-3H6M15 10l1-3h2"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 nav:'<path d="M3 11l18-8-8 18-2-8z"/>',
 x:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v7M14 10v7"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
 link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
 music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 star:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
 cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h2a2.5 2.5 0 0 1 0 5h-2M8 2v3M12 2v3"/>',
 spark:'<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
 house:'<path d="M3 11l9-7 9 7v10H3z"/><path d="M9 21v-5h6v5M10 9v2M14 9v2"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- פרופיל ---------- */
const KEY='vp_profile';
let prof=ld(KEY,null,isObj);if(prof&&prof.d1&&!/^\d{4}-\d\d-\d\d$/.test(prof.d1)){delete prof.d1;delete prof.d2;}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(prof))}catch(e){}};

const STEPS=[
 {k:'who',t:'מי יוצא לטיול?',s:'נתאים את ההמלצות להרכב שלכם',multi:false,o:[
  ['solo','יחיד/ה','solo'],['backpackers','תרמילאים','backpack'],['romantic','זוג - רומנטי','heart'],['couple','זוג - חופשה','couple'],['family','משפחה עם ילדים','family'],['friends','חברים','friends'],['seniors','גיל הזהב','senior']]},
 {k:'party',t:'כמה אתם?',s:'כדי שהחיפוש במלונות יתאים בדיוק'},
 {k:'ages',t:'מה טווח הגילאים?',s:'מהצעיר ביותר עד המבוגר ביותר בקבוצה'},
 {k:'when',t:'מתי אתם נוסעים?',s:'נתאים את ההמלצות למזג האוויר באותה עונה'},
 {k:'likes',t:'מה מושך אתכם?',s:'אפשר לבחור כמה',multi:true,o:[
  ['nature','טבע והרים','leaf'],['beach','חופים','sun'],['culture','תרבות והיסטוריה','temple'],['food','אוכל','food'],['adventure','הרפתקאות','bike'],['nightlife','חיי לילה','moon'],['relax','מנוחה','beach']]},
 {k:'pace',t:'באיזה קצב?',s:'זה קובע כמה ימים נמליץ בכל יעד',multi:false,o:[
  ['slow','רגוע','snail','פחות יעדים, יותר זמן'],['balanced','מאוזן','bike','קצב נוח'],['fast','אינטנסיבי','bolt','לראות כמה שיותר']]},
 {k:'budget',t:'תקציב ללילה, לכל ההרכב',s:'נציג מלונות ברמה שמתאימה לכם',multi:false,o:[
  ['low','משתלם','coin','עד 40 דולר ללילה'],['mid','נוח ומעוצב','case','40-120 דולר ללילה'],['high','יוקרה','gem','מעל 120 דולר ללילה']]},
 {k:'kosher',t:'כשרות ותזונה',s:'נסנן לפי זה מסעדות, מנות ובתי חב"ד בכל יעד',multi:false,o:[
  ['none','לא רלוונטי','road2'],['veg','מספיק צמחוני','veg'],['nopork','בלי חזיר ופירות ים','fish'],['cert','רק עם תעודת כשרות','seal'],['chabad','קרוב לבית חב"ד','house']]}
];
let st=0, draft={};
const QIMG={who:'who',likes:'like',pace:'pace',budget:'budget',kosher:'kosher'};
const QMAP={veg:'vegetarian',cert:'certified',romantic:'romantic'};
const CR=window.VP_CREDITS||{};
const LICU=l=>{const m=String(l||'').match(/CC (BY(?:-SA)?|BY-NC(?:-SA)?) (\d\.\d)/);if(m)return `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/`;if(/CC0/.test(l))return 'https://creativecommons.org/publicdomain/zero/1.0/';return '';};
const AIT='<span class="aitag">הדמיית AI</span>';
const cleanBy=t=>String(t||'').replace(/https?:\/\/\S+/g,'').replace(/\(?\btalk\b\)?/gi,'').replace(/\[([^\]]*)\]/g,'$1').replace(/\s*[,·|]\s*([,·|]\s*)*$/,'').replace(/^\s*[,·|]\s*/,'').replace(/\s{2,}/g,' ').trim()||'לא ידוע';
const CRD=p=>p.ai||p.lic==='הדמיית AI'?`${AIT} המקום או המנה בפועל עשויים להיראות אחרת`:p.by||p.lic?`צילום: ${esc(cleanBy(p.by))} · ${p.src?`<a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(p.lic||'')}</a>`:esc(p.lic||'')}`:'';
const credit=k=>{const c=CR[k];return c?`צילום: ${esc(cleanBy(c.by))} · <a href="${esc(c.src)}" target="_blank" rel="noopener">${esc(c.lic)}</a>`:'';};


/* ---------- איזון לילות: מה קורה כשמוסיפים או מורידים לילה ---------- */
let balLast=-1; // היעד שהמשתמש שינה עכשיו, לא מציעים לגעת בו
// המסלול לא מאוזן: יותר לילות מהימים בטיול, או לילות שלמים פנויים
function rvUnbal(){if(!R.stops.length)return false;const b=balInfo();return Math.ceil(b.diff-.25)>=1||Math.floor(-b.diff+.001)>=1;}
function balInfo(){const used=total(R.stops),cap=R.days;const fixed=!!(prof&&prof.d1&&prof.d2set);return{used,cap,diff:used-cap,fixed,nights:R.stops.reduce((a,s)=>a+s.n,0)};}
function balHTML(){if(!R.stops.length)return '';const b=balInfo();const over=Math.ceil(b.diff-.25),free=Math.floor(-b.diff+.001);
 const V=id=>value(byId(id),R.stops.filter(x=>x.id!==id).map(x=>x.id));
 const cut=R.stops.map((s,i)=>({s,i})).filter(o=>o.i!==balLast&&o.s.n>1).sort((x,y)=>(x.s.n<=byId(x.s.id).days[0])-(y.s.n<=byId(y.s.id).days[0])||V(x.s.id)/x.s.n-V(y.s.id)/y.s.n).slice(0,3);
 const grow=R.stops.map((s,i)=>({s,i})).filter(o=>o.i!==balLast&&o.s.n<byId(o.s.id).days[2]).sort((x,y)=>V(y.s.id)/y.s.n-V(x.s.id)/x.s.n).slice(0,3);
 const btn=(o,d)=>`<button type="button" class="balb" data-bal="${d}" data-bi="${o.i}">${d>0?'+':'−'}1 לילה ב${esc(byId(o.s.id).he)}<small>יהיו ${o.s.n+d}</small></button>`;
 const src=b.fixed?'תאריכי הטיסה':'הימים שבחרתם';
 if(over>=1)return `<div class="bal over${b.fixed?' hard':''}" role="status"><div class="balh"><b>${b.fixed?`חסרים ${over} לילות בתאריכי הטיסה`:`חריגה של ${over} ${over===1?'לילה':'לילות'}`}</b><span>המסלול צריך ${Math.ceil(b.used)} לילות, ו${src} נותנים ${b.cap}.</span></div>
  <p>${b.fixed?'הטיסה קבועה, אז מורידים לילה במקום אחר:':'מורידים לילה במקום אחר, או מאריכים את הטיול:'}</p><div class="balr">${cut.map(o=>btn(o,-1)).join('')}${b.fixed?'':`<button type="button" class="balb ext" data-bal="ext" data-bi="${over}">להאריך ל-${b.cap+over+1} ימים</button>`}</div>${b.fixed?'<button type="button" class="linkbtn" data-bal="dates">או לשנות את תאריכי הטיסה</button>':''}</div>`;
 if(free>=1)return `<div class="bal free" role="status"><div class="balh"><b>${free===1?'נשאר לילה פנוי':`נשארו ${free} לילות פנויים`}</b><span>${Math.floor(b.used)} מתוך ${b.cap} לילות מתוכננים.</span></div><p>${b.fixed?'הטיסה כבר קבועה, אז כדאי לנצל אותם:':'אפשר לנצל אותם, או לקצר את הטיול:'}</p><div class="balr">${grow.map(o=>btn(o,1)).join('')}${b.fixed?'':`<button type="button" class="balb ext" data-bal="shr" data-bi="${free}">לקצר ל-${b.cap-free+1} ימים</button>`}</div></div>`;
 return `<div class="bal ok" role="status"><div class="balh"><b>✓ המסלול מאוזן</b><span>${b.nights} לילות ביעדים${b.used-b.nights>=1?` ו-${b.used-b.nights} ${b.used-b.nights===1?'לילה':'לילות'} בנסיעת לילה`:''}, בדיוק לפי ${src}. ימי המעבר הם היום הראשון בכל יעד.</span></div></div>`;}
function bindBal(el,re){el.querySelectorAll('[data-bal]').forEach(x=>x.onclick=()=>{const a=x.dataset.bal,v=+x.dataset.bi;
 if(a==='1'||a==='-1'){const s=R.stops[v];s.n=Math.max(1,s.n+ +a);s.lock=true;}
 else if(a==='ext')R.days=Math.min(35,R.days+v);else if(a==='shr')R.days=Math.max(4,R.days-v);
 else if(a==='dates'){if(!$('#quiz').hidden){sk='fly';renderStep();}else showPlan(4);return;}
 saveR();re();});}
// "להוסיף יעד": כמה לילות מומלץ שם, והאם זה נכנס בימים שנשארו
function addInfo(c){const nn=planDays(c.d);const left=R.days-total(R.stops);const need=Math.ceil(c.extra-left-.25);
 return need<=0?`${nn} לילות מומלצים · נכנס בימים שנשארו`:`${nn} לילות מומלצים · צריך עוד ${need} ${need===1?'יום':'ימים'} בטיול`;}
/* רטט קל לתחושה: באנדרואיד דרך navigator.vibrate, באייפון (iOS 18 ומעלה) דרך מתג נסתר שהמערכת מרטיטה כשהוא מתחלף.
   רק בעקבות נגיעה של המשתמש, בלי רטט בגלילה רגילה, וכבוי למי שביקש פחות תנועה */
/* צלילים: מסונתזים בדפדפן (Web Audio), בלי קבצים ובלי עלות. שקטים ועדינים, ואפשר להשתיק בכפתור בסטודיו */
let SND=(()=>{try{return localStorage.getItem('vp_snd')!=='0';}catch(e){return true;}})(),ACX=null;
function acx(){if(!ACX){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ACX=new C();}if(ACX.state==='suspended')ACX.resume();return ACX;}
function tone(f1,f2,dur,vol,type,at){const c=acx();if(!c)return;const t=c.currentTime+(at||0);const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.02);}
function whoosh(up,dur){const c=acx();if(!c)return;const t=c.currentTime,n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(up?400:1600,t);f.frequency.exponentialRampToValueAtTime(up?1800:350,t+dur);
 const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+dur*.4);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(c.destination);s.start(t);s.stop(t+dur);}
function snd(kind){if(!SND)return;try{
 if(kind==='tick')tone(2100,1400,.025,.05,'triangle');
 else if(kind==='tap')tone(620,880,.07,.06,'sine');
 else if(kind==='up')tone(700,1050,.08,.06,'sine');
 else if(kind==='down')tone(700,480,.08,.06,'sine');
 else if(kind==='done'){[523,659,784,1047].forEach((f,i)=>tone(f,0,.32,.05,'sine',i*.09));}
 else if(kind==='land')whoosh(false,1.1);
 else if(kind==='takeoff')whoosh(true,1.1);
 else if(kind==='stop')tone(880,0,.18,.035,'sine');}catch(e){}}
function sndSync(){const b=document.getElementById('qsnd');if(!b)return;b.setAttribute('aria-pressed',SND);b.classList.toggle('off',!SND);b.title=SND?'השתקת צלילים':'הפעלת צלילים';
 b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/>${SND?'<path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>':'<path class="w" d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;}
document.addEventListener('click',e=>{const b=e.target.closest('#qsnd');if(!b)return;SND=!SND;if(!SND)tourMusic(false);else if(TOUR)tourMusic(true);try{localStorage.setItem('vp_snd',SND?'1':'0')}catch(x){}sndSync();if(SND)snd('tap');});
setTimeout(sndSync,0);
/* מוזיקת רקע לסיור: נוצרת בדפדפן בזמן אמת, בלי קובץ ובלי זכויות. סולם פנטטוני וייטנאמי, צלילי פריטה בסגנון דאן טראנה (ציתר),
   מלודיה של חליל במבוק עם ויברטו, ורצפת צליל רכה. משתתקת עם כפתור הצלילים */
const TM={on:false,g:null,iv:0,t:0,step:0};
function tmPluck(c,out,f,t,v){const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+1.2);
 o.type='triangle';o2.type='sine';o.frequency.setValueAtTime(f*1.012,t);o.frequency.exponentialRampToValueAtTime(f,t+.09);o2.frequency.setValueAtTime(f*2,t);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+2.2);const g2=c.createGain();g2.gain.value=.25;
 o.connect(g);o2.connect(g2).connect(g);g.connect(lp).connect(out);o.start(t);o2.start(t);o.stop(t+2.3);o2.stop(t+2.3);}
function tmFlute(c,out,f,t,d,v){const o=c.createOscillator(),g=c.createGain(),vib=c.createOscillator(),vg=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.18);
 vib.frequency.value=5.2;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.012,t+d*.5);vib.connect(vg).connect(o.frequency);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.setValueAtTime(v,t+d-.3);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(out);o.start(t);vib.start(t);o.stop(t+d+.05);vib.stop(t+d+.05);}
function tmPad(c,out,f,t,d){[1,1.5,2].forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m;o.detune.value=i*4-4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035/(i+1),t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05);});}
// מוזיקת רקע לסיור: "Vietnam Bamboo Flute" מאת VPRODMUSIC_Asia_BGM, ברישיון Pixabay Content License (חינם, גם מסחרי)
function tourMusic(on){const c=acx();if(!c)return;
 if(on){if(TM.on||!SND)return;TM.on=true;if(!TM.el){TM.el=new Audio('audio/tour.m4a');TM.el.loop=true;TM.el.preload='auto';try{TM.src=c.createMediaElementSource(TM.el);TM.g=c.createGain();TM.src.connect(TM.g).connect(c.destination);}catch(e){}}
  const g=TM.g;if(g){g.gain.cancelScheduledValues(c.currentTime);g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(.4,c.currentTime+2);}else TM.el.volume=.4;
  TM.el.currentTime=TM.pos||0;TM.el.play().catch(()=>{});}
 else{if(!TM.on)return;TM.on=false;const g=TM.g,el=TM.el;if(g){g.gain.cancelScheduledValues(c.currentTime);g.gain.setValueAtTime(g.gain.value,c.currentTime);g.gain.linearRampToValueAtTime(0,c.currentTime+1.2);}
  setTimeout(()=>{if(!TM.on&&el){TM.pos=el.currentTime;el.pause();}},1300);}}
let HPL=null,HPT=0;
function haptic(kind,sk2){snd(sk2||kind);try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const now=performance.now();if(now-HPT<45)return;HPT=now;
 if(navigator.vibrate&&!/iPhone|iPad|iPod/.test(navigator.userAgent)){navigator.vibrate(kind==='done'?[14,70,22]:kind==='tick'?5:9);return;}
 if(!HPL){HPL=document.createElement('label');HPL.setAttribute('aria-hidden','true');HPL.style.cssText='position:fixed;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;left:-99px;top:0';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;HPL.appendChild(i);document.body.appendChild(HPL);}
 HPL.click();if(kind==='done')setTimeout(()=>HPL&&HPL.click(),110);}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest('.opt,.chip,.mo,.mwr,.pctl button,.aty button,.tsp button,.rvopt,.balb,.savebtn,[data-nadj],[data-rv],[data-lk],[data-qs],[data-taste],.srb,li.rv,li.rvleg,li.rvfly,.vtourbtn,[data-tsp]');if(!t)return;
 const d=t.dataset.d||t.dataset.nadj||t.dataset.bal;haptic('tap',d==='1'||d==='+1'?'up':d==='-1'?'down':'tap');},true);
/* לינו מונפש: רצף תנוחות (img/lino/anim-N.webp) עם תזמון לכל תנוחה, בלולאה. תנוחה מתחלפת עם "קפיצה" קטנה */
// לינו מנופף וקופץ: 12 פריימים רציפים (wv-01..12), עם עצירה בעמידה בין סבב לסבב
const WVSEQ=[[1,1600],[2,110],[3,110],[4,120],[5,170],[6,170],[5,160],[6,170],[7,130],[8,150],[9,110],[10,230],[11,150],[12,140]];
function linoFlip(img){if(!img)return;const F={};for(let n=1;n<=12;n++){const i=new Image();i.src=`img/lino/wv-${String(n).padStart(2,'0')}.webp`;F[n]=i;}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let k=0;const step=()=>{if(!img.isConnected)return;const [n,ms]=WVSEQ[k%WVSEQ.length];k++;img.src=F[n].src;setTimeout(step,ms);};setTimeout(step,300);}
// [תנוחה, משך במ"ש, תנועה]: המעבר בין תנוחות בהצלבה רכה, ולכל תנוחה תנועה משלה כדי שירגיש רציף
const LSEQ=[[1,1100,'idle'],[2,1300,'wave'],[1,500,'idle'],[3,650,'jump'],[4,380,'land'],[1,900,'idle'],[5,1300,'wink'],[1,500,'idle'],[6,1500,'tilt'],[1,900,'idle']];
// קופסת הצלבה: שתי תמונות מתחלפות ברכות, ותנועה לפי data-mv
function lxBox(img,cls){if(!img)return null;const box=document.createElement('span');box.className='lbox '+(cls||'');img.replaceWith(box);const A=document.createElement('img'),B=document.createElement('img');[A,B].forEach(x=>{x.alt='';x.setAttribute('aria-hidden','true');box.appendChild(x);});A.src=img.src;A.className='on';let cur=A,nx=B;
 box.set=(src,mv)=>{if(!cur.src.endsWith(src)){nx.src=src;nx.className='on';cur.className='';const t=cur;cur=nx;nx=t;}box.dataset.mv='';void box.offsetWidth;box.dataset.mv=mv||'idle';};return box;}
function linoAnim(img,seq,pre){if(!img)return;seq=seq||LSEQ;pre=pre||'anim-';[...new Set(seq.map(x=>x[0]))].forEach(n=>{const i=new Image();i.src=`img/lino/${pre}${n}.webp`;});
 const box=document.createElement('span');box.className='lbox '+[...img.classList].filter(c=>c!=='lanim'&&c!=='lino').join(' ');img.replaceWith(box);
 const A=document.createElement('img'),B=document.createElement('img');[A,B].forEach(x=>{x.alt='';x.setAttribute('aria-hidden','true');box.appendChild(x);});A.src=`img/lino/${pre}${seq[0][0]}.webp`;A.className='on';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let k=0,cur=A,nx=B;
 const step=()=>{if(!box.isConnected)return;const [n,ms,mv]=seq[k%seq.length];k++;const src=`img/lino/${pre}${n}.webp`;
  if(!cur.src.endsWith(src)){nx.src=src;nx.className='on';cur.className='';const t=cur;cur=nx;nx=t;}
  box.dataset.mv=mv||'idle';setTimeout(step,ms);};step();}
/* ===== לינו המסביר: בכל מסך שצריך, לינו קופץ פעם אחת עם משפט קצר "מה עושים כאן".
   עקרונות: פעם אחת לכל מסך, לא חוסם (בועה בפינה, לא חלון), נעלם לבד או ב"הבנתי", ותמיד אפשר להחזיר בהקשה על לינו בכותרת ===== */
const COACH={
 'q-intro':['anim-2','היי, אני לינו! נענה יחד על כמה שאלות קצרות, ואבנה לכם מסלול. רוצים להכיר קודם? הקישו על צפון, מרכז או דרום.'],
 'q-likes':['coach-2','אפשר לבחור כמה דברים שרוצים. ככל שתבחרו יותר, המסלול יתאים לכם יותר.'],
 'q-top':['coach-3','גללו לצדדים או הקישו על החיצים, והביאו לזכוכית המגדלת את הדבר הכי חשוב. הוא יקבל משקל כפול.'],
 'q-names':['coach-4','השמות והגילאים לא חובה, אבל הם עוזרים לי להתאים מלונות ואטרקציות.'],
 'q-when':['coach-6','בחרו חודש, ותראו על המפה ובכרטיסים איך מזג האוויר בכל אזור. אפשר להחליף חודשים ולהשוות.'],
 'q-review':['coach-1','זה המסלול שבניתי. הקישו על יעד כדי להבין למה בחרתי בו, ושנו לילות או אמצעי מעבר אם בא לכם.'],
 'q-fly':['coach-5','יש כבר תאריך נחיתה? הזינו אותו ואחשב את כל השאר. אין? אפשר להחליט אחר כך.'],
 'p3':['coach-3','בחרו יעד בלוח המסלול, ושם סמנו מה עושים ואיפה ישנים. לא חייבים הכל עכשיו, אפשר בהדרגה.'],
 'p4':['coach-1','כאן סוגרים טיסה, מלונות ומעברים. כל מה שתסמנו כ"הוזמן" יתעדכן בכל המסלול.'],
 'p5':['coach-2','רשימה של מה לסגור מהבית לפני הטיסה. מסמנים כל דבר שסגרתם.'],
 'p6':['coach-6','כל הטיול במקום אחד. מכאן גם יוצרים את ספר הטיול להורדה.'],
 'dest':['coach-2','סמנו כל אטרקציה: חובה, אם יהיה זמן או לא מעניין. לפי זה אמליץ כמה לילות ואיפה לישון.'],
 'book':['coach-5','זה ספר הטיול שלכם. אפשר להוריד אותו כ-PDF ולפתוח גם בלי אינטרנט.']};
let COACHK=null,COACHT=0;
const coachSeen=k=>{try{return (JSON.parse(localStorage.getItem('vp_coach')||'{}'))[k];}catch(e){return 0;}};
const coachMark=k=>{try{const o=JSON.parse(localStorage.getItem('vp_coach')||'{}');o[k]=1;localStorage.setItem('vp_coach',JSON.stringify(o));}catch(e){}};
function coachHide(){const el=document.getElementById('coach');if(!el)return;el.classList.remove('in');clearTimeout(COACHT);setTimeout(()=>{if(!el.classList.contains('in'))el.hidden=true;},300);}
// לינו קופץ לבד רק בשלושה רגעים: פתיחת הסטודיו, המסלול מוכן, וההחלטות ביעד. בשאר המסכים - ראש קטן שנפתח בהקשה
const COAUTO=new Set(['q-intro','q-review','dest']);
function coachPeek(k){let b=document.getElementById('coachpk');if(!k){if(b)b.hidden=true;return;}
 if(!b){b=document.createElement('button');b.id='coachpk';b.type='button';b.setAttribute('aria-label','לינו מסביר מה עושים כאן');b.innerHTML='<img src="img/lino/coach-2.webp" alt="" aria-hidden="true">';document.body.appendChild(b);b.onclick=()=>{b.hidden=true;if(COACHK)coach(COACHK,true);};}
 b.hidden=false;b.classList.toggle('inq',!$('#quiz').hidden);b.classList.remove('pk');void b.offsetWidth;b.classList.add('pk');}
function coach(k,force){COACHK=k;if(!COACH[k]){coachHide();coachPeek(null);return;}if(!force&&coachSeen(k)){coachPeek(null);return;}
 if(!force&&!COAUTO.has(k)){coachHide();setTimeout(()=>{if(COACHK===k)coachPeek(k);},500);return;}coachPeek(null);
 setTimeout(()=>{if(COACHK!==k)return;let el=document.getElementById('coach');if(!el){el=document.createElement('div');el.id='coach';el.setAttribute('role','status');document.body.appendChild(el);}
  const [pose,t]=COACH[k];el.innerHTML=`<img src="img/lino/${pose}.webp" alt="" aria-hidden="true"><div class="cb"><p>${esc(t)}</p><button type="button" class="linkbtn" data-coachok>הבנתי</button></div>`;
  el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');el.classList.toggle('inq',!$('#quiz').hidden);coachMark(k);snd('tap');
  clearTimeout(COACHT);COACHT=setTimeout(coachHide,Math.max(7000,t.length*90));},force?0:650);}
document.addEventListener('click',e=>{if(e.target.closest('[data-coachok]')){coachHide();return;}
 if(e.target.closest('.qlogo')){const k=COACHK;if(k&&COACH[k]){e.preventDefault();e.stopPropagation();coach(k,true);}}},true);
/* לינו, הדמות של האפליקציה: מופיע ברגעים שבהם הוא עוזר - ברכה, חישוב, הצלחה, המתנה, ריק, תזכורת */
function LINO(p,c=''){return `<img class="lino ${c}" src="img/lino/${p}.webp" alt="" aria-hidden="true" decoding="async">`;}
/* ---------- סטודיו הטיול: מהיכרות עם המדינה ועד מסלול מוכן ---------- */
const SNIGHT=[['roof','רופטופ ונוף','sun','קוקטייל מעל העיר'],['bar','ברים וקוקטיילים','moon','מקומות עם אווירה'],['live','מוזיקה חיה','music','ג\'אז, להקות, הופעות'],['street','רחוב ושווקי לילה','road','אוכל, אנשים, המולה'],['show','מופעים','star','אש, מים ואורות'],['club','מסיבות ומועדונים','bolt','לרקוד עד מאוחר']];
const SFOOD=[['street','אוכל רחוב אותנטי','food','שרפרפים קטנים ומנות מהדוכן'],['chef','מסעדות שף ומישלן','star','ערב מיוחד אחד או שניים'],['cafe','בתי קפה מיוחדים','cup','קפה ביצה, גנים, בריכות קוי'],['cook','שיעור בישול ושווקים','leaf','מבשלים עם מקומיים'],['sea','פירות ים טריים','fish','בוחרים מהדלי'],['safe','מוכר ובטוח לבטן','heart','בלי הרפתקאות קולינריות']];
const SQ=['intro','who','booked','party','names','ages','likes','top','night','foodp','kosher','kroute','pace','budget','extra','when','days','build','review','fly','done'];
const SCH=[['היכרות',['intro']],['מי אתם',['who','booked','party','names','ages','likes','top','night']],['טעמים וסגנון',['foodp','kosher','kroute','pace','budget']],['פרטים',['extra']],['מתי וכמה',['when','days']],['המסלול',['build','review']],['טיסה',['fly','done']]];
const SDEF={who:STEPS[0],party:STEPS[1],ages:STEPS[2],likes:STEPS[4],pace:STEPS[5],budget:STEPS[6],kosher:STEPS[7],
 night:{k:'night',t:'איך נראה ערב מושלם?',s:'נמליץ על מקומות שמתאימים לכם ולגילאים שלכם. אפשר לבחור כמה',multi:true},
 foodp:{k:'foodp',t:'ומה חשוב לכם באוכל?',s:'וייטנאם היא מעצמת אוכל. אפשר לבחור כמה',multi:true}};
const RGN={N:{t:'הצפון',s:'הרים, מפרצים ותרבות',d:'האנוי, מפרץ האלונג, נין בין, סאפה והא ג\'יאנג. חורף קריר, קיץ חם ולח.',c:'#2fbf9b'},C:{t:'המרכז',s:'ערים עתיקות וחופים',d:'הואה, הוי אן, דה נאנג ומערות פונג נה. הכי יפה באביב ובקיץ.',c:'#f5a524'},S:{t:'הדרום',s:'עיר תוססת, דלתא ואיים',d:'הו צ\'י מין, דלתת המקונג, דאלאט ופו קוק. חם כל השנה.',c:'#ff7a3d'}};
const RLAT={N:18.4,C:13.0}; // גבולות האזורים במפה (קו רוחב)
const RCORE={N:['hanoi','halong','ninhbinh','sapa'],C:['hue','hoian','danang'],S:['hcmc','mekong','phuquoc']};
const VLB={hanoi:['e',0],halong:['s',0],ninhbinh:['e',2],sapa:['s',0],hagiang:['e',0],caobang:['s',0],phongnha:['e',0],hue:['e',0],danang:['s',-3],hoian:['s',7],quynhon:['e',0],nhatrang:['e',0],dalat:['e',0],muine:['s',4],hcmc:['e',-2],mekong:['s',6],phuquoc:['s',0],condao:['s',0]};
let sk='intro',sTimer=null;
const sIdx=()=>SQ.indexOf(sk);
const vpx=([l,a])=>{const M=window.VP_VNMAP;return[M.tx+M.k*l*Math.PI/180,M.ty-M.k*Math.log(Math.tan(Math.PI/4+a*Math.PI/360))];};
function regScore(r,m){const G={G:2,O:1,B:0};const v=RCORE[r].map(id=>{const S=(window.VP_SEASON||{})[id];return S?G[S.m[m-1]]:1;});const a=v.reduce((x,y)=>x+y,0)/v.length;return a>=1.5?'G':a>=.8?'O':'B';}
const SVV={G:['#2fbf9b','מצוין'],O:['#f5a524','אפשרי'],B:['#e0846a','פחות נוח']};
// המפה המאוירת: רק לתצוגה, בלי אריחים ובלי תלות ברשת
/* קו החוף במפה המאוירת: מסירים קוצים חדים של הנתונים, מעגלים פינות ומשמיטים שבבים זעירים, כדי שהחוף ייראה מצויר ולא משונן */
let VNICE=null;
function niceD(d,minA){const area=P=>{let s=0;for(let i=0,j=P.length-1;i<P.length;j=i++)s+=(P[j][0]-P[i][0])*(P[j][1]+P[i][1]);return Math.abs(s/2);};
 const despike=P=>{let ch=true,g=0;while(ch&&g++<6&&P.length>4){ch=false;const o=[],n=P.length;for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n];const v1=[a[0]-b[0],a[1]-b[1]],v2=[c[0]-b[0],c[1]-b[1]];const l1=Math.hypot(v1[0],v1[1]),l2=Math.hypot(v2[0],v2[1]);if((v1[0]*v2[0]+v1[1]*v2[1])/(l1*l2||1)>.82&&Math.min(l1,l2)<2.2){ch=true;continue;}o.push(b);}P=o;}return P;};
 const chaikin=(P,it)=>{for(let k=0;k<it;k++){const o=[],n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]);}P=o;}return P;};
 const thin=P=>{const o=[P[0]];for(const p of P){const q=o[o.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>.4)o.push(p);}return o;};
 return pathPolys(d).map(P=>{if(area(P)<minA)return '';P=despike(P);if(P.length<3)return '';P=thin(chaikin(P,2));return 'M'+P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L')+'Z';}).join('');}
const vnD=()=>VNICE||(VNICE=niceD(window.VP_VNMAP.vn,.8));
function vnSvg(){const M=window.VP_VNMAP;if(!M)return '';const VND=vnD();const yN=vpx([0,RLAT.N])[1],yC=vpx([0,RLAT.C])[1];
 const dots=D.map(d=>{const [x,y]=vpx(d.ll);const [sd,dy]=VLB[d.id]||['s',0];const core=d.tier==='core';
  return `<g class="vd${core?' core':''}" data-id="${d.id}" data-r="${REG[d.id]}"><circle class="vh" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11"/><circle class="vc" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${core?4.6:3.4}"/><text class="vlb" x="${(x+(sd==='s'?9:-9)).toFixed(1)}" y="${(y+4+dy).toFixed(1)}" text-anchor="${sd==='s'?'start':'end'}">${esc(d.he.replace('לולאת ',''))}</text><g class="vsc"><rect x="${(x-17).toFixed(1)}" y="${(y-27).toFixed(1)}" width="34" height="17" rx="8.5"/><text x="${x.toFixed(1)}" y="${(y-14.5).toFixed(1)}" text-anchor="middle"></text></g><circle class="vring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/></g>`;}).join('');
 return `<svg class="vnmap" viewBox="0 0 ${M.W} ${M.H}" role="img" aria-label="מפת וייטנאם"><defs><clipPath id="vclip"><path d="${VND}"/></clipPath><radialGradient id="vsea" cx="70%" cy="40%" r="80%"><stop offset="0" stop-color="#0c4a55"/><stop offset="1" stop-color="#05212a"/></radialGradient><linearGradient id="vland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b6b5e"/><stop offset=".5" stop-color="#22705a"/><stop offset="1" stop-color="#2a6a45"/></linearGradient><filter id="vglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <rect width="${M.W}" height="${M.H}" fill="url(#vsea)"/><path class="vnb" d="${M.nb}"/><path class="vland" d="${VND}"/>
 <g clip-path="url(#vclip)"><rect class="vrg" data-r="N" x="0" y="0" width="${M.W}" height="${yN.toFixed(1)}"/><rect class="vrg" data-r="C" x="0" y="${yN.toFixed(1)}" width="${M.W}" height="${(yC-yN).toFixed(1)}"/><rect class="vrg" data-r="S" x="0" y="${yC.toFixed(1)}" width="${M.W}" height="${(M.H-yC).toFixed(1)}"/><line class="vrdiv" x1="0" x2="${M.W}" y1="${yN.toFixed(1)}" y2="${yN.toFixed(1)}"/><line class="vrdiv" x1="0" x2="${M.W}" y1="${yC.toFixed(1)}" y2="${yC.toFixed(1)}"/></g>
 <path class="vcoast" d="${VND}"/><g class="vgrid" aria-hidden="true">${Array.from({length:14},(_,i)=>`<line x1="0" x2="${M.W}" y1="${(i+1)*M.H/15}" y2="${(i+1)*M.H/15}"/>`).join('')}${Array.from({length:8},(_,i)=>`<line y1="0" y2="${M.H}" x1="${(i+1)*M.W/9}" x2="${(i+1)*M.W/9}"/>`).join('')}</g><linearGradient id="vsw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fbf9b" stop-opacity="0"/><stop offset=".85" stop-color="#2fbf9b" stop-opacity=".28"/><stop offset="1" stop-color="#b9ffe9" stop-opacity=".9"/></linearGradient><rect class="vsweep" x="0" y="-120" width="${M.W}" height="120" fill="url(#vsw)"/><g class="vghost"></g>${CTY.filter(c=>!c[2]).map(([n,ll])=>{const [x,y]=vpx(ll);return `<text class="vcty" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${n}</text>`;}).join('')}<g class="vrt"></g><g class="vdots">${dots}</g><g class="vnums"></g><g class="vwx" aria-hidden="true"></g></svg>`;}
/* מזג האוויר על המפה בשלב "מתי נוסעים": אייקון מונפש לכל אזור לפי הממוצע הרב-שנתי (VP_CLIM) + טמפרטורת יום */
const WXREP={N:'hanoi',C:'hoian',S:'hcmc'},WXPOS={N:[358,72],C:[372,276],S:[342,636]};
const WXT={sun:'שמשי',hot:'חם ושמשי',part:'מעונן חלקית',mist:'אפור וטפטוף',cloud:'קריר ומעונן',showers:'מטחים קצרים',rain:'גשום',storm:'גשמים כבדים'};
function wxType(r,m){const c=((window.VP_CLIM||{})[WXREP[r]]||[])[m-1];if(!c)return null;const [hi,lo,mm,dd]=c;
 // ימי גשם בנתונים כוללים כל טפטוף, לכן הסיווג נשען בעיקר על כמות הגשם והחום
 const t=mm>=300?'storm':mm>=150?(hi>=30?'showers':'rain'):mm>=80?'part':hi<=24?(dd>=8?'mist':'cloud'):(hi<=26&&dd>=10)?'part':hi>=33?'hot':'sun';return {t,hi,lo,mm};}
function wxIcon(t){const sun=(cx,cy,r)=>`<g class="wsun" style="transform-origin:${cx}px ${cy}px"><g class="wrays">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,x1=cx+Math.cos(a)*(r+4),y1=cy+Math.sin(a)*(r+4),x2=cx+Math.cos(a)*(r+9),y2=cy+Math.sin(a)*(r+9);return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;}).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r}" class="wdisc"/></g>`;
 const cloud=(cls,dx=0,dy=0)=>`<path class="wcloud ${cls||''}" transform="translate(${dx} ${dy})" d="M-17 9h33a10 10 0 0 0 1-20 13 13 0 0 0-25-3 9 9 0 0 0-9 23z"/>`;
 const drops=(n,cls)=>Array.from({length:n},(_,i)=>`<path class="wdrop ${cls||''}" style="animation-delay:${(i*.27).toFixed(2)}s" d="M${-11+i*7.5} 14q-2 4 0 5.5q2-1.5 0-5.5z"/>`).join('');
 switch(t){
  case 'sun':return sun(0,0,11);
  case 'hot':return sun(0,-4,10)+`<path class="wheat" d="M-12 17q4-3 8 0t8 0t8 0"/><path class="wheat d2" d="M-9 23q4-3 8 0t8 0t8 0"/>`;
  case 'part':return sun(8,-8,8)+cloud('',-2,4);
  case 'cloud':return cloud('cool',0,0)+`<path class="wdrift" d="M-14 17h20"/>`;
  case 'mist':return cloud('grey',0,-4)+`<path class="wdrift" d="M-16 12h26"/><path class="wdrift d2" d="M-10 18h24"/>`;
  case 'showers':return sun(9,-9,7)+cloud('',-2,1)+drops(3);
  case 'rain':return cloud('grey',0,-2)+drops(4);
  case 'storm':return cloud('dark',0,-3)+`<path class="wbolt" d="M1 4l-6 9h5l-3 9 9-12h-5l3-6z"/>`+drops(3,'heavy');}
 return '';}
function vizWeather(m){const v=$('#qviz');if(!v)return;const g=v.querySelector('.vwx');if(!g)return;
 if(!m){g.innerHTML='';return;}
 g.innerHTML=['N','C','S'].map((r,k)=>{const w=wxType(r,m);if(!w)return '';const [x,y]=WXPOS[r];
  const gr=regScore(r,m),bad=gr==='B'||w.t==='storm';
  return `<g class="wxr wt-${w.t}${bad?' bad':gr==='O'?' meh':''}${RZ&&RZ!==r?' dim':''}" data-r="${r}" style="animation-delay:${k*.12}s"><g class="wxs" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})"><g transform="scale(1.85)"><circle class="wbg" r="25"/>${bad?'<circle class="wflash" r="24"/>':''}${wxIcon(w.t)}</g><text class="wtmp" x="0" y="73" text-anchor="middle">${w.hi}°</text></g><title>${RGN[r].t}: ${WXT[w.t]}, כ-${w.hi}° ביום</title></g>`;}).join('');
 const sv=v.querySelector('svg');if(sv)wxScale(sv,(sv.getAttribute('viewBox')||'').split(/\s+/).map(Number)[2]/window.VP_VNMAP.W);}
/* זום לאזור בשלב "מתי": לחיצה על כרטיס אזור מקרבת אליו את המפה, לחיצה נוספת מרחיקה */
let RZ=null,RZA=0;
function wxScale(sv,k){if(!(k>0))return;const s=k<.99?Math.max(k*1.25,.3):1;const vb=(sv.getAttribute('viewBox')||'').split(/\s+/).map(Number),M=window.VP_VNMAP;const f=M?Math.min(1,Math.max(0,(M.W-vb[2])/(M.W*.35))):0;
 sv.querySelectorAll('.vwx .wxs').forEach(g=>{let x=+g.dataset.x,y=+g.dataset.y;const r=g.parentNode.dataset.r;
  if(RZ&&r===RZ&&f>0){const tx=vb[0]+vb[2]-58*s,ty=vb[1]+58*s;x+=(tx-x)*f;y+=(ty-y)*f;}
  g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`);});}
function vbTo(sv,to,ms){cancelAnimationFrame(RZA);const M=window.VP_VNMAP;const fr=(sv.getAttribute('viewBox')||`0 0 ${M.W} ${M.H}`).split(/\s+/).map(Number);const t0=performance.now();
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const st=now=>{const f=rm?1:Math.min(1,(now-t0)/ms),e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;const vb=fr.map((v,i)=>v+(to[i]-v)*e);sv.setAttribute('viewBox',vb.map(z=>z.toFixed(1)).join(' '));wxScale(sv,vb[2]/M.W);if(f<1)RZA=requestAnimationFrame(st);};
 RZA=requestAnimationFrame(st);}
function regZoom(r){const v=$('#qviz'),sv=v&&v.querySelector('svg'),M=window.VP_VNMAP;if(!sv||!M)return;RZ=r||null;
 let to=[0,0,M.W,M.H];
 if(RZ){const pts=[...sv.querySelectorAll(`.vd[data-r="${RZ}"] .vc`)].map(c=>[+c.getAttribute('cx'),+c.getAttribute('cy')]);
  const foc={N:['hanoi','halong','ninhbinh','sapa'],S:['hcmc','mekong','phuquoc','muine']}[RZ];if(foc){pts.length=0;foc.forEach(id=>{const d=byId(id);if(d)pts.push(vpx(d.ll));});}
  const ar=M.H/M.W,x0=Math.min(...pts.map(p=>p[0]))-22,x1=Math.max(...pts.map(p=>p[0]))+34,y0=Math.min(...pts.map(p=>p[1]))-22,y1=Math.max(...pts.map(p=>p[1]))+22;
  let w=Math.min(M.W,Math.max(110,x1-x0,(y1-y0)/ar)),h=w*ar;const x=Math.min(Math.max(0,(x0+x1)/2-w/2),M.W-w),y=Math.min(Math.max(0,(y0+y1)/2-h/2),M.H-h);to=[x,y,w,h];}
 vbTo(sv,to,650);v.classList.toggle('rzoom',!!RZ);{let zb=v.querySelector('.rzout');if(RZ&&!zb){zb=document.createElement('button');zb.type='button';zb.className='rzout';zb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 10.5h6"/></svg>כל המפה';zb.onclick=e=>{e.stopPropagation();regZoom(null);if(sk==='intro'){document.querySelectorAll('.rgn').forEach(x=>x.classList.remove('on'));vizRegions('all');}};v.appendChild(zb);}if(!RZ&&zb)zb.remove();}
 sv.querySelectorAll('.vwx .wxr').forEach(g=>g.classList.toggle('dim',!!RZ&&g.dataset.r!==RZ));
 document.querySelectorAll('#mwx .mwr').forEach(c=>{const on=c.dataset.r===RZ;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on);});}
function rzReset(){{const zb=document.querySelector('#qviz .rzout');if(zb)zb.remove();}if(!RZ)return;RZ=null;cancelAnimationFrame(RZA);const sv=$('#qviz svg'),M=window.VP_VNMAP;if(sv&&M){sv.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);wxScale(sv,1);}const v=$('#qviz');if(v)v.classList.remove('rzoom');}
function vizRegions(mode,m){const v=$('#qviz');if(!v)return;v.querySelectorAll('.vrg').forEach(r=>{const k=r.dataset.r;let c='',o=0;
 if(mode==='season'&&m){const g=regScore(k,m);c=SVV[g][0];o=.42;}else if(mode&&mode===k){c=RGN[k].c;o=.5;}else if(mode==='all'){c=RGN[k].c;o=.28;}
 r.style.fill=c||'transparent';r.style.opacity=o;});v.classList.toggle('rgdiv',!!mode);
 v.querySelectorAll('.vd').forEach(g=>g.classList.toggle('lit',mode==='all'||mode==='season'||g.dataset.r===mode));}
/* המפה המאוירת מפושטת, אז כביש שצמוד לגבול (קאו באנג, הא ג'יאנג, לאנג סון) יכול לצאת ממנה בציור.
   נקודות נסיעה יבשתית שנופלות מחוץ לקו המדינה נמשכות פנימה לקו, כדי שהמסלול לא ייראה כאילו עובר בסין */
let VPOLY=null;
function vpoly(){if(VPOLY)return VPOLY;const M=window.VP_VNMAP;const L=[];let c=null;String(M&&M.vn||'').replace(/([MLZmlz])([^MLZmlz]*)/g,(_,k,a)=>{const n=a.trim().split(/[\s,]+/).filter(Boolean).map(Number);if(k==='M'||k==='m'){c=[];L.push(c);}for(let i=0;i+1<n.length;i+=2)c.push([n[i],n[i+1]]);});return VPOLY=L;}
function vIn([x,y]){let r=false;for(const P of vpoly())for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)r=!r;}return r;}
function vClamp(p){if(vIn(p))return p;const P=vpoly()[0];if(!P)return p;let best=null,bd=1e9;
 for(let i=0,j=P.length-1;i<P.length;j=i++){const [ax,ay]=P[j],[bx,by]=P[i];const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((p[0]-ax)*dx+(p[1]-ay)*dy)/l;t=Math.max(0,Math.min(1,t));const q=[ax+dx*t,ay+dy*t];const d=(q[0]-p[0])**2+(q[1]-p[1])**2;if(d<bd){bd=d;best=q;}}
 if(!best||bd>30*30)return p;const d=Math.sqrt(bd)||1,ux=(best[0]-p[0])/d,uy=(best[1]-p[1])/d;const q=[best[0]+ux*1.6,best[1]+uy*1.6];return vIn(q)?q:best;}
function segPx(sg){const P0=sg.c.map(vpx);if(sg.m==='fly'||sg.m==='sea'||P0.length<2)return P0;
 const P=[P0[0]];for(let i=1;i<P0.length;i++){const a=P0[i-1],b=P0[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(d/4);for(let k=1;k<=n;k++)P.push([a[0]+(b[0]-a[0])*k/(n+1),a[1]+(b[1]-a[1])*k/(n+1)]);P.push(b);}
 return P.map((p,i)=>i===0||i===P.length-1?p:vClamp(p));}
// המסלול על המפה המאוירת, לפי הכבישים האמיתיים
function vizRoute(anim){const v=$('#qviz');if(!v)return;const g=v.querySelector('.vrt'),nu=v.querySelector('.vnums');if(!g)return;g.innerHTML='';nu.innerHTML='';
 const S=R.stops;v.querySelectorAll('.vd').forEach(x=>{const i=S.findIndex(s=>s.id===x.dataset.id);x.classList.toggle('on',i>=0);x.classList.toggle('off',i<0);});
 const ex=exitOf();v.querySelectorAll('.vd').forEach(x=>{const on=ex&&x.dataset.id===ex&&!S.some(s=>s.id===ex);x.classList.toggle('exitd',!!on);if(on)x.classList.remove('off');});
 const T=anim?(typeof anim==='number'?anim:.55):0,T0=0;let h='',n='';
 for(const [a,b,i,ret] of legPairs()){const geo=legGeom(a,b);const c=ret?'#cfd9d6':LEGC[(i-1)%LEGC.length];
  geo.seg.forEach(sg=>{const d='M'+segPx(sg).map(p=>p.map(z=>z.toFixed(1)).join(',')).join('L');
   h+=`<path class="vleg m-${sg.m}${ret?' ret':''}" data-i="${i}" pathLength="1" d="${d}" style="--c:${c};--d:${(T0+T*i).toFixed(2)}s"/>`;});}
 S.forEach((s,i)=>{const [x,y]=vpx(byId(s.id).ll);const pl=RVLIVE()?`<g class="vnts"><rect x="${(x-20).toFixed(1)}" y="${(y+12).toFixed(1)}" width="40" height="15" rx="7.5"/><text x="${x.toFixed(1)}" y="${(y+23).toFixed(1)}" text-anchor="middle">${s.n} ${s.n===1?'לילה':'לילות'}</text></g>`:'';
  n+=`<g class="vnum" data-i="${i}" style="--d:${(T*i+.1).toFixed(2)}s"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle">${i+1}</text>${pl}</g>`;});
 g.innerHTML=h;nu.innerHTML=n;v.classList.toggle('anim',!!anim);if(anim){void v.offsetWidth;v.classList.add('go');}}
/* סיור במסלול: לחיצה על המפה הקטנה אחרי החישוב. המפה גדלה, סמן עם אייקון התחבורה נוסע מיעד ליעד,
   בכל יעד מופיע כמה לילות, ובכל מעבר כמה זמן ובמה. לחיצה נוספת מקטינה בחזרה. */
const TICO={fly:'<path d="M-8 1.5l6-1 3.5-7h2.6l-1.8 7 5.2.8 1.8-2.6h1.8l-.9 3.4.9 3.4h-1.8l-1.8-2.6-5.2.8 1.8 7h-2.6l-3.5-7-6-1z"/>',
 car:'<path d="M-9 3v-3l2.5-5h10l3.5 5h2v3z"/><circle cx="-5" cy="4.5" r="2.2"/><circle cx="5" cy="4.5" r="2.2"/>',
 bus:'<rect x="-9" y="-7" width="18" height="12" rx="2.5"/><circle cx="-5" cy="6" r="2.2"/><circle cx="5" cy="6" r="2.2"/>',
 train:'<rect x="-6.5" y="-8.5" width="13" height="14" rx="3.5"/><path d="M-4 9l-2 3M4 9l2 3" class="ts"/>',
 boat:'<path d="M-10 2h20l-4.5 6h-11z"/><path d="M-1 -9v10h8z"/>'};
const TKIND={fly:'טיסה',bus:'אוטובוס',train:'רכבת',car:'נסיעה',boat:'נסיעה ומעבורת'};
const hrsT=h=>h<1?'פחות משעה':h<1.75?'כשעה':`כ-${Math.round(h)} שעות`;
let TOUR=null;
function vbAnim(svg,to,ms){const fr=(svg.getAttribute('viewBox')||'0 0 420 760').split(/\s+/).map(Number);const t0=performance.now();
 const st=now=>{const f=Math.min(1,(now-t0)/ms),e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;svg.setAttribute('viewBox',fr.map((v,i)=>(v+(to[i]-v)*e).toFixed(1)).join(' '));if(f<1&&TOUR)TOUR.vr=requestAnimationFrame(st);};
 if(TOUR)cancelAnimationFrame(TOUR.vr);requestAnimationFrame(st);}
function vbFit(pts,minW){const M=window.VP_VNMAP,W=M.W,H=M.H,ar=H/W;let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
 let w=Math.max(minW,(x1-x0)*1.7,(y1-y0)*1.5/ar);w=Math.min(W,w);const h=w*ar;let cx=(x0+x1)/2,cy=(y0+y1)/2;let x=Math.min(Math.max(0,cx-w/2),W-w),y=Math.min(Math.max(0,cy-h/2),H-h);return [x,y,w,h];}
// התיאור בסיור מותאם למי שנוסע: מורידים ניסוחים שלא שייכים להרכב, ומוסיפים שורה אחת למה זה מתאים דווקא לכם
function tourDesc(d,last){let b=d.blurb||'';const w=prof&&!prof.skipped?prof.who:'';
 if(w!=='family')b=b.replace(/\s*נוחה? למשפחות\.?/,'');if(!last)b=b.replace(/\s*סיום מושלם למסלול\.?/,'');
 let m=null;try{m=prof&&!prof.skipped?match(d):null;}catch(e){}const p=m&&m.plus?m.plus.filter(x=>!/^עונה מצוינת|^פחות/.test(x)):[];
 return p.length?`${b.trim()} ${p[0].replace(', מה שהכי חשוב לכם','')}.`.replace(/\.\./g,'.'):b.trim();}
function vizTourStop(){if(!TOUR)return;cancelAnimationFrame(TOUR.raf);cancelAnimationFrame(TOUR.vr);clearTimeout(TOUR.t);clearTimeout(TOUR.t2);TOUR=null;VBA=null;{const sv=$('#qviz svg');const M=window.VP_VNMAP;if(sv&&M)sv.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);}{const t=$('#qviz .tph');if(t)t.remove();}tourMusic(false);const q=$('#quiz');q.classList.remove('tour');{const v=$('#qviz');if(v)v.classList.remove('tnight');}const g=$('#qviz .vtour');if(g)g.innerHTML='';const c=$('#qviz .tcap');if(c)c.remove();}
const TSPD=[['רגוע',2.1],['רגיל',1],['מהיר',.55]];let TSP=(()=>{try{let v=+localStorage.getItem('vp_tsp');if(v===1.6)v=2.1;return TSPD.some(x=>x[1]===v)?v:1;}catch(e){return 1;}})();
const APID={HAN:'hanoi',DAD:'danang',SGN:'hcmc',PQC:'phuquoc',HUI:'hue',CXR:'nhatrang',DLI:'dalat',VDO:'halong',VCL:'hoian',UIH:'quynhon',VDH:'phongnha'};
const apPt=(id)=>{const ap=apOf(id)||[];const d=byId(APID[ap[0]])||D.find(x=>x.he===ap[1])||byId(id);return{ap,d,p:vpx(d.ll)};};
function tcapSet(o){const c=$('#qviz .tcap');if(!c)return;c.querySelector('.tcn').textContent=o.n||'';c.querySelector('.tci').innerHTML=o.ico||'';c.classList.toggle('lg',!!o.lg);
 c.querySelector('.tct').textContent=o.t||'';c.querySelector('.tcs').textContent=o.s||'';const d=c.querySelector('.tcd');d.textContent=o.d||'';d.hidden=!o.d;const al=c.querySelector('.tca');al.textContent=o.a||'';al.hidden=!o.a;
 const r=c.querySelector('.tcr');r.hidden=!o.fin;const bx=c.querySelector('.tcb');bx.classList.remove('in');void bx.offsetWidth;bx.classList.add('in');}
/* ===== סיור במסלול: מפה מאוירת, כלי תחבורה שנוסעים על הדרך, מצלמה שעוקבת, ומדבקת נוף בכל יעד =====
   ציורי כלי התחבורה והיעדים נטענים מ-img/tour אם קיימים, ואם לא - ציור וקטורי מובנה ותמונת היעד */
const NSV='http://www.w3.org/2000/svg';
const TIMG={};function tImg(n){if(TIMG[n]!==undefined)return TIMG[n];TIMG[n]=null;const i=new Image();i.onload=()=>{TIMG[n]=i.src;};i.onerror=()=>{TIMG[n]=false;};i.src='img/tour/'+n+'.webp';return null;}
// כלי תחבורה וקטוריים במבט צד, פונים ימינה, הגלגלים על y=0, רוחב כ-48
const VGL={
 plane:'<path d="M-22-9c6-3 30-4 38-1 4 1.5 7 4 7 5s-3 3-7 3.5c-10 1-30 1-38-1-3-1-3-5 0-6.5z" fill="#f3efe4"/><path d="M-22-4c10 2 28 2.5 45 0-3 2-6 3.5-10 4-11 1-26 .6-35-1.5z" fill="#0b6b5e"/><path d="M-21-9l-6-11h6l9 10z" fill="#0b6b5e"/><path d="M-4-4l-10 11h6l14-9z" fill="#2fbf9b"/><path d="M-20-6.5h40" stroke="#F5A524" stroke-width="1.6"/><g fill="#0b3b42">'+[0,1,2,3,4,5].map(i=>`<circle cx="${-12+i*5}" cy="-9.5" r="1.3"/>`).join('')+'</g><path d="M17-10c3 0 5 1.5 6 3h-6z" fill="#7fe3c9"/>',
 bus:'<rect x="-24" y="-24" width="46" height="21" rx="6" fill="#0b6b5e"/><rect x="-24" y="-24" width="46" height="5" rx="3" fill="#2fbf9b"/><path d="M-22-14h40" stroke="#F5A524" stroke-width="1.6"/><g fill="#cfeee6">'+[0,1,2,3].map(i=>`<rect x="${-20+i*9}" y="-21" width="7" height="5" rx="1.5"/>`).join('')+'<path d="M15-21h5c1.5 0 2 1 2 2v7h-7z"/></g><rect x="-20" y="-30" width="22" height="6" rx="2" fill="#F5A524"/><circle cx="-13" cy="-2" r="4.2" fill="#0b2a30"/><circle cx="-13" cy="-2" r="1.6" fill="#9fb"/><circle cx="12" cy="-2" r="4.2" fill="#0b2a30"/><circle cx="12" cy="-2" r="1.6" fill="#9fb"/>',
 train:'<rect x="-26" y="-20" width="20" height="15" rx="3" fill="#f3efe4"/><rect x="-26" y="-20" width="20" height="4" rx="2" fill="#0b6b5e"/><rect x="-4" y="-22" width="27" height="17" rx="4" fill="#0b6b5e"/><path d="M23-14c4 0 6 4 6 9h-6z" fill="#0b6b5e"/><rect x="0" y="-19" width="7" height="6" rx="1.5" fill="#cfeee6"/><rect x="10" y="-19" width="7" height="6" rx="1.5" fill="#cfeee6"/><path d="M-4-10h33" stroke="#F5A524" stroke-width="1.8"/><g fill="#9fd3c6"><rect x="-23" y="-15" width="5" height="4" rx="1"/><rect x="-15" y="-15" width="5" height="4" rx="1"/></g><g fill="#0b2a30">'+[-21,-11,2,16].map(x=>`<circle cx="${x}" cy="-3" r="3"/>`).join('')+'</g><rect x="6" y="-27" width="4" height="6" rx="1" fill="#0b3b42"/>',
 car:'<path d="M-21-5v-7c0-2 1.5-3 3-3.5l7-2.5 7-6c1.5-1.2 3-1.5 5-1.5h9c2 0 3.5 1 4.5 2.5l4 6.5 3.5 1c2 .6 3 2 3 4v6.5z" fill="#ff7a3d"/><path d="M-6-17l6-5.5h7v5.5zM9-22.5h5c1 0 2 .6 2.6 1.6l2.6 3.9H9z" fill="#cfeee6"/><path d="M-21-9h43" stroke="#f3efe4" stroke-width="1.5"/><circle cx="-11" cy="-4" r="4.5" fill="#0b2a30"/><circle cx="-11" cy="-4" r="1.7" fill="#f3efe4"/><circle cx="13" cy="-4" r="4.5" fill="#0b2a30"/><circle cx="13" cy="-4" r="1.7" fill="#f3efe4"/>',
 boat:'<path d="M-24-8h48l-7 9h-36z" fill="#f3efe4"/><path d="M-24-8h48l-2 3h-45z" fill="#0b6b5e"/><rect x="-10" y="-18" width="18" height="10" rx="2.5" fill="#2fbf9b"/><rect x="-6" y="-16" width="5" height="4" rx="1" fill="#cfeee6"/><rect x="1" y="-16" width="5" height="4" rx="1" fill="#cfeee6"/><path d="M-2-18v-7l9 4z" fill="#F5A524"/>',
 junk:'<path d="M-24-8c10 2 38 2 48-2l-6 10h-36z" fill="#8a5a2b"/><path d="M-6-9v-24M8-9v-20" stroke="#5b3a1a" stroke-width="1.5"/><path d="M-5-32c7 1 8 6 7 20h-8c2-7 2-13 1-20zM9-28c5 1 6 5 5 16h-6c1-5 1-11 1-16z" fill="#e8743b"/><path d="M-5-26h8M-5-20h8M9-23h5M9-18h5" stroke="#b8501f" stroke-width=".8"/>',
 moto:'<circle cx="-12" cy="-5" r="5" fill="none" stroke="#0b2a30" stroke-width="2.6"/><circle cx="13" cy="-5" r="5" fill="none" stroke="#0b2a30" stroke-width="2.6"/><path d="M-12-5l7-8h11l7 8" stroke="#ff7a3d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-6-14h14l3-3" stroke="#0b3b42" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="2" cy="-25" r="6" fill="#F5C842"/><path d="M-3-27a6 6 0 0 1 11-1z" fill="#2fbf9b"/><path d="M-1-19l3 6" stroke="#F5C842" stroke-width="4" stroke-linecap="round"/><rect x="-9" y="-24" width="7" height="9" rx="2" fill="#0b6b5e"/>'};
// ציורי כלי התחבורה (img/tour): רוחב ביחידות הציור, ויחס גובה לרוחב
const VART={plane:[54,184/360],bus:[50,263/360],train:[62,160/360],car:[46,250/360],boat:[50,230/360],junk:[48,288/360],moto:[38,352/360]};
const tourPre=()=>{Object.keys(VGL).forEach(k=>tImg('v-'+k));(R.stops||[]).forEach(s=>tImg('lm-'+s.id));};
const VKIND=(lg,a,b)=>lg.k==='fly'?'plane':lg.k==='bus'?'bus':lg.k==='train'?'train':lg.k==='boat'?((a.id==='halong'||b.id==='halong')?'junk':'boat'):((a.id==='hagiang'||b.id==='hagiang'||a.id==='caobang'||b.id==='caobang')?'moto':'car');
// יחידות מפה לפיקסל מסך, לפי רוחב תיבת התצוגה
var VBA=null;// בזמן הסיור: יחס הגובה/רוחב של המסגרת, כדי שהמפה תמלא אותה בלי שוליים ריקים
function upxOf(svg,vbw){const r=svg.getBoundingClientRect(),M=window.VP_VNMAP,ar=VBA||M.H/M.W;const sc=Math.min(r.width/vbw,r.height/(vbw*ar))||1;return 1/sc;}
const vbGet=svg=>(svg.getAttribute('viewBox')||'0 0 420 760').split(/\s+/).map(Number);
function vbClamp(x,y,w){const M=window.VP_VNMAP,ar=VBA||M.H/M.W;w=Math.max(40,Math.min(Math.max(M.W,M.H/ar),w));const h=w*ar;return [w>M.W?(M.W-w)/2:Math.min(Math.max(0,x),M.W-w),h>M.H?(M.H-h)/2:Math.min(Math.max(0,y),M.H-h),w,h];}
/* ----- המפה המאוירת: נבנית פעם אחת מתוך קו החוף האמיתי, ומופיעה רק בסיור ----- */
function pathPolys(d){const L=[];let c=null;String(d||'').replace(/([MLZmlz])([^MLZmlz]*)/g,(_,k,a)=>{const n=a.trim().split(/[\s,]+/).filter(Boolean).map(Number);if(k==='M'||k==='m'){c=[];L.push(c);}for(let i=0;i+1<n.length;i+=2)c.push([n[i],n[i+1]]);});return L;}
function inPolys(L,[x,y]){let r=false;for(const P of L)for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)r=!r;}return r;}
function vDeco(svg){if(svg.querySelector('.vdeco'))return;const M=window.VP_VNMAP;const NB=pathPolys(M.nb);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const near=(p,r)=>D.some(d=>{const q=vpx(d.ll);return Math.hypot(q[0]-p[0],q[1]-p[1])<r;});
 const sea=p=>!vIn(p)&&!inPolys(NB,p)&&p[0]>8&&p[0]<M.W-8&&p[1]>8&&p[1]<M.H-8;
 const P=a=>vpx(a);let h='';
 // נהרות
 const RIV=[[[103.97,22.5],[104.4,22.15],[104.87,21.72],[105.2,21.45],[105.43,21.3],[105.7,21.12],[105.85,21.03],[106.05,20.65],[106.17,20.42],[106.45,20.25],[106.6,20.2]],
  [[105.05,10.95],[105.12,10.7],[105.43,10.38],[105.78,10.03],[106.0,9.75],[106.25,9.55]],[[105.2,10.9],[105.63,10.46],[105.97,10.3],[106.36,10.36],[106.75,10.22]],[[106.36,10.36],[106.55,10.05],[106.65,9.85]]];
 RIV.forEach(r=>{h+=`<path class="vriv" d="M${r.map(P).map(p=>p.map(z=>z.toFixed(1)).join(',')).join('L')}"/>`;});
 // שדות אורז בדלתות
 [[105.9,20.8],[106.2,20.5],[105.65,20.95],[106.05,20.3],[105.4,10.2],[105.8,9.9],[105.9,10.45],[105.25,10.55],[106.1,9.85],[105.6,10.65]].forEach(a=>{const [x,y]=P(a);if(!vIn([x,y])||near([x,y],7))return;const r=(rnd()*40-20).toFixed(0);h+=`<g class="vrice" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"><rect x="-4.5" y="-2.6" width="9" height="5.2" rx="1.4"/><path d="M-3.2-.9h6.4M-3.2 .9h6.4"/></g>`;});
 // הרים
 [[103.5,22.25],[103.85,21.85],[104.3,22.7],[103.3,21.55],[104.05,21.25],[104.55,22.95],[105.1,23.0],[105.6,22.55],[106.0,22.25],[105.3,22.85],[103.1,22.2],[104.8,20.6],[105.0,19.55],[105.45,18.85],[106.0,18.05],[106.45,17.3],[107.15,16.35],[107.55,15.65],[107.85,15.0],[108.05,14.4],[108.25,13.55],[107.95,12.75],[108.45,12.25],[107.7,12.1],[108.15,14.0],[107.5,13.2]].forEach((a,i)=>{const p=P(a);if(!vIn(p)||near(p,10))return;const s=(0.85+rnd()*.5).toFixed(2);h+=`<g class="vmt" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><use href="#vmtn" transform="scale(${i%3?s:-s} ${s})"/></g>`;});
 // דקלים ואורנים
 [[108.15,10.98],[109.18,12.3],[103.98,10.25],[106.6,8.72],[109.2,13.82],[108.25,16.05]].forEach(a=>{let p=P(a);if(!vIn(p)||near(p,5))p=[p[0]-6,p[1]];h+=`<g class="vpalm" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><use href="#vpalm"/></g>`;});
 [[108.5,11.9],[108.3,11.75],[108.6,12.05]].forEach(a=>{const p=P(a);if(!vIn(p)||near(p,5))return;h+=`<g class="vpine" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><use href="#vpine"/></g>`;});
 // איי קארסט במפרץ האלונג ובאי קאט בא
 let ks='';for(let i=0;i<40&&ks.split('<use').length<18;i++){const a=[106.95+rnd()*.75,20.68+rnd()*.33];const p=P(a);if(!sea(p))continue;const s2=(0.55+rnd()*.5).toFixed(2);ks+=`<g class="vkarst" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${s2})"><use href="#vkst"/></g>`;}
 h+=ks;
 // גלים בים
 let wv='';for(let y=20;y<M.H-15;y+=26)for(let x=14;x<M.W-14;x+=30){const p=[x+rnd()*14-7,y+rnd()*10-5];if(!sea(p)||rnd()<.45)continue;wv+=`<path class="vwave" style="animation-delay:-${(rnd()*4).toFixed(1)}s" d="M${(p[0]-6).toFixed(1)} ${p[1].toFixed(1)}q3-3 6 0t6 0"/>`;}
 // סירות קטנות, עננים, ורד רוחות
 const boats=[[330,240],[400,470],[300,660],[150,735],[395,330]].filter(sea).map((p,i)=>`<g class="vsail" style="animation-delay:-${i*1.3}s" transform="translate(${p[0]} ${p[1]})"><use href="#vsail"/></g>`).join('');
 const clouds=[[120,250],[330,130],[250,520],[90,610]].map((p,i)=>`<g class="vcloud" style="animation-delay:-${i*7}s" transform="translate(${p[0]} ${p[1]})"><use href="#vcld"/></g>`).join('');
 const cp=[[372,680],[380,640],[360,700]].find(sea)||[380,690];
 const comp=`<g class="vcomp" transform="translate(${cp[0]} ${cp[1]})"><circle r="17" fill="rgba(4,24,29,.35)" stroke="rgba(243,239,228,.35)"/><path d="M0-15L3.5 0 0 15-3.5 0z" fill="#f3efe4" opacity=".85"/><path d="M0-15L3.5 0H-3.5z" fill="#F5A524"/><path d="M-15 0L0-3 15 0 0 3z" fill="#f3efe4" opacity=".45"/><text y="-19" text-anchor="middle">N</text></g>`;
 const defs=`<defs><radialGradient id="vland3" cx="45%" cy="35%" r="85%"><stop offset="0" stop-color="#3f8f6c"/><stop offset=".55" stop-color="#2f7a5c"/><stop offset="1" stop-color="#2a6a4c"/></radialGradient>
 <symbol id="vmtn" overflow="visible"><path d="M-11 0L-3-13 5 0z" fill="#235847"/><path d="M-3-13L5 0H-1z" fill="#1a4638"/><path d="M-5.2-9.4L-3-13-.8-9.6-2-10.4z" fill="#e8efe9"/><path d="M-1 0L7-10 15 0z" fill="#2b6a54"/><path d="M7-10L15 0H9z" fill="#1f5242"/></symbol>
 <symbol id="vpalm" overflow="visible"><path d="M0 0c.5-4 1-7 0-11" stroke="#8a6a3b" stroke-width="1.4" fill="none"/><path d="M0-11c-3-2-6-1-8 1 3-1 5-.6 8-1zM0-11c3-2 6-1 8 1-3-1-5-.6-8-1zM0-11c-1-3-4-4-6-3 2 .4 4 1.4 6 3zM0-11c1-3 4-4 6-3-2 .4-4 1.4-6 3z" fill="#2fbf9b"/></symbol>
 <symbol id="vkst" overflow="visible"><ellipse cx="0" cy="0" rx="4.2" ry="1.1" fill="#bff3dc" opacity=".35"/><path d="M-3.2 0c-.4-3 .2-6.2 1.6-7.2 1-.7 2.4-.4 3 .8.9 1.7 1.2 4 .8 6.4z" fill="#3f8f6c"/><path d="M.6-6.4c.9 1.7 1.2 4 .8 6.4H-.2c.4-2.3.6-4.5.8-6.4z" fill="#2a6a4c"/><path d="M-2.4-6.4c.5-.6 1.2-.9 1.9-.7" stroke="#7fd3a8" stroke-width=".5" fill="none"/></symbol>
 <symbol id="vpine" overflow="visible"><path d="M0-12L5-3H2L6 2H-6L-2-3H-5z" fill="#1d5a45"/><path d="M0 2v2" stroke="#6b4a2a" stroke-width="1.5"/></symbol>
 <symbol id="vsail" overflow="visible"><path d="M-6 0h12l-2 3h-8z" fill="#f3efe4" opacity=".9"/><path d="M0 0v-10l6 9z" fill="#F5A524" opacity=".9"/><path d="M-1 0v-7l-4 6z" fill="#f3efe4" opacity=".8"/></symbol>
 <symbol id="vcld" overflow="visible"><path d="M-16 4c-5 0-6-7 0-7 1-5 8-6 11-2 3-4 11-2 10 3 6-.5 6 6 0 6z" fill="#f3efe4"/></symbol></defs>`;
 const g=document.createElementNS(NSV,'g');g.setAttribute('class','vdeco');g.setAttribute('aria-hidden','true');
 g.innerHTML=defs+`<path class="vland3" d="${vnD()}"/><path class="vcoastg" d="${vnD()}"/><g class="vwaves">${wv}</g>${boats}${h}${comp}`;
 const land=svg.querySelector('.vland');if(land)land.after(g);else svg.insertBefore(g,svg.firstChild);
 const cg=document.createElementNS(NSV,'g');cg.setAttribute('class','vdeco vclouds');cg.setAttribute('aria-hidden','true');cg.innerHTML=clouds;svg.appendChild(cg);}
/* ----- מדבקת יעד: ציור הנוף (אם יש) או תמונת היעד בעיגול, עם סיכה שמצביעה על העיר ----- */
let LMN=0;
function lmSticker(g,d,x,y,px){const id='lmc'+(++LMN);const art=tImg('lm-'+d.id);const R=40*px,cy=y-R-16*px;const el=document.createElementNS(NSV,'g');el.setAttribute('class','lmk');
 el.innerHTML=`<g class="lmp" style="transform-origin:${x}px ${y}px"><ellipse cx="${x}" cy="${y}" rx="${7*px}" ry="${2.6*px}" fill="rgba(0,0,0,.35)"/><path d="M${x-9*px} ${cy+R*.8}L${x} ${y-2*px}L${x+9*px} ${cy+R*.8}z" fill="#fff"/>`+
  (art?`<image href="${art}" x="${x-R*1.25}" y="${cy-R*1.25}" width="${R*2.5}" height="${R*2.5}" preserveAspectRatio="xMidYMid meet"/>`
  :`<circle cx="${x}" cy="${cy+2*px}" r="${R+3*px}" fill="rgba(0,0,0,.3)"/><circle cx="${x}" cy="${cy}" r="${R+3.5*px}" fill="#fff"/><clipPath id="${id}"><circle cx="${x}" cy="${cy}" r="${R}"/></clipPath><image href="${heroM(d)}" x="${x-R}" y="${cy-R}" width="${R*2}" height="${R*2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`)+
  `<g transform="translate(${x} ${cy+R+(art?2:6)*px}) scale(${px})"><rect x="${-(d.he.length*4.6+12)}" y="-9" width="${d.he.length*9.2+24}" height="19" rx="9.5" fill="#F5A524"/><text y="5" text-anchor="middle" class="lmt">${esc(d.he)}</text></g></g>`;
 g.appendChild(el);return el;}
function lmStamp(g,d,x,y,i){const id='lms'+(++LMN);const art=tImg('lm-'+d.id);const el=document.createElementNS(NSV,'g');el.setAttribute('class','lmst');el.style.transformOrigin=`${x}px ${y}px`;
 el.innerHTML=art?`<image href="${art}" x="${x-11}" y="${y-30}" width="22" height="22"/>`:`<circle cx="${x}" cy="${y-19}" r="10.5" fill="#fff"/><clipPath id="${id}"><circle cx="${x}" cy="${y-19}" r="9"/></clipPath><image href="${heroM(d)}" x="${x-9}" y="${y-28}" width="18" height="18" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/><path d="M${x-3} ${y-9.5}L${x} ${y-4}L${x+3} ${y-9.5}z" fill="#fff"/>`;
 g.appendChild(el);return el;}
/* בכל עצירה בסיור: 3-5 תמונות אמיתיות (ברישיון) של המקומות הכי מוכרים ביעד, בסגנון פיד */
function tourPics(d){const seen=new Set(),L=[];for(const p of photos(d)){if(!p.s)continue;const k=p.cap||'';if(p.a!=null&&seen.has(k))continue;seen.add(k);L.push(p);}
 const att=L.filter(p=>p.a!=null),hero=L.filter(p=>p.a==null);return [...att.filter(p=>!p.ai),...att.filter(p=>p.ai),...hero].slice(0,5);}
function tphShow(v,svg,L){if(!L.length)return;tphHide(v,true);const r=svg.getBoundingClientRect(),vr=v.getBoundingClientRect();const el=document.createElement('div');el.className='tph';el.setAttribute('aria-hidden','true');
 el.style.top=(r.bottom-vr.top+v.scrollTop)+'px';el.style.left=(r.left-vr.left)+'px';el.style.width=r.width+'px';
 el.innerHTML=L.map((p,i)=>`<figure style="--i:${i};--r:${[-5,3,-2,4,-3][i]}deg"><img src="${esc(p.m||p.s)}" alt="" decoding="async"><figcaption>${P.pin?`<svg viewBox="0 0 24 24">${P.pin}</svg>`:''}${esc(p.cap)}</figcaption></figure>`).join('');v.appendChild(el);}
function tphHide(v,now){const t=v&&v.querySelector('.tph');if(!t)return;if(now){t.remove();return;}t.classList.add('out');setTimeout(()=>t.remove(),400);}
function vizTour(){const q=$('#quiz'),v=$('#qviz');if(!v||!R.stops.length)return;if(TOUR){vizTourStop();return;}v.style.removeProperty('height');QVH=0;{const qb=$('#qbody');if(qb)qb.scrollTop=0;}
 const svg=v.querySelector('svg');vDeco(svg);Object.keys(VGL).forEach(k=>tImg('v-'+k));R.stops.forEach(s=>{tImg('lm-'+s.id);const d=byId(s.id);if(d)tourPics(d).forEach(p=>{const i=new Image();i.src=p.m||p.s;});});
 tourMusic(true);q.classList.add('tour');{const rr=svg.getBoundingClientRect();VBA=rr.width>40&&rr.height>40?rr.height/rr.width:null;}const g=v.querySelector('.vtour')||svg.appendChild(document.createElementNS(NSV,'g'));g.setAttribute('class','vtour');g.innerHTML='';
 let cap=v.querySelector('.tcap');if(!cap){cap=document.createElement('div');cap.className='tcap';v.appendChild(cap);}
 cap.innerHTML=`<div class="tch"><span class="tcn"></span><div class="tsp" role="group" aria-label="מהירות הסיור">${TSPD.map(([t,f])=>`<button type="button" data-tsp="${f}" aria-pressed="${f===TSP}"${f===TSP?' class="on"':''}>${t}</button>`).join('')}</div><button type="button" class="tcx2" data-tstop aria-label="לסגור את הסיור">✕</button></div>
 <div class="tcb" aria-live="polite"><span class="tci"></span><div class="tcx"><b class="tct"></b><span class="tcs"></span><p class="tcd"></p><p class="tca"></p><button type="button" class="tcr" hidden>לצפות שוב ▸</button></div></div><div class="tbar"><i></i></div>`;
 const S=R.stops,red=matchMedia('(prefers-reduced-motion: reduce)').matches;TOUR={raf:0,t:0};const W=ms=>ms*TSP;const M=window.VP_VNMAP;
 const ic=k=>`<svg viewBox="-13 -13 26 26" aria-hidden="true">${TICO[k]||TICO.car}</svg>`,pin=`<svg viewBox="0 0 24 24" class="pin" aria-hidden="true">${P.pin}</svg>`;
 const lay=n=>{const e=document.createElementNS(NSV,'g');e.setAttribute('class',n);g.appendChild(e);return e;};
 const Ltrail=lay('ttr'),Lstamp=lay('tstamps'),Lfx=lay('tfx'),Lshadow=lay('tsh'),Lveh=lay('tveh'),Llm=lay('tlm');
 const night=document.createElementNS(NSV,'rect');night.setAttribute('class','tnight');night.setAttribute('width',M.W);night.setAttribute('height',M.H);g.insertBefore(night,g.firstChild);
 const veh=document.createElementNS(NSV,'g');veh.setAttribute('class','tvh');Lveh.appendChild(veh);const sh=document.createElementNS(NSV,'ellipse');sh.setAttribute('class','tvs');Lshadow.appendChild(sh);
 let vk='',flip=1,tilt=0,lmCur=null;
 const setVeh=k=>{if(vk===k)return;vk=k;const art=tImg('v-'+k);if(art){const [w0,ar]=VART[k]||[50,.6];const w=w0,h=w*ar;veh.innerHTML=`<image href="${art}" x="${-w/2}" y="${k==='plane'?-h*.62:-h+3}" width="${w}" height="${h}"/>`;}else veh.innerHTML=VGL[k];};
 const legs=legPairs(),steps=[{t:'arr'}];S.forEach((s,i)=>{steps.push({t:'stop',i});const L=legs.find(l=>l[2]===i+1&&!l[3]);if(L)steps.push({t:'leg',L});});
 const exL=legs.find(l=>l[3]&&l[2]>0);if(exL)steps.push({t:'leg',L:exL});steps.push({t:'dep'});{const inL=legs.find(l=>l[4]==='in');if(inL)steps.splice(1,0,{t:'leg',L:inL});}const N=steps.length;
 const nights=S.reduce((x,s)=>x+s.n,0),days=R.days||nights+1;
 // מצלמה: כל פריים מתקרבת בעדינות למטרה
 let cam=vbGet(svg),camT=cam.slice(),lastT=0;const ZF=Math.max(1,Math.min(2.4,(svg.getBoundingClientRect().width||250)/250));const camSet=(cx,cy,w)=>{w*=ZF;const c=vbClamp(cx-w/2,cy-w*(VBA||M.H/M.W)/2,w);camT=c;};
 const camStep=now=>{const dt=lastT?Math.min(64,now-lastT):16;lastT=now;const a=1-Math.exp(-dt/260);cam=cam.map((v0,i)=>v0+(camT[i]-v0)*a);svg.setAttribute('viewBox',cam.map(z=>z.toFixed(2)).join(' '));};
 const loop=(fn)=>{const st=now=>{if(!TOUR)return;camStep(now);if(fn(now)!==false)TOUR.raf=requestAnimationFrame(st);};cancelAnimationFrame(TOUR.raf);TOUR.raf=requestAnimationFrame(st);};
 const hold=(ms,then)=>{const t0=performance.now();loop(now=>{if(now-t0>=ms){then();return false;}});};
 // אפקטים: אבק בדרך, שובל במים, פסי עשן במטוס
 const FX=[];let lastFx=0;const fx=(kind,x,y,px,dir)=>{const e=document.createElementNS(NSV,kind==='wake'?'path':'circle');e.setAttribute('class','tf '+kind);
  if(kind==='wake'){e.setAttribute('d',`M${x-dir*2*px} ${y-3*px}q${-dir*6*px} ${3*px} ${-dir*12*px} ${3*px}M${x-dir*2*px} ${y+3*px}q${-dir*6*px} ${-1*px} ${-dir*12*px} ${-1*px}`);}else{e.setAttribute('cx',x);e.setAttribute('cy',y);e.setAttribute('r',(kind==='dust'?2.2:1.8)*px);}
  Lfx.appendChild(e);FX.push({e,t0:performance.now(),life:kind==='trail'?1100:kind==='wake'?900:650,kind,px});if(FX.length>46){const o=FX.shift();o.e.remove();}};
 const fxStep=now=>{for(let i=FX.length-1;i>=0;i--){const f=FX[i],k=(now-f.t0)/f.life;if(k>=1){f.e.remove();FX.splice(i,1);continue;}if(f.kind!=='wake')f.e.setAttribute('r',((f.kind==='dust'?2.2:1.8)+k*(f.kind==='dust'?5:3))*f.px);f.e.style.opacity=(1-k)*(f.kind==='trail'?.75:.55);}};
 // נסיעה לאורך נקודות: כלי התחבורה זז על הדרך, מסתובב לכיוון, מטוס מטפס ונוחת, והמצלמה עוקבת
 const travel=(pts,kind,dur,o,done)=>{const pth=document.createElementNS(NSV,'path');pth.setAttribute('d','M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L'));pth.setAttribute('class','tp'+(kind==='plane'?' fly':''));if(o.hideTrail)pth.style.display='none';Ltrail.appendChild(pth);
  const len=pth.getTotalLength()||1;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const ext=Math.max(Math.max(...xs)-Math.min(...xs),(Math.max(...ys)-Math.min(...ys))/(VBA||M.H/M.W));
  setVeh(kind);veh.style.opacity=1;const t0=performance.now()+(o.delay||0);const plane=kind==='plane';
  loop(now=>{const f=Math.max(0,Math.min(1,(now-t0)/dur));const e=o.lin?f:f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;const px=upxOf(svg,cam[2]);
   const p=pth.getPointAtLength(len*e),p2=pth.getPointAtLength(Math.min(len,len*e+Math.max(1.5,len*.015))),pb=pth.getPointAtLength(Math.max(0,len*e-Math.max(1.5,len*.015)));
   const dx=p2.x-pb.x,dy=p2.y-pb.y;if(Math.abs(dx)>.15)flip=dx<0?-1:1;
   let alt=0;if(plane){const H=46*px;alt=o.land?H*Math.pow(1-e,.8):o.up?H*Math.pow(e,.8):H*Math.pow(Math.sin(Math.PI*e),.55);}
   const tgt=plane?(o.land?10*(1-e)+2:o.up?-12:e<.18?-12:e>.82?9:0):Math.max(-26,Math.min(26,Math.atan2(dy,Math.abs(dx)+.001)*57.3));tilt+=(tgt-tilt)*.18;
   const bob=kind==='boat'||kind==='junk'?Math.sin(now/380)*3.5:0,jig=(kind==='car'||kind==='bus'||kind==='moto')?-Math.abs(Math.sin(now/85))*.9*px:0;
   const S1=(tImg('v-'+kind)?1.3:(kind==='train'?1.15:kind==='bus'?1.1:1))*1.45*px;
   veh.setAttribute('transform',`translate(${p.x.toFixed(2)} ${(p.y-alt+jig).toFixed(2)}) rotate(${(flip*tilt+bob).toFixed(1)}) scale(${(flip*S1).toFixed(3)} ${S1.toFixed(3)})`);
   if(plane){sh.style.opacity=(.38-.22*Math.min(1,alt/(46*px))).toFixed(2);sh.setAttribute('cx',p.x);sh.setAttribute('cy',p.y);sh.setAttribute('rx',(18-6*Math.min(1,alt/(46*px)))*px);sh.setAttribute('ry',4.5*px);}else sh.style.opacity=0;
   if(!o.hideTrail){pth.style.strokeDasharray=len;pth.style.strokeDashoffset=String(len*(1-e));}
   if(f>0&&f<1&&now-lastFx>(plane?55:85)){lastFx=now;const bx=p.x-flip*(plane?22:20)*S1/1.45*1.1,by=p.y-alt+(plane?-6*S1/1.45:-2*px);fx(plane?'trail':(kind==='boat'||kind==='junk')?'wake':'dust',bx,by,px,flip);}
   fxStep(now);
   // מצלמה
   const ah=pth.getPointAtLength(Math.min(len,len*e+len*.1));let w;
   if(plane&&!o.land&&!o.up)w=Math.max(110,Math.min(M.W,120+(Math.max(150,ext*1.25)-120)*Math.sin(Math.PI*e)));else if(plane)w=o.w||150;else w=Math.max(85,Math.min(260,ext*.95));
   camSet((p.x*.6+ah.x*.4),(p.y*.6+ah.y*.4)-alt*.5,w);
   if(f>=1){pth.style.strokeDasharray='';pth.style.strokeDashoffset='';done&&done(pth);return false;}});};
 const stamp=(i)=>{const d=byId(S[i].id),[x,y]=vpx(d.ll);lmStamp(Lstamp,d,x,y,i);};
 const fin=()=>{veh.style.opacity=0;sh.style.opacity=0;v.classList.remove('tnight');if(lmCur){lmCur.classList.add('out');}camSet(M.W/2,M.H/2,Math.max(M.W,M.H/(VBA||M.H/M.W)));cap.querySelector('.tbar i').style.width='100%';
  hold(1200,()=>{});tcapSet({n:'',ico:pin,t:'זה המסלול שלכם',s:`${days} ימים · ${S.length} יעדים · ${nights} לילות`,d:'המפה חוזרת לגודלה. אפשר לצפות שוב בכל רגע',fin:1});snd('done');const me=TOUR;setTimeout(()=>{if(TOUR&&TOUR===me)vizTourStop();},3200);};
 if(red){S.forEach((s,i)=>stamp(i));legs.forEach(([a,b])=>{const pts=[];legGeom(a,b).seg.forEach(sg=>pts.push(...segPx(sg)));const p=document.createElementNS(NSV,'path');p.setAttribute('d','M'+pts.map(z=>z.join(',')).join('L'));p.setAttribute('class','tp');Ltrail.appendChild(p);});
  tcapSet({n:'',ico:pin,t:'זה המסלול שלכם',s:`${days} ימים · ${S.length} יעדים`,d:S.map((s,i)=>`${i+1}. ${byId(s.id).he} (${s.n})`).join(' · '),fin:1});cap.querySelector('.tcr').hidden=true;return;}
 let k=0;const next=()=>{if(!TOUR)return;if(k>=N){fin();return;}
  const st=steps[k++];const n=`${k}/${N}`;cap.querySelector('.tbar i').style.width=(k/N*100)+'%';
  if(st.t==='arr'){const A=apPt(entryOf()||S[0].id),[x,y]=A.p,f0=byId(S[0].id);const p0=[Math.min(M.W-10,x+120),Math.max(10,y-100)];cam=vbClamp(x-110*ZF,y-200*ZF,300*ZF);camT=cam.slice();
   tcapSet({n,ico:ic('fly'),t:`נחיתה ב${A.ap[1]||f0.he}`,s:A.ap[0]?`נמל התעופה ${A.ap[0]}`:'',d:A.d.id===f0.id?'כאן מתחיל הטיול':`ומשם ממשיכים ל${f0.he}`,lg:1});snd('land');
   travel([p0,[x,y]],'plane',W(2400),{land:1,hideTrail:1,w:170,delay:W(300)},()=>hold(W(700),next));return;}
  if(st.t==='dep'){const ex=exitOf()||S[S.length-1].id;const A=apPt(ex),[x,y]=A.p,p1=[Math.min(M.W-10,x+170),Math.max(10,y-130)];if(lmCur){lmCur.classList.add('out');lmCur=null;}v.classList.remove('tnight');
   tcapSet({n,ico:ic('fly'),t:`המראה מ${A.ap[1]||byId(ex).he}`,s:A.ap[0]?`נמל התעופה ${A.ap[0]}`:'',d:'עוזבים את וייטנאם',lg:1});snd('takeoff');
   travel([[x,y],p1],'plane',W(2200),{up:1,hideTrail:1,w:220,delay:W(400)},()=>{veh.style.opacity=0;sh.style.opacity=0;hold(W(500),next);});return;}
  if(st.t==='stop'){const s=S[st.i],d=byId(s.id),[x,y]=vpx(d.ll);v.classList.remove('tnight');veh.style.opacity=0;sh.style.opacity=0;
   const w=Math.max(120,Math.min(200,130));camSet(x,y-28,w);const pxT=upxOf(svg,w);
   if(lmCur){lmCur.classList.add('out');const o=lmCur;setTimeout(()=>o.remove(),500);}
   setTimeout(()=>{if(!TOUR)return;lmCur=lmSticker(Llm,d,x,y,pxT);snd('stop');},W(350));
   tcapSet({n,ico:pin,t:`${st.i+1}. ${d.he}`,s:`${s.n} ${s.n===1?'לילה':'לילות'}`,d:tourDesc(d,st.i===R.stops.length-1)});const ph=tourPics(d);TOUR.t2=setTimeout(()=>{if(TOUR)tphShow(v,svg,ph);},W(700));hold(W(ph.length?5200:3300),()=>{tphHide(v);if(lmCur){lmCur.classList.add('out');const o=lmCur;setTimeout(()=>o.remove(),500);lmCur=null;}stamp(st.i);next();});return;}
  tphHide(v);const [a,b,,ret0,inl]=st.L;const ret=ret0&&inl!=='in';const lg=leg(a,b);const pts=[];legGeom(a,b).seg.forEach(sg=>pts.push(...segPx(sg)));const kind=VKIND(lg,a,b);
  if(lmCur){lmCur.classList.add('out');const o=lmCur;lmCur=null;setTimeout(()=>o.remove(),500);}
  v.classList.toggle('tnight',!!(lg.o&&lg.o.night));
  const alt=(legOptions(a,b)||[]).filter(o=>o.k!==lg.k).slice(0,2).map(o=>`${o.name} (${hrsT(o.h)})`);const kk=lg.k==='fly'?'fly':lg.k;
  tcapSet({n,ico:ic(kk),lg:1,t:`${TKIND[lg.k]||lg.mode||'נסיעה'} · ${hrsT(lg.hours||1)}${lg.o&&lg.o.night?' · בלילה':''}`,s:`מ${a.he} ל${b.he}${ret?', ומשם עוזבים':''}`,d:lg.det||'',a:(alt.length?`אפשר גם: ${alt.join(' · ')}. `:'')+'אפשר לשנות בהמשך'});
  if(kind==='plane')snd('takeoff');
  travel(pts,kind,W(Math.min(5200,2000+(lg.hours||1)*260)),{delay:W(500)},()=>hold(W(700),next));};
 TOUR.t=setTimeout(next,250);}
document.addEventListener('click',e=>{const b=e.target.closest('.tcap [data-tsp]');if(b){TSP=+b.dataset.tsp;try{localStorage.setItem('vp_tsp',TSP)}catch(x){}b.parentNode.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});return;}
 if(e.target.closest('.tcap .tcr')){vizTourStop();vizTour();return;}
 if(e.target.closest('[data-tstop]')){vizTourStop();return;}});
// גלילה בזמן הסיור: הסיור נעצר והמפה חוזרת לגודלה, כדי שאפשר יהיה לקרוא את מה שמתחת
document.addEventListener('scroll',e=>{if(TOUR&&e.target&&e.target.id==='qbody'&&e.target.scrollTop>8)vizTourStop();},true);
document.addEventListener('click',e=>{const v=e.target.closest('#qviz');if(!v||e.target.closest('.tcap'))return;if(RZ&&(sk==='when'||sk==='intro')){regZoom(null);if(sk==='intro'){document.querySelectorAll('.rgn').forEach(x=>x.classList.remove('on'));vizRegions('all');}return;}const q=$('#quiz');if(!q||!q.classList.contains('built'))return;vizTour();});
function vizClear(){const v=$('#qviz');if(!v)return;rzReset();v.classList.remove('rgdiv');v.querySelectorAll('.vrt,.vnums,.vwx').forEach(g=>g.innerHTML='');v.querySelectorAll('.vd').forEach(x=>x.classList.remove('on','off'));v.classList.remove('anim','go');}
function renderTrack(){const i=sIdx();const ci=SCH.findIndex(c=>c[1].includes(sk));
 $('#qtrack').innerHTML=SCH.map((c,k)=>c[1].every(x=>x!==sk&&skipStep(x))?'':`<li class="${k<ci?'done':k===ci?'cur':''}"${k===ci?' aria-current="step"':''}><i></i><span>${c[0]}</span></li>`).join('');
 const p=$('#qprog');if(p)p.style.width=Math.round(i/(SQ.length-1)*100)+'%';}
const iconOpts=(list,cur,multi)=>`<div class="opts ico">${list.map((o,i)=>{const on=multi?(cur||[]).includes(o[0]):cur===o[0];return `<button class="opt${on?' on':''}" data-v="${o[0]}" aria-pressed="${on}" style="animation-delay:${i*45}ms">${svg(o[2])}<span>${o[1]}</span><small>${o[3]}</small></button>`;}).join('')}</div>`;
function setViz(on){const q=$('#quiz');q.classList.toggle('withviz',!!on);const v=$('#qviz');if(on&&!v.firstChild){v.innerHTML=vnSvg();const sv=v.querySelector('svg');if(sv)vkWatch(sv);}}
// בזום, נקודות, תוויות וקווים לא מתנפחים: גדלים עד פי 1.6 לכל היותר
function vkWatch(sv){const M=window.VP_VNMAP;const up=()=>{const w=+(sv.getAttribute('viewBox')||'').split(/\s+/)[2]||M.W;const vk=w/M.W;sv.style.setProperty('--vc',Math.min(1,1.6*vk).toFixed(3));};new MutationObserver(up).observe(sv,{attributes:true,attributeFilter:['viewBox']});up();}
/* בנייד: גלילת התוכן מקפלת את המפה בהדרגה (כמו כותרת מתקפלת), כדי שיהיה מקום לרשימה. חזרה לראש - המפה חוזרת */
let QVH=0;
function qvCollapse(){const qb=$('#qbody'),v=$('#qviz'),q=$('#quiz');if(!qb||!v||innerWidth>980||q.classList.contains('tour')||!q.classList.contains('withviz')){if(v&&v.style.height){v.style.removeProperty('height');v.style.removeProperty('padding-top');}return;}
 if(!['build','review','fly','done'].includes(sk)){if(v.style.height){v.style.removeProperty('height');}QVH=0;return;}
 const st=qb.scrollTop;if(st<=0){v.style.removeProperty('height');v.style.removeProperty('transition');v.classList.remove('qvmin');QVH=0;return;}if(!QVH)QVH=v.getBoundingClientRect().height;
 const h=Math.max(0,QVH-st);v.style.transition='none';v.style.setProperty('height',h+'px','important');v.classList.toggle('qvmin',h<40);}
document.addEventListener('scroll',e=>{if(e.target&&e.target.id==='qbody')requestAnimationFrame(qvCollapse);},true);
// הרכיב האחרון שנגעו בו (בספארי באייפון כפתור לא מקבל פוקוס בנגיעה), כדי לעגן את המסך אחרי רענון
let LASTTAP=null;document.addEventListener('pointerdown',e=>{LASTTAP=e.target;},true);
// בחירה בודדת עוברת לבד לשלב הבא, אז אין צורך בכפתור "המשך"
const QSINGLE=k=>['who','kosher','kroute','pace','budget'].includes(k)||(k==='booked'&&draft.fbook!=='yes');
function renderStep(){clearTimeout(sTimer);setTimeout(()=>coach('q-'+sk),0);QVH=0;{const v0=$('#qviz');if(v0){v0.style.removeProperty('height');v0.classList.remove('qvmin');}}if(typeof vizTourStop==='function')vizTourStop();RVF=null;{const sv=$('#qviz svg'),M=window.VP_VNMAP;if(sv&&M&&!RZ)sv.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);const v=$('#qviz');if(v)v.classList.remove('rvfoc');}const qb=$('#qbody');$('#quiz').classList.remove('building','built');const vz=$('#qviz');if(vz)vz.classList.remove('scan','routed');renderTrack();const i=sIdx();
 $('#qback').style.visibility=i?'visible':'hidden';$('#qnav').hidden=false;$('#qnext').disabled=false;
 {const qe=$('#qerr');if(qe)qe.hidden=true;}{const qs=$('#qskip');if(qs)qs.textContent=draft.who||(prof&&!prof.skipped)?'שמירה ויציאה':'יציאה';}
 $('#qnext').textContent={intro:'מתחילים ←',days:'✦ לבנות לי מסלול',review:'המסלול מתאים לי ←',fly:'סיום ←'}[sk]||'המשך ←';$('#qnext').hidden=QSINGLE(sk);
 const viz=['intro','when','days','build','review'].includes(sk);setViz(viz);$('#quiz').dataset.s=sk;
 qb.scrollTop=0;
 if(sk==='intro'){vizClear();
  qb.innerHTML=`<img class="lino lintro lwv" src="img/lino/wv-01.webp" alt="" aria-hidden="true"><p class="kick">${svg('spark')} סטודיו הטיול</p><h2>בואו נבנה לכם את וייטנאם</h2><p class="sub">כמה שאלות קצרות, ונבנה לכם מסלול שמתאים בדיוק לכם. קודם, היכרות קצרה עם המדינה:</p><button type="button" class="qquick" id="qquick"><span class="qsi">${svg('bolt')}</span><span><b>מסלול מהיר: 3 שאלות</b><small>מי נוסע, מתי וכמה זמן. את השאר אפשר לדייק אחר כך</small></span><i aria-hidden="true">←</i></button><button type="button" class="qbrowse" id="qbrowse">רק להסתכל קודם על המפה והיעדים</button>
  <div class="rgns">${Object.entries(RGN).map(([k,r])=>`<button type="button" class="rgn" data-r="${k}" style="--rc:${r.c}"><b>${r.t}<small>${r.s}</small></b><span>${r.d}</span></button>`).join('')}</div>
  <ul class="facts"><li><b>1,650</b><span>ק"מ מצפון לדרום</span></li><li><b>2</b><span>שעות טיסה מהאנוי להו צ'י מין</span></li><li><b>3</b><span>אזורי אקלים שונים</span></li></ul>`;
  $('#qbrowse').onclick=()=>$('#qskip').click();
  $('#qquick').onclick=()=>{draft.quick=true;const D0={likes:['nature','culture','food'],pace:'mid',budget:'mid',kosher:'none',fbook:'no',foodp:[]};Object.keys(D0).forEach(k=>{if(draft[k]==null||(Array.isArray(draft[k])&&!draft[k].length))draft[k]=D0[k];});next();};linoFlip($('.lwv'));
  const B=[...qb.querySelectorAll('.rgn')];let k=0;const on=r=>{B.forEach(b=>b.classList.toggle('on',b.dataset.r===r));vizRegions(r);};
  const cyc=()=>{on(['N','C','S'][k%3]);k++;sTimer=setTimeout(k<3?cyc:()=>{on(null);vizRegions('all');},k<3?2300:2300);};
  B.forEach(b=>{b.onmouseenter=b.onfocus=()=>{clearTimeout(sTimer);on(b.dataset.r);};b.onclick=()=>{clearTimeout(sTimer);const r=b.dataset.r;if(RZ===r){regZoom(null);on(null);vizRegions('all');}else{on(r);regZoom(r);}};});
  setTimeout(cyc,500);return;}
 if(sk==='party'||sk==='ages'){st=STEPS.findIndex(s=>s.k===sk);return legacyStep();}
 if(sk==='names')return namesStep(qb);
 if(sk==='booked')return bookedStep(qb);
 if(sk==='extra')return extraStep(qb);
 if(sk==='kroute'){const C=chabadList();qb.innerHTML=`<h2>בתי חב"ד בווייטנאם</h2><p class="sub">יש בתי חב"ד עם אוכל כשר ב${C.map(c=>c.he).join(', ')}. ${C.near.length?`${C.near.join(', ')} קרובות לבית חב"ד (עד כשעה). `:''}בשאר היעדים מצטיידים מראש או מזמינים משלוח.</p>${iconOpts([['stick','להצמיד את המסלול לבתי חב"ד','house','רק יעדים עם בית חב"ד או קרובים אליו'],['flex','אפשר לחרוג','road2','נכניס גם יעדים בלי חב"ד, ונסביר איך מצטיידים בכל אחד']],draft.kroute,false)}`;bindOpts('kroute',false);return;}
 if(sk==='night'){const kids=draft.who==='family'||draft.who==='seniors';const L=SNIGHT.filter(o=>!(kids&&o[0]==='club'));
  qb.innerHTML=`<h2>${SDEF.night.t}</h2><p class="sub">${SDEF.night.s}</p><div class="opts">${L.map((o,i)=>{const on=(draft.night||[]).includes(o[0]);return `<button class="opt${on?' on':''}" data-v="${o[0]}" aria-pressed="${on}" style="animation-delay:${i*45}ms"><img src="img/quiz/night-${o[0]}.webp?v=3" alt="" loading="lazy"><span>${o[1]}</span><small>${o[3]}</small></button>`;}).join('')}</div>${kids?'<p class="agehint">מועדונים לא נכללים, כי פחות מתאימים להרכב שלכם.</p>':''}`;return bindOpts('night',true);}
 if(sk==='top'){const L=(draft.likes||[]);if(draft.top&&!L.includes(draft.top))delete draft.top;const S=STEPS[4];const O=S.o.filter(o=>L.includes(o[0]));
  if(!draft.top)draft.top=O[0][0];
  qb.innerHTML=`<h2>ומה מכל אלה הכי חשוב לכם?</h2><p class="sub">גללו או געו כדי להביא את הדבר הכי חשוב אל תוך הזכוכית המגדלת. הוא יקבל משקל כפול כשנבנה את המסלול.</p>
  <div class="topw"><div class="topspot" aria-hidden="true"></div><button type="button" class="tarr tl" aria-label="הקודם"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="tarr tr" aria-label="הבא"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><div class="topc" id="topc" role="radiogroup" aria-label="מה הכי חשוב">${O.map(o=>`<button type="button" class="topi" role="radio" data-v="${o[0]}" aria-checked="${draft.top===o[0]}"><span class="topimg"><img src="img/quiz/like-${o[0]}.webp?v=3" alt="" loading="eager"><i class="lens" aria-hidden="true"></i></span><b>${o[1]}</b></button>`).join('')}</div></div>
  <div class="topdots" aria-hidden="true">${O.map(o=>`<i data-v="${o[0]}"></i>`).join('')}</div><p class="toplab" id="toplab" aria-live="polite"></p>`;
  const c=$('#topc'),I=[...c.querySelectorAll('.topi')],dots=[...qb.querySelectorAll('.topdots i')];let raf=0,tmo=0;
  const setAct=v=>{if(draft.top!==v){draft.top=v;}I.forEach(b=>{const on=b.dataset.v===v;b.classList.toggle('act',on);b.setAttribute('aria-checked',on);});dots.forEach(d=>d.classList.toggle('on',d.dataset.v===v));$('#toplab').innerHTML=`הכי חשוב לכם: <b>${esc(O.find(o=>o[0]===v)[1])}</b>`;};
  const paint=()=>{raf=0;const r=c.getBoundingClientRect(),cx=r.left+r.width/2;let best=null,bd=1e9;
   I.forEach(b=>{const q=b.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-cx)/q.width;b.style.setProperty('--k',Math.min(1,d).toFixed(3));if(d<bd){bd=d;best=b;}});
   if(best&&best.dataset.v!==draft.top){setAct(best.dataset.v);haptic('tick');}};
  c.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint);},{passive:true});
  const go=(b,sm)=>{const r=c.getBoundingClientRect(),q=b.getBoundingClientRect();c.scrollBy({left:q.left+q.width/2-(r.left+r.width/2),behavior:sm?'smooth':'auto'});};
  I.forEach(b=>{b.onclick=()=>{go(b,true);setAct(b.dataset.v);};b.onkeydown=e=>{const k=I.indexOf(b);const n=e.key==='ArrowLeft'?I[k+1]:e.key==='ArrowRight'?I[k-1]:null;if(n){e.preventDefault();n.focus();go(n,true);setAct(n.dataset.v);}};});
  const step=d=>{const k=I.findIndex(b=>b.dataset.v===draft.top);const n=I[Math.max(0,Math.min(I.length-1,k+d))];if(n){go(n,true);setAct(n.dataset.v);}};
  qb.querySelector('.tarr.tl').onclick=()=>step(-1);qb.querySelector('.tarr.tr').onclick=()=>step(1);
  requestAnimationFrame(()=>{go(I.find(b=>b.dataset.v===draft.top)||I[0],false);paint();setAct(draft.top);
   // רמז שאפשר לגלול: הקרוסלה "מציצה" הצידה פעם אחת וחוזרת
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(()=>{c.scrollBy({left:70,behavior:'smooth'});setTimeout(()=>go(I.find(b=>b.dataset.v===draft.top)||I[0],true),420);},700);});
  $('#qnext').textContent='זה הכי חשוב לנו ←';return;}
 if(sk==='foodp'){qb.innerHTML=`<h2>${SDEF.foodp.t}</h2><p class="sub">${SDEF.foodp.s}</p><div class="opts">${SFOOD.map((o,i)=>{const on=(draft.foodp||[]).includes(o[0]);return `<button class="opt${on?' on':''}" data-v="${o[0]}" aria-pressed="${on}" style="animation-delay:${i*45}ms"><img src="img/quiz/food-${o[0]}.webp?v=3" alt="" loading="lazy"><span>${o[1]}</span><small>${o[3]}</small></button>`;}).join('')}</div>`;return bindOpts('foodp',true);}
 if(sk==='when')return whenStep(qb);
 if(sk==='days')return daysStep(qb);
 if(sk==='build')return buildStep(qb);
 if(sk==='review')return reviewStep(qb);
 if(sk==='fly')return flyStep(qb);
 if(sk==='done')return doneStep(qb);
 const S=SDEF[sk];const cur=draft[S.k];
 qb.innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="opts">${S.o.map((o,i)=>{const on=S.multi?(cur||[]).includes(o[0]):cur===o[0];
  return `<button class="opt${on?' on':''}" data-v="${o[0]}" aria-pressed="${on}" style="animation-delay:${i*45}ms"><img src="img/quiz/${QIMG[S.k]}-${QMAP[o[0]]||o[0]}.webp?v=3" alt="" ${sk==='who'&&i<4?'loading="eager" fetchpriority="high"':'loading="lazy"'}><span>${o[1]}</span>${o[3]?`<small>${o[3]}</small>`:''}</button>`}).join('')}</div>`;
 bindOpts(S.k,S.multi);}
function bindOpts(k,multi){$('#qbody').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const v=b.dataset.v;
 if(multi){const a=new Set(draft[k]||[]);a.has(v)?a.delete(v):a.add(v);draft[k]=[...a];b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));}
 else{draft[k]=v;$('#qbody').querySelectorAll('.opt').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});setTimeout(next,260);}});}
// שלבי ההרכב והגילאים: אותו ממשק מוכר, בתוך הסטודיו
function legacyStep(){const S=STEPS[st];const qb=$('#qbody');
 if(S.k==='party'){const fam=draft.who==='family';
  if(!draft.party||draft.partyFor!==draft.who)draft.party=fam?{ad:2,ch:2,inf:0}:{ad:draft.who==='seniors'?2:4,ch:0,inf:0};
  draft.partyFor=draft.who;const P=draft.party;
  const rows=fam?[['ad','מבוגרים','מגיל 12',1,6],['ch','ילדים','גילאי 2-11',0,6],['inf','תינוקות','עד גיל 2',0,3]]:[['ad','מטיילים','כולל אתכם',2,12]];
  qb.innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="party">${rows.map(r=>`<div class="prow"><div><b>${r[1]}</b><small>${r[2]}</small></div><div class="pctl"><button data-k="${r[0]}" data-d="-1" aria-label="פחות ${r[1]}">−</button><span id="pv-${r[0]}" aria-live="polite">${P[r[0]]}</span><button data-k="${r[0]}" data-d="1" aria-label="עוד ${r[1]}">+</button></div></div>`).join('')}</div>${fam?'<div class="kages" id="kages"></div><p class="agehint">ההגדרות לפי המקובל במלונות ובטיסות בווייטנאם. בהזמנה עצמה בודקים את תנאי המלון.</p>':''}`;
  // גיל לכל ילד: בוקינג וחברות התעופה צריכות גיל מדויק
  const drawK=()=>{const el=$('#kages');if(!el)return;P.ka=(P.ka||[]).slice(0,P.ch);while(P.ka.length<P.ch)P.ka.push(7);
   el.innerHTML=P.ch?`<p class="kah">בני כמה הילדים?</p>${P.ka.map((v,j)=>`<div class="prow sm"><b>ילד/ה ${j+1}</b><div class="pctl"><button type="button" data-ki="${j}" data-d="-1" aria-label="להוריד את הגיל של ילד ${j+1}">−</button><span aria-live="polite">${v}</span><button type="button" data-ki="${j}" data-d="1" aria-label="להעלות את הגיל של ילד ${j+1}">+</button></div></div>`).join('')}`:'';
   el.querySelectorAll('[data-ki]').forEach(b=>b.onclick=()=>{const j=+b.dataset.ki;P.ka[j]=Math.max(2,Math.min(11,P.ka[j]+ +b.dataset.d));drawK();});};drawK();
  qb.querySelectorAll('.pctl button[data-k]').forEach(b=>b.onclick=()=>{const r=rows.find(x=>x[0]===b.dataset.k);P[r[0]]=Math.max(r[3],Math.min(r[4],P[r[0]]+ +b.dataset.d));$('#pv-'+r[0]).textContent=P[r[0]];if(r[0]==='ch')drawK();});return;}
 const single=['solo','romantic','couple'].includes(draft.who);
 const RR={solo:[16,85,[28,28]],backpackers:[18,60,[22,30]],romantic:[18,85,[30,34]],couple:[18,85,[32,36]],family:[0,85,[5,42]],friends:[16,85,[25,32]],seniors:[50,90,[62,70]]}[draft.who]||[0,85,[25,35]];
 const [mn,mx]=RR;let a=(draft.ages&&draft.agesFor===draft.who)?draft.ages:RR[2];if(draft.who==='solo')a=[a[0],a[0]];a=[Math.max(mn,Math.min(mx,a[0])),Math.max(mn,Math.min(mx,a[1]))];draft.ages=a;draft.agesFor=draft.who;
 const pct=v=>(v-mn)/(mx-mn)*100;
 qb.innerHTML=`<h2>${single?(draft.who==='solo'?'בן/בת כמה את/ה?':'בני כמה אתם?'):S.t}</h2><p class="sub">${draft.who==='solo'?'כדי שנתאים לך יעדים ופעילויות לגיל':single?'גיל אחד מספיק, או טווח אם יש פער':S.s}</p>
 <div class="ages"><div class="agebig" id="agebig"></div><div class="dual"><div class="rail"></div><div class="fill" id="afill"></div>
 <input type="range" id="a1" min="${mn}" max="${mx}" value="${a[0]}" aria-label="הגיל הצעיר"><input type="range" id="a2" min="${mn}" max="${mx}" value="${a[1]}" aria-label="הגיל המבוגר"${draft.who==='solo'?' hidden':''}></div>
 <div class="agescale" aria-hidden="true">${[mn,Math.round(mn+(mx-mn)/3),Math.round(mn+2*(mx-mn)/3),mx].map(v=>`<span style="left:${pct(v)}%">${v}</span>`).join('')}</div>
 <div class="agestep">${(draft.who==='solo'?[['a1','הגיל']]:[['a1','הצעיר ביותר'],['a2','המבוגר ביותר']]).map(([id,t])=>`<div class="agest"><span>${t}</span><div><button type="button" data-ag="${id}" data-d="-1" aria-label="להוריד את ${t}">−</button><b id="${id}v" aria-live="polite"></b><button type="button" data-ag="${id}" data-d="1" aria-label="להעלות את ${t}">+</button></div></div>`).join('')}</div>
 ${single?'':`<div class="agepre" aria-label="טווחים נפוצים">${(draft.who==='family'?[[3,40,'ילדים קטנים'],[8,45,'ילדים בגיל בית ספר'],[14,50,'נוער'],[5,70,'שלושה דורות']]:draft.who==='seniors'?[[55,65,'55-65'],[62,70,'62-70'],[68,80,'68-80'],[75,90,'75+']]:[[20,26,'20-26'],[25,32,'25-32'],[30,40,'30-40'],[40,55,'40-55']]).filter(x=>x[0]>=mn&&x[1]<=mx).map(x=>`<button type="button" class="chip" data-ap="${x[0]},${x[1]}">${x[2]}</button>`).join('')}</div>`}
 <p class="agehint" id="agehint"></p></div>`;
 const up=()=>{if(draft.who==='solo')$('#a2').value=$('#a1').value;let x=+$('#a1').value,y=+$('#a2').value;if(x>y)[x,y]=[y,x];draft.ages=[x,y];$('#agebig').textContent=x===y?`${x}`:`${x} - ${y}`;
  if(draft.who==='solo'){$('#afill').style.left='0%';$('#afill').style.width=pct(x)+'%';}else{$('#afill').style.left=pct(x)+'%';$('#afill').style.width=(pct(y)-pct(x))+'%';}
  $('#agehint').textContent=x<6?'עם פעוטות: נסמן יעדים ומסלולים נוחים במיוחד':x<12?'עם ילדים: נסמן יעדים שפחות מתאימים לגילאים צעירים':y>=65?'נעדיף מעברים נוחים ופחות טרקים מאתגרים':'';};
 $('#a1').oninput=up;$('#a2').oninput=up;
 qb.querySelectorAll('[data-ag]').forEach(bt=>bt.onclick=()=>{const i=$('#'+bt.dataset.ag);i.value=Math.max(mn,Math.min(mx,+i.value+ +bt.dataset.d));if(draft.who==='solo')$('#a2').value=i.value;up();});
 qb.querySelectorAll('[data-ap]').forEach(bt=>bt.onclick=()=>{const [x,y]=bt.dataset.ap.split(',');$('#a1').value=x;$('#a2').value=y;up();});
 const up0=up;const upx=()=>{up0();const [x,y]=draft.ages;const v1=$('#a1v'),v2=$('#a2v');if(v1)v1.textContent=x;if(v2)v2.textContent=y;qb.querySelectorAll('[data-ap]').forEach(c=>c.classList.toggle('on',c.dataset.ap===x+','+y));};
 $('#a1').oninput=upx;$('#a2').oninput=upx;qb.querySelectorAll('[data-ag],[data-ap]').forEach(bt=>{const f=bt.onclick;bt.onclick=()=>{f();upx();};});upx();}
// מתי: רמזור לכל אזור בכל חודש
// כבר הזמנתם טיסה? אם כן, המסלול נבנה סביב שדה הנחיתה, שדה ההמראה והתאריכים
// מי נוסעים: שדה לכל נוסע לפי ההרכב, וגיל למבוגרים (לא חובה). גיל הילדים כבר נשאל בשלב ההרכב
function travList(){const w=draft.who,P=draft.party||{};const L=[];
 const ad=w==='solo'?1:['romantic','couple'].includes(w)?2:(P.ad||2);for(let i=0;i<ad;i++)L.push({k:'ad'});
 if(!['solo','romantic','couple'].includes(w)){(P.ka||[]).slice(0,P.ch||0).forEach(a=>L.push({k:'ch',a}));for(let i=0;i<(P.inf||0);i++)L.push({k:'inf'});}
 const old=draft.trav||[];return L.map((t,i)=>({...t,n:(old[i]&&old[i].k===t.k?old[i].n:'')||'',...(t.k==='ad'&&old[i]&&old[i].k==='ad'&&old[i].a?{a:old[i].a}:{})}));}
const joinHe=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
function travSync(){const T=draft.trav||[];draft.names=joinHe(T.map(t=>(t.n||'').trim()).filter(Boolean));
 const ag=T.filter(t=>t.k==='ad').map(t=>t.a).filter(a=>a>0);const adN=T.filter(t=>t.k==='ad').length;
 if(adN&&ag.length===adN){const kids=T.filter(t=>t.k!=='ad').map(t=>t.k==='inf'?0:t.a||7);const all=[...ag,...kids];draft.ages=[Math.min(...all),Math.max(...all)];draft.agesFor=draft.who;draft.agesFromTrav=1;}else delete draft.agesFromTrav;}
const travAges=()=>!!draft.agesFromTrav;
// שמות וגילאים: שם עם תיאור דהוי בתוך השדה, וגיל עם ברירת מחדל לפי סוג הטיול. בנייד גלגלת, במחשב הקלדה עם +/-
const ADEF={solo:[28],backpackers:[24,25,23,26],romantic:[30,32],couple:[33,35],family:[38,40],friends:[28,29,27,30],seniors:[66,68]};
const AMIN=16,AMAX=99,AWH=44;
function namesStep(qb){draft.trav=travList();const T=draft.trav;const one=T.length===1;let ai=0,ci=0;const mob=matchMedia('(pointer:coarse)').matches||innerWidth<700;
 const D=ADEF[draft.who]||[35];let di=0;T.forEach(t=>{if(t.k==='ad'&&!t.a){t.a=D[di%D.length];}if(t.k==='ad')di++;});
 qb.innerHTML=`<h2>${one?'איך קוראים לך?':'מי נוסעים?'}</h2><p class="sub">השמות יופיעו בספר הטיול ובמסלול. הגיל עוזר לנו להתאים אטרקציות ומלונות. הכל לא חובה.</p>
 <div class="trav${mob?' mob':''}">${mob&&T.some(t=>t.k==='ad')?'<div class="trh" aria-hidden="true"><span>גיל</span></div>':''}${T.map((t,i)=>{const lab=t.k==='ad'?(one?'השם שלך':`השם של נוסע/ת ${++ai}`):t.k==='ch'?`השם של ילד/ה ${++ci} (בן/בת ${t.a})`:'השם של התינוק/ת';
  const age=t.k!=='ad'?'':mob?`<div class="awh" data-aw="${i}" tabindex="0" role="spinbutton" aria-label="גיל" aria-valuemin="${AMIN}" aria-valuemax="${AMAX}" aria-valuenow="${t.a}"><div class="aws"><div class="awp"></div>${Array.from({length:AMAX-AMIN+1},(_,k)=>`<div class="awi" data-v="${AMIN+k}">${AMIN+k}</div>`).join('')}<div class="awp"></div></div></div>`
   :`<div class="aty"><button type="button" data-ad="${i}" data-d="-1" aria-label="להוריד גיל">−</button><input type="number" inputmode="numeric" data-ta="${i}" min="${AMIN}" max="${AMAX}" value="${t.a}" aria-label="גיל"><button type="button" data-ad="${i}" data-d="1" aria-label="להעלות גיל">+</button><span>גיל</span></div>`;
  return `<div class="trow${t.k==='ad'?'':' noage'}"><input type="text" class="tni" data-tn="${i}" maxlength="24" autocomplete="off" placeholder="${lab}" aria-label="${lab}" value="${esc(t.n)}">${age}</div>`;}).join('')}</div>
 <button type="button" class="linkbtn" id="qnskip">לדלג על השלב</button>`;
 qb.querySelectorAll('[data-tn]').forEach(x=>x.oninput=()=>{T[+x.dataset.tn].n=x.value.replace(/\s+/g,' ').slice(0,24);travSync();});
 const setA=(i,v)=>{v=Math.max(AMIN,Math.min(AMAX,v|0));T[i].a=v;travSync();return v;};
 qb.querySelectorAll('[data-ta]').forEach(x=>{x.oninput=()=>{const v=parseInt(x.value,10);T[+x.dataset.ta].a=v>=AMIN&&v<=AMAX?v:null;travSync();};x.onblur=()=>{if(!(T[+x.dataset.ta].a))x.value=setA(+x.dataset.ta,D[0]);};});
 qb.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ad;const inp=qb.querySelector(`[data-ta="${i}"]`);inp.value=setA(i,(T[i].a||D[0])+ +b.dataset.d);});
 qb.querySelectorAll('[data-aw]').forEach(w=>{const i=+w.dataset.aw,sc=w.querySelector('.aws'),I=[...sc.querySelectorAll('.awi')];let raf=0,tm=0;
  const paint=()=>{raf=0;const c=sc.scrollTop/AWH;I.forEach((e,k)=>{const d=Math.abs(k-c);e.style.opacity=Math.max(.18,1-d*.42);e.style.transform=`scale(${Math.max(.72,1-d*.14)})`;e.classList.toggle('on',d<.5);});{const cv=AMIN+Math.round(c);if(w._cv!==undefined&&w._cv!==cv)haptic('tick');w._cv=cv;}
   clearTimeout(tm);tm=setTimeout(()=>{const v=AMIN+Math.round(sc.scrollTop/AWH);if(v!==T[i].a){setA(i,v);w.setAttribute('aria-valuenow',v);}},120);};
  sc.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint);},{passive:true});
  requestAnimationFrame(()=>{sc.scrollTop=(T[i].a-AMIN)*AWH;paint();});
  I.forEach((e,k)=>e.onclick=()=>sc.scrollTo({top:k*AWH,behavior:'smooth'}));
  w.onkeydown=e=>{const d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;if(!d)return;e.preventDefault();sc.scrollTo({top:(T[i].a-AMIN+d)*AWH,behavior:'smooth'});};});
 $('#qnskip').onclick=()=>{T.forEach(t=>{t.n='';if(t.k==='ad')delete t.a;});travSync();next();};travSync();}
// ---- פרטים קטנים: שלושה שלבים קצרים, הכל לא חובה ----
const kidsU12=()=>draft.who==='family'&&((draft.party&&draft.party.inf)||((draft.party&&draft.party.ka)||[]).some(a=>a<12));
const SROW=(k,on,t,d,sub)=>`<div class="srow${on?' on':''}"><button type="button" class="srb" data-sr="${k}" aria-pressed="${on}"><i aria-hidden="true">${on?'✓':''}</i><span><b>${t}</b><small>${d}</small></span></button>${on&&sub?`<div class="srsub">${sub}</div>`:''}</div>`;
function moveStep(qb){if(!draft.move){draft.move=kidsU12()||draft.who==='seniors'?['nonight']:[];}const M=draft.move,on=k=>M.includes(k);
 qb.innerHTML=`<div class="srows">
 ${SROW('nonight',on('nonight'),'בלי נסיעות לילה','בלי אוטובוס או רכבת לילה'+(kidsU12()?'. סימנו לכם, כי יש ילדים מתחת ל-12':''))}
 ${SROW('nofly',on('nofly'),'בלי טיסות פנים','רק ביבשה. לפו קוק וקון דאו יש מעבורת או טיסה בלבד')}
 ${SROW('driver',on('driver'),'נהג פרטי בין היעדים','נוח וגמיש, יקר יותר מאוטובוס')}
 ${SROW('self',on('self'),'רוצים לנהוג בעצמנו','אופנוע או רכב',`<p>חובה רישיון נהיגה בינלאומי לפי אמנת 1968 (זה מה שמנפיקים בישראל), יחד עם הרישיון הישראלי. לאופנוע צריך שיהיה מסומן בו סוג A1 או A. בלי זה הנהיגה לא חוקית, וביטוח הנסיעות לרוב לא יכסה תאונה.</p>`)}</div>`;
 qb.querySelectorAll('[data-sr]').forEach(b=>b.onclick=()=>{const k=b.dataset.sr;const a=new Set(M);a.has(k)?a.delete(k):a.add(k);draft.move=[...a];moveStep(qb);});}
// אפשרויות התאמה נוספות: אקורדיון אחד, הכל סגור כברירת מחדל
function extraStep(qb){if(!draft.move)draft.move=kidsU12()||draft.who==='seniors'?['nonight']:[];
 const X=draft.sp||{};const cnt=[(draft.move||[]).length,(draft.stype?1:0)+(draft.endbeach?1:0)+((draft.rooms||1)>1?1:0),['shab','seen','nb','walk','work','event'].filter(k=>X[k]).length];
 const sec=(k,t,sub,i)=>`<details class="xacc" data-x="${k}"${EXO[k]?' open':''}><summary><b>${t}</b><small>${cnt[i]?`נבחרו ${cnt[i]}`:sub}</small></summary><div class="xbody" id="xb-${k}"></div></details>`;
 qb.innerHTML=`<h2>אפשרויות התאמה נוספות</h2><p class="sub">מומלץ למלא לפני בניית המסלול, לתוצאות מדויקות עבורכם. אפשר גם לדלג.</p><div class="xaccs">${sec('move','איך זזים בין היעדים','טיסות, נסיעות לילה, נהג',0)}${sec('stay','לינה','סוג לינה, חדרים, סיום בחוף',1)}${sec('special','מצבים מיוחדים','שבת, מדינה שכנה, נגישות, אירוע ועוד',2)}</div>`;
 const fill=k=>{const c=$('#xb-'+k);if(c)({move:moveStep,stay:stayStep,special:specialStep})[k](c);};
 qb.querySelectorAll('.xacc').forEach(d=>{const k=d.dataset.x;if(d.open)fill(k);d.ontoggle=()=>{EXO[k]=d.open;if(d.open)fill(k);};});}
const EXO={};
const STYPE=[['','לא משנה'],['resort','ריזורט'],['boutique','בוטיק'],['homestay','הומסטיי'],['villa','וילה']];
function stayStep(qb){const ad=draft.who==='solo'?1:['romantic','couple'].includes(draft.who)?2:((draft.party||{}).ad||2);const many=ad>2||draft.who==='family';
 if(draft.rooms==null)draft.rooms=draft.who==='friends'||draft.who==='backpackers'?Math.ceil(ad/2):1;
 qb.innerHTML=`
 <p class="fbl">סוג לינה</p><div class="rland">${STYPE.map(([k,t])=>`<button type="button" class="chip${(draft.stype||'')===k?' on':''}" data-st="${k}">${t}</button>`).join('')}</div>
 ${many?`<div class="prow sm rmrow"><div><b>כמה חדרים?</b><small>החיפוש בבוקינג יתאים בדיוק</small></div><div class="pctl"><button type="button" data-rm="-1" aria-label="פחות חדרים">−</button><span aria-live="polite">${draft.rooms}</span><button type="button" data-rm="1" aria-label="עוד חדר">+</button></div></div>`:''}
 <div class="srows">${SROW('endbeach',!!draft.endbeach,'לסיים בכמה ימי מנוחה בחוף','היעד האחרון לפני הטיסה הביתה יהיה חוף')}</div>`;
 qb.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{draft.stype=b.dataset.st;stayStep(qb);});
 qb.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{draft.rooms=Math.max(1,Math.min(ad,draft.rooms+ +b.dataset.rm));stayStep(qb);});
 qb.querySelectorAll('[data-sr]').forEach(b=>b.onclick=()=>{draft.endbeach=!draft.endbeach;stayStep(qb);});}
const NEIGH={kh:{he:'קמבודיה',gate:'hcmc',how:'מהו צ\'י מין: אוטובוס לפנום פן (כ-6-7 שעות) או טיסה קצרה לסיאם ריפ, ליד אנגקור. ויזה: בהגעה או אונליין ב-evisa.gov.kh, כ-30 דולר.'},la:{he:'לאוס',gate:'hanoi',how:'מהאנוי: טיסה של כשעה ללואנג פרבאנג. ויזה בהגעה לבעלי דרכון ישראלי, כ-30 דולר במזומן.'},th:{he:'תאילנד',gate:'',how:'טיסות ישירות לבנגקוק מהאנוי ומהו צ\'י מין. ישראלים נכנסים בלי ויזה, עד 30 יום (מ-15 בספטמבר 2026).'}};
const EVTT={honey:'ירח דבש',bday:'יום הולדת',anniv:'יום נישואין',other:'אירוע אחר'};
function specialStep(qb){const X=draft.sp||(draft.sp={});const kos=KOSP(draft.kosher);
 const vis=X.seen?`<div class="rland">${D.map(d=>`<button type="button" class="chip${(X.seenL||[]).includes(d.id)?' on':''}" data-seen="${d.id}">${esc(d.he)}</button>`).join('')}</div>`:'';
 const nb=X.nb?`<div class="rland">${Object.entries(NEIGH).map(([k,v])=>`<button type="button" class="chip${X.nbC===k?' on':''}" data-nb="${k}">${v.he}</button>`).join('')}</div><div class="rland">${[['after','אחרי וייטנאם'],['before','לפני וייטנאם']].map(([k,t])=>`<button type="button" class="chip${(X.nbW||'after')===k?' on':''}" data-nbw="${k}">${t}</button>`).join('')}</div>${X.nbC?`<p>${esc(NEIGH[X.nbC].how)}</p>`:''}`:'';
 const wk=X.work?`<div class="prow sm"><div><b>ימי עבודה בשבוע</b></div><div class="pctl"><button type="button" data-wk="-1" aria-label="פחות">−</button><span>${X.workD||2}</span><button type="button" data-wk="1" aria-label="יותר">+</button></div></div>`:'';
 const ev=X.event?`<div class="rland">${Object.entries(EVTT).map(([k,t])=>`<button type="button" class="chip${X.evT===k?' on':''}" data-evt="${k}">${t}</button>`).join('')}</div>${draft.d1?(()=>{const e2=draft.d2||addD(draft.d1,(draft.tripDays||15)-1);const n=Math.max(1,nightsOf(draft.d1,e2)+1);const WD=['א\'','ב\'','ג\'','ד\'','ה\'','ו\'','שבת'];return `<label class="fbd">באיזה יום בטיול?<select class="fbsel" id="evds"><option value="">בוחרים יום</option>${Array.from({length:n},(_,i)=>{const v=addD(draft.d1,i);const dt=new Date(v+'T12:00:00');return `<option value="${v}"${X.evD===v?' selected':''}>יום ${i+1} · ${WD[dt.getDay()]} ${dt.getDate()}.${dt.getMonth()+1}</option>`;}).join('')}</select></label>`;})():`<label class="fbd">באיזה תאריך?<input type="date" id="evd" value="${X.evD||''}" min="${iso(new Date())}"></label>`}${!draft.d1?'<small class="agehint">עוד אין תאריכי טיסה. כשיהיו, נבדוק שהתאריך בתוך הטיול.</small>':''}`:'';
 qb.innerHTML=`<div class="srows">
 ${SROW('shab',!!X.shab,'שומרים שבת','בלי מעברים בשבת, ונראה איפה תהיו בכל שבת'+(kos?' ואם יש שם בית חב"ד':''))}
 ${SROW('seen',!!X.seen,'כבר היינו בווייטנאם','נסמן מה כבר ראיתם, ונציע מקומות חדשים',vis)}
 ${SROW('nb',!!X.nb,'ממשיכים למדינה שכנה','קמבודיה, לאוס או תאילנד, לפני או אחרי',nb)}
 ${SROW('walk',!!X.walk,'קושי בהליכה','כיסא גלגלים, הריון או עגלת תינוק: פחות מדרגות ומסלולים קשים')}
 ${SROW('work',!!X.work,'עובדים מרחוק','יותר זמן במקומות עם אינטרנט טוב וחללי עבודה',wk)}
 ${SROW('event',!!X.event,'אירוע מיוחד בטיול','ירח דבש, יום הולדת או יום נישואין. נמליץ על ערב מיוחד',ev)}</div>`;
 qb.querySelectorAll('[data-sr]').forEach(b=>b.onclick=()=>{const k=b.dataset.sr;X[k]=!X[k];specialStep(qb);});
 qb.querySelectorAll('[data-seen]').forEach(b=>b.onclick=()=>{const a=new Set(X.seenL||[]);const id=b.dataset.seen;a.has(id)?a.delete(id):a.add(id);X.seenL=[...a];specialStep(qb);});
 qb.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>{X.nbC=b.dataset.nb;specialStep(qb);});
 qb.querySelectorAll('[data-nbw]').forEach(b=>b.onclick=()=>{X.nbW=b.dataset.nbw;specialStep(qb);});
 qb.querySelectorAll('[data-wk]').forEach(b=>b.onclick=()=>{X.workD=Math.max(1,Math.min(5,(X.workD||2)+ +b.dataset.wk));specialStep(qb);});
 qb.querySelectorAll('[data-evt]').forEach(b=>b.onclick=()=>{X.evT=b.dataset.evt;specialStep(qb);});
 const e=$('#evd');if(e)e.onchange=()=>{const v=e.value;if(v&&e.max&&(v<e.min||v>e.max)){e.value=X.evD||'';toastMsg('בוחרים תאריך בתוך ימי הטיול.');return;}X.evD=v;delete X.evDay;};
 const es=$('#evds');if(es)es.onchange=()=>{X.evD=es.value||null;if(!X.evD)delete X.evD;delete X.evDay;};
 const ed=$('#evday');if(ed)ed.onchange=()=>{X.evDay=+ed.value||null;delete X.evD;};}
function bookedStep(qb){const yes=draft.fbook==='yes';$('#qnext').hidden=QSINGLE('booked');const today=iso(new Date());
 const ap=(k,cur)=>`<select class="fbsel" id="${k}" aria-label="${k==='fbl'?'שדה ההגעה לווייטנאם':'שדה העזיבה מווייטנאם'}"><option value="">בוחרים שדה תעופה</option>${VNAP.map(a=>`<option value="${a[0]}"${cur===a[0]?' selected':''}>${esc(a[1])} (${a[0]})${a[3]?' · '+esc(a[3]):''}</option>`).join('')}</select>`;
 qb.innerHTML=`<h2>כבר הזמנתם טיסה?</h2><p class="sub">אם כן, נבנה את המסלול סביב התאריכים שלכם: מתחילים איפה שמגיעים לווייטנאם, ומסיימים איפה שעוזבים אותה. מתאים גם אם וייטנאם היא חלק מטיול ארוך יותר.</p>
 ${iconOpts([['no','עוד לא','spark','נמליץ לכם מאיפה הכי נוח לטוס'],['yes','כן, יש לנו טיסה','plane','נתאים את המסלול לתאריכים שלכם']],draft.fbook||'',false)}
 ${yes?`<div class="fbk"><p class="fbl">מגיעים לווייטנאם דרך</p>${ap('fbl',draft.flandAp)}<label class="fbd">תאריך ההגעה לווייטנאם<input type="date" id="fbd1" value="${draft.d1||''}" min="${today}"></label><label class="fbd">שעת ההגעה <small>(לא חובה)</small><input type="time" id="fbt" value="${draft.ftime||''}"></label>
 <p class="fbl">עוזבים את וייטנאם דרך</p>${ap('fbx',draft.fexitAp)}${draft.d1&&draft.d2?`<p class="fbn">${nightsOf(draft.d1,draft.d2)+1} ימים בווייטנאם, ${nightsOf(draft.d1,draft.d2)} לילות. המסלול ייבנה בדיוק לזה.</p>`:''}<label class="fbd">תאריך העזיבה מווייטנאם<input type="date" id="fbd2" value="${draft.d2||''}" min="${draft.d1?addD(draft.d1,1):today}"></label><p class="agehint" id="fberr" role="alert"></p></div>`:''}`;
 qb.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{draft.fbook=b.dataset.v;if(draft.fbook==='no'){delete draft.fland;delete draft.fexit;setTimeout(next,260);}bookedStep(qb);});
 const apSet=(w,c)=>{const a=VNAP.find(x=>x[0]===c);if(w==='l'){draft.flandAp=c;draft.fland=a?a[2]:'';if(!draft.fexitAp){draft.fexitAp=c;draft.fexit=draft.fland;}}else{draft.fexitAp=c;draft.fexit=a?a[2]:'';}bookedStep(qb);};
 {const l=$('#fbl'),x=$('#fbx');if(l)l.onchange=()=>apSet('l',l.value);if(x)x.onchange=()=>apSet('x',x.value);}
 const d1=$('#fbd1'),d2=$('#fbd2'),ft=$('#fbt');if(ft)ft.onchange=()=>{draft.ftime=ft.value;};
 if(d1)d1.onchange=()=>{if(d1.value&&d1.value<today){$('#fberr').textContent='תאריך הנחיתה כבר עבר.';d1.value='';return;}draft.d1=d1.value;if(!draft.d2||draft.d2<=draft.d1)draft.d2=addD(draft.d1,6);draft.month=mainMonth(draft.d1,draft.d2);draft.mpick=null;draft.tripDays=nightsOf(draft.d1,draft.d2)+1;bookedStep(qb);};
 if(d2)d2.onchange=()=>{if(!draft.d1){$('#fberr').textContent='קודם תאריך ההגעה.';d2.value='';return;}if(d2.value<=draft.d1){$('#fberr').textContent='תאריך העזיבה צריך להיות אחרי תאריך ההגעה.';d2.value='';return;}if(nightsOf(draft.d1,d2.value)>90){$('#fberr').textContent='ויזה רגילה לווייטנאם היא עד 90 יום.';d2.value='';return;}draft.d2=d2.value;draft.month=mainMonth(draft.d1,draft.d2);draft.tripDays=nightsOf(draft.d1,draft.d2)+1;bookedStep(qb);};}
/* התקופה הכי טובה במילים: לכל המדינה (כל האזורים בלי עונה רעה, ולפחות שניים מצוינים) ולכל אזור */
function monRanges(ms){if(!ms.length)return '';if(ms.length>=12)return 'כל השנה';const S=new Set(ms),nx=m=>m===12?1:m+1,pv=m=>m===1?12:m-1;
 return ms.filter(m=>!S.has(pv(m))).map(m0=>{let e=m0;while(S.has(nx(e)))e=nx(e);return e===m0?MON[m0-1]:`${MON[m0-1]}-${MON[e-1]}`;}).join(', ');}
function bestTimeHTML(){const all=[],R3={N:[],C:[],S:[]};for(let m=1;m<=12;m++){const g=['N','C','S'].map(r=>regScore(r,m));['N','C','S'].forEach((r,i)=>{if(g[i]==='G')R3[r].push(m);});if(!g.includes('B')&&g.filter(x=>x==='G').length>=2)all.push(m);}
 return `<div class="besttime"><b>${svg('spark')} הזמן הכי טוב לכל וייטנאם: ${esc(monRanges(all)||'אין חודש מושלם לכל האזורים')}</b><span>צפון: ${esc(monRanges(R3.N))} · מרכז: ${esc(monRanges(R3.C))} · דרום: ${esc(monRanges(R3.S))}</span><small>אפשר לבחור כל חודש ולראות על המפה מה קורה בו</small><small class="bsrc">לפי Lonely Planet, Rough Guides, Vietnam Airlines ורשות התיירות של וייטנאם, ונתוני גשם ERA5 בשנים 2019-2024</small></div>`;}
function whenStep(qb){vizClear();const m=+draft.month||0;const Z=window.VP_WXMON||[];
 const cell=i=>['N','C','S'].map(r=>`<i style="background:${SVV[regScore(r,i)][0]}" title="${RGN[r].t}: ${SVV[regScore(r,i)][1]}"></i>`).join('');
 qb.innerHTML=`<h2>מתי אתם נוסעים?</h2><p class="sub">בווייטנאם אותו חודש יכול להיות מושלם בצפון וגשום במרכז. הפסים מראים את העונה בכל אזור.</p>${bestTimeHTML()}
 <p class="mwhint" hidden></p><div id="mwx" class="mwx" aria-live="polite"></div>
 <div class="months sea">${MON.map((n,i)=>`<button class="mo${m===i+1?' on':''}" data-m="${i+1}" aria-pressed="${m===i+1}"><span>${n}</span><span class="bars" aria-hidden="true">${cell(i+1)}</span></button>`).join('')}<button class="mo wide${draft.month===0?' on':''}" data-m="0">עוד לא יודעים</button></div>
 <div class="slegend" aria-hidden="true"><span>צפון · מרכז · דרום</span>${Object.values(SVV).map(v=>`<em><i style="background:${v[0]}"></i>${v[1]}</em>`).join('')}</div>
 <details class="qdates"${draft.d1?' open':''}><summary>כבר יש לנו תאריכי טיסה</summary><div><label>נחיתה בווייטנאם<input type="date" id="qd1" value="${draft.d1||''}"></label><label>טיסה הביתה<input type="date" id="qd2" value="${draft.d2||''}"></label></div><p class="agehint" id="qderr"></p></details>`;
 const show=()=>{const mm=+draft.month||0;const box=$('#mwx');vizRegions(mm?'season':'all',mm);vizWeather(mm);
  $('.mwhint').hidden=!mm;if(mm)$('.mwhint').innerHTML=`<b>${MON[mm-1]} בכל אזור</b> · אפשר להחליף חודש ולהשוות, ולהקיש על אזור כדי להתקרב`;box.classList.remove('upd');void box.offsetWidth;if(mm)box.classList.add('upd');box.innerHTML=mm?['N','C','S'].map(r=>{const g=regScore(r,mm);const w=wxType(r,mm);return `<div class="mwr${RZ===r?' on':''}" data-r="${r}" role="button" tabindex="0" aria-pressed="${RZ===r}" style="--rc:${SVV[g][0]}"><svg class="mwz" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 10.5h6"/><path class="mzp" d="M10.5 7.5v6"/></svg><div class="mwh">${w?`<svg class="mwi" viewBox="-26 -26 52 52" aria-hidden="true"><g class="vwx">${wxIcon(w.t)}</g></svg>`:''}<div><h3>${RGN[r].t}</h3><span class="mws">${SVV[g][1]}</span>${w?`<span class="mwt">${WXT[w.t]} · ${w.lo}°-${w.hi}°</span>`:''}</div></div><p>${esc((Z[mm-1]||{})[r]||'')}</p></div>`;}).join(''):'';};
 $('#mwx').onclick=e=>{const c=e.target.closest('.mwr');if(c)regZoom(RZ===c.dataset.r?null:c.dataset.r);};
 $('#mwx').onkeydown=e=>{const c=e.target.closest('.mwr');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();c.click();}};
 qb.querySelectorAll('.mo').forEach(b=>b.onclick=()=>{draft.month=+b.dataset.m;draft.mpick=draft.month||null;delete draft.mack;qb.querySelectorAll('.mo').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});show();if(draft.month){const h=$('.mwhint');if(h)h.scrollIntoView({behavior:'smooth',block:'nearest'});}});
 const today=iso(new Date());$('#qd1').min=today;$('#qd2').min=today;
 const dd=()=>{const pa=draft.d1,pb=draft.d2;const a=$('#qd1').value,b=$('#qd2').value;const e=$('#qderr');e.textContent='';
  if(a&&b&&b<=a){e.textContent='תאריך החזרה צריך להיות אחרי הנחיתה';return;}
  draft.d1=a;draft.d2=b;if(a){const ref=()=>{qb.querySelectorAll('.mo').forEach(x=>{const on=+x.dataset.m===draft.month;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});show();};
   monthGate(draft,a,b&&b>a?b:addD(a,(draft.tripDays||15)-1),{prevD1:pa,after:ref,revert:()=>{draft.d1=pa;draft.d2=pb;$('#qd1').value=pa||'';$('#qd2').value=pb||'';},focus:()=>$('#qd1').focus()});ref();}};
 $('#qd1').onchange=dd;$('#qd2').onchange=dd;show();}
// כמה ימים: גוזרים לילות, ומראים כמה מהמדינה אפשר לראות בנחת
function daysStep(qb){vizClear();const fixed=draft.d1&&draft.d2;let D=fixed?nightsOf(draft.d1,draft.d2)+1:(draft.tripDays||(R.days?R.days+1:15));D=Math.max(5,Math.min(36,D));draft.tripDays=D;
 const reach=d=>{const p=draft.pace||'balanced';const k=p==='slow'?1.25:p==='fast'?.8:1;return d<9*k?['N'] :d<15*k?['N','C']:['N','C','S'];};
 const txt=d=>{const r=reach(d);return r.length===3?'אפשר לעבור את כל המדינה, מהצפון ועד הדרום, בלי לרוץ.':r.length===2?'מספיק לשני אזורים בנחת, למשל הצפון והמרכז.':'הכי נכון להתמקד באזור אחד ולהכיר אותו לעומק.';};
 qb.innerHTML=`<h2>כמה ימים בווייטנאם?</h2><p class="sub">${fixed?'לפי תאריכי הטיסה שהזנתם.':'מהנחיתה ועד הטיסה הביתה.'}</p>
 <div class="dbig"><b id="dd">${D}</b><span>ימים</span><em id="dn">${D-1} לילות במלונות</em></div>
 <input type="range" id="dr" class="drange" min="5" max="36" value="${D}" aria-label="מספר ימים" ${fixed?'disabled':''}>
 <div class="dscale" aria-hidden="true"><span>5</span><span>שבוע</span><span>שבועיים</span><span>3 שבועות</span><span>חודש</span></div>
 <p class="dreach" id="dreach" aria-live="polite"></p>
 <p class="agehint">ממוצע למטייל ישראלי בביקור ראשון: 14-21 ימים. ${draft.pace==='slow'?'בקצב רגוע כדאי להוסיף כמה ימים.':''}</p>`;
 const up=()=>{const d=+$('#dr').value;draft.tripDays=d;$('#dd').textContent=d;$('#dn').textContent=(d-1)+' לילות במלונות';$('#dreach').textContent=txt(d);
  const r=reach(d);const v=$('#qviz');v.querySelectorAll('.vrg').forEach(x=>{const on=r.includes(x.dataset.r);x.style.fill=on?RGN[x.dataset.r].c:'transparent';x.style.opacity=on?.32:0;});
  v.querySelectorAll('.vd').forEach(g=>g.classList.toggle('lit',r.includes(g.dataset.r)));};
 $('#dr').oninput=up;up();}
// בונים מסלול: מראים את השיקולים, ואז מציירים את המסלול יעד אחרי יעד
function commitProfile(){const wasBk=prof&&prof.fbook==='yes';prof={...draft,likes:draft.likes||[]};delete prof.skipped;if(!(prof.likes||[]).includes('nightlife'))delete prof.night;save();
 const n=draft.d1&&draft.d2?nightsOf(draft.d1,draft.d2):(draft.tripDays||15)-1;R.days=Math.max(4,Math.min(35,n));
 if(draft.d1){prof.d2set=!!draft.d2;PS.prep.fly=PS.prep.fly||false;}
 if(draft.fbook==='yes'&&draft.fland){R.land=draft.fland;R.exit=draft.fexit||draft.fland;R.landAp=draft.flandAp||'';R.exitAp=draft.fexitAp||'';if(draft.d1&&draft.d2){PS.prep.fly=1;delete PS.flyLater;prof.d2set=true;savePS();}}
 if(draft.fbook==='no'&&wasBk){R.exit='';R.land='';R.landAp='';R.exitAp='';}
 {const X=draft.sp||{};const g=X.nb&&X.nbC&&NEIGH[X.nbC]?NEIGH[X.nbC].gate:'';if(g&&draft.fbook!=='yes'){if((X.nbW||'after')==='after'){R.exit=g;R.exitAp='';}else{R.land=g;R.landAp='';}}}
 save();saveR();if(typeof wSyncNames==='function')wSyncNames();}

// ההחלטות מאחורי המסלול: יומן חי בזמן הבנייה, ותקציר בתוצאה
const DEFT={culture:'התרבות',food:'האוכל',nightlife:'חיי הלילה',nature:'הטבע',relax:'המנוחה',adventure:'ההרפתקאות',beach:'החופים'};
const HAS={nature:'טבע מרהיב',beach:'חופים יפים',culture:'הרבה תרבות והיסטוריה',food:'אוכל מעולה',adventure:'הרפתקאות',nightlife:'חיי לילה',relax:'שקט ומנוחה'};
const andJ=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
function decisions(){const S=R.stops;if(!S.length)return{feed:[],key:[]};const feed=[],key=[];const mo=curMonth(),pm=pmode(),ex=exitOf(),ids=S.map(s=>s.id);
 const P=(t,txt,ph,cls)=>feed.push({t,txt,ph,cls:cls||''});
 // פרופיל
 if(prof.top&&TAGS[prof.top]){P('★',`${TAGS[prof.top]} הכי חשוב לכם: יעדים חזקים בזה מקבלים משקל כפול`,0);const st=S.filter(x=>strOf(byId(x.id),prof.top)>=2).map(x=>byId(x.id).he).slice(0,3);
  key.push(`שמנו את ${DEFT[prof.top]} במרכז, כי זה מה שהכי חשוב לכם${st.length?': '+andJ(st):''}.`);}
 if(pm==='senior'){P('♿','לפי הגילאים: יעדים נגישים, נסיעות קצרות ובלי אוטובוסי לילה',0);key.push('בחרנו מקומות נוחים ונגישים, ודאגנו שאף נסיעה ביבשה לא תעלה על 6 שעות.');}
 else if(pm==='tod'){P('👶','עם ילדים קטנים: נסיעות קצרות, חופים ובריכות',0);key.push('עם ילדים קטנים העדפנו נסיעות קצרות ומעט החלפות מלון.');}
 else if(pm==='bp'){P('🎒','בסגנון תרמילאים: יותר יעדים, ואוטובוסי לילה שחוסכים לילה במלון',0);}
 else if(prof.pace==='slow')P('🐢','קצב רגוע: פחות יעדים, יותר זמן בכל אחד',0);
 // עונה
 if(mo){const g=['N','C','S'].map(r=>[r,regScore(r,mo)]);const good=g.filter(x=>x[1]==='G').map(x=>RGN[x[0]].t),bad=g.filter(x=>x[1]==='B').map(x=>RGN[x[0]].t);
  P('☀',`${MON[mo-1]}: ${good.length?'עונה מצוינת ב'+good.join(' וב'):'עונת מעבר'}${bad.length?` · ${bad.join(' ו')} גשום`:''}`,1);if(bad.length)key.push(`ב${MON[mo-1]} יורדים הרבה גשמים ${bad.map(t=>'ב'+t.replace(/^ה/,'')).join(' ו')}, אז העדפנו מקומות עם מזג אוויר טוב יותר.`);}
 // יעדים שנבחרו
 const sc=S.map(s=>({d:byId(s.id),s,m:match(byId(s.id))}));
 sc.forEach(o=>P('✓',`${o.d.he} · ${o.m.p}% · ${GW.includes(o.d.id)&&o.m.p<MINP+5?'שער כניסה ויציאה':(o.m.plus[0]||'מתאים לכם').replace(', מה שהכי חשוב לכם','')}`,2,'ok'));
 whyNot().forEach(w=>P('✕',`${w.d.he}: ${w.r}`,2,'no'));
 const low=D.filter(d=>!ids.includes(d.id)&&match(d).p<MINP).length;if(low)P('−',`${low} יעדים עם התאמה נמוכה לא נבחנו בכלל`,2,'mut');
 // סדר
 const n=S.length;const fac=k=>k<=1?1:k*fac(k-1);
 P('⇄',`נבדקו ${(ORDT||ordChecks(S.map(s=>s.id))).toLocaleString('he-IL')} אפשרויות מסלול, ונבחר הסדר עם הכי מעט שעות בדרכים בלי לחזור אחורה על אותה דרך`,3);
 const first=byId(S[0].id),last=ex?byId(ex):null;
 key.push(last&&last.id!==first.id?`נוחתים ב${first.he} וחוזרים מ${last.he}, כך לא צריך לחזור על אותה דרך.`:`נוחתים ב${first.he} וגם חוזרים ממנה, כי משם הכי קל להגיע לכל המקומות במסלול.`);
 // מעברים
 let saved=0,bestF=null;legPairs().forEach(([a,b,i,ret])=>{const lg=leg(a,b);const O=legOptions(a,b);const gr=O.filter(o=>o.k!=='fly').sort((x,y)=>x.h-y.h)[0];
  if(lg.k==='fly'&&gr&&gr.h-lg.hours>=3){saved+=gr.h-lg.hours;if(!bestF||gr.h-lg.hours>bestF[2])bestF=[a.he,b.he,gr.h-lg.hours];P('✈',`${a.he} ← ${b.he}: טיסה, חוסכת כ-${Math.round(gr.h-lg.hours)} שעות בדרכים`,4);}
  else if(lg.k!=='fly'&&O.some(o=>o.k==='fly')&&lg.hours<=6)P('🚐',`${a.he} ← ${b.he}: ${lg.mode} ${Math.round(lg.hours)} ש׳, נוח יותר מטיסה עם העברות`,4);
  else if(lg.o&&lg.o.night)P('🌙',`${a.he} ← ${b.he}: ${lg.mode}, נוסעים בלילה וחוסכים יום`,4);});
 if(bestF&&bestF[2]>=4)key.push(`הטיסה מ${bestF[0]} ל${bestF[1]} חוסכת לכם כ-${Math.round(bestF[2])} שעות בדרכים.`);
 // לילות
 const mx=[...sc].sort((a,b)=>b.s.n-a.s.n||b.m.p-a.m.p)[0];
 if(mx&&mx.s.n>=3){P('☾',`הכי הרבה לילות ב${mx.d.he} (${mx.s.n}): ההתאמה הגבוהה ביותר אליכם`,5);const hv=(prof.likes||[]).filter(t=>HAS[t]&&strOf(mx.d,t)>=2).slice(0,3).map(t=>HAS[t]);
  key.push(`ב${mx.d.he} נשארים הכי הרבה, ${mx.s.n} לילות${hv.length?`: יש שם ${andJ(hv)}, בדיוק מה שאתם אוהבים`:', כי הוא מהמקומות שהכי מתאימים לכם'}.`);}
 const wn=whyNot()[0];if(wn)key.push(`את ${wn.d.he} השארנו בחוץ: ${wn.f}.`);
 return{feed,key:key.slice(0,5)};}
function buildStep(qb){$('#qnav').hidden=true;commitProfile();const keep=R.stops.length&&draft.keepRoute;if(!keep){R.must=R.must||[];ORDT=0;for(const k in ORDM)delete ORDM[k];autoRoute();}
 const m=curMonth(),p=party(),S=R.stops,n=S.length;const q=$('#quiz'),v=$('#qviz');q.classList.add('building');[1,2,3,4,5,6].forEach(n=>{const i=new Image();i.src='img/lino/plan-'+n+'.webp';});D.forEach(d=>tImg('lm-'+d.id));
 const likes=(prof.likes||[]).map(t=>TAGS[t]).filter(Boolean);const fact=k=>k<=1?1:k*fact(k-1);const orders=fact(n),checks=ORDT||ordChecks(S.map(s=>s.id));
 const fmt=x=>x>=1e6?Math.round(x/1e5)/10+' מיליון':x.toLocaleString('he-IL');
 const chips=[WHO[prof.who]||'מטיילים',...likes.slice(0,3),m?MON[m-1]:null,(R.days+1)+' ימים',lab('pace',prof.pace)].filter(Boolean);
 const PH=[[0,'בודקים 18 יעדים מול מה שסיפרתם'],[.24,m?`בודקים עונה ומזג אוויר ל${MON[m-1]}`:'בודקים עונות ומזג אוויר'],[.42,`בודקים אפשרויות מסלול בין ${n} יעדים`],[.6,'מחפשים את הדרך עם הכי מעט שעות נסיעה'],[.78,`מחלקים ${R.days} לילות לפי מה שכל יעד צריך`],[.94,'המסלול שלכם מוכן']];
 qb.innerHTML=`<div class="bld"><p class="kick">${svg('spark')} בונים לכם מסלול</p><h2 class="bh">מחשבים מסלול אישי</h2>
 <div class="bmeter"><img class="lbuild" src="img/lino/plan-1.webp" alt="" aria-hidden="true"><div class="bring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle class="bra" id="bra" cx="32" cy="32" r="27" pathLength="100"/></svg><b id="bpct">0%</b></div><div class="bphase"><span id="btxt" aria-live="polite"></span><small id="bsub"></small></div></div>
  <div class="bslot" aria-hidden="true"><span class="bverb" id="bverb">חושב</span><span class="bsc"><img id="bsimg" alt=""><i id="bsmk"></i></span><span class="bsnm" id="bsnm"></span></div><div class="bpk" id="bpk" aria-hidden="true"></div>
  <ul class="bfeed" id="bfeed" aria-live="polite"></ul>
 <div class="bchips">${chips.map((c,i)=>`<span style="--d:${(.15+i*.12).toFixed(2)}s">${esc(c)}</span>`).join('')}</div><div class="bres" id="bres" hidden></div></div>`;
 lxBox($('.lbuild'),'lbld'); vizClear();v.querySelectorAll('.vrg').forEach(x=>{x.style.opacity=0;});
 const DEC=decisions();
 const M=window.VP_VNMAP,chosen=new Set(S.map(s=>s.id));const ex=exitOf();
 v.querySelectorAll('.vd').forEach(g=>{const d=byId(g.dataset.id);const mt=match(d);const sc=mt?mt.p:Math.round(value(d,[])*10);const y=vpx(d.ll)[1];
  g.classList.add('lit');g.classList.toggle('pick',chosen.has(d.id)||d.id===ex);g.classList.toggle('drop',!(chosen.has(d.id)||d.id===ex));
  g.style.setProperty('--sd',(.5+y/M.H*2.1).toFixed(2)+'s');const t=g.querySelector('.vsc text');t.textContent=sc+'%';g.querySelector('.vsc').dataset.lv=sc>=75?'hi':sc>=55?'mid':'lo';});
 // "ניסיונות": כמה סדרים אפשריים מהבהבים לפני שהנכון נבחר
 const pts=S.map(s=>vpx(byId(s.id).ll));let gh='';const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
 if(n>2)for(let k=0;k<5;k++){const o=k===4?pts:shuffle(pts);gh+=`<path class="vgl" style="--gd:${(2.75+k*.28).toFixed(2)}s" d="M${o.map(p=>p.map(z=>z.toFixed(1)).join(',')).join('L')}"/>`;}
 v.querySelector('.vghost').innerHTML=gh;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;const legT=.42,tRoute=reduce?0:4.3,TOT=reduce?.4:tRoute+n*legT+1.1;
 v.classList.remove('scan');void v.offsetWidth;v.classList.add('scan');
 // יומן ההחלטות: כל שורה מופיעה בשלב שבו היא נשקלת
 const PHT=[.05,.22,.3,.5,.62,.8];const byPh=[0,1,2,3,4,5].map(k=>DEC.feed.filter(f=>f.ph===k));const fe=$('#bfeed');
 byPh.forEach((L,k)=>{const t0=PHT[k]*TOT,t1=(PHT[k+1]||.92)*TOT;L.forEach((f,j)=>{const at=reduce?0:(t0+(t1-t0)*j/Math.max(1,L.length))*1000;
  setTimeout(()=>{if(sk!=='build'||!fe.isConnected)return;const li=document.createElement('li');li.className='bf '+f.cls;li.innerHTML=`<i>${({'♿':svg('senior'),'👶':svg('family'),'🎒':svg('backpack'),'🐢':svg('snail'),'☀':svg('sun'),'🚐':svg('bus'),'🌙':svg('moon')})[f.t]||f.t}</i><span>${esc(f.txt)}</span>`;fe.appendChild(li);fe.scrollTop=fe.scrollHeight;},at);});});
 let t0=null,ph=-1;const tick=ts=>{if(sk!=='build')return;if(t0==null)t0=ts;const f=Math.min(1,(ts-t0)/1000/TOT);const pc=Math.round(f*100);
  $('#bpct').textContent=pc+'%';$('#bra').style.strokeDashoffset=100-pc;let k=PH.length-1;while(k>0&&PH[k][0]>f)k--;
  if(k!==ph){ph=k;$('#btxt').textContent=PH[k][1];$('#btxt').classList.remove('in');void $('#btxt').offsetWidth;$('#btxt').classList.add('in');
   const vb=$('#bverb');if(vb){vb.textContent=['חושב','בודק','משווה','מתכנן','מחלק','מוכן!'][k]||'';vb.classList.remove('in');void vb.offsetWidth;vb.classList.add('in');}
   const lb=$('.lbld');if(lb&&lb.set&&k<5)lb.set('img/lino/plan-'+(k+1)+'.webp',['idle','wave','wink','wave','wink'][k]);}
  // המכונה בוחרת: יעדים מתחלפים מהר, הנבחרים מסומנים ונאספים לשורה
  {const im=$('#bsimg');if(im){const pool=D;if(f<.6){const d=pool[Math.floor(ts/115)%pool.length];if(im.dataset.id!==d.id){im.dataset.id=d.id;im.src=(TIMG['lm-'+d.id]||`${heroM(d)}`);$('#bsnm').textContent=d.he;const ok=chosen.has(d.id);$('#bsmk').className=ok?'ok':'no';$('.bsc').classList.toggle('ok',ok);if(ok&&f>.05&&!reduce)snd('tick');}}
    const want=f<.42?0:Math.min(n,Math.ceil((f-.42)/.48*n));const pk=$('#bpk');while(pk&&pk.children.length<want){const d=byId(S[pk.children.length].id);const e=document.createElement('span');e.innerHTML=`<img src="${TIMG['lm-'+d.id]||`${heroM(d)}`}" alt=""><b>${esc(d.he)}</b>`;pk.appendChild(e);snd('tap');}
    if(f>=.6&&!im.dataset.done){im.dataset.done=1;$('.bslot').classList.add('fin');}}}
  $('#bsub').textContent=f<.42?`${Math.min(18,Math.round(f/.42*18))} מתוך 18 יעדים נבדקו`:f<.78?`${Math.round(Math.min(1,(f-.42)/.36)*checks).toLocaleString('he-IL')} אפשרויות מסלול נבדקו`:`${n} יעדים · ${R.days} לילות`;
  if(f<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);
 sTimer=setTimeout(()=>{if(sk!=='build')return;v.classList.add('routed');vizRoute(reduce?0:legT);
  sTimer=setTimeout(()=>{if(sk!=='build')return;const b=$('#bres');b.hidden=false;$('.bld').classList.add('done');q.classList.add('built');haptic('done');tourPre();{const vv=$('#qviz');if(vv&&!vv.querySelector('.vtourbtn')){const bt=document.createElement('button');bt.type='button';bt.className='vtourbtn';bt.textContent='סיור במסלול ▸';vv.appendChild(bt);}}{const h=$('.bld .bh');if(h)h.textContent='המסלול שלכם מוכן';}{const lb=$('.lbld');if(lb&&lb.set)lb.set('img/lino/plan-6.webp','jump');}
   b.innerHTML=`<b>${n} יעדים · ${R.days+1} ימים · ${R.days} לילות</b><span>${S.map(s=>byId(s.id).he).join(' ← ')}${ex&&ex!==S[n-1].id?` ← ✈ ${byId(ex).he}`:''}</span>${DEC.key.length?`<h4>למה דווקא כך</h4><ul class="bkey">${DEC.key.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>`:''}${fastBox('fly')}`;
   b.scrollIntoView({block:'nearest',behavior:'smooth'});$('#qnav').hidden=false;$('#qnext').textContent='לראות את המסלול ←';$('#qnext').focus({preventScroll:true});say('המסלול מוכן: '+S.map(s=>byId(s.id).he).join(', '));},(reduce?.1:n*legT+.9)*1000);},tRoute*1000);}
const WHO_IC={solo:'solo',backpackers:'backpack',romantic:'heart',couple:'couple',family:'family',friends:'friends',seniors:'senior'};
// עוברים על המסלול: למה כל יעד, מה יש שם, וכמה לילות
// לילות: האם זה המומלץ, ואיפה כדאי להאריך או אפשר לקצר לפי מה שאוהבים
function nightsNote(d,n){const [mn,rc,mx]=d.days;const likes=(prof&&prof.likes||[]).filter(t=>STR_K.includes(t));const strong=likes.filter(t=>strOf(d,t)>=2).map(t=>TAGS[t]);
 let base=n<rc?`פחות מהמומלץ (${rc})`:n===rc?'המומלץ ליעד הזה':n>mx?`יותר מהרגיל (${mn}-${mx})`:'יותר זמן ליהנות';
 let tip='';if(n<mx&&strong.length)tip=`כדאי להאריך אם בא לכם עוד ${strong.slice(0,2).join(' ו')}`;else if(n>mn&&!strong.length)tip='אפשר לקצר אם צריך זמן במקום אחר';
 return {base,tip,range:mn===mx?`${mn}`:`${mn}-${mx}`};}
function rvMore(d,s,i){const mt=match(d);const A=ATT(d).filter(x=>!(x.ss&&x.ss.off));const top=[...A].sort((a,b)=>(isRec(b)-isRec(a))||a.i-b.i).slice(0,4);
 const likes=(prof&&prof.likes||[]).filter(t=>STR_K.includes(t));const N=nightsNote(d,s.n);
 return `<div class="rvmore" id="rvm${i}" hidden>
  <div class="rvmh"><div class="rvpct" style="--p:${mt?mt.p:0}"><b>${mt?mt.p:'-'}%</b><span>התאמה</span></div><div>${mt&&mt.plus.length?`<ul class="rvpm">${mt.plus.slice(0,4).map(x=>`<li class="p">${esc(x)}</li>`).join('')}${mt.minus.slice(0,2).map(x=>`<li class="m">${esc(x)}</li>`).join('')}</ul>`:''}</div></div>
  ${likes.length?`<div class="rvbars">${likes.map(t=>`<div><span>${TAGS[t]}</span><i><b style="width:${Math.round(strOf(d,t)/3*100)}%"></b></i></div>`).join('')}</div>`:''}
  <p class="rvn2"><b>לילות:</b> מומלץ ${N.range} לילות ביעד הזה. ${esc(N.tip||'')}</p>
  <b class="rvsh">מה לא לפספס</b><ul class="rvtop">${top.map(x=>`<li>${isRec(x)?'<i class="recf">מומלץ עבורכם</i> ':''}${esc(x.n)}</li>`).join('')}</ul>
  <button type="button" class="linkbtn" data-rvfull="${d.id}">הדף המלא של ${esc(d.he)} ←</button></div>`;}
// פירוט שלבי מעבר, והתראה על יום מעבר כבד עם הצעה לעצור לילה באמצע
const SGI={car:'car',bus:'bus',fly:'plane',wait:'spark',train:'train',boat:'boat'};
const hm=h=>{const m=Math.round(h*4)/4;const H=Math.floor(m),M=Math.round((m-H)*60);return H&&M?`${H}:${String(M).padStart(2,'0')} ש׳`:H?`${H} ש׳`:`${M} דק׳`;};
function segHTML(o){if(!o||!o.seg||o.seg.length<2)return '';return `<ol class="lseg">${o.seg.map(x=>`<li class="${x.k}">${svg(SGI[x.k]||'car')}<span><b>${esc(x.t)}</b><small>${hm(x.h)}${x.f?' · '+esc(x.f):''}${x.c?' · <bdi>'+esc(x.c)+'</bdi>':''}</small></span></li>`).join('')}</ol>`;}
function stopOf(a,b,o){if(!o||!o.heavy)return null;const ids=R.stops.map(s=>s.id);
 const c=[];if(o.k==='fly'){const A=APT[a.id],B=APT[b.id];if(o.via)c.push(HUBC[o.via]);if(B&&B[2]>=2)c.push(HUBC[B[0]]);if(A&&A[2]>=2)c.push(HUBC[A[0]]);}
 else{const ah=APT[a.id],bh=APT[b.id];[bh&&HUBC[bh[0]],ah&&HUBC[ah[0]]].forEach(x=>x&&c.push(x));}
 const id=c.find(x=>x&&x!==a.id&&x!==b.id&&!ids.includes(x));if(!id)return null;const t=legH(a.id,id)+legH(id,b.id);return {id,t};}
function heavyHTML(a,b,o,i){if(!o||!o.heavy)return '';const st=stopOf(a,b,o);
 return `<div class="lheavy" role="note"><b>יום מעבר ארוך, כ-${Math.round(o.h)} שעות</b><span>${o.k==='fly'?'שילוב של נסיעה וטיסה. אם יש עיכוב, מגיעים מאוחר בלילה.':'הרבה שעות בדרך ביום אחד.'}</span>${st?`<button type="button" class="linkbtn" data-stopat="${st.id}" data-stopi="${i}">לעצור לילה ב${esc(byId(st.id).he)} באמצע ←</button>`:''}</div>`;}
function rvLeg(a,b,i,ret){const O=legOptions(a,b);const cur=leg(a,b);const best=O[0];const c=ret?'#cfd9d6':LEGC[(i-1)%LEGC.length];
 return `<li class="rvleg${ret?' ret':''}" data-fl="${i}" style="--lc:${c}"><div class="rvlh">${svg(KIC[cur.k]||'car')}<span><b>${esc(cur.mode)}</b> · ${esc(cur.h)}${cur.o&&cur.o.c?` · <bdi>${esc(cur.o.c)}</bdi>`:''}</span>${O.length>1?`<button type="button" class="linkbtn rvlc" data-rvl="${i}" aria-expanded="false">שינוי</button>`:''}</div>${segHTML(cur.o)}${ret?'':heavyHTML(a,b,cur.o,i)}${flyTip(cur,a,b)}${tetLeg(a,b)}
  ${O.length>1?`<div class="rvlo" id="rvl${i}" hidden>${O.map(o=>`<button type="button" class="rvopt${o.k===cur.k?' on':''}" data-from="${a.id}" data-to="${b.id}" data-lk="${o.k}" aria-pressed="${o.k===cur.k}">${svg(KIC[o.k]||'car')}<span><b>${esc(o.name)}</b><small>כ-${Math.round(o.h)} ש׳${o.night?' בלילה':''}${o.c?` · <bdi>${esc(o.c)}</bdi>`:''}</small>${o.k===cur.k?'':odl(legPP(o),legPP(cur.o))}</span>${o===best?'<em>מומלץ לכם</em>':''}</button>`).join('')}</div>`:''}</li>`;}
/* "המסלול שלכם": המפה חיה. כל רכיב שנוגעים בו מתקרב ומודגש במפה, וכל שינוי במסלול מצויר מחדש עליה */
const RVLIVE=()=>sk==='review'&&!$('#quiz').hidden;let RVF=null,RVP=null;
function rvPts(f){const S=R.stops;if(!f)return null;
 if(f.t==='s'){const d=S[f.i]&&byId(S[f.i].id);return d?[vpx(d.ll)]:null;}
 if(f.t==='l'){const L=legPairs().find(l=>l[2]===f.i&&(f.ret?l[3]:!l[3]));if(!L)return null;const P=[];legGeom(L[0],L[1]).seg.forEach(sg=>P.push(...segPx(sg)));return P;}
 if(f.t==='a'){const id=f.o==='in'?S[0]&&S[0].id:exitOf();return id?[apPt(id).p,vpx(byId(id).ll)]:null;}return null;}
function rvApply(anim){const v=$('#qviz'),sv=v&&v.querySelector('svg'),M=window.VP_VNMAP;if(!sv||!M)return;
 const P=rvPts(RVF);if(!P)RVF=null;
 v.classList.toggle('rvfoc',!!RVF);
 sv.querySelectorAll('.vleg').forEach(e=>e.classList.toggle('hl',!!RVF&&RVF.t==='l'&&+e.dataset.i===RVF.i&&e.classList.contains('ret')===!!RVF.ret));
 sv.querySelectorAll('.vnum').forEach(e=>{const i=+e.dataset.i;e.classList.toggle('hl',!!RVF&&(RVF.t==='s'&&i===RVF.i||RVF.t==='l'&&(i===RVF.i-1||i===RVF.i&&!RVF.ret)||RVF.t==='a'&&i===(RVF.o==='in'?0:R.stops.length-1)));});
 const to=RVF?(RVF.t==='s'?vbClamp(P[0][0]-37,P[0][1]-37*M.H/M.W-22,74):vbFit(P,RVF.t==='l'?90:170)):[0,0,M.W,M.H];
 {let L=sv.querySelector('.vrvlm');if(!L){L=document.createElementNS('http://www.w3.org/2000/svg','g');L.setAttribute('class','vrvlm');sv.appendChild(L);}
  const key=RVF&&RVF.t==='s'?R.stops[RVF.i].id:'';if(L.dataset.k!==key){L.innerHTML='';L.dataset.k=key;if(key){tImg('lm-'+key);const d=byId(key),[x,y]=vpx(d.ll);/* המדבקה מוצגת בכרטיס היעד, לא על המפה הקטנה */}}}
 if(anim===false)sv.setAttribute('viewBox',to.map(z=>z.toFixed(1)).join(' '));else vbTo(sv,to,600);
 document.querySelectorAll('#qbody .rvfoc').forEach(e=>e.classList.remove('rvfoc'));
 if(RVF){const sel=RVF.t==='s'?`[data-rvo="${RVF.i}"]`:RVF.t==='l'?`[data-fl="${RVF.i}"]${RVF.ret?'.ret':':not(.ret)'}`:`[data-fap="${RVF.o}"]`;const el=$('#qbody '+sel);if(el)(el.closest('li')||el).classList.add('rvfoc');}}
function rvPop(){if(!RVP)return;const sv=$('#qviz svg');const p=RVP;RVP=null;if(!sv)return;
 const els=p.t==='s'?sv.querySelectorAll(`.vnum[data-i="${p.i}"]`):p.t==='l'?sv.querySelectorAll(`.vleg[data-i="${p.i}"]`):sv.querySelectorAll('.vleg,.vnum');
 els.forEach(e=>{e.classList.remove('pop');void e.getBoundingClientRect();e.classList.add('pop');});}
function rvHook(qb){if(qb.dataset.rvh)return;qb.dataset.rvh=1;
 qb.addEventListener('click',e=>{if(sk!=='review')return;const t=e.target;
  const sI=t.closest('[data-rv],[data-rvx]');if(sI){RVP=t.closest('[data-rvx]')?{t:'all'}:{t:'s',i:+sI.dataset.rv};if(t.closest('[data-rvx]'))RVF=null;}
  if(t.closest('[data-lk]')){const li=t.closest('[data-fl]');if(li)RVP={t:'l',i:+li.dataset.fl};}
  if(t.closest('[data-stopat],[data-rva],[data-bal]')){RVP={t:'all'};RVF=null;}
  let f=null;const li=t.closest('li.rv,li.rvleg,li.rvfly');
  if(li){if(li.classList.contains('rv')){const b=li.querySelector('[data-rvo]');if(b)f={t:'s',i:+b.dataset.rvo};}else if(li.classList.contains('rvleg'))f={t:'l',i:+li.dataset.fl,ret:li.classList.contains('ret')};else f={t:'a',o:li.dataset.fap};}
  if(f&&!t.closest('[data-rvx]')){const same=RVF&&JSON.stringify(RVF)===JSON.stringify(f),tap=t.closest('[data-rvo]');RVF=same&&tap&&tap.getAttribute('aria-expanded')==='true'?null:f;}
  setTimeout(()=>{if(sk==='review'){rvApply();rvPop();}},0);},true);}
document.addEventListener('click',e=>{if(!e.target.closest('#qviz')||!RVLIVE()||!RVF)return;RVF=null;rvApply();});
/* חג הטט: בכל אזכור מוסיפים מתי חל הטט הקרוב */
const TETD=[['2027-02-06','6 בפברואר 2027'],['2028-01-26','26 בינואר 2028'],['2029-02-13','13 בפברואר 2029'],['2030-02-03','3 בפברואר 2030']];
function tetNext(){const t=new Date(Date.now()-5*864e5).toISOString().slice(0,10);const x=TETD.find(d=>d[0]>=t);return x?x[1]:'';}
function tetText(v){if(v.includes('הקרוב:')||!/Tết|טט/.test(v))return v;const nx=tetNext();if(!nx)return v;
 const re=/(^|[^א-ת])([ובלמה]{0,2}טט)(?![א-ת])|Tết/;const m=re.exec(v);if(!m)return v;let at=m.index+m[0].length;
 const rest=v.slice(at);const p=rest.match(/^\s*\([^)]*\)/);if(p){const c=at+p[0].length-1;return v.slice(0,c)+` · הקרוב: ${nx}`+v.slice(c);}else{const q=v.lastIndexOf('(',m.index);if(q>=0&&v.indexOf(')',m.index)>m.index&&v.indexOf(')',m.index)<m.index+60&&q>v.lastIndexOf(')',m.index-1))at=v.indexOf(')',m.index)+1;}
 return v.slice(0,at)+` (הטט הקרוב: ${nx})`+v.slice(at);}
function tetNode(n){if(n.nodeType===3){if(n.parentNode&&(/^(SCRIPT|STYLE|TEXTAREA|TITLE)$/.test(n.parentNode.nodeName)||(n.parentNode.closest&&n.parentNode.closest('.tetbox,.tetleg'))))return;const v=tetText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return;}
 if(n.nodeType!==1)return;const W=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x;const L=[];while(x=W.nextNode())L.push(x);L.forEach(tetNode);}
new MutationObserver(L=>{for(const m of L){if(m.type==='characterData')tetNode(m.target);else m.addedNodes.forEach(tetNode);}}).observe(document.body,{childList:true,subtree:true,characterData:true});
setTimeout(()=>tetNode(document.body),0);
/* מטייל יחיד: כל הטקסט באפליקציה עובר מרבים ליחיד (ניסוח ניטרלי, "/י" רק כשאין ברירה) */
const SOLO=()=>{const q=document.getElementById('quiz');return (q&&!q.hidden&&draft.who?draft.who:prof&&prof.who)==='solo';};
const SGP=[['מתי אתם נוסעים','מתי נוסעים'],['שאתם אוהבים','שאת/ה אוהב/ת'],['שאתם שומרים','שאת/ה שומר/ת'],['מי אתם','מי את/ה'],['בואו נבנה','בוא/י נבנה']];
const SGW={שלכם:'שלך',לכם:'לך',עבורכם:'עבורך',בשבילכם:'בשבילך',אתכם:'אותך',אותכם:'אותך',אליכם:'אליך',איתכם:'איתך',בעצמכם:'בעצמך',אצלכם:'אצלך',לעצמכם:'לעצמך',עליכם:'עליך',מכם:'ממך',בכם:'בך',לפניכם:'לפניך',
 אתם:'את/ה',שאתם:'שאת/ה',כשאתם:'כשאת/ה',בחרו:'בחר/י',נסו:'נסה/י',ונסו:'ונסה/י',הקישו:'הקש/י',בואו:'בוא/י',לחצו:'לחץ/י',שימו:'שים/י',העתיקו:'העתק/י',בדקו:'בדוק/י',גללו:'גלול/י',געו:'גע/י',ושנו:'ושנה/י',חזרו:'חזור/י',שמרו:'שמור/י',חפשו:'חפש/י',שתפו:'שתף/י',שלחו:'שלח/י',
 תזמינו:'תזמין/י',שתסמנו:'שתסמן/י',שתבחרו:'שתבחר/י',שתראו:'שתראה/י',תהיו:'תהיה/י',כשתהיו:'כשתהיה/י',תמליצו:'תמליץ/י',תוכלו:'תוכל/י',תרצו:'תרצה/י',שתרצו:'שתרצה/י'};
const SGX=new Set(['אותם','סתם','כתם','חותם','יתום','מתם']);
function sgText(t){if(!/[א-ת]/.test(t))return t;for(const [a,b] of SGP)t=t.split(a).join(b);
 return t.replace(/[א-ת]+/g,w=>{if(SGW[w])return SGW[w];const p=w[0]==='ו'&&SGW[w.slice(1)]?'ו':'';if(p)return p+SGW[w.slice(1)];if(w.length>=4&&/תם$/.test(w)&&!SGX.has(w))return w.slice(0,-1);return w;});}
function sgNode(n){if(!SOLO())return;const W=document.createTreeWalker(n.nodeType===3?n.parentNode||n:n,NodeFilter.SHOW_TEXT,{acceptNode:x=>x.parentNode&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(x.parentNode.nodeName)?2:1});
 if(n.nodeType===3){const v=sgText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return;}
 let x;while(x=W.nextNode()){const v=sgText(x.nodeValue);if(v!==x.nodeValue)x.nodeValue=v;}}
new MutationObserver(L=>{if(!SOLO())return;for(const m of L){if(m.type==='characterData')sgNode(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)sgNode(n);});}}).observe(document.body,{childList:true,subtree:true,characterData:true});
setTimeout(()=>sgNode(document.body),0);
/* מזג האוויר בכל אזור והשפעתו על המסלול, להסבר "למה בנינו כך" */
function wxWhyHTML(){const m=curMonth();if(!m)return `<p class="wxwhy0">לא בחרתם חודש, אז המסלול נבנה בלי להתחשב בעונה. אפשר לבחור חודש ונתאים.</p>`;
 const inR=r=>R.stops.filter(s=>REG[s.id]===r);const nm={N:'הצפון',C:'המרכז',S:'הדרום'};
 const rows=['N','C','S'].map(r=>{const g=regScore(r,m),w=wxType(r,m),st=inR(r),nn=st.reduce((a,s)=>a+s.n,0);
  const eff=!st.length?(g==='B'?'לא נכנס למסלול, בין השאר בגלל העונה':'לא נכנס למסלול, בגלל מה שבחרתם או בגלל המרחק'):g==='G'?`עונה מצוינת, אז קיבל משקל מלא: ${nn} לילות`:g==='O'?`עונה סבירה. נשאר במסלול עם ${nn} לילות, עם עדיפות לאטרקציות שלא תלויות במזג האוויר`:`עונה פחות נוחה. נשאר כי הוא חשוב למה שבחרתם, אבל עם פחות זמן (${nn} לילות) ותוכנית גמישה לימי גשם`;
  return `<li><span class="wxk" style="--c:${SVV[g][0]}">${nm[r]}</span><b>${w?WXT[w.t]+' · כ-'+w.hi+'°':''} · ${SVV[g][1]}</b><small>${esc(eff)}</small></li>`;}).join('');
 return `<h4 class="wxwh">מזג האוויר ב${MON[m-1]} ואיך הוא השפיע</h4><ul class="wxwhy">${rows}</ul>`;}
// מחיר משוער לאדם שמלווה את התכנון: לפני שיש מסלול - לפי הסגנון ומספר הלילות, אחרי - לפי המסלול עצמו. בלי טיסות לווייטנאם וממנה
function ppEst(){const B=window.VP_BUDGET;if(!B)return null;const q=$('#quiz'),inQ=q&&!q.hidden;
 if(inQ&&sk==='intro')return null;
 const pre=inQ&&SQ.indexOf(sk)<SQ.indexOf('build');
 if(!pre&&R.stops&&R.stops.length){try{const b=budget();return{lo:b.lo,hi:b.hi,pre:0,t:b.t};}catch(e){return null;}}
 if(!inQ)return null;
 const t=draft.budget||'mid',c=B[t];const n=Math.max(4,draft.d1&&draft.d2?nightsOf(draft.d1,draft.d2):(draft.tripDays||15)-1);
 let lf=1;{const o=prof;prof={...(prof||{}),...draft};try{lf=lodgeF();}finally{prof=o;}}let kf=1;{const o=prof;prof={...(prof||{}),...draft};try{kf=kidF();}finally{prof=o;}}const L0=n*c[0]*1.05*lf,F0=n*c[1]*kf,LC0=n*c[2]*kf,A0=n*c[3]*kf;const base=L0+F0+LC0+A0+40,tr=n*({low:6,mid:11,high:20}[t]);
 const r=v=>Math.round(v/10)*10;return{lo:r(base*.88+tr*.8),hi:r(base*1.15+tr*1.25),pre:1,t,d:!draft.budget,n,parts:[L0,F0,LC0,A0,tr,40]};}
let PPL='';
// לחיצה על המחיר: פירוט כללי ולפי ימים, בחלון מעל המסך
function ppModal(){const e=ppEst();if(!e)return;coachHide();const n=v=>Math.round(v).toLocaleString('he-IL');const T={low:'משתלם',mid:'נוח ומעוצב',high:'יוקרה'};
 const p=(()=>{const o=prof;if(e.pre)prof={...(prof||{}),...draft};try{return party();}finally{prof=o;}})();const ppl=Math.max(1,p.ad+p.ch.filter(a=>a>=2).length);
 const who=ppl>1?`<p class="ppwho">המחיר הוא <b>לאדם</b>. לכל ${ppl} המטיילים יחד: <b dir="ltr">$${n(e.lo*ppl)}-${n(e.hi*ppl)}</b>.${p.ch.some(a=>a<2)?' תינוקות עד גיל שנתיים לא נספרים.':''}</p>`:'<p class="ppdisc">הערכה לתכנון בלבד, לפי מחירים ממוצעים ושערי מטבע משוערים. המחיר בפועל נקבע אצל הספקים, ויכול להיות שונה.</p><p class="ppwho">המחיר הוא למטייל אחד. הלינה מחושבת לפי חדר שלם, בלי שותף לחלוק איתו.</p>';
 let body;
 if(e.pre){const L=['לינה','אוכל','תחבורה בעיר','אטרקציות','מעברים בין יעדים','ויזה ו-eSIM'];const tot=e.parts.reduce((a,x)=>a+x,0)||1;
  body=`<section class="rbud"><h3>כמה זה יעלה, בערך</h3><p class="bwhat">עוד אין מסלול, אז ההערכה לפי ${e.n} לילות ברמת "${T[e.t]}"${e.d?' (ברירת מחדל עד שתבחרו)':''}. <b>לא כולל טיסות לווייטנאם וממנה.</b></p>
  <div class="bnum"><b dir="ltr">$${n(e.lo)}-${n(e.hi)}</b><span>לאדם</span></div>${who}
  <div class="bbar" role="img" aria-label="חלוקת התקציב">${e.parts.map((x,i)=>`<i class="c${i}" style="flex:${x}"></i>`).join('')}</div>
  <ul class="blist">${e.parts.map((x,i)=>`<li><i class="c${i}"></i><span>${L[i]}</span><b dir="ltr">$${n(x)}</b><small>${Math.round(x/tot*100)}%</small></li>`).join('')}</ul>
  <p class="bdnote">אחרי שנבנה את המסלול תראו פירוט לפי ימים, עם המעברים והמלונות בפועל.</p></section>`;}
 else body=budgetBox().replace('<section class="rbud">','<section class="rbud">'+'').replace(/(<div class="bbar")/,who+'$1');
 let m=document.getElementById('am');if(!m){m=document.createElement('div');m.id='am';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
 m.innerHTML=`<div class="amc ppm"><button class="amx" aria-label="סגירה">✕</button><div class="amb">${body}</div></div>`;m.hidden=false;document.body.classList.add('lb-open');m.scrollTop=0;
 const bd=m.querySelector('details.bdays');if(bd)bd.open=true;
 const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');};m.querySelector('.amx').onclick=close;m.onclick=x=>{if(x.target===m)close();};}
function ppUpd(){const e=ppEst();const n=v=>Math.round(v).toLocaleString('he-IL');const ils=v=>FX&&FX.r&&FX.r.ILS?n(Math.round(v*FX.r.ILS/50)*50):'';
 const key=e?e.lo+'-'+e.hi:'';
 const dlt=PPL&&e&&PPL!==key&&PPM!=null?Math.round(((e.lo+e.hi)/2-PPM)/10)*10:0;
 [['#qpp',1],['#hpp',0]].forEach(([sel,full])=>{const el=$(sel);if(!el)return;
  const show=e&&(full?!$('#quiz').hidden:$('#quiz').hidden);el.hidden=!show;if(!show)return;
  const num=`<i class="ppreg" aria-hidden="true">${REGSVG}</i><b dir="ltr">$${n(e.lo)}-${n(e.hi)}</b>`;
  el.innerHTML=full?`<span class="pplab">הערכה לאדם</span>${num}${ils(e.lo)?`<span class="ppils">כ-${ils(e.lo)}-${ils(e.hi)} ש"ח</span>`:''}<small>${e.pre?(e.d?'לפני מסלול · נוח ומעוצב':'לפני מסלול'):'לפי המסלול'} · בלי טיסות לווייטנאם</small>`
   :`${num}<small>לאדם</small><span class="sr"> - הערכה בדולרים, לא כולל טיסות לווייטנאם</span>`;
  el.removeAttribute('aria-label');
  if(PPL&&PPL!==key&&Math.abs(dlt)<10){el.classList.remove('ppfl');void el.offsetWidth;el.classList.add('ppfl');}});
 if(Math.abs(dlt)>=10)ppFly(dlt);
 PPL=key;PPM=e?(e.lo+e.hi)/2:null;
 {const q=$('#quiz'),nb=$('#qnext');if(nb)nb.classList.toggle('unbal',!!(q&&!q.hidden&&sk==='review'&&rvUnbal()));}
 {const q=$('#quiz');if(q&&!q.hidden&&sk==='budget'){const qb=$('#qbody'),cur=draft.budget;const mid=t=>{const o=draft.budget;draft.budget=t;const r=ppEst();draft.budget=o;return r?(r.lo+r.hi)/2:0;};
  qb.querySelectorAll('.opt[data-v]').forEach(o=>{if(o.querySelector('.odl'))return;const t=o.dataset.v;const v=mid(t);if(!v)return;
   o.insertAdjacentHTML('beforeend',cur?(t===cur?'<em class="odl cur">הבחירה שלך</em>':odlTxt(v-mid(cur))):`<em class="odl eq"><bdi dir="ltr">~$${(Math.round(v/50)*50).toLocaleString('he-IL')}</bdi> לאדם לכל הטיול</em>`);});}}}
const REGSVG='<svg viewBox="0 0 24 24"><path d="M3.5 20.5h17v-6h-17zM5.5 14.5l1-5h11l1 5M8.5 9.5V4.5h5v5M10 17.5h4"/></svg>';
let PPM=null,PPPT=null,KCH=null,KCHL=0;
document.addEventListener('pointerdown',e=>{PPPT={x:e.clientX,y:e.clientY,t:Date.now()};},true);
// צליל קופה אמיתי (Pixabay), דרך Web Audio כדי שיתנגן מיד וישמע לכפתור ההשתקה
function kaching(){if(!SND)return;const c=acx();if(!c)return;
 const play=()=>{const s=c.createBufferSource(),g=c.createGain();g.gain.value=.55;s.buffer=KCH;s.connect(g).connect(c.destination);s.start();};
 if(KCH)return play();if(KCHL)return;KCHL=1;fetch('audio/kaching.m4a').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>c.decodeAudioData(b,ok,no))).then(buf=>{KCH=buf;play();}).catch(()=>{KCHL=0;});}
function ppFly(d){const q=$('#quiz'),el=$(q&&!q.hidden?'#qpp':'#hpp');if(!el||el.hidden)return;const reg=el.querySelector('.ppreg')||el;
 const T=reg.getBoundingClientRect(),tx=T.left+T.width/2,ty=T.top+T.height/2;
 const fresh=PPPT&&Date.now()-PPPT.t<2500;const x0=fresh?PPPT.x:innerWidth/2,y0=fresh?PPPT.y:innerHeight*.45;
 const f=document.createElement('div');f.className='ppfly '+(d>0?'up':'dn');f.setAttribute('aria-hidden','true');
 f.innerHTML=`<b dir="ltr">${d>0?'+':'−'}$${Math.abs(d).toLocaleString('he-IL')}</b>`;document.body.appendChild(f);
 const land=()=>{f.remove();el.classList.remove('ppbump');void el.offsetWidth;el.classList.add('ppbump');kaching();try{haptic('ok')}catch(x){}};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!f.animate){setTimeout(land,300);return;}
 const w=f.offsetWidth,h=f.offsetHeight,P=(x,y,sc,o)=>({transform:`translate(${x-w/2}px,${y-h/2}px) scale(${sc})`,opacity:o});
 const mx=(x0+tx)/2,my=Math.min(y0,ty)-60;
 const a=f.animate([{...P(x0,y0,.5,0),offset:0},{...P(x0,y0-34,1.15,1),offset:.22},{...P(x0,y0-40,1,1),offset:.42},{...P(mx,my,.8,1),offset:.72},{...P(tx,ty,.3,.3),offset:1}],{duration:1100,easing:'cubic-bezier(.4,0,.3,1)',fill:'forwards'});
 a.onfinish=land;}
{let tm=0;const sch=()=>{clearTimeout(tm);tm=setTimeout(ppUpd,90);};['click','input','change'].forEach(t=>document.addEventListener(t,sch,true));
 const go=()=>{const qb=$('#qbody');if(qb)new MutationObserver(sch).observe(qb,{childList:true});const pl=document.querySelector('.stage');if(pl)new MutationObserver(sch).observe(pl,{childList:true,subtree:true});sch();};
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):setTimeout(go,0);
 document.addEventListener('click',ev=>{if(ev.target.closest('#hpp,#qpp')){ev.preventDefault();ppModal();}});}
function reviewStep(qb){rvHook(qb);vizRoute(false);setTimeout(()=>{if(sk==='review'&&RVF)rvApply(false);},0);const S=R.stops;
 const DK=decisions().key;const first=byId(S[0].id),x=exitOf(),last=S[S.length-1];const ent=entryOf(),a1=apOf(ent),a2=apOf(x);
 const pace=lab('pace',prof&&prof.pace)||'מאוזן';const N=S.map(s=>({d:byId(s.id),s,n:nightsNote(byId(s.id),s.n)}));
 const ext=N.filter(o=>o.n.tip.startsWith('כדאי')).map(o=>o.d.he),cut=N.filter(o=>o.n.tip.startsWith('אפשר')).map(o=>o.d.he);
 const twos=S.filter(s=>s.n===2).length;
 qb.innerHTML=`<h2>המסלול שלכם</h2><p class="sub">${R.days+1} ימים · ${R.days} לילות · ${S.length} יעדים. לחצו על יעד כדי להבין למה בחרנו אותו, ושנו לילות או אמצעי מעבר.</p>
 <details class="rvwhyc"><summary>${svg('spark')} למה בנינו את המסלול כך</summary>${DK.length?`<ul class="bkey">${DK.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>`:''}${wxWhyHTML()}</details>
 ${balHTML()}
 <div class="rvnights"><b>${svg('moon')} על הלילות</b><p>${twos>=S.length/2?`רוב היעדים מקבלים 2 לילות: ב${R.days+1} ימים ובקצב ${pace} זה מספיק כדי לראות את העיקר בלי לרוץ, ומשאיר מקום ל-${S.length} יעדים. `:''}ביעדים שהכי מתאימים לכם הוספנו לילות.</p>
 ${ext.length?`<p><span class="g">כדאי להאריך:</span> ${esc(ext.join(', '))}</p>`:''}${cut.length?`<p><span class="r">אפשר לקצר:</span> ${esc(cut.join(', '))}</p>`:''}</div>
 <ol class="rvlist"><li class="rvfly in" data-fap="in"><i>${svg('plane')}</i><div><b>נוחתים ב${esc(byId(ent).he)}</b><span>${esc(a1[1])} (${a1[0]})${prof&&prof.d1?' · '+fmtD(prof.d1):''} · מישראל בדרך כלל עם עצירה אחת${ent!==first.id?` · משם ממשיכים ל${esc(first.he)}`:''}</span></div></li>${ent!==first.id?rvLeg(byId(ent),first,0,true):''}
 ${S.map((s,i)=>{const d=byId(s.id);const nn=N[i].n;return `${i?rvLeg(byId(S[i-1].id),d,i,false):''}<li class="rv"><button type="button" class="rvtap" data-rvo="${i}" aria-expanded="false" aria-controls="rvm${i}"><img src="${heroS(d)}" alt="" loading="lazy"><img class="rvst" src="img/tour/lm-${d.id}.webp" alt="" loading="lazy" onerror="this.remove()"><div class="rvt"><div class="rvh"><span class="rvn">${i+1}</span><b>${esc(d.he)}</b><small>${viDest(d)?`<span lang="vi" dir="ltr">${esc(viDest(d))}</span> · `:""}${RGN[REG[d.id]].t}${match(d)?' · '+match(d).p+'%':''}</small></div><p>${esc(d.blurb||'')}</p><p class="rvwhy">${esc(why(d,S.map(x=>x.id).filter(x=>x!==d.id)))}</p><span class="rvexp">למה זה מתאים לכם ומה יש שם <i aria-hidden="true">⌄</i></span></div></button>
  <div class="rvc"><div class="pctl"><button type="button" data-rv="${i}" data-d="-1" aria-label="פחות לילות ב${esc(d.he)}">−</button><span><b>${s.n}</b> לילות</span><button type="button" data-rv="${i}" data-d="1" aria-label="עוד לילה ב${esc(d.he)}">+</button></div><small class="rvnn">${esc(nn.base)}</small><button type="button" class="rvx" data-rvx="${i}" aria-label="הסרה של ${esc(d.he)} מהמסלול">הסרה</button></div>
  ${tetStop(i)}${rvMore(d,s,i)}</li>`;}).join('')}
 ${x&&x!==last.id?rvLeg(byId(last.id),byId(x),S.length,true):''}
 <li class="rvfly out" data-fap="out"><i>${svg('plane')}</i><div><b>עוזבים את וייטנאם מ${esc(byId(x).he)}</b><span>${esc(a2[1])} (${a2[0]})${prof&&prof.d1?' · '+fmtD(tripEnd()):''}${x!==last.id?` · אחרי ${esc(byId(last.id).he)}`:''}</span></div></li></ol>
 ${(()=>{const w=whyNot();return w.length?`<div class="wnot"><b>למה לא הכנסנו</b>${w.map(x=>`<p><span>${esc(x.d.he)}:</span> ${esc(x.r)}</p>`).join('')}</div>`:'';})()}
 ${tetWarn()?`<p class="tetw">${esc(tetWarn())}</p>`:''}
 ${budgetBox()}
 <div class="rvadd"><b>רוצים להוסיף?</b>${addCandidates().slice(0,4).map(c=>`<button type="button" class="chip addc2" data-rva="${c.d.id}"><b>+ ${esc(c.d.he)}</b><small>${addInfo(c)}</small></button>`).join('')}</div>
`;
 const open=new Set((reviewStep.open||[]));const re=()=>{reviewStep.open=[...qb.querySelectorAll('.rvmore:not([hidden])')].map(e=>e.id);saveR();
  // שומרים את השורה שנגעו בה באותו מקום על המסך, כדי שהמסך לא יקפוץ אחרי הוספה או הורדה של לילה
  const ae=(LASTTAP&&qb.contains(LASTTAP))?LASTTAP:document.activeElement,li=ae&&qb.contains(ae)?ae.closest('li'):null,all=[...qb.querySelectorAll('li')],idx=li?all.indexOf(li):-1,top0=li?li.getBoundingClientRect().top:0,st=qb.scrollTop;
  reviewStep(qb);qb.scrollTop=st;if(idx>=0){const nl=qb.querySelectorAll('li')[idx];if(nl){qb.scrollTop+=nl.getBoundingClientRect().top-top0;}}};
 (reviewStep.open||[]).forEach(id=>{const m=document.getElementById(id);if(m){m.hidden=false;const t=qb.querySelector(`[aria-controls="${id}"]`);if(t)t.setAttribute('aria-expanded','true');}});
 qb.querySelectorAll('[data-rvo]').forEach(b=>b.onclick=()=>{const m=$('#rvm'+b.dataset.rvo);m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);});
 qb.querySelectorAll('[data-rvl]').forEach(b=>b.onclick=()=>{const m=$('#rvl'+b.dataset.rvl);m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);b.textContent=m.hidden?'שינוי':'סגירה';});
 qb.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{R.lm=R.lm||{};R.lm[b.dataset.from+'>'+b.dataset.to]=b.dataset.lk;fit();vizRoute(false);re();toastMsg('אמצעי המעבר עודכן');});
 qb.querySelectorAll('[data-rvfull]').forEach(b=>b.onclick=()=>{closeQuiz();showDest(byId(b.dataset.rvfull));});
 qb.querySelectorAll('[data-rv]').forEach(b=>b.onclick=()=>{const s=S[+b.dataset.rv];const d=byId(s.id);s.n=Math.max(1,Math.min(d.days[2]+3,s.n+ +b.dataset.d));s.lock=true;balLast=+b.dataset.rv;re();});
 bindBal(qb,re);
 qb.querySelectorAll('[data-stopat]').forEach(b=>b.onclick=()=>{const i=+b.dataset.stopi,id=b.dataset.stopat;S.splice(i,0,{id,n:1,lock:true});fit();reviewStep.open=[];vizRoute(false);re();toastMsg('הוספנו לילה ב'+byId(id).he+' באמצע הדרך');});
 qb.querySelectorAll('[data-rvx]').forEach(b=>b.onclick=()=>{if(S.length<=1)return;const s=S.splice(+b.dataset.rvx,1)[0];R.must=(R.must||[]).filter(x=>x!==s.id);fit();reviewStep.open=[];vizRoute(false);re();toastMsg(byId(s.id).he+' הוסר מהמסלול');});
 qb.querySelectorAll('[data-rva]').forEach(b=>b.onclick=()=>{insertStop(b.dataset.rva);fit();reviewStep.open=[];vizRoute(false);re();});
}
// טיסה: אם עוד אין תאריכים
function flyStep(qb){const a=apOf(entryOf()),b=apOf(exitOf());const has=prof.d1;
 const end=d=>{const z=new Date(d+'T12:00');z.setDate(z.getDate()+R.days);return iso(z);};
 qb.innerHTML=`<h2>${has?'הטיסות שלכם':'מתי נוחתים בווייטנאם?'}</h2><p class="sub">${has?'לפי התאריכים שהזנתם.':'ניתן תאריך, ונחשב ממנו את הטיסה הביתה ואת תאריכי המלונות. אפשר לשנות בכל רגע.'}</p>
 ${prof.month?`<p class="fpm">${svg('spark')} בחרתם לנסוע ב<b>${MON[prof.month-1]}</b>, ${R.days+1} ימים. המסלול ומזג האוויר מותאמים לחודש הזה.</p>`:''}
 <div class="fpass">
  <div class="fprow"><span class="fpico">${svg('plane')}</span><div class="fpt"><small>נחיתה בווייטנאם</small><b>${esc(a[1])}</b></div><span class="fpcode">${a[0]}</span></div>
  <label class="fpdate" for="fd1"><span class="fpdv" id="fd1v">${prof.d1?fmtD(prof.d1):'בחירת תאריך נחיתה'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><input type="date" id="fd1" value="${prof.d1||''}" min="${iso(new Date())}" aria-label="תאריך נחיתה"></label>
  <div class="fpsep" aria-hidden="true"></div>
  <div class="fprow"><span class="fpico out">${svg('plane')}</span><div class="fpt"><small>טיסה הביתה</small><b>${esc(b[1])}</b></div><span class="fpcode">${b[0]}</span></div>
  <div class="fpdate ro"><span class="fpdv" id="fd2">${prof.d1?fmtD(prof.d2&&prof.d2set?prof.d2:end(prof.d1)):'יחושב לפי תאריך הנחיתה'}</span><small>${R.days?`אחרי ${R.days} לילות`:''}</small></div>
 </div>
 ${a[0]!==b[0]?'<p class="agehint">נוחתים בעיר אחת וחוזרים מאחרת, כדי לא לחזור על אותה דרך. בחיפוש בוחרים "יעדים מרובים".</p>':''}
 <button type="button" class="linkbtn" id="flater">${PS.flyLater?'✓ ':''}עוד לא יודעים, נחליט אחר כך</button>`;
 // בפתיחת לוח התאריכים: מתחילים מה-1 בחודש שבחרו (אפשר לשנות), ואם רק אישרו בלי לשנות - נקלט גם כן
 {const i=$('#fd1');const m=+prof.month||0;const first=()=>{const now=new Date();let y=now.getFullYear();if(m<now.getMonth()+1||(m===now.getMonth()+1&&now.getDate()>1))y++;return `${y}-${String(m).padStart(2,'0')}-01`;};
  if(!i.value&&m)i.value=first();// ערך התחלתי כבר ברינדור: שינוי ערך בזמן הנגיעה גורם באייפון לנגיעה הראשונה להתפספס
  i.addEventListener('click',e=>{if(e.pointerType==='mouse'||(!e.pointerType&&!matchMedia('(pointer:coarse)').matches)){try{i.showPicker();}catch(x){}}});
  i.addEventListener('blur',()=>{if(i.value&&i.value!==prof.d1)i.dispatchEvent(new Event('change'));});}
 $('#fd1').onchange=e=>{const v=e.target.value;if(!v)return;const pa=prof.d1,pb=prof.d2,ps=prof.d2set;prof.d1=v;prof.d2=end(v);prof.d2set=false;delete PS.flyLater;
  const ui=()=>{const i=$('#fd1');if(!i)return;i.value=prof.d1||'';$('#fd2').textContent=prof.d1?fmtD(prof.d2):'יחושב לפי תאריך הנחיתה';$('#fd1v').textContent=prof.d1?fmtD(prof.d1):'בחירת תאריך נחיתה';$('.fpdate').classList.toggle('set',!!prof.d1);};
  monthGate(prof,v,prof.d2,{prevD1:pa,built:true,after:()=>{save();ui();},revert:()=>{prof.d1=pa;prof.d2=pb;prof.d2set=ps;},focus:()=>{const i=$('#fd1');if(i){try{i.showPicker()}catch(x){i.focus()}}}});save();savePS();ui();};
 $('#flater').onclick=()=>{PS.flyLater=true;savePS();next();};}
function doneStep(qb){$('#qnav').hidden=true;applyProfile();updPill();
 qb.innerHTML=`<div class="sdone">${LINO('celebrate','ldone')}<h2>המסלול שלכם מוכן</h2><p class="sub">${R.stops.map(s=>byId(s.id).he).join(' ← ')}</p>
 <ol class="snext"><li><b>מה עושים בכל יעד</b><span>האטרקציות, בתי הקפה והערבים שמתאימים לכם מסומנים "מומלץ עבורכם".</span></li><li><b>טיסה, לינה ומעברים</b><span>מלונות בתאריכים הנכונים, ברמה שבחרתם.</span></li><li><b>הכנות וספר הטיול</b><span>ויזה, ביטוח, ו-PDF מוכן לדרך.</span></li></ol>
 ${prof&&prof.quick?`<button type="button" class="qquick sref" id="sref"><span class="qsi">${svg('spark')}</span><span><b>לדייק את המסלול לטעם שלכם</b><small>עוד כמה שאלות: מה אתם אוהבים, קצב, תקציב ואוכל</small></span><i aria-hidden="true">←</i></button>`:''}<div class="sdb"><button type="button" class="cta" id="sgo3">לבחור מה עושים ←</button><button type="button" class="ghost" id="sgo2">לראות את המסלול על המפה</button></div></div>`;
 $('#sgo3').onclick=()=>{closeQuiz();showPlan(3);};{const r=$('#sref');if(r)r.onclick=()=>{draft.quick=false;sk='likes';renderStep();};}$('#sgo2').onclick=()=>{closeQuiz();showPlan(2);};$('#sgo3').focus();}
const QUICK=['intro','who','party','when','days','build','review','fly','done'];
const skipStep=k=>(draft.quick&&!QUICK.includes(k))||(k==='party'&&['solo','romantic','couple'].includes(draft.who))||(k==='ages'&&travAges())||(k==='top'&&(draft.likes||[]).length<2)||(k==='night'&&!(draft.likes||[]).includes('nightlife'))||(k==='kroute'&&!KOSP(draft.kosher))||(k==='when'&&draft.fbook==='yes'&&!!draft.d1)||(k==='days'&&draft.fbook==='yes'&&!!draft.d1&&!!draft.d2)||(k==='fly'&&draft.fbook==='yes'&&!!draft.d1);
const NEED={who:1,kosher:1,kroute:1,pace:1,budget:1};
const NAMES=()=>prof&&!prof.skipped&&prof.names?String(prof.names).trim():'';
const SP=()=>(prof&&!prof.skipped&&prof.sp)||{};
const MOV=k=>!!(prof&&!prof.skipped&&(prof.move||[]).includes(k));
const NOMAD=['hanoi','danang','hoian','hcmc','dalat','nhatrang'];
const lateLand=()=>{const t=prof&&prof.fbook==='yes'&&prof.ftime;if(!t)return false;const h=+t.slice(0,2);return h>=20||h<5;};
const KOSP=k=>k==='cert'||k==='chabad';
function chabadList(){const C=[],near=[];D.forEach(d=>{const k=((window.VP_CONTENT||{})[d.id]||{}).kosher||{};if(k.level==='cert')C.push({id:d.id,he:d.he,name:k.name,addr:k.addr});else if(k.level==='near')near.push(d.he);});C.near=near;return C;}
const kroute=()=>prof&&!prof.skipped&&KOSP(prof.kosher)?(prof.kroute||'flex'):'';
const chabadOk=id=>['cert','near'].includes(((((window.VP_CONTENT||{})[id]||{}).kosher)||{}).level);
function next(){
 if(NEED[sk]&&!draft[sk]){$('#qnext').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260});{let q=$('#qerr');if(!q){q=document.createElement('p');q.id='qerr';q.className='qerr';q.setAttribute('role','alert');$('#qnav').before(q);}q.textContent='בחרו אחת מהאפשרויות כדי להמשיך';clearTimeout(q._t);q.hidden=false;q._t=setTimeout(()=>{q.hidden=true;},2600);}return;}
 if(sk==='when'&&$('#qderr')&&$('#qderr').textContent)return;
 if(sk==='review'&&rvUnbal()){$('#qnext').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260});haptic('warn');
  const b=$('#qbody .bal');if(b){b.scrollIntoView({behavior:'smooth',block:'center'});b.classList.remove('balfl');void b.offsetWidth;b.classList.add('balfl');}
  {let q=$('#qerr');if(!q){q=document.createElement('p');q.id='qerr';q.className='qerr';q.setAttribute('role','alert');$('#qnav').before(q);}const bi=balInfo();q.textContent=bi.diff>0?'קודם מאזנים את המסלול: יש יותר לילות ממה שיש בטיול':'קודם מאזנים את המסלול: נשארו לילות פנויים';clearTimeout(q._t);q.hidden=false;q._t=setTimeout(()=>{q.hidden=true;},3200);}return;}
 if(sk==='booked'&&draft.fbook==='yes'&&!(draft.fland&&draft.fexit&&draft.d1&&draft.d2)){const e=$('#fberr');if(e)e.textContent='בוחרים שדה נחיתה, שדה המראה ושני התאריכים. אם עוד לא בטוחים, בוחרים "עוד לא".';return;}
 let i=sIdx();if(i>=SQ.length-1)return;do{i++;}while(i<SQ.length-1&&skipStep(SQ[i]));sk=SQ[i];renderStep();say(($('#qbody h2')||{}).textContent||'');
}
function back(){let i=sIdx();if(!i)return;if(sk==='review'){i=SQ.indexOf('days');}else if(sk==='fly'){i=SQ.indexOf('review');}else{do{i--;}while(i>0&&skipStep(SQ[i]));}sk=SQ[i];renderStep();}
function openQuiz(from){draft=prof&&!prof.skipped?{...prof}:{};draft.keepRoute=false;draft.quick=false;if(draft.d1&&!draft.tripDays)draft.tripDays=nightsOf(draft.d1,tripEnd()||draft.d2||draft.d1)+1;
 sk=SQ.includes(from)?from:(prof&&!prof.skipped?'who':'intro');$('#quiz').hidden=false;renderStep();}
function closeQuiz(){clearTimeout(sTimer);$('#quiz').hidden=true;setTimeout(()=>{if(typeof tcount==='function')tcount();if(curView==='map'&&R.stops.length&&typeof drawRoute==='function')drawRoute(true);},50);}
new MutationObserver(()=>{const open=!$('#quiz').hidden;document.body.classList.toggle('studio-open',open);document.querySelectorAll('.top,.stage,.foot').forEach(x=>{if(open)x.setAttribute('inert','');else x.removeAttribute('inert');});
 if(open)setTimeout(()=>{const q=$('#quiz .qbox');q.setAttribute('tabindex','-1');q.focus({preventScroll:true});},60);}).observe($('#quiz'),{attributes:true,attributeFilter:['hidden']});
$('#quiz').addEventListener('keydown',e=>{if(e.key==='Escape'){closeQuiz();applyProfile();return;}if(e.key!=='Tab')return;
 const F=[...$('#quiz').querySelectorAll('button,input,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent);if(!F.length)return;
 const a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}});
$('#qnext').onclick=()=>{if(sk==='intro')draft.quick=false;if(sk==='build'){sk='review';renderStep();return;}next();};
$('#qback').onclick=back;
$('#qskip').onclick=()=>{const was=sk;closeQuiz();if(draft.who&&SQ.indexOf(was)<SQ.indexOf('build')){prof={...(prof||{}),...draft,likes:draft.likes||[]};delete prof.skipped;save();}else if(!prof){prof={skipped:true,likes:[]};save();}applyProfile();};
$('#meBtn').onclick=()=>showPlan(0);

const WHO={solo:'יחיד/ה',backpackers:'תרמילאים',romantic:'זוג רומנטי',couple:'זוג',family:'משפחה',friends:'חברים',seniors:'גיל הזהב'};
function applyProfile(){applyDiet();
 const set=prof&&!prof.skipped;
 $('#meBtn').classList.toggle('set',!!set);
 updPill();
 renderFilters();refreshPins();
 if(curDest)showDest(curDest,false);
}

/* ---------- המלצת ימים ---------- */
function recDays(d){
 let n=d.days[1];const why=[];
 if(prof&&!prof.skipped){
  if(prof.pace==='slow'){n=Math.min(d.days[2],n+1);why.push('קצב רגוע');}
  if(prof.pace==='fast'){n=d.days[0];why.push('קצב אינטנסיבי');}
  const hit=(prof.likes||[]).filter(t=>d.tags.includes(t));
  if(hit.length>=2&&prof.pace!=='fast'){n=Math.min(d.days[2],n+1);why.push('מתאים למה שאתם אוהבים');}
  if(prof.who==='family'&&d.id==='hagiang'){why.push('דורש רכיבה ארוכה על אופנוע - פחות מתאים לילדים צעירים');}
 }
 return {n,why};
}
const score=d=>prof&&!prof.skipped?(prof.likes||[]).filter(t=>d.tags.includes(t)).length:0;


/* ---------- תוכן יעד ---------- */
const KL={cert:['בהשגחה','בית חב"ד עם אוכל כשר בהשגחת Kosher Vietnam (KV)'],near:['קרוב','אין במקום, אבל יש בית חב"ד קרוב'],none:['אין במקום','אין בית חב"ד או מסעדה כשרה ביעד']};
const navQ=(q)=>q+', Vietnam';
const gmaps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(navQ(q));
const waze=q=>'https://waze.com/ul?q='+encodeURIComponent(navQ(q))+'&navigate=yes';
/* ---------- עונה וחודש ---------- */
const MON=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const curMonth=()=>prof&&prof.month?+prof.month:null;
const SVERD={G:'מצוין לביקור',O:'אפשרי, עם הסתייגות',B:'פחות מומלץ'};
function seasonOf(d,m=curMonth()){const S=(window.VP_SEASON||{})[d.id];if(!S||!m)return null;return {g:S.m[m-1],t:(S.t||{})[m]};}
function attSeason(did,i,m=curMonth()){const r=(((window.VP_SEASON||{})[did]||{}).a||{})[i];if(!r||!m)return null;
 if(r.on&&!r.on.includes(m))return {off:1,t:r.t};if(r.soft&&r.soft.includes(m))return {soft:1,t:r.t};return null;}
/* תאריכים מול החודש שנבחר: אם החודש שבחרו בכלל לא בטווח הטיול, שואלים מה לעשות.
   אם יש חפיפה, נשארים עם החודש שבחרו. אם לא בחרו חודש, לוקחים את החודש שבו רוב הטיול */
function tripMonths(d1,d2){const o={};let z=new Date(d1+'T12:00');const e=new Date((d2||d1)+'T12:00');let g=0;while(z<=e&&g++<120){const m=z.getMonth()+1;o[m]=(o[m]||0)+1;z.setDate(z.getDate()+1);}return o;}
const mainMonth=(d1,d2)=>{const o=tripMonths(d1,d2);return +Object.keys(o).sort((a,b)=>o[b]-o[a])[0]||+d1.slice(5,7);};
function monthGate(src,d1,d2,o){o=o||{};const M=src.mpick!=null?+src.mpick:(!o.prevD1?+src.month||0:0);const ms=tripMonths(d1,d2),main=mainMonth(d1,d2);
 if(!M||ms[M]){src.month=M&&ms[M]?M:main;if(!M)src.mpick=null;return false;}
 const ack=`${M}|${d1}|${d2}`;src.month=M;if(src.mack===ack)return false;
 monthSheet({M,main,ms:Object.keys(ms).map(Number),d1,d2,src,ack,...o});return true;}
function monthSheet(o){let el=document.getElementById('msheet');if(el)el.remove();el=document.createElement('div');el.id='msheet';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','msht');
 const G={G:['מצוין','#2fbf9b'],O:['אפשרי','#f5a524'],B:['פחות מומלץ','#ff5d5d']};const mN=m=>MON[m-1];
 const list=o.ms.map(mN);const lst=list.length<2?list[0]:list.slice(0,-1).join(', ')+' ו'+list[list.length-1];
 const imp=o.built&&R.stops.length?R.stops.map(s=>{const d=byId(s.id),a=seasonOf(d,o.M),b=seasonOf(d,o.main);return a&&b&&a.g!==b.g?{d,a:a.g,b:b.g}:null;}).filter(Boolean).slice(0,5):[];
 const chip=(g,m)=>`<span class="msg" style="--c:${G[g][1]}">${mN(m)}: ${G[g][0]}</span>`;
 el.innerHTML=`<div class="msbg" data-msx></div><div class="mss">${LINO('calendar','lms')}<h3 id="msht">התאריכים לא ב${mN(o.M)}</h3>
 <p>בחרתם <b>${mN(o.M)}</b>, אבל הטיול (${esc(fmtR(o.d1,o.d2))}) יוצא ב${esc(lst)}. ${o.built?`המסלול נבנה לפי העונה ומזג האוויר של ${mN(o.M)}.`:`ההמלצות עד עכשיו מותאמות ל${mN(o.M)}.`}</p>
 ${o.built?(imp.length?`<ul class="msi">${imp.map(x=>`<li><b>${esc(x.d.he)}</b>${chip(x.a,o.M)}<i aria-hidden="true">←</i>${chip(x.b,o.main)}</li>`).join('')}</ul>`:`<p class="msok">מבחינת עונה, היעדים במסלול דומים גם ב${mN(o.main)}.</p>`):''}
 <div class="msa"><button type="button" class="cta" data-msu>${o.built?`לעדכן את המסלול ל${mN(o.main)}`:`להתאים ל${mN(o.main)}`}</button><button type="button" class="ghost" data-msc>לשנות תאריכים</button><button type="button" class="linkbtn" data-msk>להמשיך עם ${mN(o.M)}</button></div></div>`;
 document.body.appendChild(el);document.body.classList.add('lb-open');requestAnimationFrame(()=>el.classList.add('in'));
 let done=false;const close=fromPop=>{if(done)return;done=true;el.classList.remove('in');document.body.classList.remove('lb-open');document.removeEventListener('keydown',ek);setTimeout(()=>el.remove(),250);if(!fromPop)ovDone();};
 const ek=e=>{if(e.key==='Escape')keep();};document.addEventListener('keydown',ek);ovPush(()=>{keep(true);});
 const keep=fromPop=>{o.src.mack=o.ack;o.src.month=o.M;if(o.src===prof)save();close(fromPop);o.after&&o.after();};
 el.querySelector('[data-msu]').onclick=()=>{o.src.month=o.main;o.src.mpick=o.main;delete o.src.mack;let msg='';if(o.src===prof)save();if(o.built)msg=rebuildForMonth(o.main);close();o.after&&o.after();if(msg)toastMsg(msg);};
 el.querySelector('[data-msc]').onclick=()=>{close();o.revert&&o.revert();o.after&&o.after();setTimeout(()=>o.focus&&o.focus(),300);};
 el.querySelector('[data-msk]').onclick=()=>keep();el.querySelector('[data-msx]').onclick=()=>keep();
 setTimeout(()=>{const b=el.querySelector('[data-msu]');if(b)b.focus({preventScroll:true});},60);}
// בונים מחדש לפי החודש החדש: יעדי חובה נשארים, לילות שנקבעו ידנית נשמרים, ומספרים מה השתנה
function rebuildForMonth(m){const before=R.stops.map(s=>({...s}));R.must=R.must||[];autoRoute();
 before.filter(s=>s.lock).forEach(b=>{const s=R.stops.find(x=>x.id===b.id);if(s){s.n=b.n;s.lock=true;}});fit();saveR();R.stops.forEach(s=>delete HD[s.id]);try{localStorage.setItem('vp_hd',JSON.stringify(HD))}catch(x){}
 const ids=before.map(s=>s.id),now=R.stops.map(s=>s.id);const add=now.filter(x=>!ids.includes(x)).map(x=>byId(x).he),rem=ids.filter(x=>!now.includes(x)).map(x=>byId(x).he);
 return add.length||rem.length?`המסלול עודכן ל${MON[m-1]}.${add.length?' נוסף: '+add.join(', ')+'.':''}${rem.length?' ירד: '+rem.join(', ')+'.':''}`:`המסלול עודכן ל${MON[m-1]}: אותם יעדים, עם ההמלצות ומזג האוויר של החודש.`;}
function setMonth(m){if(!prof)prof={skipped:true,likes:[]};prof.month=m;prof.mpick=m;delete prof.mack;save();applyProfile();if(R.stops.length&&curView==='plan2')showRoute();}

/* ---------- הטיול שלי: אטרקציות שמורות ---------- */
// גרסה 2: מבנה ההחלטות החדש מתחיל מאפס. מוחקים פעם אחת את סימוני הבחירה הישנים (לא את הארנק, הפרופיל או המסלול)
try{if(localStorage.getItem('vp_v2')!=='1'){['vp_saved','vp_maybe','vp_eat','vp_taste','vp_go'].forEach(k=>localStorage.removeItem(k));localStorage.setItem('vp_v2','1');}}catch(e){}
// NO: "לא מעניין" · HSEL: המלון שבחרו ביעד או "אחליט אחר כך" · CONF: מה הוזמן ומספרי אישור
let NO=ld('vp_no',{},isObj);Object.keys(NO).forEach(k=>{if(!Array.isArray(NO[k]))delete NO[k];});
let HSEL=ld('vp_hsel',{},isObj),CONF=ld('vp_conf',{},isObj);
const saveX=()=>{try{localStorage.setItem('vp_no',JSON.stringify(NO));localStorage.setItem('vp_hsel',JSON.stringify(HSEL));localStorage.setItem('vp_conf',JSON.stringify(CONF))}catch(e){}if(typeof tcount==='function')tcount();};
let SV=ld('vp_saved',{},isObj);Object.keys(SV).forEach(k=>{if(!Array.isArray(SV[k]))delete SV[k];else SV[k]=SV[k].filter(n=>Number.isInteger(n));});
let TASTE=ld('vp_taste',{},isObj),EAT=ld('vp_eat',{},isObj);Object.keys(EAT).forEach(k=>{if(!isObj(EAT[k]))delete EAT[k];});
const saveTE=()=>{try{localStorage.setItem('vp_taste',JSON.stringify(TASTE));localStorage.setItem('vp_eat',JSON.stringify(EAT))}catch(e){}tcount();};
const MEALS=[['','לא נבחר'],['b','בוקר'],['l','צהריים'],['d','ערב'],['s','נשנוש'],['x','קינוח']];
function toggleTaste(id){if(TASTE[id]!=null)delete TASTE[id];else TASTE[id]=0;saveTE();}
const eatLv=(did,n)=>EAT[did]&&EAT[did][n]?(EAT[did][n].lv||'must'):'';
// מסעדות ובתי קפה: "אסור לפספס" או "אם יהיה זמן". לחיצה על הרמה הנוכחית מבטלת
function setEat(did,n,info,lv){EAT[did]=EAT[did]||{};const cur=eatLv(did,n);if(!lv||cur===lv)delete EAT[did][n];else EAT[did][n]={...(EAT[did][n]||{m:''}),i:info||(EAT[did][n]||{}).i||'',lv};if(!Object.keys(EAT[did]).length)delete EAT[did];saveTE();}
function toggleEat(did,n,info){setEat(did,n,info,eatLv(did,n)?'':'must');}
const tasteBtn=id=>`<button class="tbtn${TASTE[id]!=null?' on':''}" data-taste="${id}" type="button">${TASTE[id]!=null?'♥ ברשימת הטעימות':'♡ חייב לטעום'}</button>`;
const IC_HG='<svg class="lvi" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10M7 20.5h10M8 3.5c0 4 4 5.5 4 8.5s-4 4.5-4 8.5M16 3.5c0 4-4 5.5-4 8.5s4 4.5 4 8.5"/><path class="lvs" d="M9.6 18.6c.8-1.6 1.6-2.3 2.4-2.3s1.6.7 2.4 2.3z"/></svg>';
const ELV=[['must','★','אסור לפספס'],['maybe',IC_HG,'אם יהיה זמן']];
const eatBtn=(did,n,info)=>{const cur=eatLv(did,n);return `<span class="lvl elvl" role="group" aria-label="לשמור את ${esc(n)}">${ELV.map(([lv,ic,t])=>`<button class="ebtn2 lv-${lv}${cur===lv?' on':''}" data-eatd="${did}" data-eatn="${esc(n)}" data-eati="${esc(info||'')}" data-elv="${lv}" type="button" aria-pressed="${cur===lv}">${ic} ${t}</button>`).join('')}</span>`;};
document.addEventListener('click',e=>{const t=e.target.closest('[data-taste]');if(t){e.stopPropagation();toggleTaste(t.dataset.taste);document.querySelectorAll(`[data-taste="${t.dataset.taste}"]`).forEach(b=>{const on=TASTE[b.dataset.taste]!=null;b.classList.toggle('on',on);b.textContent=on?'♥ ברשימת הטעימות':'♡ חייב לטעום';});tasteSync();return;}
 const b=e.target.closest('[data-eatd]');if(b){e.preventDefault();e.stopPropagation();const did=b.dataset.eatd,n=b.dataset.eatn;setEat(did,n,b.dataset.eati,b.dataset.elv||'must');const cur=eatLv(did,n);
  document.querySelectorAll('[data-eatd]').forEach(x=>{if(x.dataset.eatd===did&&x.dataset.eatn===n){const on=cur===(x.dataset.elv||'must');x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);}});
  if(cur){addFx(b,null,cur==='must'?'נשמר: אסור לפספס':'נשמר: אם יהיה זמן');autoClose(b);}if(typeof decRefresh==='function')decRefresh(did,false);}},true);
function tasteSync(){const d=curDest;if(!d||curView!=='dest')return;document.querySelectorAll('[data-dw]').forEach(w=>{const x=dishList(d).find(z=>z.id===w.dataset.dw);if(x)w.innerHTML=dwHTML(d,x);});
 const el=document.getElementById('eatlist');if(el){const h=food(d)+nightCafe(d);if(h)el.innerHTML=h;}}
function dishCard(x,d){const im=x.img?(window.VP_DISHIMG||{})[x.img]:null;const TG={pork:'חזיר',sea:'פירות ים',beef:'בקר',chick:'עוף',veg:'יש גרסה צמחונית'};
 return `<figure class="dish${im&&im.ai?' isai':''}">${im?`<img src="${esc(im.s)}" data-du="${esc(im.u)}" data-by="${esc(im.by)}" data-lic="${esc(im.lic)}" data-src="${esc(im.src)}" alt="${esc(x.n)}" loading="lazy">`:`<div class="noimg">${svg('food')}</div>`}
 <figcaption><b>${esc(x.n)}</b><small lang="vi">${esc(x.vi)} ${x.vi?sayBtn(x.vi):""}</small><p>${esc(x.t)}</p><p class="eat2">${esc(x.eat)}</p><div class="dtags">${x.tags.map(t=>`<i class="t-${t}">${TG[t]}</i>`).join('')}</div>${tasteBtn(x.id)}${d?`<div class="dwhere" data-dw="${x.id}">${dwHTML(d,x)}</div>`:''}${im?`<span class="dcred">${CRD(im)}</span>`:''}</figcaption></figure>`;}
document.addEventListener('click',e=>{const im=e.target.closest('.dish img');if(!im)return;lightbox([{u:im.dataset.du,cap:im.alt,by:im.dataset.by,lic:im.dataset.lic,src:im.dataset.src}],0);});
let MB=ld('vp_maybe',{},isObj);Object.keys(MB).forEach(k=>{if(!Array.isArray(MB[k]))delete MB[k];else MB[k]=MB[k].filter(n=>Number.isInteger(n));});
const saveSV=()=>{try{localStorage.setItem('vp_saved',JSON.stringify(SV));localStorage.setItem('vp_maybe',JSON.stringify(MB))}catch(e){}tcount();};
const isMaybe=(did,i)=>(MB[did]||[]).includes(i);
const isNo=(did,i)=>(NO[did]||[]).includes(i);
const lvOf=(did,i)=>isSaved(did,i)?'must':isMaybe(did,i)?'maybe':isNo(did,i)?'no':'';
// שתי רמות: "חובה" ו"אם יהיה זמן". לחיצה על הרמה הנוכחית מבטלת אותה
function setLevel(did,i,lv){const rm=(S,k)=>{S[k]=(S[k]||[]).filter(x=>x!==i);if(!S[k].length)delete S[k];};rm(SV,did);rm(MB,did);rm(NO,did);
 if(lv){const S=lv==='must'?SV:lv==='maybe'?MB:NO;S[did]=[...(S[did]||[]),i].sort((x,y)=>x-y);}saveX();saveSV();}
const isSaved=(did,i)=>(SV[did]||[]).includes(i);
function toggleSave(did,i){const a=new Set(SV[did]||[]);a.has(i)?a.delete(i):a.add(i);SV[did]=[...a].sort((x,y)=>x-y);if(!SV[did].length)delete SV[did];saveSV();}
const leftT=n=>n===1?'נשארה החלטה אחת':`נשארו ${n} החלטות`;
function tcount(){const k=Object.values(SV).reduce((a,v)=>a+v.length,0)+Object.values(MB).reduce((a,v)=>a+v.length,0)+Object.keys(TASTE).length+Object.values(EAT).reduce((a,v)=>a+Object.keys(v).length,0);const n=k+(R.stops.length?1:0);const b=$('#tcount');if(b){const L=R.stops.length&&typeof decLeft==='function'?decLeft():0;b.hidden=!n;b.textContent=R.stops.length?(L||'✓'):k;b.title=R.stops.length?(L?leftT(L):'כל ההחלטות סגורות'):'';}if(typeof updPill==='function')updPill();if(typeof decBarUpd==='function')decBarUpd();if(typeof syncPush==='function')syncPush();}
const SLV={must:['★','חובה'],maybe:[IC_HG,'אם יהיה זמן'],no:['✕','לא מעניין']};
// "אחליט אחר כך": נשמר, יורד לסוף התור ונספר כממתין
let LATER=ld('vp_later',{},isObj);const isLater=(did,i)=>(LATER[did]||[]).includes(i);
function setLater(did,i,on){const L=(LATER[did]||[]).filter(x=>x!==i);if(on)L.push(i);if(L.length)LATER[did]=L;else delete LATER[did];try{localStorage.setItem('vp_later',JSON.stringify(LATER))}catch(e){}}
const saveBtn=(did,i)=>{const cur=lvOf(did,i),lt=!cur&&isLater(did,i);return `<span class="lvl" role="group" aria-label="מה עושים עם המקום הזה">${['must','maybe','no'].map(lv=>`<button class="savebtn lv-${lv}${cur===lv?' on':''}" data-sd="${did}" data-si="${i}" data-lv="${lv}" type="button" aria-pressed="${cur===lv}">${SLV[lv][0]} ${SLV[lv][1]}</button>`).join('')}${cur?'':`<button class="laterbtn${lt?' on':''}" data-ltd="${did}" data-lti="${i}" type="button" aria-pressed="${lt}">${lt?'✓ ':''}אחליט אחר כך</button>`}</span>`;};
const CRUISE={halong:0}; // פעילויות שנעשות רק במסגרת השייט תלויות בו
function depSave(did,i){const p=CRUISE[did];if(p==null)return;const d=byId(did);const A=ATT(d);const x=A.find(a=>a.i===i);
 if(x&&x.boat&&isSaved(did,i)&&!isSaved(did,p)){toggleSave(did,p);toastMsg('הוספנו גם את השייט עם הלינה: '+x.n+' נעשה במסגרת השייט.');}
 else if(i===p&&!isSaved(did,p)){const k=A.filter(a=>a.boat&&isSaved(did,a.i));if(k.length){k.forEach(a=>toggleSave(did,a.i));toastMsg('הסרנו גם את הפעילויות שבתוך השייט.');}}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ltd]');if(!b)return;e.stopPropagation();const did=b.dataset.ltd,i=+b.dataset.lti;setLater(did,i,!isLater(did,i));haptic('tap');decRefresh(did,true);},true);
const syncSave=()=>{document.querySelectorAll('.savebtn').forEach(x=>{const on=lvOf(x.dataset.sd,+x.dataset.si)===x.dataset.lv;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});poiMarks();};
function poiMarks(){(typeof poiMk!=='undefined'?poiMk:[]).forEach(m=>{const el=m.getElement();const d=curDest;if(!d)return;const lv=lvOf(d.id,+el.dataset.i);el.classList.toggle('svm',lv==='must');el.classList.toggle('svb',lv==='maybe');el.classList.toggle('svn',lv==='no');});}
document.addEventListener('click',e=>{const b=e.target.closest('.savebtn');if(!b)return;e.stopPropagation();const did=b.dataset.sd,i=+b.dataset.si,lv=b.dataset.lv||'must';const cur0=lvOf(did,i);const nl=cur0===lv?'':lv;
 setLevel(did,i,nl);depSave(did,i);afterSave(did);syncSave();if(nl==='must'||nl==='maybe'){addFx(b,null,nl==='must'?'נוסף לטיול: חובה':'נוסף: אם יהיה זמן');autoClose(b);if(nl==='must'){let f=0;try{f=+localStorage.getItem('vp_lino_first')||0;}catch(x){}if(!f){try{localStorage.setItem('vp_lino_first','1');}catch(x){}setTimeout(()=>toastLino('saving','הראשון ברשימה! כל מה שמסומן "חובה" נכנס למסלול ולספר הטיול.'),700);}}}else if(nl==='no'){toastMsg('הוסר מהרשימה. אפשר להחזיר מ"לא מעניין" בסוף הרשימה.');autoClose(b);}
 if(typeof decRefresh==='function')decRefresh(did,nl==='no'||cur0==='no');},true);
// אנימציה: כרטיס המקום "יוצא" מהכפתור עם ניצוצות, עף בקשת ללשונית "הטיול שלי" ונבלע בה
function addFx(b,tgt,lbl){try{const r=b.getBoundingClientRect(),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const lv=document.getElementById('srlive');if(lv){lv.textContent='';setTimeout(()=>{lv.textContent=lbl||'נוסף לטיול שלכם';},60);}
 const box=b.closest('#poid,article,li,figure,.card')||document.body;
 const im=[...box.querySelectorAll('img')].find(x=>x.complete&&x.naturalWidth>40);
 const nm=((box.querySelector('h2,h3,b')||{}).textContent||'').trim().slice(0,28);
 const t=tgt||[...document.querySelectorAll(`.tab[data-view="${lbl&&/^נשמר ב/.test(lbl)?'now':'trip'}"]`)].find(x=>x.offsetWidth);
 const L=document.createElement('div');L.className='afx';L.setAttribute('aria-hidden','true');document.body.appendChild(L);
 const c=document.createElement('div');c.className='afcard';
 c.innerHTML=`<div class="afph">${im?`<img src="${im.currentSrc||im.src}" alt="">`:''}<i class="afok"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4L18 8.5"/></svg></i><i class="afsh"></i></div><div class="aftx"><small>${esc(lbl||'נוסף לטיול שלכם')}</small>${nm?`<b>${esc(nm)}</b>`:''}</div>`;
 L.appendChild(c);const w=c.offsetWidth,h=c.offsetHeight;
 const x0=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2));let y0=r.top-h-16;if(y0<10)y0=Math.min(innerHeight-h-10,r.bottom+16);
 c.style.left=x0+'px';c.style.top=y0+'px';
 // ניצוצות מהכפתור
 const cx=r.left+r.width/2,cy=r.top+r.height/2;
 if(!red)for(let k=0;k<14;k++){const s=document.createElement('i');s.className='afsp'+(k%3?'':' g');L.appendChild(s);const a=(k/14)*Math.PI*2+Math.random()*.4,d=40+Math.random()*50;
  s.style.left=cx+'px';s.style.top=cy+'px';s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(0)`,opacity:0}],{duration:600+Math.random()*300,easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'});}
 // כניסה: הכרטיס מתרומם בתלת-ממד
 c.animate([{opacity:0,transform:'perspective(600px) translateY(24px) rotateX(55deg) scale(.6)'},{opacity:1,transform:'perspective(600px) translateY(-6px) rotateX(-8deg) scale(1.05)',offset:.6},{opacity:1,transform:'perspective(600px) none'}],{duration:red?1:560,easing:'cubic-bezier(.2,.9,.25,1)',fill:'forwards'});
 const done=()=>{L.remove();if(t){t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump');setTimeout(()=>t.classList.remove('bump'),900);}};
 setTimeout(()=>{const tr=t&&t.getBoundingClientRect();
  if(!tr||red){c.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=done;return;}
  // מעוף בקשת (בזייה) עם שובל, סיבוב קל והתכווצות
  const P0=[x0+w/2,y0+h/2],P2=[tr.left+tr.width/2,tr.top+tr.height*.35],mx=(P0[0]+P2[0])/2,P1=[Math.max(40,Math.min(innerWidth-40,mx+(innerWidth/2-mx)*1.1)),Math.max(60,Math.min(P0[1],P2[1])-70)];
  const T=980,st=performance.now();let lastS=0;
  const step=now=>{let u=Math.min(1,(now-st)/T);const e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
   const X=(1-e)*(1-e)*P0[0]+2*(1-e)*e*P1[0]+e*e*P2[0],Y=(1-e)*(1-e)*P0[1]+2*(1-e)*e*P1[1]+e*e*P2[1];
   const sc=1-.88*e;c.style.transform=`translate(${X-P0[0]}px,${Y-P0[1]}px) rotate(${(P2[0]<P0[0]?-1:1)*18*Math.sin(e*Math.PI)}deg) scale(${sc})`;c.style.opacity=u>.85?(1-u)/.15:1;
   if(now-lastS>28&&u<.95){lastS=now;const s=document.createElement('i');s.className='aftr';s.style.left=X+'px';s.style.top=Y+'px';L.appendChild(s);s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.9},{transform:'translate(-50%,-50%) scale(.1)',opacity:0}],{duration:520,fill:'forwards'});}
   if(u<1)requestAnimationFrame(step);else{const rg=document.createElement('i');rg.className='afring';rg.style.left=P2[0]+'px';rg.style.top=P2[1]+'px';L.appendChild(rg);
    rg.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scale(2.6)',opacity:0}],{duration:600,easing:'ease-out',fill:'forwards'}).onfinish=done;if(t){t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump');}}};
  c.getAnimations().forEach(a=>a.cancel());c.style.opacity=1;requestAnimationFrame(step);},red?1300:1150);
 }catch(e){}}
// אחרי הוספה לטיול: סוגרים את חלון הפרטים, אחרי רגע שרואים את ה-✓
function autoClose(b){const w=b.closest('#poid');const x=w?w.querySelector('.pbk'):(b.closest('.amod,[role=dialog]')||{querySelector:()=>null}).querySelector('.amx');if(x)setTimeout(()=>{if(b.isConnected)x.click();},1250);}

/* ---------- אטרקציות: קושי, גיל, מיקום ---------- */
function ATT(d){const C=(window.VP_CONTENT||{})[d.id]||{do:[]};const A=(window.VP_ATTR||{})[d.id]||[];const K=(window.VP_COST||{})[d.id]||[];const M=(window.VP_MORE||{})[d.id]||[];
 const DP=(window.VP_DEEP||{})[d.id]||[];const BY=(window.VP_BUY||{})[d.id]||{};const AH=(window.VP_AHIST||{})[d.id]||{};const EF=(window.VP_EFFORT||{})[d.id]||{};const ex=i=>({did:d.id,c:K[i],mo:M[i],dp:Object.assign({},DP[i]||{},BY[i]?{buy:BY[i]}:{},AH[i]?{hist:AH[i]}:{},EF[i]?{eff:EF[i][0]+(EF[i][1]?' חלופה קלה: '+EF[i][1]:'')}:{}),ss:attSeason(d.id,i)});
 const LU=(window.VP_LURE||{})[d.id]||[];const L=C.do.map((x,i)=>({...(A[i]||{}),n:x[0],t:LU[i]||x[1],i,...ex(i)}));
 A.slice(C.do.length).forEach((a,j)=>{const i=C.do.length+j;L.push({...a,t:LU[i]||a.t,i,...ex(i),extra:1});});const VI=((window.VP_VI||{}).att||{})[d.id]||[];L.forEach(x=>{if(VI[x.i])x.vi=VI[x.i];});return L;}

// "מומלץ עבורכם": אטרקציות לפי מה שאוהבים, גיל וקצב. עד 3 ביעד, כדי שהסימון יהיה משמעותי
const AKW={nature:/טבע|הר|מפל|אגם|מער|נהר|שד|עמק|טרק|יער|גבע|טרס|נוף|פארק לאומי/,culture:/מקדש|פגוד|מוזיאון|היסטור|ארמון|קבר|מצוד|עתיק|קיסר|כפר|מסורת|תיאטרון|קתדרל|בית/,food:/אוכל|שוק|בישול|קפה|מנ[הו]ת|טעימ|רחוב/,adventure:/טרק|אופנוע|קיאק|רכיב|זיפ|גלישה|צליל|מער|טיפוס|אופני|ג'יפ/,beach:/חוף|ים|שנורקל|צליל|אי |איים|לגונ/,nightlife:/לילה|ערב|בר|מופע|רחוב הבירה/,relax:/ספא|עיסוי|בריכ|שקיע|שייט|מעיינות|רגוע/};
const RECM={};
function recSet(d){const k=d.id+'|'+JSON.stringify([prof&&prof.foodp,prof&&prof.likes,prof&&prof.who,prof&&prof.ages,prof&&prof.pace,curMonth()]);if(RECM[k])return RECM[k];
 const out=new Set();if(!prof||prof.skipped)return RECM[k]=out;const likes=prof.likes||[];const tough=prof.who==='seniors'||kidsYoung()||prof.pace==='slow'||!!SP().walk;
 ATT(d).map(x=>{if(ageNote(x)||(x.ss&&x.ss.off)||x.boat||(x.lv===3&&tough)||(x.lv>=2&&SP().walk))return null;const tx=x.n+' '+(x.t||'');let sc=likes.filter(l=>AKW[l]&&AKW[l].test(tx)).length*2;if(((prof.foodp)||[]).includes('cook')&&/בישול|שוק/.test(tx))sc+=2;if(x.i<3)sc+=1;if(x.ss)sc-=1;return sc>=2?{i:x.i,sc}:null;})
 .filter(Boolean).sort((a,b)=>b.sc-a.sc||a.i-b.i).slice(0,3).forEach(r=>out.add(r.i));return RECM[k]=out;}
const isRec=x=>!!(x&&x.did&&recSet(byId(x.did)).has(x.i));
// מלון מומלץ: לפי ההרכב, מתוך התיאור
const HKW={family:/משפח|ילד|בריכ|גדול|סוויט/,romantic:/רומנט|זוג|נוף|בוטיק|ספא|שקט|אינטימ/,couple:/זוג|נוף|בוטיק|בריכ|שקט|מעוצב/,backpackers:/הוסטל|תרמיל|חברתי|בר|מרכז|זול/,friends:/חברתי|בר|בריכ|מרכז|הוסטל/,solo:/הוסטל|חברתי|מרכז|בטוח/,seniors:/שקט|נוח|מרכז|ספא|שירות/};
const STRE={resort:/ריזורט|ספא|חוף/,boutique:/בוטיק|מעוצב/,homestay:/הומסטיי|משפחה מקומית|בית/,villa:/וילה|בריכה פרטית/};
function hotelRec(list){if(!prof||prof.skipped||!list.length)return -1;if(prof.stype&&STRE[prof.stype]){const i=list.findIndex(h=>STRE[prof.stype].test(h[1]+' '+h[2]));if(i>=0)return i;}const re=HKW[prof.who];if(!re)return 0;let b=0,bs=-1;list.forEach((h,i)=>{const sc=(h[2].match(new RegExp(re.source,'g'))||[]).length;if(sc>bs){bs=sc;b=i;}});return b;}
const HWHY={family:'נוח למשפחות',romantic:'מושלם לזוג',couple:'מתאים לזוג',backpackers:'מתאים לתרמילאים',friends:'מתאים לחבורה',solo:'מתאים למטייל לבד',seniors:'נוח ושקט'};
const LV={1:'קל',2:'בינוני',3:'מאתגר'};
const LVT={1:'מתאים כמעט לכולם, בלי מאמץ מיוחד',2:'דורש הליכה, מדרגות או פעילות גופנית מתונה',3:'דורש כושר טוב, ולפעמים ניסיון או מבחן מקדים'};
function youngest(){if(!prof||prof.skipped)return null;const P=prof.party;if(prof.who==='family'&&P&&P.inf)return 1;if(prof.who==='family'&&P&&P.ch&&P.ka&&P.ka.length)return Math.min(...P.ka);return prof.ages?prof.ages[0]:null;}
function ageNote(x){const y=youngest();const lim=x.m||x.r||0;
 if(y==null||y>=lim)return null;
 return x.m?'לא מתאים לצעיר בקבוצה':'פחות מתאים לגיל '+y;}
function meta(x,cp){
 const age=x.m?'מגיל '+x.m:x.r?'מומלץ מגיל '+x.r:'מכל גיל';const w=ageNote(x);
 const m=curMonth();const ssl=x.ss?(x.ss.off?`<i class="soff">לא בעונה ב${MON[m-1]}</i>`:`<i class="ssoft">פחות מומלץ ב${MON[m-1]}</i>`):'';
 return `<div class="meta">${isRec(x)?'<i class="recf">✓ מומלץ עבורכם</i>':''}${ssl}${x.boat?`<i class="boat">${svg('boat')} ${esc(x.boat)}</i>`:''}${CRUISE[x.did]===x.i?`<i class="boat">${svg('boat')} כולל את הפעילויות שבשייט</i>`:''}${!cp||(x.lv||1)>=2?`<i class="lv l${x.lv||1}" title="${esc(LVT[x.lv||1])}">קושי: ${LV[x.lv||1]}</i>`:''}${!cp||x.m&&!w?`<i class="age${w?' warn':''}">${age}</i>`:''}${x.dur?`<i>${esc(x.dur)}</i>`:''}${x.c&&(!cp||/חינם/.test(x.c))?`<i class="cost">${esc(x.c)}</i>`:''}${w?`<em>${w}</em>`:''}</div>`;}
const navBtns=x=>x.boat?'':`<a href="${esc(gmaps(x.q||x.n))}" class="nv" target="_blank" rel="noopener" title="פתיחה בגוגל מפות" aria-label="גוגל מפות">${svg('pin')}<span>מפות</span></a><a href="${esc(waze(x.q||x.n))}" class="nv" target="_blank" rel="noopener" title="ניווט ב-Waze" aria-label="Waze">${svg('nav')}<span>Waze</span></a>`;
const DPL=[['why','מה זה ולמה ללכת'],['hist','רקע היסטורי'],['do','מה עושים שם'],['eff','רמת קושי ומאמץ'],['how','איך מגיעים'],['when','מתי הכי טוב'],['buy','כרטיסים ואיך קונים'],['tip','טיפ של מקומי']];
function more(x,im){const dp=x.dp||{};const has=DPL.some(([k])=>dp[k]);
 const dd=byId(x.did);return `<div class="more">${dd?attCTA(x,dd):''}${im?`<div class="mbw"><img class="mbig" src="${esc(im.m||im.s)}" data-g="${esc(im.u)}" alt="${esc(x.n)}" loading="lazy">${phTag(im)}</div>`:''}${x.ss?`<p class="sst${x.ss.off?' off':''}">${esc(x.ss.t)}</p>`:''}
 ${has?`<dl class="deep">${DPL.filter(([k])=>dp[k]).map(([k,t])=>`<dt>${t}</dt><dd>${esc(dp[k])}</dd>`).join('')}</dl>`:(x.mo?`<p class="mo">${esc(x.mo)}</p>`:'')}${x.x?`<p class="mx">${esc(x.x)}</p>`:''}<button class="morebtn" data-am="${x.did}|${x.i}">פתיחה בדף מלא ←</button><div class="nav">${saveBtn(x.did,x.i)}${navBtns(x)}</div>${x.c?'<small>המחירים הם מחירי תיירים זרים, משוערים ומשתנים. כדאי לבדוק לפני ההגעה.</small>':''}</div>`;}

/* ---------- ציון התאמה ---------- */
const KIDOK=['phuquoc','danang','hoian','halong','nhatrang'];
// ===== מנוע ההתאמה =====
// "וואו" של כל יעד בכל תחום: 0 אין, 1 קצת, 2 טוב, 3 מהטובים בווייטנאם. סדר: טבע, חופים, תרבות, אוכל, הרפתקאות, חיי לילה, מנוחה
// אוכל: טוב בכל מקום (1-2), ו-3 רק לערים עם אוכל ברמה עולמית
const STR_K=['nature','beach','culture','food','adventure','nightlife','relax'];
const STR={hanoi:[1,0,3,3,1,3,0],halong:[3,1,0,1,2,0,3],ninhbinh:[3,0,2,1,2,0,2],sapa:[3,0,2,1,3,0,1],hagiang:[3,0,2,1,3,0,0],caobang:[3,0,1,1,2,0,1],phongnha:[3,0,0,1,3,0,1],
 hue:[1,0,3,3,0,1,1],danang:[1,3,1,2,2,2,2],hoian:[1,2,3,3,1,2,2],quynhon:[2,3,1,2,1,0,3],nhatrang:[1,3,0,2,2,3,2],dalat:[3,0,1,2,2,1,2],muine:[2,3,0,1,2,1,3],
 hcmc:[0,0,2,3,0,3,0],mekong:[2,0,2,2,1,0,2],phuquoc:[2,3,0,2,1,2,3],condao:[3,3,1,1,2,0,3]};
// כמה כל תחום מבדיל בין יעדים: נופים וחופים קיימים רק במקומות מסוימים, אוכל טוב יש בכל מקום
const TW={nature:1,beach:1,adventure:.9,culture:.8,nightlife:.7,relax:.6,food:.5};
// נגישות פיזית (1 קל, 3 מאתגר), אווירה רומנטית, וכמה קל להכיר אנשים (0-3)
const ACC={hanoi:1,halong:1,ninhbinh:1,sapa:2,hagiang:3,caobang:2,phongnha:2,hue:1,danang:1,hoian:1,quynhon:1,nhatrang:1,dalat:2,muine:1,hcmc:1,mekong:1,phuquoc:1,condao:2};
const ROM={hanoi:1,halong:3,ninhbinh:2,sapa:2,hagiang:1,caobang:1,phongnha:1,hue:1,danang:1,hoian:3,quynhon:2,nhatrang:1,dalat:3,muine:2,hcmc:1,mekong:1,phuquoc:3,condao:3};
const SOC={hanoi:3,halong:1,ninhbinh:2,sapa:2,hagiang:3,caobang:0,phongnha:2,hue:2,danang:2,hoian:3,quynhon:1,nhatrang:2,dalat:3,muine:1,hcmc:3,mekong:1,phuquoc:1,condao:0};
// אירועי טבע עונתיים
const EVT={sapa:{9:'עונת קציר האורז: הטרסות זהובות',10:'סוף עונת הקציר: טרסות זהובות'},hagiang:{10:'פריחת הכוסמת: גבעות בוורוד ולבן',11:'פריחת הכוסמת: גבעות בוורוד ולבן'},ninhbinh:{5:'האורז בטאם קוק מזהיב',6:'האורז בטאם קוק מזהיב'},dalat:{11:'פריחת החמניות הבריות סביב העיר'}};
const TET=['2027-02-06','2028-01-26','2029-02-13','2030-02-03'];
const strOf=(d,t)=>((STR[d.id]||[])[STR_K.indexOf(t)])||0;
const oldest=()=>prof&&prof.ages?prof.ages[1]:null;
// מצב הנסיעה: כמה דרכים ארוכות מעייפות את מי שנוסע
function pmode(){if(!prof||prof.skipped)return 'std';const y=youngest(),o=oldest();
 if(prof.who==='seniors'||(o!=null&&o>=65&&prof.who!=='family'))return 'senior';if(prof.who==='family'&&y!=null&&y<6)return 'tod';if(prof.who==='family')return 'kid';
 if(prof.who==='backpackers'||(['friends','solo'].includes(prof.who)&&o!=null&&o<35))return 'bp';return 'std';}
const PAIN={senior:2,tod:2,kid:1.3,bp:.6,std:1};
const airH=id=>(APT[id]||[0,0,0])[2];
// יעד שההגעה אליו דורשת יותר מ-6 שעות ביבשה מהשדה הקרוב: לא מוצע לגיל הזהב ולפעוטות
const banned=d=>(['senior','tod'].includes(pmode())||SP().walk)&&airH(d.id)>6&&!R.must.includes(d.id);
const seenIt=id=>!!(SP().seen&&(SP().seenL||[]).includes(id));
function interestOf(d){const likes=(prof&&prof.likes||[]).filter(t=>STR_K.includes(t));if(!likes.length)return .6;
 let sw=0,sv=0,mx=0;for(const t of likes){const w=TW[t]*(prof.top===t?2:1),v=strOf(d,t)/3;sw+=w;sv+=w*v;mx=Math.max(mx,v*(prof.top===t?1:.85));}return .8*sv/sw+.2*mx;}
function matchI(d){const likes=(prof&&prof.likes||[]).filter(t=>STR_K.includes(t));if(!likes.length)return .6;const v=t=>strOf(d,t)/3;
 let sw=0,sv=0;for(const t of likes){const w=TW[t]*(prof.top===t?2:1);sw+=w;sv+=w*v(t);}
 const tp=likes.includes(prof.top)?prof.top:null;const best=Math.max(tp?v(tp):0,.75*Math.max(0,...likes.filter(t=>t!==tp).map(v)));
 return .55*best+.45*sv/sw;}
function partyFit(d){const m=pmode(),w=prof.who,y=youngest();let P=.7;const ah=airH(d.id);
 if(m==='senior'){P=[1,1,.6,.15][ACC[d.id]||1];if(ah>4)P*=.5;}
 else if(m==='tod'){P=KIDOK.includes(d.id)?1:MOUNT[d.id]?.35:.65;if(ah>4)P*=.5;}
 else if(m==='kid'){P=KIDOK.includes(d.id)?1:d.id==='hagiang'?.3:.75;}
 else if(w==='romantic'||w==='couple')P=.45+.55*(ROM[d.id]||0)/3*(w==='romantic'?1:.8)+(w==='couple'?.1:0);
 else if(w==='backpackers'||w==='solo')P=.45+.55*(SOC[d.id]||0)/3;
 else if(w==='friends')P=.4+.3*strOf(d,'nightlife')/3+.3*(SOC[d.id]||0)/3;
 if(SP().walk)P*=[1,1,.6,.15][ACC[d.id]||1];
 if(y!=null){const A=ATT(d);const bad=A.reduce((a,x)=>a+(ageNote(x)?(x.m?1:.5):0),0);if(A.length&&(A.length-bad)/A.length<.6)P*=.6;}
 return Math.min(1,P);}
const MINP=58; // מתחת לזה יעד לא נכנס למסלול אוטומטית
function match(d){
 if(!prof||prof.skipped)return null;const plus=[],minus=[];const m=pmode(),mo=curMonth();
 // ציון = כמה היעד מצטיין במה שהכי חשוב לכם (ובשאר מה שאהבתם), ואז עונה/הרכב/נגישות כמכפילים שמורידים רק כשזה רלוונטי
 const I=matchI(d),pf=partyFit(d),so0=seasonOf(d);
 let S=so0?(so0.g==='G'?1:so0.g==='B'?.55:.9):.95;if(mo&&EVT[d.id]&&EVT[d.id][mo])S*=1.08;
 const Pm=pf>=.95?1.06:pf>=.7?1:.55+.45*pf/.7;
 const ah0=airH(d.id),Am=(m==='senior'||m==='tod')&&ah0>4&&ah0<=6?.8:1;
 let s=(40+60*I)*S*Pm*Am;
 const likes=(prof.likes||[]).filter(t=>STR_K.includes(t));
 const top=likes.filter(t=>strOf(d,t)===3),good=likes.filter(t=>strOf(d,t)===2),none=likes.filter(t=>strOf(d,t)===0);
 if(prof.top&&strOf(d,prof.top)===3)plus.push('מהטובים בווייטנאם ב'+TAGS[prof.top]+', מה שהכי חשוב לכם');
 else if(top.length)plus.push('מהטובים בווייטנאם ב'+top.map(t=>TAGS[t]).join(' וב'));
 if(good.length)plus.push('טוב ב'+good.map(t=>TAGS[t]).join(' וב'));
 if(none.length)minus.push('אין כאן הרבה '+none.map(t=>TAGS[t]).join(', '));
 if(mo&&EVT[d.id]&&EVT[d.id][mo])plus.push(EVT[d.id][mo]);
 const so=seasonOf(d);if(so&&so.g==='G'&&!(EVT[d.id]&&EVT[d.id][mo]))plus.push('עונה מצוינת ב'+MON[mo-1]);if(so&&so.g==='B')minus.push('פחות מומלץ ב'+MON[mo-1]+(so.t?': '+so.t:''));
 if(m==='senior'){if(ACC[d.id]===1)plus.push('נגיש ונוח, בלי הרבה מדרגות');else if(ACC[d.id]===3)minus.push('דרכים הרריות והרבה ישיבה ברכב');}
 if(m==='tod'||m==='kid'){if(KIDOK.includes(d.id))plus.push('נוח מאוד עם ילדים');}
 if(prof.who==='romantic'&&ROM[d.id]===3)plus.push('אווירה רומנטית במיוחד');
 if(['backpackers','solo'].includes(prof.who)&&SOC[d.id]===3)plus.push('קל להכיר כאן מטיילים');
 if(prof.who==='friends'&&strOf(d,'nightlife')>=2)plus.push('יש לאן לצאת בערב');
 const ah=airH(d.id);if(['senior','tod'].includes(m)&&ah>6){s=Math.min(s,15);minus.push(`כ-${Math.round(ah)} שעות נסיעה מהשדה הקרוב, ארוך מדי בשבילכם`);}
 else if(['senior','tod'].includes(m)&&ah>4)minus.push(`כ-${Math.round(ah)} שעות נסיעה מהשדה הקרוב`);
 if(R.days<10&&gateH(d.id)>4)minus.push('רחוק יחסית לטיול קצר');
 if(prof.kosher==='cert'||prof.kosher==='chabad'){const k=((window.VP_CONTENT||{})[d.id]||{}).kosher||{};
  if(k.level==='cert'){s*=1.05;plus.push('יש בית חב"ד עם אוכל כשר');}else if(k.level==='none'){s*=.85;minus.push('אין אוכל כשר במקום');}}
 s=Math.round(Math.max(8,Math.min(98,s)));
 return {p:s,l:s>=85?'התאמה גבוהה':s>=70?'התאמה טובה':s>=55?'התאמה חלקית':'פחות מתאים לכם',plus,minus};
}
// "למה לא": יעדים שמתאימים לטעם שלכם אבל לא נכנסו, ולמה
function whyNot(){if(!prof||prof.skipped||!R.stops.length)return [];const ids=R.stops.map(s=>s.id),mo=curMonth();
 return D.filter(d=>!ids.includes(d.id)&&interestOf(d)>=.62).map(d=>({d,i:interestOf(d)})).sort((a,b)=>b.i-a.i).slice(0,6).map(({d})=>{
  const ah=airH(d.id),so=seasonOf(d);let r='',f='';
  if(seenIt(d.id)){r='כבר הייתם שם';f=r;}
  else if(kroute()==='stick'&&!chabadOk(d.id)){r='אין שם בית חב"ד, וביקשתם מסלול צמוד לבתי חב"ד';f=r;}
  else if(banned(d)){r=`כ-${Math.round(ah)} שעות נסיעה מהשדה הקרוב, ארוך מדי בשבילכם`;f=`הדרך לשם ארוכה מדי בשבילכם, כ-${Math.round(ah)} שעות מהשדה הקרוב`;}
  else if(so&&so.g==='B'){r=`ב${MON[mo-1]} ${so.t?so.t.replace(/\.$/,''):'פחות מומלץ'}`;f=r;}
  else{const st=mkStops([...ids,d.id]);const need=Math.ceil(total(st)-R.days);r=need>0?`לא נכנס ב-${R.days+1} ימים בלי לרוץ. צריך עוד כ-${need} ימים`:'פחות מתאים לקצב ולהרכב שלכם מהיעדים שבחרנו';f=need>0?`כדי להגיע לשם וליהנות באמת צריך עוד כ-${need} ימים`:'הוא פחות מתאים לקצב ולהרכב שלכם';}
  return {d,r,f};}).slice(0,2);}
/* טט במסלול: באיזה יעד הוא נופל ובאילו ימים, ומה לקחת בחשבון. רק כשיש תאריכים */
// הקראה בווייטנאמית רק בטלפון ובטאבלט: בקולות של המחשב היא נשמעת רע
const TTSM=()=>{try{return matchMedia('(pointer:coarse)').matches;}catch(e){return true;}};
const isoD=z=>{const x=new Date(z);x.setHours(12);return x.toISOString().slice(0,10);};
function tetFor(){if(!prof||!prof.d1)return null;const a=prof.d1,b=prof.d2||tripEnd();for(const t of TET){if(a<=addD(t,4)&&b>=addD(t,-8))return t;}return null;}
function tetStop(i){const t=tetFor();if(!t)return '';let it=null;try{it=sched().items.find(x=>x.type==='stop'&&x.k===i);}catch(e){}if(!it)return '';
 const lo=addD(t,-1),hi=addD(t,3);const D0=it.days.map(x=>isoD(x.date)).filter(x=>x>=lo&&x<=hi);if(!D0.length)return '';
 const f=x=>new Date(x+'T12:00').toLocaleDateString('he-IL',{day:'numeric',month:'long'});const dn=x=>+x.slice(8),mn=x=>new Date(x+'T12:00').toLocaleDateString('he-IL',{month:'long'}),L0=D0[0],L1=D0[D0.length-1];const rng=D0.length<2?f(L0):mn(L0)===mn(L1)?`${dn(L0)}-${dn(L1)} ב${mn(L0)}`:`${f(L0)}-${f(L1)}`;
 return `<div class="tetbox"><b>${svg('spark')} טט נופל כאן: ${esc(rng)}</b><p>ערב החג הוא ${esc(f(lo))}, והיום הראשון ${esc(f(t))}. ביומיים-שלושה הראשונים הרבה מסעדות משפחתיות, חנויות ושווקים סגורים, והעיר שקטה. האתרים המרכזיים והמלונות בדרך כלל פתוחים, יש פרחים, קישוטים וזיקוקים בערב החג, והמחירים עולים.</p><p class="tetdo">מה לעשות: להזמין לינה מוקדם, לסמן מראש כמה מקומות אוכל שפתוחים בחג (בעיקר באזורי התיירים ובמלונות), ולא לתכנן ימי קניות.</p></div>`;}
function tetLeg(a,b){const t=tetFor();if(!t)return '';let it=null;try{it=sched().items.find(x=>(x.type==='move'&&x.from.id===a.id&&x.to.id===b.id)||(x.type==='stop'&&x.from&&x.from.id===a.id&&x.d.id===b.id));}catch(e){}if(!it)return '';
 const dd=isoD(it.date||(it.days&&it.days[0].date));if(dd<addD(t,-8)||dd>addD(t,2))return '';
 return `<p class="tetleg">${dd<t?'נסיעה בשבוע שלפני טט, כשכל המדינה נוסעת הביתה: הכרטיסים נגמרים והמחירים עולים, אז מזמינים כמה שיותר מוקדם.':'נסיעה בימי טט: פחות קווים ושירותים. מזמינים מראש ומשאירים מרווח.'}</p>`;}
function tetWarn(){const a=prof&&prof.d1,b=prof&&(prof.d2||tripEnd());if(a&&b){for(const t of TET){const lo=addD(t,-2),hi=addD(t,4);if(a<=hi&&b>=lo)return `הטיול נופל על טט (Tết), ראש השנה הווייטנאמי, ב-${fmtD(t)}. הרבה עסקים סגורים כמה ימים, והתחבורה מלאה. כדאי להזמין מעברים מראש.`;}}return '';}
function matchBox(d){const m=match(d);
 if(!m)return `<button class="matchbox empty" data-quiz>${svg('heart')}<span><b>כמה ${esc(d.he)} מתאים לכם?</b><small>עונים על כמה שאלות ומקבלים ציון התאמה לכל יעד</small></span></button>`;
 return `<section class="matchbox" style="--p:${m.p};--c:${m.p>=70?'var(--jade)':m.p>=55?'var(--gold)':'var(--ember)'}"><div class="ring"><b>${m.p}</b><small>%</small></div><div><h4>${m.l}</h4>
 <ul>${m.plus.map(t=>`<li class="pl">${esc(t)}</li>`).join('')}${m.minus.map(t=>`<li class="mi">${esc(t)}</li>`).join('')}</ul><small>לפי ההרכב וההעדפות ששמרתם</small></div></section>`;}

/* ---------- איפה אוכלים ---------- */
const PR={1:'זול',2:'בינוני',3:'יקר'};
// ===== סינון אוכל לפי השאלון: כשרות, צמחוני, בלי חזיר ופירות ים, ומה חשוב להם באוכל =====
const DIET=()=>prof&&!prof.skipped?prof.kosher||'':'';
const kosInt=()=>['cert','chabad'].includes(DIET());
const kosOff=()=>!!prof&&!prof.skipped&&!kosInt();
const NOPK=/חזיר|שרימפס|סרטנ|לובסטר|אבלון|שבלול|קיפוד|דיונון|פירות ים|נקניק|פטה|כבד|בון בו הואה|קאו לאו|וונטון/;
// null = לא מוצג להם. מספר = כמה המקום מתאים (מעל 0 מקבל "מתאים לכם")
function rFit(g,r){const x=(window.VP_FOODX||{})[r[0]]||{},v=(window.VP_FOODV||{})[r[0]]||0,tx=(x.d||'')+' '+r[1],f=x.f||'',D=DIET(),fp=(prof&&prof.foodp)||[];
 if(D==='veg'&&!v)return null;if(D==='nopork'&&(x.nf||(v<1&&!x.np&&NOPK.test(tx))))return null;if(fp.includes('safe')&&/הרפתקנים|סקרנים/.test(f))return null;
 let s=0;if(fp.includes('street')&&['loc','bib','fam'].includes(g)&&r[2]===1)s++;if(fp.includes('chef')&&['star','green'].includes(g))s++;
 if(fp.includes('sea')&&D!=='nopork'&&/דג|שרימפס|סרטנ|פירות ים|שבלול|לובסטר/.test(tx))s++;if(fp.includes('safe')&&v===1)s++;if(D==='veg'&&v===2)s++;
 if(prof&&prof.who==='family'&&/משפחות/.test(f))s++;if(prof&&prof.budget==='low'&&r[2]===3)s--;if(kidsYoung()&&/חריף/.test(f))s--;return s;}
/* קשר בין "מה טועמים" למסעדות: מסעדה שמגישה מנה שסימנתם עולה לראש ומסומנת, וליד המנה רואים איפה לאכול אותה */
const fold=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
function dishHit(x,txt){if(/^pho/.test(x.id)&&/ph[oở]\s*cu[oố]n/i.test(fold(txt).replace(/pho cuon/,'phở cuốn'))&&!/ph[oở]\s*(b[oò]|g[aà])\b/i.test(txt))return false;const R0=(window.VP_DISHRX||[]).find(z=>z[0]===x.id||z[0]===x.img);if(R0&&R0[1].test(txt))return true;const v=fold(x.vi).replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();if(v.length>=5&&fold(txt).includes(v))return true;return !!x.n&&txt.includes(x.n);}
function rTxt(r){const x=(window.VP_FOODX||{})[r[0]]||{};return r[0]+' '+(r[1]||'')+' '+(x.d||'');}
function rDishes(d,r){const t=rTxt(r);return dishList(d).filter(z=>TASTE[z.id]!=null&&dishHit(z,t));}
function dishPlaces(d,x){const F=(window.VP_FOOD||{})[d.id]||{};const all=['loc','bib','fam','green','star'].flatMap(g=>F[g]||[]);const seen=new Set();return all.filter(r=>{if(seen.has(r[0]))return 0;seen.add(r[0]);return dishHit(x,rTxt(r));});}
function foodRows(d){const F=(window.VP_FOOD||{})[d.id]||{};const o={};
 const all=[];['star','green','bib','fam','loc'].forEach(g=>{const L=(F[g]||[]).map(r=>{const s0=rFit(g,r);const md=s0==null?[]:rDishes(d,r);return {r,s:s0==null?null:s0+(md.length?3:0),md};}).filter(z=>z.s!=null).sort((a,b)=>b.s-a.s);if(L.length)o[g]=L.map(z=>{const r=[...z.r];r.fit=z.s;r.md=z.md;all.push(r);return r;});});
 // "מתאים לכם" רק לשלושה המתאימים ביותר, כדי שהסימון יהיה משמעותי
 const top=new Set(all.filter(r=>r.fit>0).sort((a,b)=>b.fit-a.fit).slice(0,3));all.forEach(r=>{if(!top.has(r)&&!(r.md&&r.md.length))r.fit=0;});return o;}
function dishList(d){const D=DIET();if(D==='cert')return [];return (window.VP_DISHES||[]).filter(x=>x.reg.includes(d.id)&&(D!=='veg'||x.tags.includes('veg'))&&(D!=='nopork'||!x.tags.every(t=>t==='pork'||t==='sea')));}
const kosLv=d=>(((window.VP_CONTENT||{})[d.id]||{}).kosher||{}).level||'none';
// מי שלא ביקש כשרות לא רואה בתי חב"ד ואוכל כשר בטקסטים
const KOSRE=/חב"ד|חב״ד|(?<![א-ת])כשר(ות|ה|ים)?(?![א-ת])/;const DORIG={};
function stripKos(v){if(typeof v==='string'){if(!KOSRE.test(v))return v;return v.split(/(?<=\.)\s+/).filter(x=>!KOSRE.test(x)).join(' ');}
 if(Array.isArray(v))return v.filter(e=>!(Array.isArray(e)&&typeof e[0]==='string'&&KOSRE.test(e[0]))&&!(typeof e==='string'&&e.length<160&&KOSRE.test(e))).map(stripKos);
 if(v&&typeof v==='object'){const o={};for(const k in v)o[k]=stripKos(v[k]);return o;}return v;}
function applyDiet(){['VP_DDEEP','VP_DEEP','VP_MORE','VP_CRUISE','VP_GUIDE','VP_TIPS'].forEach(k=>{if(!(k in DORIG))DORIG[k]=window[k];if(DORIG[k]!=null)window[k]=kosOff()?stripKos(DORIG[k]):DORIG[k];});}
function food(d){const F=foodRows(d);const D=DIET();const dish=(window.VP_DISH||{})[d.id];const S=window.VP_FOOD_SRC;
 const dishInfo=t=>{const im=window.VP_DISHOF?window.VP_DISHOF(t):null;if(!im)return null;const key=Object.keys(window.VP_DISHIMG).find(k=>window.VP_DISHIMG[k]===im);return (window.VP_DISHES||[]).find(x=>x.img===key)||null;};
 const X=window.VP_FOODX||{},used=new Set(),BK=['בלי הזמנה','מומלץ להזמין','חובה להזמין מראש'];
 const rt=c=>{try{return FX.r[c]}catch(e){return {ILS:3.6,VND:26300}[c]}},sh=(v,up)=>{const x=v/rt('VND')*rt('ILS'),q=x<50?5:10,f=up?Math.ceil:Math.floor;return Math.max(5,f(x/q)*q);};
 const price=(x,lv)=>{if(!x||!x.p)return `<span class="fc-p">${PR[lv]}</span>`;const[a,b]=x.p;return `<span class="fc-p" title="${(a/1000).toLocaleString('he-IL')}${b?'-'+(b/1000).toLocaleString('he-IL'):'+'} אלף דונג">${b?(sh(a)>=sh(b,1)?`כ-₪${sh(b,1)}`:`₪${sh(a)}-${sh(b,1)}`):`החל מ-₪${sh(a)}`}<small> לאדם</small></span>`;};
 const row=(r,cls)=>{const x=X[r[0]];let im=window.VP_DISHOF?window.VP_DISHOF(r[0]+' '+r[1]+' '+(x?x.d:'')):null;if(im&&used.has(im.s))im=null;if(im)used.add(im.s);
  const parts=String(r[1]).split(' · '),typ=parts[0].split('. ')[0],addr=parts[1]||'',g=esc(gmaps(r[0].replace(/\(.*\)/,'')+' '+d.en));
  const dd=!x&&dishInfo(r[0]+' '+r[1]);
  return `<li class="fcard ${cls}${r.md&&r.md.length?' dmatch':''}" data-fn="${esc(r[0])}">${im?`<img class="dimg" src="${esc(im.s)}" data-u="${esc(im.u)}" data-by="${esc(im.by)}" data-lic="${esc(im.lic)}" data-src="${esc(im.src)}" alt="" loading="lazy" title="${im.ai?'הדמיית AI של מנת הדגל':'המנה, לא המסעדה עצמה'}">`:''}<div class="fc-body"><a class="fc-n" href="${g}" target="_blank" rel="noopener"><b>${esc(r[0])}</b></a>${(x&&x.w)||(window.VP_FOODW||{})[r[0]]?`<span class="fc-w">${esc((x&&x.w)||window.VP_FOODW[r[0]])}</span>`:''}<span class="fc-t">${x&&x.d.includes(typ.slice(0,10))?'':esc(typ)}${addr?`<i dir="ltr">${esc(addr)}</i>`:''}</span>
  ${x?`<p class="fc-d"><b>מנת הדגל:</b> ${esc(x.d)}</p>`:dd?`<p class="fc-d"><b>${esc(dd.n)}:</b> ${esc(dd.t.split('. ')[0])}.</p>`:''}
  <div class="fc-meta">${r.md&&r.md.length?`<i class="dishm">${svg('food')} מגישים ${esc(r.md.map(z=>z.n).join(', '))} מהרשימה שלכם</i>`:r.fit>0?'<i class="recf">מתאים לכם</i>':''}${price(x,r[2])}${x?`<span class="fc-b b${x.b}">${BK[x.b]}</span>`:''}</div>${x&&x.n?`<p class="fc-note">${esc(x.n)}</p>`:''}${x&&x.f?`<div class="fc-f">${x.f.split(' · ').map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
  <div class="fc-act">${eatBtn(d.id,r[0],r[1])}${isVi(r[0])?sayBtn(r[0].replace(/\(.*\)/,'').trim()):''}<a class="fc-g" href="${g}" target="_blank" rel="noopener">דירוג וביקורות בגוגל ↗</a></div></div></li>`;};
 const grp=(t,list,cls,sub)=>list&&list.length?`<h4 class="fh ${cls}">${t}${sub?`<small>${sub}</small>`:''}</h4><ul class="food">${list.map(r=>row(r,cls)).join('')}</ul>`:'';
 const any=F.star||F.green||F.bib||F.fam||F.loc;
 const mq=D==='veg'?'vegetarian restaurant':'restaurant';const more=`<a href="${esc(gmaps(mq+' '+d.en))}" target="_blank" rel="noopener">עוד מקומות ב-Google Maps ↗</a>`;
 const dn=D==='veg'?`<p class="fnote dietn"><b>מסונן לצמחונים:</b> רק מקומות צמחוניים או עם מנות צמחוניות. בווייטנאם אומרים "chay" (צ'אי) = צמחוני. ${more}</p>`:D==='nopork'?`<p class="fnote dietn"><b>מסונן לפי מה שבחרתם:</b> בלי מקומות שבנויים סביב חזיר או פירות ים. ${more}</p>`:'';
 if(!any)return D==='veg'||D==='nopork'?`<section class="eat"><h4 class="esub">מסעדות</h4>${dn}<p class="goempty">ברשימה שלנו אין כאן מקום שמתאים לסינון. ${more}</p></section>`:'';
 const kos=D==='cert';
 const body_=`${F.loc?`${grp('מה המקומיים ממליצים',F.loc,'loc','מתוך מדריכי אוכל מקומיים ומקצועיים')}<p class="fnote">מקורות: ${((window.VP_FOOD_LOC_SRC_D||{})[d.id]||window.VP_FOOD_LOC_SRC||[]).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}</p>`:''}
 ${grp('כוכב מישלן',F.star,'st','ארוחה מיוחדת. מזמינים מראש')}${grp('כוכב ירוק של מישלן',F.green,'gr','מסעדות עם דגש על קיימות')}${grp('ביב גורמן: טעים וזול',F.bib,'bib','בחירות מישלן לאוכל טוב במחיר נמוך')}${grp('מוסדות מפורסמים',F.fam,'fam','')}
 ${any?`<p class="fnote">המחירים לאדם על האוכל, בשער עדכני, ומשתנים - כדאי לאמת לפני הזמנה. "דירוג וביקורות" פותח את גוגל מפות.${F.star||F.bib?` מקור: <a href="${esc(S[1])}" target="_blank" rel="noopener">${esc(S[0])}</a>.`:''}</p>`:''}`;
 return `<section class="eat"><h4 class="esub">מסעדות</h4>${dn}${kos?`<details class="nokos"><summary>מסעדות לא כשרות ביעד (${Object.values(F).reduce((a,v)=>a+v.length,0)})</summary>${body_}</details>`:body_}</section>`;}

/* ---------- בתי קפה וחיי לילה ---------- */
// התאמה לפי הרכב, גיל וסגנון הלילה שבחרו: 2 מתאים במיוחד, 1 מתאים, 0 פחות מתאים
function nightFit(x){const [t,,,a]=x;if(!prof||prof.skipped)return 1;const w=prof.who,y=youngest();const kids=w==='family'||(y!=null&&y<16);
 if(a==='young'&&(kids||w==='seniors'))return 0;if(a==='adult'&&kids&&t!=='live')return 0;
 const st=prof.night||[];const likes=(prof.likes||[]).includes('nightlife');
 if(st.length&&st.includes(t))return 2;if(!st.length&&likes&&(a!=='young'||['backpackers','friends','solo'].includes(w)))return 2;
 if(a==='all'&&kids)return 2;return 1;}
function cafeFit(x){if(!prof||prof.skipped)return 1;const fp=prof.foodp||[];if(fp.includes('cafe'))return 2;if(prof.who==='family'&&['koi','garden'].includes(x[0]))return 2;if(['romantic','couple'].includes(prof.who)&&x[0]==='view')return 2;return 1;}
const AUD={all:'מתאים לכולם',adult:'למבוגרים',young:'קהל צעיר'};
function placeNav(n,where,d){const q=n+', '+(where||'')+', '+d.en;return `<div class="nav"><a href="${esc(gmaps(q))}" class="nv" target="_blank" rel="noopener" aria-label="${esc(n)} בגוגל מפות">${svg('pin')}<span>מפות</span></a><a href="${esc(waze(q))}" class="nv" target="_blank" rel="noopener" aria-label="ניווט לְ${esc(n)} ב-Waze">${svg('nav')}<span>Waze</span></a></div>`;}
// תמונה לבית קפה: צילום של המקום, או של המשקה שבגללו באים (מסומן "להמחשה")
function cafePh(n){const L=(window.VP_CAFEIMG||{})[n];if(!L||!L.length)return '';const a=L[0];
 return `<button type="button" class="ncph" data-cph="${esc(n)}" aria-label="תמונות: ${esc(n)}"><img src="${esc(a.s)}" alt="${esc(a.cap)}" loading="lazy" onerror="this.parentNode.remove()">${a.k==='drink'?'<i>המשקה, להמחשה</i>':a.k==='ai'?'<i>הדמיית AI</i>':''}${L.length>1?`<em>+${L.length-1}</em>`:''}</button>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cph]');if(!b)return;e.preventDefault();const L=(window.VP_CAFEIMG||{})[b.dataset.cph]||[];
 lightbox(L.map(x=>({u:x.u,cap:x.k==='drink'?x.cap+' (להמחשה, לא מבית הקפה)':x.k==='ai'?x.cap+' (הדמיית AI, לא מבית הקפה)':x.cap,by:x.by,lic:x.lic,src:x.src})),0);});
function nightCafe(d){const N=(window.VP_NIGHT||{})[d.id]||[],C=(window.VP_CAFE||{})[d.id]||[];if(!N.length&&!C.length)return '';
 const NT=window.VP_NIGHTT||{},CT=window.VP_CAFET||{};const fitTag=f=>f===2?'<span class="fit">✓ מתאים לכם</span>':'';
 const cafes=C.map(x=>({x,f:cafeFit(x)})).sort((a,b)=>b.f-a.f);const night=N.map(x=>({x,f:nightFit(x)})).sort((a,b)=>b.f-a.f);
 return `${C.length?`<section class="ncsec cafes"><h4 class="esub">${svg('cup')} בתי קפה</h4><p class="ncl">גנים קסומים, בריכות קוי, נוף ומקומות עם סיפור. בוייטנאם הקפה הוא חוויה בפני עצמה.</p><div class="ncards">${cafes.map(({x,f})=>`<article class="ncard${f===2?' rec':''}${(window.VP_CAFEIMG||{})[x[1]]?' wph':''}">${cafePh(x[1])}<div class="nct"><span class="nchip c-${x[0]}">${esc(CT[x[0]]||'')}</span>${fitTag(f)}</div><b>${esc(x[1])}</b><p>${esc(x[2])}</p><small>${esc(x[3])}</small>${placeNav(x[1],x[3],d)}${eatBtn(d.id,x[1],CT[x[0]]||'בית קפה')}</article>`).join('')}</div></section>`:''}
 ${N.length?`<section class="ncsec night"><h4 class="esub">${svg('moon')} בערב</h4><p class="ncl">${prof&&!prof.skipped?'מסודר לפי מה שמתאים להרכב ולגילאים שלכם.':'רופטופים, מוזיקה חיה, מופעים ושווקי לילה.'}</p><div class="ncards">${night.map(({x,f})=>`<article class="ncard${f===2?' rec':''}${f===0?' low':''}"><div class="nct"><span class="nchip">${svg((NT[x[0]]||[])[1]||'moon')}${esc((NT[x[0]]||[])[0]||'')}</span><span class="aud a-${x[3]}">${AUD[x[3]]}</span>${fitTag(f)}</div><b>${esc(x[1])}</b><p>${esc(x[2])}</p><small>${esc(x[4])}</small>${placeNav(x[1],x[4],d)}${eatBtn(d.id,x[1],(NT[x[0]]||[])[0]||'בערב')}</article>`).join('')}</div><p class="fnote">שעות ומחירים משתנים, ובברים על הגג יש לפעמים קוד לבוש. כדאי לבדוק בגוגל מפות לפני שיוצאים.</p></section>`:''}`;}

/* ---------- איך מגיעים ---------- */
function getto(d,C){const G=(window.VP_GET||{})[d.id];const B=window.VP_BOOK||{};
 if(!G)return `<div class="facts"><div><h4>איך מגיעים</h4><p>${esc(C.getting)}</p></div></div>`;
 return `<section class="getto"><h3>איך מגיעים</h3><p class="gsum">${esc(C.getting)}</p>
 ${G.map((g,i)=>`<details class="gopt"${i===0?' open':''}><summary><span class="gic">${svg(g.ic)}</span><span><b>${esc(g.m)}</b><small>${esc(g.f)}</small></span><span class="gt">${esc(g.t)}</span></summary>
  <div class="gbody"><p class="gp">מחיר משוער: ${esc(g.p)}</p><p class="pro"><b>יתרון</b>${esc(g.pro)}</p><p class="con"><b>חיסרון</b>${esc(g.con)}</p>
  <div class="gbook"><span>איפה מזמינים:</span>${g.b.map(k=>B[k]?`<a href="${esc(B[k][1])}" target="_blank" rel="noopener">${esc(B[k][0])}</a>`:'').join('')}</div></div></details>`).join('')}
 <small class="gnote">זמנים ומחירים משוערים. המחיר והלו"ז העדכניים באתר ההזמנה.</small></section>`;}

/* ---------- עונה ומזג אוויר ביעד ---------- */
function whenBox(d,C){
 const m=curMonth();const so=seasonOf(d);const S=(window.VP_SEASON||{})[d.id]||{m:''};const CL=(window.VP_CLIM||{})[d.id];
 const maxR=CL?Math.max(...CL.map(c=>c[2]),1):1;
 const chart=CL?`<div class="clim" aria-label="ממוצעים חודשיים">${CL.map((c,i)=>`<button class="cm g-${S.m[i]||'O'}${m===i+1?' on':''}" data-m="${i+1}" title="${MON[i]}: ${c[0]}° ביום, ${c[1]}° בלילה, ${c[3]} ימי גשם"><b>${c[0]}°</b><span class="rb" style="height:${Math.max(3,Math.round(c[2]/maxR*54))}px"></span><small>${MON[i].slice(0,3)}</small></button>`).join('')}</div>
 <p class="clegend"><i class="g-G"></i>עונה מצוינת <i class="g-O"></i>אפשרי <i class="g-B"></i>פחות מומלץ <span>· עמודה כחולה: כמות גשם · מספר: טמפרטורת יום ממוצעת</span></p>`:'';
 const c=CL&&m?CL[m-1]:null;
 return `<section class="when"><h3>מתי לבוא ומזג אוויר</h3>
 ${so?`<div class="sv g-${so.g}"><b>${MON[m-1]}: ${SVERD[so.g]}</b>${c?`<span>בערך ${c[0]}° ביום ו-${c[1]}° בלילה, כ-${c[3]} ימי גשם בחודש</span>`:''}${so.t?`<p>${esc(so.t)}</p>`:''}</div>`:`<p class="pickm">בחרו חודש, ונתאים את ההמלצות למזג האוויר:</p>`}
 ${chart}<p class="sline">${esc(C.season)}</p>
 <div class="wnow" id="wnow" data-id="${d.id}"></div>
 <small class="csrc">ממוצעים לפי נתוני ERA5 בשנים 2019-2024 (Open-Meteo, CC BY 4.0). תחזית: MET Norway, CC BY 4.0.</small></section>`;}
function bindWhen(d){document.querySelectorAll('#pdest .clim .cm').forEach(b=>b.onclick=()=>setMonth(+b.dataset.m));loadNow(d);}

/* ---------- מזג אוויר חי (MET Norway) ---------- */
const WXP={sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
 cloud:'<path d="M7 18.5h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18.5z"/>',
 part:'<path d="M9.5 4.5v1.4M4.3 9.6h1.4M5.8 5.9l1 1M13.2 5.9l-1 1"/><path d="M6.6 11a3.2 3.2 0 0 1 5.9-2.2"/><path d="M8.5 19.5h9a3.4 3.4 0 0 0 .3-6.8 4.6 4.6 0 0 0-8.9 1.1 2.9 2.9 0 0 0-.4 5.7z"/>',
 rain:'<path d="M7 14.5h10.5a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.2A3 3 0 0 0 7 14.5z"/><path d="M8.5 17.5l-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5"/>',
 storm:'<path d="M7 14.5h10.5a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.2A3 3 0 0 0 7 14.5z"/><path d="M12.8 14.5l-2.3 3.6h3l-2 3.6"/>',
 fog:'<path d="M4 9.5h16M6 13h12M4 16.5h16M8 20h8"/>',
 snow:'<path d="M7 13.5h10.5a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.2A3 3 0 0 0 7 13.5z"/><path d="M9 17v.1M12 19v.1M15 17v.1M10.5 21v.1M13.5 21v.1"/>'};
const WXI=s=>{s=s||'';const k=s.includes('thunder')?'storm':s.includes('snow')||s.includes('sleet')?'snow':s.includes('rain')?'rain':s.includes('fog')?'fog':s.includes('partlycloudy')||s.includes('fair')?'part':s.includes('cloudy')?'cloud':s.includes('clearsky')?'sun':'';
 return k?`<svg class="wxi wx-${k}" viewBox="0 0 24 24" aria-hidden="true">${WXP[k]}</svg>`:'·';};
const wxMem={};
async function wxGet(d){
 if(wxMem[d.id])return wxMem[d.id];
 try{const c=JSON.parse(localStorage.getItem('vp_wx_'+d.id)||'null');if(c&&c.exp>Date.now())return wxMem[d.id]=c.v;}catch(e){}
 const [lo,la]=d.ll;const r=await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${la.toFixed(3)}&lon=${lo.toFixed(3)}`);
 if(!r.ok)throw new Error('wx');const j=await r.json();const ts=j.properties.timeseries;
 const now=ts[0];const v={t:Math.round(now.data.instant.details.air_temperature),s:(now.data.next_1_hours||now.data.next_6_hours||{}).summary?.symbol_code,days:[]};
 const by={};for(const x of ts){const loc=new Date(new Date(x.time).getTime()+7*36e5);const k=loc.toISOString().slice(0,10);const h=loc.getUTCHours();const t=x.data.instant.details.air_temperature;
  const o=by[k]=by[k]||{mx:-99,mn:99,s:null,p:0};o.mx=Math.max(o.mx,t);o.mn=Math.min(o.mn,t);if(h>=11&&h<=14&&!o.s)o.s=(x.data.next_6_hours||x.data.next_1_hours||{}).summary?.symbol_code;o.p+=(x.data.next_1_hours?.details?.precipitation_amount||0);}
 v.days=Object.entries(by).slice(0,5).map(([k,o])=>({k,mx:Math.round(o.mx),mn:Math.round(o.mn),s:o.s}));
 const exp=Date.parse(r.headers.get('Expires')||'')||Date.now()+36e5;try{localStorage.setItem('vp_wx_'+d.id,JSON.stringify({exp,v}))}catch(e){}
 return wxMem[d.id]=v;}
const DN=['א\'','ב\'','ג\'','ד\'','ה\'','ו\'','ש\''];
async function loadNow(d){const el=document.getElementById('wnow');if(!el)return;
 try{const v=await wxGet(d);if(el.dataset.id!==d.id)return;
  el.innerHTML=`<div class="wcur"><span class="wi">${WXI(v.s)}</span><b>${v.t}°</b><small>עכשיו ב${esc(d.he)}</small></div><div class="wdays">${v.days.filter(x=>x.k>=new Date(Date.now()+7*36e5).toISOString().slice(0,10)).slice(0,5).map(x=>{const t0=new Date(Date.now()+7*36e5).toISOString().slice(0,10),t1=new Date(Date.now()+31*36e5).toISOString().slice(0,10);return `<div><small>${x.k===t0?'היום':x.k===t1?'מחר':'יום '+DN[new Date(x.k).getUTCDay()]}</small><span>${WXI(x.s)}</span><b>${x.mx}°</b><i>${x.mn}°</i></div>`;}).join('')}</div>`;}
 catch(e){el.innerHTML='';}}
let wxOn=false;
async function wxMap(){wxOn=!wxOn;$('#wxBtn').classList.toggle('on',wxOn);document.body.classList.toggle('wx-on',wxOn);
 if(!wxOn)return;for(const d of D){const el=pins[d.id];if(!el||el.querySelector('.wx'))continue;
  try{const v=await wxGet(d);const b=document.createElement('span');b.className='wx';b.textContent=WXI(v.s)+' '+v.t+'°';el.appendChild(b);}catch(e){}
  await new Promise(r=>setTimeout(r,120));}}

/* ---------- מדריך שייטים בהאלונג ---------- */
function cruiseBox(){const K=window.VP_CRUISE;if(!K)return '';
 const card=(o,cls,q)=>`<div class="ccard ${cls||''}${o.rec?' rec':''}"><b>${esc(o.n)}${o.rec?'<em>הכי נפוץ</em>':''}</b>${o.p?`<span class="cp">${esc(o.p)}</span>`:''}<p>${esc(o.t)}</p>${o.f?`<small>${esc(o.f)}</small>`:''}${q?`<a class="ckl" href="${esc(klookQ(q))}" target="_blank" rel="sponsored noopener">מחירים וזמינות ↗</a>`:''}</div>`;
 const QA=['Ha Long Bay cruise','Lan Ha Bay cruise','Bai Tu Long Bay cruise'],QL=['Ha Long Bay day cruise','Ha Long Bay 2 days 1 night cruise','Ha Long Bay 3 days 2 nights cruise',''],QT=['Ha Long Bay cruise','Ha Long Bay boutique cruise','Ha Long Bay luxury cruise'];
 return `<section class="cruise"><h3>מדריך השייטים</h3><p>${esc(K.intro)}</p>
 <div class="cgal">${K.img.map((m,i)=>`<figure><img src="${esc(m.u)}" alt="${esc(m.cap)}" data-ci="${i}" loading="lazy"><figcaption>${esc(m.cap)}</figcaption></figure>`).join('')}</div>
 <h4>לאן שטים</h4><div class="cgrid">${K.areas.map((o,i)=>card(o,'area',QA[i])).join('')}</div>
 <h4>כמה זמן</h4><div class="cgrid">${K.len.map((o,i)=>card(o,'',QL[i])).join('')}</div>
 <h4>איזו סירה</h4><div class="cgrid">${K.tiers.map((o,i)=>card(o,'tier',QT[i])).join('')}</div>
 <h4>איך נראה התא</h4><div class="cgrid">${(K.rooms||[]).map(o=>`<div class="ccard tier"><b>${esc(o.n)}</b><span class="cp">${esc(o.sz)}</span><p>${esc(o.t)}</p></div>`).join('')}</div>
 ${K.roomTips?`<ul class="tl">${K.roomTips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${K.day1?`<h4>יום על הסירה: שייט של לילה אחד</h4><p class="csub">לוח זמנים טיפוסי. כל סירה קצת שונה, אבל השלד כמעט זהה.</p>
 <div class="ctl"><b class="cday">יום ראשון</b>${K.day1.map(r=>`<div class="ctr"><time>${r[0]}</time><div><b>${esc(r[1])}</b><span>${esc(r[2])}</span></div></div>`).join('')}
 <b class="cday">בוקר שני</b>${K.day2.map(r=>`<div class="ctr"><time>${r[0]}</time><div><b>${esc(r[1])}</b><span>${esc(r[2])}</span></div></div>`).join('')}</div>
 <p class="tnote">${esc(K.twoNight)}</p>`:''}
 <h4>מה עושים בשייט</h4><ul class="cdo">${K.doing.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 ${K.onboard?`<h4>החיים על הסיפון</h4><dl class="conb">${K.onboard.map(o=>`<dt>${esc(o[0])}</dt><dd>${esc(o[1])}</dd>`).join('')}</dl>
 <h4>מה לקחת לסירה</h4><ul class="cdo">${K.pack.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 <h4>איך בוחרים נכון</h4><ul class="tl">${K.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <p class="cbook"><a class="hbtn sm" href="${esc(klookQ('Ha Long Bay cruise'))}" target="_blank" rel="sponsored noopener">להשוואת שייטים ומחירים (Klook) ↗</a></p>
 <small class="gnote">המחירים משוערים, לאדם בחדר זוגי, ומשתנים לפי עונה וסירה.</small></section>`;}
function bindCruise(){const K=window.VP_CRUISE;if(!K)return;const L=K.img.map(m=>({u:m.u,cap:m.cap,by:m.by,lic:m.lic,src:m.src}));
 document.querySelectorAll('#pdest .cgal img').forEach(im=>{im.style.cursor='zoom-in';kbd(im);im.onclick=()=>lightbox(L,+im.dataset.ci);});}
let zoneMk=[];
function showZones(){if(!map||!window.VP_CRUISE)return;const K=window.VP_CRUISE;
 const fc={type:'FeatureCollection',features:K.zones.map(z=>({type:'Feature',properties:{c:z.c},geometry:{type:'Polygon',coordinates:[[...z.p,z.p[0]]]}}))};
 try{if(map.getSource('zones'))map.getSource('zones').setData(fc);else{map.addSource('zones',{type:'geojson',data:fc});
  map.addLayer({id:'zones-f',type:'fill',source:'zones',paint:{'fill-color':['get','c'],'fill-opacity':.14}});
  map.addLayer({id:'zones-l',type:'line',source:'zones',paint:{'line-color':['get','c'],'line-width':2,'line-dasharray':[2,2],'line-opacity':.8}});}}catch(e){}
 const lab=(ll,t,c,cls)=>{const el=document.createElement('div');el.className=cls;el.style.setProperty('--zc',c);el.textContent=t;zoneMk.push(new maplibregl.Marker({element:el}).setLngLat(ll).addTo(map));};
 K.zones.forEach(z=>{const n=z.p.length;const ll=[z.p.reduce((a,p)=>a+p[0],0)/n,z.p.reduce((a,p)=>a+p[1],0)/n-.03];lab(ll,z.n,z.c,'zlab');});
 K.ports.forEach(p=>lab([p[0],p[1]],p[2],'#fff','plab'));}
function clearZones(){zoneMk.forEach(m=>m.remove());zoneMk=[];try{if(map&&map.getSource&&map.getSource('zones'))map.getSource('zones').setData({type:'FeatureCollection',features:[]});}catch(e){}}

/* ---------- קניות ועיסויים ---------- */
const SOUVD=[['hoian'],['hue','hoian','hanoi'],['hanoi','hcmc'],['hanoi'],['dalat','hcmc','hanoi'],['sapa','hagiang'],['phuquoc'],['hcmc','hanoi']];
const souvCard=(o,i)=>`<figure class="souv"><img src="${esc(o.img.u)}" alt="${esc(o.n)}" data-si="${i}" loading="lazy"><figcaption><b>${esc(o.n)}</b><span>${esc(o.t)}</span><small>צילום: ${esc(o.img.by)} · <a href="${esc(o.img.src)}" target="_blank" rel="noopener">${esc(o.img.lic)}</a></small></figcaption></figure>`;
function shopBox(d){const S=(window.VP_SHOP||{})[d.id];const SP=(window.VP_SPA||{})[d.id];const SV_=(window.VP_SOUV||[]).map((o,i)=>[o,i]).filter(([o,i])=>(SOUVD[i]||[]).includes(d.id));
 if(!S&&!SP)return '';
 return `<section class="shop"><h3>קניות ומזכרות</h3>${S?`<p>${esc(S)}</p>`:''}
 ${SV_.length?`<div class="souvs">${SV_.map(([o,i])=>souvCard(o,i)).join('')}</div>`:''}
 ${SP?`<h3>עיסוי טוב</h3><p class="fnote">מקומות שמופיעים בכמה רשימות המלצה של אתרים וייטנאמיים, ולא רק באתרים לתיירים.</p><ul class="food">${SP.map(r=>`<li><a href="${esc(gmaps(r[0]+' '+r[1].replace(/,.*$/,'').replace(/\(.*\)/,'')+' '+d.en))}" target="_blank" rel="noopener"><b>${esc(r[0])}</b><span>${esc(r[2])}</span><small class="addr">${esc(r[1])}</small></a><i class="pr p${r[3]}">${PR[r[3]]}</i></li>`).join('')}</ul><p class="fnote">מקורות: ${(window.VP_SPA_SRC||[]).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}</p><p class="fnote">${esc(window.VP_SPA_TIPS||'')}</p>`:''}</section>`;}
document.addEventListener('click',e=>{const im=e.target.closest('.dimg');if(!im)return;lightbox([{u:im.dataset.u,cap:im.dataset.lic==='הדמיית AI'?'מנת הדגל (הדמיית AI, לא מהמסעדה)':'המנה (צילום להמחשה, לא מהמסעדה)',by:im.dataset.by,lic:im.dataset.lic,src:im.dataset.src}],0);});
function bindSouv(){const L=(window.VP_SOUV||[]).map(o=>({u:o.img.u,cap:o.n,by:o.img.by,lic:o.img.lic,src:o.img.src}));
 document.querySelectorAll('.souv img').forEach(im=>{im.style.cursor='zoom-in';kbd(im);im.onclick=()=>lightbox(L,+im.dataset.si);});}

function ddeep(d){const G=(window.VP_DDEEP||{})[d.id];if(!G)return '';const H=(window.VP_HIST||{})[d.id];
 return `<section class="dguide"><p class="dover">${esc(G.over)}</p>
 ${H?`<details><summary>רקע היסטורי</summary><p>${esc(H.h)}</p>${H.f?`<ul class="dots facts2">${H.f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${H.src?`<p class="hsrc">מקורות: ${H.src.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}</p>`:''}</details>`:''}
 <details open><summary>איפה לישון</summary><p>${esc(G.stay)}</p></details>
 <details><summary>איך מתניידים בתוך ${esc(d.he)}</summary><p>${esc(G.around)}</p></details>
 ${G.plan?`<details open><summary>תוכנית לפי ימים</summary><ol class="dplan">${G.plan.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>`:''}
 ${G.tips?`<details><summary>טיפים חשובים</summary><ul class="dots">${G.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}</section>`;}
// ===== דף יעד: 4 החלטות בסדר קבוע, וכל השאר ב"עוד על היעד" =====
/* האוכל נפתח ביעד אחרי שממיינים בו את "מה עושים": פחות עומס על העין ועל המפה, והמסלול והמלונות נסגרים קודם. נעילה רכה - אפשר להציץ */
const PEEK=new Set(),LKP={};const LKIC='<svg class="lvi" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
const foodLover=()=>!!(prof&&!prof.skipped&&prof.top==='food');
function lkBan(d,st){return `<div class="lkban"><span class="lkic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg></span><div><b>${st.need===1?'עוד החלטה אחת':`עוד ${st.need} החלטות`} ב"מה עושים", ואז זה נפתח</b><small>ככה המסלול והמלון נסגרים קודם, וההמלצות על אוכל מתאימות למה שבחרתם.</small><div class="lkact"><button type="button" class="ghost sm" data-lgo="do">למיון מה עושים</button><button type="button" class="linkbtn" data-peek="${d.id}">להציץ בכל זאת</button></div></div></div>`;}
function unlHTML(d,st){const noH=!st.stay||st.stay==='later';return `<div class="unl">${LINO('celebrate','lunl')}<div><b>נפתח: מה טועמים ואיפה אוכלים ב${esc(d.he)}</b>${noH&&(window.VP_HOTELS||{})[d.id]?`<small>רגע לפני האוכל, כדאי לבחור מלון: המיקום שלו תלוי במה שבחרתם.</small><button type="button" class="ghost sm" data-lgo="stay">לבחירת מלון</button>`:'<small>מסעדות שמגישות מנות שסימנתם עולות לראש הרשימה.</small>'}</div></div>`;}
function lockSync(d,quiet){if(!d)return;const st=decState(d);const was=LKP[d.id];
 [['taste',st.lkT],['eat',st.lkE]].forEach(([k,on])=>{const sec=document.getElementById('sec-'+k);if(!sec)return;sec.classList.toggle('dlock',on);const b=sec.querySelector(':scope>.lkban');
  if(on&&!b)sec.insertAdjacentHTML('afterbegin',lkBan(d,st));else if(on&&b)b.outerHTML=lkBan(d,st);else if(!on&&b)b.remove();});
 if(was&&!st.lkE&&!PEEK.has(d.id)&&!quiet){const t=document.getElementById('sec-taste')||document.getElementById('sec-eat');if(t&&!t.querySelector('.unl')){t.insertAdjacentHTML('afterbegin',unlHTML(d,st));snd('done');try{haptic('ok')}catch(x){}}}
 LKP[d.id]=st.lkE;if(typeof showCity==='function'&&curView==='dest'&&curDest&&curDest.id===d.id)try{showCity(d);}catch(x){}}
document.addEventListener('click',e=>{const pk=e.target.closest('[data-peek]');if(pk){e.preventDefault();PEEK.add(pk.dataset.peek);const d=byId(pk.dataset.peek);lockSync(d,1);if(typeof decBarUpd==='function')decBarUpd();return;}
 const lg=e.target.closest('[data-lgo]');if(lg){e.preventDefault();decGo(lg.dataset.lgo);return;}
 const fg=e.target.closest('[data-fgo]');if(fg){e.preventDefault();const d=curDest;if(d&&decState(d).lkE){PEEK.add(d.id);lockSync(d,1);}const li=[...document.querySelectorAll('.fcard[data-fn]')].find(l=>l.dataset.fn===fg.dataset.fgo);if(li){li.scrollIntoView({behavior:'smooth',block:'center'});li.classList.remove('fflash');void li.offsetWidth;li.classList.add('fflash');}}});
function decState(d){const id=d.id,A=ATT(d);
 const must=(SV[id]||[]).length,maybe=(MB[id]||[]).length,no=(NO[id]||[]).length,left=Math.max(0,A.length-must-maybe-no);const decd=must+maybe+no,needN=Math.min(2,A.length),doOk=(decd>=needN&&(must+maybe>0||!left))||!A.length,need=Math.max(1,needN-decd);
 const hs=HSEL[id]||{},hasH=!!(window.VP_HOTELS||{})[id];const stay=PS.booked[id]?'booked':hs.h?'chosen':hs.later?'later':'';
 const DS=dishList(d);const tN=DS.filter(x=>TASTE[x.id]!=null).length;
 const E=Object.values(EAT[id]||{}),eM=E.filter(v=>(v.lv||'must')==='must').length,eB=E.length-eM;
 const inR=R.stops.some(z=>z.id===id),lkE=inR&&!doOk&&!PEEK.has(id),lkT=lkE&&!foodLover(),LKS=need===1?'נפתח אחרי החלטה על עוד מקום אחד':`נפתח אחרי החלטה על עוד ${need} מקומות`;
 const S=[
  {k:'do',t:'מה עושים',ok:doOk,pend:doOk?left:0,sum:!doOk?(need===1?'עוד החלטה אחת וזה סגור':`עוד ${need} החלטות וזה סגור`):must+maybe?`${must} חובה${maybe?` · ${maybe} אם יהיה זמן`:''}${left?` · ${left} ממתינים`:''}`:'הכל "לא מעניין"'},
  {k:'stay',t:'איפה ישנים',ok:!!stay||!hasH,wait:stay==='later',sum:stay==='booked'?'הוזמן ✓':stay==='chosen'?hs.h:stay==='later'?'אחליט אחר כך':'לבחור מלון'},
  {k:'taste',t:'מה טועמים',opt:1,lock:lkT,ok:!lkT&&(tN>0||!DS.length),sum:lkT?LKS:tN?(tN===1?'מנה אחת ברשימה':`${tN} מנות ברשימה`):!DS.length?(DIET()==='cert'?'אוכל כשר בלבד':'אין מנות שמתאימות'):'אפשר לבחור בהמשך'},
  {k:'eat',t:'איפה אוכלים',opt:1,lock:lkE,ok:!lkE&&(E.length>0||DIET()==='cert'),sum:lkE?LKS:E.length?`${eM} אסור לפספס${eB?` · ${eB} אם יהיה זמן`:''}`:DIET()==='cert'?'כשר: '+KL[kosLv(d)][0]:(autoEat(d)[0]?'יש המלצה שלנו':'אפשר לבחור בהמשך')}];
 const C=S.filter(x=>!x.opt);return {lkE,lkT,need,doOk,S,C,done:C.filter(x=>x.ok).length,core:C.length,left,must,maybe,no,stay,hs};}
// עד שבוחרים איפה אוכלים: המלצה אוטומטית אחת-שתיים לפי ההתאמה והתזונה
function autoEat(d){if(DIET()==='cert')return [];const F=foodRows(d);const all=['loc','bib','fam','green','star'].flatMap(g=>F[g]||[]);
 return [...all.filter(r=>r.fit>0),...all.filter(r=>!(r.fit>0))].slice(0,2).map(r=>[r[0],String(r[1]||'').split(' · ')[0]]);}
/* ---------- לילות ביעד, בתוך שלב ההחלטות ----------
   + / − ליד "מה עושים". סך הלילות נשאר כמו בטיסה: מוסיפים כאן, ומורידים אוטומטית מהיעד שהכי נכון לקצר בו,
   ומסבירים במקום מאיפה ולמה. מורידים כאן, והלילה נשמר בצד ואפשר לתת אותו ליעד אחר בלחיצה. */
function needN(d){const m=(SV[d.id]||[]).length,b=(MB[d.id]||[]).length;if(!m&&!b)return null;return Math.max(d.days[0],Math.min(d.days[2]+1,Math.ceil((m+b*.5)/2.5)));}
function minN(s){return (lateLand()&&R.stops[0]===s&&s.id===R.land)?2:1;}
const nPool=()=>Math.floor(R.days-total(R.stops)+.001);
const nWant=s=>{const d=byId(s.id),nd=needN(d);return (nd!=null?nd:d.days[1])-s.n;}; // חיובי = חסר שם
function donorFor(tid){const V=id=>value(byId(id),R.stops.filter(x=>x.id!==id).map(x=>x.id));
 const C=R.stops.filter(o=>o.id!==tid&&!PS.booked[o.id]&&o.n>minN(o));if(!C.length)return null;
 C.sort((a,b)=>nWant(a)-nWant(b)||V(a.id)/a.n-V(b.id)/b.n);
 const o=C[0],d=byId(o.id),nd=needN(d),x=-nWant(o);
 const why=x>0?(nd!=null?`לפי מה שסימנתם שם, ${nd===1?'לילה אחד מספיק':nd+' לילות מספיקים'}`:`זה יותר ממה שבדרך כלל צריך שם`):`שם הקיצור פוגע הכי מעט במה שחשוב לכם`;
 return {s:o,d,why};}
let NMSG=null;
function nightsAdj(id,delta){const s=R.stops.find(x=>x.id===id);if(!s)return;const d=byId(id);NMSG=null;
 if(PS.booked[id]){NMSG={id,t:`המלון ב${d.he} כבר הוזמן ל-${s.n} לילות. כדי לשנות, מבטלים קודם את הסימון "כבר הזמנו".`};return;}
 if(delta<0){if(s.n<=minN(s)){NMSG={id,t:minN(s)>1?'הנחיתה מאוחרת, אז בעיר הראשונה נשארים לפחות 2 לילות.':'לפחות לילה אחד בכל יעד. כדי לוותר עליו, מסירים אותו מהמסלול.'};return;}
  s.n--;s.lock=true;NMSG={id,t:'הלילה התפנה ונשמר בצד. אפשר לתת אותו ליעד אחר:'};}
 else{if(s.n>=9){NMSG={id,t:'זה כבר הרבה לילות ביעד אחד.'};return;}
  if(nPool()>=1){s.n++;s.lock=true;NMSG={id,t:'השתמשנו בלילה הפנוי שהיה לכם.'};}
  else{const dn=donorFor(id);if(!dn){NMSG={id,t:'כל שאר היעדים כבר במינימום, אז אין מאיפה לקחת לילה.',ext:1};return;}
   dn.s.n--;dn.s.lock=true;s.n++;s.lock=true;NMSG={id,t:`לקחנו לילה מ${dn.d.he} (נשארו שם ${dn.s.n}): ${dn.why}.`,undo:dn.s.id};}}
 R.stops.forEach(x=>{if(!PS.booked[x.id])delete HD[x.id];});try{localStorage.setItem('vp_hd',JSON.stringify(HD))}catch(e){}
 saveR();}
function nightsCtl(d,solo){const s=R.stops.find(x=>x.id===d.id);if(!s)return '';const nd=needN(d);const bk=!!PS.booked[d.id];
 const rec=d.days[0]===d.days[2]?`${d.days[0]}`:`${d.days[0]}-${d.days[2]}`;
 const hint=bk?`המלון הוזמן ל-${s.n} לילות`:nd==null?`מומלץ ${rec} לילות. אחרי שתסמנו מה עושים, נגיד לכם כמה צריך`:nd>s.n?`לפי מה שסימנתם, כדאי ${nd} לילות`:nd<s.n?`לפי מה שסימנתם, ${nd===1?'לילה אחד מספיק':nd+' לילות מספיקים'}`:'✓ בדיוק לפי מה שסימנתם';
 const m=NMSG&&NMSG.id===d.id&&Date.now()-(NMSG.at||0)<120000?NMSG:null;const pool=nPool();const fixed=!!(prof&&prof.d1&&prof.d2set);
 const rcp=pool>=1?R.stops.filter(x=>x.id!==d.id&&!PS.booked[x.id]&&x.n<9).sort((a,b)=>nWant(b)-nWant(a)).slice(0,3):[];
 const poolBox=pool>=1&&(m&&m.t.startsWith('הלילה התפנה')||(!m&&solo))?`<div class="npool"><b>${pool===1?'יש לילה פנוי':`יש ${pool} לילות פנויים`}</b><div class="nbtns">${rcp.map(x=>`<button type="button" class="balb" data-nadd="${x.id}">+1 לילה ב${esc(byId(x.id).he)}${nWant(x)>0?'<small>חסר שם</small>':''}</button>`).join('')}${fixed?'':`<button type="button" class="balb ext" data-nshr="${pool}">${pool===1?'לקצר את הטיול ביום':'לקצר את הטיול ב-'+pool+' ימים'}</button>`}</div></div>`:'';
 const ext=m&&m.ext&&!fixed?`<button type="button" class="balb ext" data-next1="${d.id}">להאריך את הטיול ביום, בשביל ${esc(d.he)}</button>`:'';
 return `<div class="nctl" data-nid="${d.id}"><div class="nrow"><span class="nlab">${svg('moon')}לילות ב${esc(d.he)}</span><div class="pctl"><button type="button" data-nadj="-1" data-nid="${d.id}" aria-label="פחות לילה ב${esc(d.he)}"${bk?' disabled':''}>−</button><span aria-live="polite">${s.n}</span><button type="button" data-nadj="1" data-nid="${d.id}" aria-label="עוד לילה ב${esc(d.he)}"${bk?' disabled':''}>+</button></div></div><small class="nhint${!bk&&nd!=null&&nd!==s.n?' warn':''}">${hint}</small>${m?`<p class="nmsg" role="status">${esc(m.t)}${m.undo?` <button type="button" class="linkbtn" data-nundo="${m.undo}" data-nid="${d.id}">ביטול</button>`:''}</p>`:''}${ext}${poolBox}</div>`;}
// אחרי שינוי לילות: הבקר של אותו יעד נשאר בדיוק באותו מקום במסך, כדי שהמשוב יופיע איפה שמסתכלים
const scrollerOf=el=>{for(let n=el&&el.parentElement;n&&n!==document.body;n=n.parentElement){const o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight)return n;}return document.scrollingElement;};
function nightsRefresh(id){const P=$('#panel');const y=P?P.scrollTop:0;updPill();const a0=id&&document.querySelector(`.nctl[data-nid="${id}"]`);const sc=a0&&scrollerOf(a0);const t0=a0?a0.getBoundingClientRect().top:0;const sy=sc?sc.scrollTop:0;
 if(curView==='dest'&&curDest)showDest(curDest,false);else if(curView==='plan3')showPlan(3,true);else if(curView==='plan2')showRoute();
 if(P)P.scrollTop=y;if(a0){const a1=document.querySelector(`.nctl[data-nid="${id}"]`);if(a1){const sc1=scrollerOf(a1);if(sc1===sc)sc1.scrollTop=sy;sc1.scrollTop+=a1.getBoundingClientRect().top-t0;const m=a1.querySelector('.nmsg');if(m){m.classList.remove('flash');void m.offsetWidth;m.classList.add('flash');}}}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-nadj],[data-nundo],[data-nadd],[data-nshr],[data-next1]');if(!a)return;
 if(a.dataset.nadj){nightsAdj(a.dataset.nid,+a.dataset.nadj);}
 else if(a.dataset.nundo){const t=R.stops.find(x=>x.id===a.dataset.nid),f=R.stops.find(x=>x.id===a.dataset.nundo);if(t&&f){t.n--;f.n++;saveR();}NMSG={id:a.dataset.nid,t:'בוטל. הלילות חזרו כמו קודם.'};}
 else if(a.dataset.nadd){const t=R.stops.find(x=>x.id===a.dataset.nadd);const from=NMSG&&NMSG.id;if(t&&nPool()>=1){t.n++;t.lock=true;saveR();}NMSG={id:from||a.dataset.nadd,t:`הלילה עבר ל${byId(a.dataset.nadd).he}.`};}
 else if(a.dataset.nshr){R.days=Math.max(4,R.days-(+a.dataset.nshr));if(prof&&prof.d1&&!prof.d2set)prof.d2=addD(prof.d1,R.days);saveR();save();NMSG=null;toastMsg('הטיול קוצר. התאריכים והמלונות עודכנו.');}
 else if(a.dataset.next1){const t=R.stops.find(x=>x.id===a.dataset.next1);R.days=Math.min(35,R.days+1);if(prof&&prof.d1&&!prof.d2set)prof.d2=addD(prof.d1,R.days);if(t){t.n++;t.lock=true;}saveR();save();NMSG={id:a.dataset.next1,t:'הטיול הוארך ביום, והלילה נוסף כאן.'};}
 if(NMSG)NMSG.at=Date.now();nightsRefresh(a.dataset.nid||(NMSG&&NMSG.id)||a.dataset.nadd||a.dataset.next1);});
function decBar(d){const st=decState(d);
 return `<nav class="dbar" id="dbar" aria-label="ההחלטות שלכם ב${esc(d.he)}"><div class="dbh">${RET?`<button type="button" class="dbret" data-step="${RET}" aria-label="${RET===6?'חזרה להטיול שלי':'חזרה לתכנון'}">→ ${RET===6?'הטיול שלי':'לתכנון'}</button>`:''}<b>ההחלטות שלכם ב${esc(d.he)}</b>${R.stops.some(x=>x.id===d.id)?`<span class="dbp"><i style="width:${st.done/st.core*100}%"></i></span><small>${st.done}/${st.core}</small>`:`<span class="dbsp"></span><button type="button" class="dbadd" data-addroute="${d.id}">+ הוספה למסלול</button>`}</div>
 <div class="dbs">${st.S.map((x,k)=>`<button type="button" class="dbi${x.opt?' opt':''}${x.ok?' ok':''}${x.wait?' wait':''}${x.lock?' lock':''}" data-dgo="${x.k}"><i aria-hidden="true">${x.ok?'✓':x.lock?LKIC:x.wait?IC_HG:x.opt?'+':k+1}</i><b>${x.t}${x.opt?'<span class="sr"> (רשות)</span>':''}${x.pend?`<em class="pendb">${x.pend}</em>`:''}</b><small>${esc(x.sum)}</small></button>`).join('')}</div><p class="dbopt">1-2 בונים את המסלול. אוכל וטעימות הם רשות, אפשר גם בהמשך.</p></nav>`;}
function attLi(d,x){const im=photos(d).find(e=>e.a===x.i);const lv=lvOf(d.id,x.i);
 const wn=SP().walk&&x.lv>=2?'<small class="wnote">דורש הליכה או מדרגות</small>':'';
 return `<li data-i="${x.i}" style="counter-set:t ${x.i+1}" class="${im?'wimg':''}${x.ss&&x.ss.off?' off':''}${x.boat?' sub':''}${lv?' lv-'+lv:''}"><b role="button" tabindex="0" aria-label="${esc(x.n)}: פרטים ומיקום במפה">${esc(x.n)}<u aria-hidden="true">⌄</u></b>${viLine(x.vi)}<span>${esc(x.t)}</span>${wn}${meta(x,1)}<div class="lrow">${saveBtn(d.id,x.i)}</div>${more(x,im)}${im?`<button class="tthumb" data-g="${esc(im.u)}" aria-label="הגדלת התמונה: ${esc(x.n)}${im.ai?', הדמיית AI':''}"><img src="${esc(im.s)}" alt="" loading="lazy">${im.ai?'<i class="aib" aria-hidden="true">AI</i>':''}</button>`:''}</li>`;}
function attSec(d){const A=ATT(d),C=(window.VP_CONTENT||{})[d.id]||{};const st=decState(d);const vis=A.filter(x=>!isNo(d.id,x.i)),no=A.filter(x=>isNo(d.id,x.i));
 const kids=C.kids&&prof&&prof.who==='family'?`<p class="kids"><b>עם ילדים:</b> ${esc(C.kids)}</p>`:'';
 return `<div class="dsh"><h3><span class="dnum">1</span>מה עושים <small class="gcount">${A.length}</small></h3></div>${tourCar(d)}${st.left+qsFree(d)?`<button type="button" class="qsbig" data-qs="att"><span class="qsi">${svg('bolt')}</span><span><b>מיון מהיר</b><small>${qsCnt(st.left,qsFree(d))}, אחד-אחד עם תמונה. ${st.doOk?'כבר סגור, ואפשר להמשיך':'שתי החלטות וזה סגור'}</small></span><i aria-hidden="true">←</i></button>`:''}
 ${nightsCtl(d,1)}<p class="dhint">${st.left?`מסמנים כל מקום: <b>★ חובה</b>, <b>${IC_HG} אם יהיה זמן</b> או <b>✕ לא מעניין</b>. נשארו <b>${st.left}</b> למיון.`:'<b>✓ הכל ממוין.</b> אפשר לשנות כל סימון בכל רגע.'} המספרים תואמים למפה.</p>
 <ol class="todo">${vis.map(x=>attLi(d,x)).join('')}</ol>
 ${no.length?`<details class="nolist"><summary>לא מעניין (${no.length})</summary><ul>${no.map(x=>`<li><span>${esc(x.n)}</span><button type="button" class="savebtn lv-no on restore" data-sd="${d.id}" data-si="${x.i}" data-lv="no">להחזיר לרשימה</button></li>`).join('')}</ul></details>`:''}
 ${kids}${d.id==='halong'?cruiseBox():''}`;}
function dwHTML(d,x){const P=dishPlaces(d,x).slice(0,3);const on=TASTE[x.id]!=null;
 if(!P.length)return on?`<small>אין לנו מסעדה מומלצת עם המנה הזו ב${esc(d.he)}. בדוכנים מבקשים "${esc(x.vi)}".</small>`:'';
 return on?`<b>איפה לאכול את זה ב${esc(d.he)}:</b> ${P.map(r=>`<button type="button" class="dwgo" data-fgo="${esc(r[0])}">${esc(r[0].replace(/\(.*\)/,'').trim())}</button>`).join('')}`
  :`<small>${P.length===1?'מקום אחד מהרשימה שלנו מגיש את זה':`${P.length} מקומות מהרשימה שלנו מגישים את זה`}</small>`;}
function tasteSec(d){const D=DIET();if(D==='cert')return '';const dish=D?null:(window.VP_DISH||{})[d.id];const LD=dishList(d);if(!dish&&!LD.length)return '';
 return `<div class="dsh"><h3><span class="dnum opt">+</span>מה טועמים</h3></div><p class="dhint">לוחצים <b>♡ חייב לטעום</b> על מה שמסקרן, וזה נכנס לרשימת הטעימות בטיול שלכם.${D==='veg'?' <b>מוצגות רק מנות שיש להן גרסה צמחונית.</b> מבקשים "chay".':D==='nopork'?' <b>בלי מנות של חזיר ופירות ים.</b>':''}</p>
 ${dish?`<p class="dishl"><b>המנות של ${esc(d.he)}:</b> ${esc(dish)}</p>`:''}${LD.length?`<div class="dishes">${LD.map(x=>dishCard(x,d)).join('')}</div>`:''}`;}
function body(d){
 const C=(window.VP_CONTENT||{})[d.id];if(!C)return '';
 const kpref=kosInt();
 const kskip=kosOff();
 const k=C.kosher||{level:'none',note:''};
 const kbox=`<section class="kbox lv-${k.level}${kpref?' pref':''}"><div class="khead"><b>כשרות</b><span class="klv">${KL[k.level][0]}</span></div>
  ${k.name?`<p class="kname">${esc(k.name)}</p><p class="kaddr">${esc(k.addr)}</p><div class="nav"><a href="${esc(gmaps(k.q||k.addr))}" class="nv" target="_blank" rel="noopener" title="פתיחה בגוגל מפות" aria-label="גוגל מפות">${svg('pin')}<span>מפות</span></a><a href="${esc(waze(k.q||k.addr))}" class="nv" target="_blank" rel="noopener" title="ניווט ב-Waze" aria-label="Waze">${svg('nav')}<span>Waze</span></a></div>`:''}
  <p>${esc(k.note)}</p>${k.src?`<a href="${esc(k.src[1])}" target="_blank" rel="noopener">${esc(k.src[0])} ↗</a>`:''}
  <small>נבדק ב${esc(window.VP_CHECKED||'')}. כדאי לאמת מול הבית לפני ההגעה.</small></section>`;
 const src=[...(C.sources||[])];const eat=food(d)+nightCafe(d);
 return `${decBar(d)}
 <section class="dsec" id="sec-do">${attSec(d)}</section>
 <section class="dsec" id="sec-stay">${hotels(d)}</section>
 <div class="enrich"><b>להעשיר את המסלול</b><small>לא חובה. אפשר עכשיו, בהמשך או בזמן הטיול. עד שתבחרו, נמליץ בעצמנו איפה לאכול בכל יעד.</small></div>
 ${(()=>{const st=decState(d);LKP[d.id]=st.lkE;return `<section class="dsec${st.lkT?' dlock':''}" id="sec-taste">${st.lkT&&tasteSec(d)?lkBan(d,st):''}${tasteSec(d)}</section>`;})()}
 <section class="dsec${decState(d).lkE?' dlock':''}" id="sec-eat">${decState(d).lkE?lkBan(d,decState(d)):''}<div class="dsh"><h3><span class="dnum opt">+</span>איפה אוכלים ושותים</h3></div><p class="dhint">${DIET()==='cert'?'האוכל הכשר ביעד מופיע כאן למטה. בתי קפה ומקומות לערב אפשר לשמור כרגיל: <b>★ אסור לפספס</b> או <b>'+IC_HG+' אם יהיה זמן</b>.':'שומרים מסעדות, בתי קפה ומקומות לערב: <b>★ אסור לפספס</b> או <b>'+IC_HG+' אם יהיה זמן</b>.'}${DIET()!=='cert'&&Object.values(foodRows(d)).flat().length>3?` <button type="button" class="qsbtn in" data-qs="eat">${svg('bolt')} מיון מהיר למסעדות</button>`:''}</p>${kpref?kbox:''}<span id="sec-food" class="anc"></span><div id="eatlist">${eat||'<p class="goempty">עוד אין לנו המלצות אוכל ליעד הזה.</p>'}</div></section>
 ${(()=>{const ri=R.stops.findIndex(s=>s.id===d.id);if(ri<0||R.stops.length<2)return '';const pv=ri>0&&byId(R.stops[ri-1].id),nx=ri<R.stops.length-1&&byId(R.stops[ri+1].id);
  return `<nav class="dnext" aria-label="יעדים במסלול">${pv?`<button type="button" class="ghost" data-dstep="${pv.id}">→ ${esc(pv.he)}</button>`:'<span></span>'}<small>${ri+1} מתוך ${R.stops.length}</small>${nx?`<button type="button" class="ghost" data-dstep="${nx.id}">${esc(nx.he)} ←</button>`:'<span></span>'}</nav>`;})()}
 <details class="dmore" id="sec-more"><summary><b>עוד על ${esc(d.he)}</b><small>התאמה אליכם, מתי לבוא, איך מגיעים${kpref||kskip?'':', כשרות'}, קניות ותמונות</small></summary>
 ${matchBox(d)}${ddeep(d)}${whenBox(d,C)}<span id="sec-go" class="anc"></span>${getto(d,C)}${kpref||kskip?'':kbox}${shopBox(d)}
 <h3>תמונות <small class="gcount">${photos(d).length}</small></h3><div class="gal">${photos(d).slice(1).map(e=>`<figure><img src="${esc(e.s)}" data-g="${esc(e.u)}" alt="${esc(e.cap)}" loading="lazy"><figcaption><b>${esc(e.cap)}</b> · ${CRD(e)}</figcaption></figure>`).join('')}</div><button class="crlink" data-cr="${d.id}">קרדיטים ורישיונות לתמונות</button>
 ${src.length?`<p class="srcs">מקורות: ${src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}</details>`;
}
// גלילה לשלב ביעד, מתחת לפס ההחלטות הדביק
function decGo(k){const t=document.getElementById('sec-'+k);const P=$('#panel');if(!t||!P)return;if(innerWidth<980)sheetMini(false);const bar=$('#dbar');const off=(bar?bar.offsetHeight:0)+8;
 const y=t.getBoundingClientRect().top-P.getBoundingClientRect().top+P.scrollTop-off;P.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 setTimeout(()=>{const h=t.querySelector('h3');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}},450);}
document.addEventListener('click',e=>{const s=e.target.closest('[data-dstep]');if(s){e.preventDefault();const r=RET;showDest(byId(s.dataset.dstep));RET=r;const b=$('#dbar');if(b&&r)b.outerHTML=decBar(curDest);$('#panel').scrollTop=0;return;}const b=e.target.closest('[data-dgo]');if(b){e.preventDefault();decGo(b.dataset.dgo);}});
// אחרי כל סימון: מעדכנים את פס ההחלטות, ואם צריך גם את רשימת האטרקציות
/* ---------- מיון מהיר: כרטיס אחד בכל פעם, שלושה כפתורים גדולים ---------- */
function qsItems(d,kind){
 if(kind==='att')return ATT(d).filter(x=>!lvOf(d.id,x.i)).sort((a,b)=>isLater(d.id,a.i)-isLater(d.id,b.i)).map(x=>{const im=photos(d).find(e=>e.a===x.i);
  return {t:x.n,vi:x.vi,sub:`מקום ${x.i+1} במפה`,txt:x.t,more:x.mo||'',meta:meta(x),bn:attCTA(x,d),img:im?(im.m||im.s):'',L:['חובה','אם יהיה זמן','לא מעניין'],
   later:()=>setLater(d.id,x.i,1),set:lv=>{setLater(d.id,x.i,0);setLevel(d.id,x.i,lv);depSave(d.id,x.i);},undo:()=>setLevel(d.id,x.i,'')};})
  .concat(freeTours(d).filter(t=>!tlvOf(d.id,t.k)).map(t=>{const im=tourImg(d,t);return {t:t.t,vi:'',sub:'בתשלום, עם הזמנה',txt:t.s,more:'',meta:tourMeta(t),bn:bookNow(t,null),img:im?(im.m||im.s):'',L:['חובה','אם יהיה זמן','לא מעניין'],set:lv=>setTlv(d.id,t.k,lv),undo:()=>setTlv(d.id,t.k,'')};}));
 const F=foodRows(d),X=window.VP_FOODX||{},G={star:'כוכב מישלן',green:'כוכב ירוק',bib:'ביב גורמן',fam:'מוסד מפורסם',loc:'המלצת המקומיים'};
 const out=[];Object.keys(G).forEach(g=>(F[g]||[]).forEach(r=>{if(eatLv(d.id,r[0]))return;const x=X[r[0]];const im=window.VP_DISHOF?window.VP_DISHOF(r[0]+' '+r[1]+' '+(x?x.d:'')):null;
  const rt=c=>{try{return FX.r[c]}catch(e){return {ILS:3.6,VND:26300}[c]}},sh=v=>Math.max(5,Math.round(v/rt('VND')*rt('ILS')/5)*5);
  out.push({t:r[0],vi:'',sub:G[g],txt:x?x.d:String(r[1]).split(' · ')[0],more:x&&x.n?x.n:'',meta:x?`<div class="meta"><i class="cost">${x.p[1]?`₪${sh(x.p[0])}-${sh(x.p[1])}`:`החל מ-₪${sh(x.p[0])}`} לאדם</i><i>${['בלי הזמנה','מומלץ להזמין','חובה להזמין מראש'][x.b]}</i>${x.f?`<i>${esc(x.f)}</i>`:''}</div>`:'',img:im?im.s:'',L:['אסור לפספס','אם יהיה זמן','לא בשבילנו'],
   set:lv=>{if(lv!=='no')setEat(d.id,r[0],r[1],lv);},undo:()=>{if(eatLv(d.id,r[0]))setEat(d.id,r[0],'',eatLv(d.id,r[0]));}});}));
 return out;}
function quickSort(d,kind){const items=qsItems(d,kind);if(!items.length){toastMsg('הכל כבר ממוין כאן.');return;}
 let k=0;const hist=[],cnt={must:0,maybe:0,no:0};const back=document.activeElement;
 const M=document.createElement('div');M.className='qsm';M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label',`מיון מהיר: ${kind==='att'?'מה עושים':'איפה אוכלים'} ב${d.he}`);document.body.appendChild(M);document.body.classList.add('qs-open');
 const close=()=>{M.remove();document.body.classList.remove('qs-open');removeEventListener('keydown',kd);decRefresh(d.id,true);if(kind!=='att'){const s=document.getElementById('sec-eat');if(s)s.querySelectorAll('[data-eatd]').forEach(x=>{const on=eatLv(x.dataset.eatd,x.dataset.eatn)===(x.dataset.elv||'must');x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});}
  if(back&&back.isConnected)back.focus();};
 const act=lv=>{const x=items[k];x.set(lv);hist.push(lv);cnt[lv]++;const c=M.querySelector('.qsk');
  if(c&&!matchMedia('(prefers-reduced-motion: reduce)').matches){c.classList.add('out-'+lv);setTimeout(()=>{k++;draw();},230);}else{k++;draw();}};
 const draw=()=>{
  if(k>=items.length){const nx=kind==='att'?'stay':'stay';const sk=hist.filter(x=>x==='skip').length;
   M.innerHTML=`<div class="qsc done"><div class="qdone">${LINO(sk?'directions':'celebrate','ldone')}<h2>${sk?(sk===1?'נשאר מקום אחד שדילגתם עליו':`נשארו ${sk} מקומות שדילגתם עליהם`):'סיימתם למיין!'}</h2><p><b>${cnt.must}</b> ${items[0].L[0]} · <b>${cnt.maybe}</b> אם יהיה זמן · <b>${cnt.no}</b> ${items[0].L[2]}</p><p class="qsn">הכל נשמר ב"הטיול שלי", ואפשר לשנות כל סימון בכל רגע.</p>
   <div class="qend">${sk?'<button type="button" class="cta" data-q="again">לחזור אליהם ←</button>':''}<button type="button" class="${sk?'ghost':'cta'}" data-q="next">${kind==='att'?'לשלב הבא: איפה ישנים ←':'סגירה'}</button>${kind==='att'?'<button type="button" class="ghost" data-q="x">חזרה לרשימה</button>':''}</div></div></div>`;
   M.querySelector('[data-q=next]').onclick=()=>{close();if(kind==='att')setTimeout(()=>decGo('stay'),60);};const ag=M.querySelector('[data-q=again]');if(ag)ag.onclick=()=>{close();setTimeout(()=>quickSort(d,kind),60);};const xb=M.querySelector('[data-q=x]');if(xb)xb.onclick=close;(ag||M.querySelector('[data-q=next]')).focus();return;}
  const x=items[k];
  M.innerHTML=`<div class="qsc"><div class="qst"><button type="button" class="qsx" data-q="x" aria-label="סגירת המיון">✕</button><span aria-live="polite">${k+1} מתוך ${items.length}</span><div class="qsp" aria-hidden="true"><i style="width:${k/items.length*100}%"></i></div></div>
  <article class="qsk">${x.img?`<div class="qsi"><img src="${esc(x.img)}" alt=""></div>`:''}<div class="qsb"><small>${esc(d.he)} · ${esc(x.sub)}</small><h2 dir="auto">${esc(x.t)}</h2>${x.vi?viLine(x.vi):''}<p>${esc(x.txt)}</p>${x.meta||''}${x.bn||''}${x.more?`<p class="qsmo">${esc(x.more)}</p>`:''}</div></article>
  <div class="qact"><button type="button" class="q-no" data-q="no"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i><span>${x.L[2]}</span></button><button type="button" class="q-maybe" data-q="maybe"><i aria-hidden="true">${IC_HG}</i><span>${x.L[1]}</span></button><button type="button" class="q-must" data-q="must"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path class="f" d="M12 3.6l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.3 6.9 19l1.1-5.6-4.2-3.9 5.7-.7z"/></svg></i><span>${x.L[0]}</span></button></div>
  <div class="qnav"><button type="button" data-q="back"${hist.length?'':' disabled'}>→ הקודם</button><button type="button" data-q="skip">אחליט אחר כך ←</button></div></div>`;
  M.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=b.dataset.q;if(q==='x')close();else if(q==='skip'){if(items[k]&&items[k].later)items[k].later();hist.push('skip');k++;draw();}
   else if(q==='back'){if(!hist.length)return;k--;const lv=hist.pop();if(lv!=='skip'){items[k].undo();cnt[lv]--;}draw();}else act(q);});
  M.querySelector('.q-must').focus({preventScroll:true});};
 const kd=e=>{if(e.key==='Escape')close();else if(e.key==='Tab'){const f=[...M.querySelectorAll('button:not([disabled])')];if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}};
 addEventListener('keydown',kd);draw();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-qs]');if(!b)return;const d=b.dataset.qsd?byId(b.dataset.qsd):curDest;if(d){e.preventDefault();quickSort(d,b.dataset.qs);}});
function decBarUpd(){if(!curDest||curView!=='dest')return;const b=$('#dbar');if(b)b.outerHTML=decBar(curDest);}
function decRefresh(did,list){if(curView==='plan6'){showTrip(true);return;}if(curView==='plan3'){showPlan(3,true);return;}
 if(!curDest||curDest.id!==did||curView!=='dest')return;decBarUpd();lockSync(curDest);
 if(list){const s=document.getElementById('sec-do');if(s){s.innerHTML=attSec(curDest);bindAtt(curDest);if(typeof bindCruise==='function')bindCruise();}}
 poiMarks();}

/* ---------- תמונות והגדלה ---------- */
const EX=d=>(window.VP_EXTRA||{})[d.id]||[];
/* תמונות שלא מייצגות את המקום (נבדקו אחת-אחת): לא מוצגות עד שתהיה תמונה טובה יותר */
const BADPH=['Thang-Long-Water-Puppet-Theatre-01','Tạ_Hiện_Street,_Hanoi,_Vietnam_15','Ao_Ech,_Cat_Ba_National_Park','TamCoc.jpg','Fansipan_Summit_Mark','Village_between_Sa_Pa_and_Tả_Phìn','Karst@SinhLung_DongVan','Lung_Cu_flag_tower_of_Ha_Giang_in_2014_04','Lăng_Cô,_Hải_Vân_Pass,_2020-01_CN-01','Ants_Silk_Tailoring_shop','Tra_Que_Village,_Hoi_An_(46404326471)','Hoi_An_cooking_classes_and_restaurants','Cu_Lao_Cham_Marine_Park','Vinpearl_Cable_Car_to_Hon_Tre','Da_Lat_-_Xuan_Huong_Lake','Interiors_of_Independence_Palace,_Saigon_06','Bùi_viện_street-Phạm_Ngũ_Lão','Landmark_81_and_Saigon_Waterbus','Ben_Tre-Radler_geht_von_der_Fähre','Ninh_Kieu_Quay','An_Thoi_fishing_harbour','Nghĩa_Trang_Hàng_Dương','img/dest/condao-2.webp','Mui_Ne_-_White_sanddunes','Nandi,_Cham_Hindu_artwork','Binh_Tay_Market,_Cholon'];
const badPh=p=>{const k=decodeURIComponent((p.src||'')+' '+(p.u||''));return BADPH.some(b=>k.includes(b));};
/* תמונה ראשית חזקה יותר מזו ששמורה כרגע כ"גיבור" של היעד */
const HEROPH={hanoi:'Hoan_kiem_lake_huc_bridge',hue:'(2024)_-_Meridian_Gate',hoian:'Chùa_Cầu,_2020-01_CN-02',dalat:'Datanla_Waterfall_1',quynhon:'Ky-Co-Beach',mekong:'Cai_Rang_Floating_Market_1',condao:'img/ai/condao-0.webp'};
/* התמונה הראשית של יעד בכל מקום באפליקציה (כרטיסים, מפה, רשימות): אם נבחרה תמונה חזקה יותר, היא מוצגת */
const HPC={};function heroP(d){if(!(d.id in HPC)){const p=photos(d)[0];HPC[d.id]=p&&p.hero?p:null;}return HPC[d.id];}
function heroS(d){const p=heroP(d);return p?(p.s||p.u):`img/dest/s/${d.id}-hero.webp`;}
function heroM(d){const p=heroP(d);return p?(p.m||p.s||p.u):`img/dest/s/${d.id}-hero-m.webp`;}
function heroL(d){const p=heroP(d);return p?(p.u||p.s):`img/dest/${d.id}-hero.webp`;}
function photos(d){const L=photos0(d).filter(p=>!badPh(p));const h=HEROPH[d.id];if(h){const i=L.findIndex(p=>decodeURIComponent((p.src||'')+' '+(p.u||'')).includes(h));if(i>0){const [x]=L.splice(i,1);const j=L.findIndex(p=>p.u==='img/dest/'+d.id+'-hero.webp');if(j>=0)L.splice(j,1);L.unshift({...x,hero:1});}}return L;}
function photos0(d){const C=(window.VP_CONTENT||{})[d.id];const ln=(window.VP_LOCAL||{})[d.id]||[];
 const loc=k=>{const c=CR[k]||{};return{u:'img/dest/'+k+'.webp',s:'img/dest/s/'+k+'.webp',m:'img/dest/s/'+k+'-m.webp',by:c.by,lic:c.lic,src:c.src};};
 const AT=ATT(d);const cap=a=>{if(a==null)return d.he;const x=AT.find(t=>t.i===a);return x?x.n:d.he;};
 return [{...loc(d.id+'-hero'),cap:d.he,a:null,did:d.id},...ln.map(([n,a])=>({...loc(d.id+'-'+n),cap:cap(a),a,did:d.id})),...EX(d).map(e=>({u:e.u,s:e.s,m:e.s,cap:cap(e.a),a:e.a,by:e.by,lic:e.lic,src:e.src,did:d.id})),...((window.VP_AIPLACES||{})[d.id]||[]).map(a=>({...window.VP_AIPIMG(d.id,a),cap:cap(a),a,did:d.id}))];}
/* ---------- קרדיטים לתמונות ---------- */
function creditsModal(did){const d=byId(did);if(!d)return;const L=photos(d);
 let m=document.getElementById('am');if(!m){m=document.createElement('div');m.id='am';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
 const real=L.filter(p=>!p.ai),ai=L.filter(p=>p.ai);
 const row=p=>{const lu=LICU(p.lic);return `<li><img src="${esc(p.s)}" alt="" loading="lazy"><div><b>${esc(p.cap)}</b>${p.ai?`<span>${AIT} נוצרה בבינה מלאכותית (OpenAI) להמחשה. המקום בפועל עשוי להיראות אחרת.</span>`:`<span>צילום: ${esc(cleanBy(p.by))}</span><span>רישיון: ${lu?`<a href="${esc(lu)}" target="_blank" rel="noopener">${esc(p.lic)}</a>`:esc(p.lic||'')}${p.src?` · <a href="${esc(p.src)}" target="_blank" rel="noopener">מקור התמונה</a>`:''}</span><small>שינויים: הוקטנה, נחתכה והומרה ל-WebP.</small>`}</div></li>`;};
 m.innerHTML=`<div class="amc crm"><button class="amx" aria-label="סגירה">✕</button><div class="amb"><h2>קרדיטים לתמונות: ${esc(d.he)}</h2>
 <p class="crnote">התצלומים לקוחים מ-Wikimedia Commons ומשמשים לפי תנאי הרישיון של כל אחד. תמונות CC BY-SA שעיבדנו (הקטנה וחיתוך) זמינות באותו רישיון. תמונות שמסומנות "הדמיית AI" אינן צילום של המקום.</p>
 <ol class="crl">${real.map(row).join('')}</ol>${ai.length?`<h3>הדמיות AI</h3><ol class="crl">${ai.map(row).join('')}</ol>`:''}</div></div>`;
 m.hidden=false;document.body.classList.add('lb-open');m.scrollTop=0;
 const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');};m.querySelector('.amx').onclick=close;m.onclick=e=>{if(e.target===m)close();};}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cr]');if(b){e.preventDefault();creditsModal(b.dataset.cr);}});
/* ---------- דף אטרקציה מלא ---------- */
const DPI={eff:'bike',why:'sun',hist:'temple',do:'leaf',how:'road',when:'moon',buy:'coin',tip:'heart'};
function attBody(did,i){const d=byId(did);const x=ATT(d).find(a=>a.i===i);if(!x)return;const dp=x.dp||{};
 const P=photos(d).filter(p=>p.a===i);const hero=P[0]||photos(d)[0];const H=(window.VP_HIST||{})[did];
 return `
 <div class="amhero">${hero?`<img src="${esc(hero.m||hero.u)}" data-g="${esc(hero.u)}" alt="${esc(x.n)}">${hero.ai?'<i class="aib aibig">הדמיית AI</i>':''}`:''}<div class="amt"><span>${esc(d.he)}</span><h2>${esc(x.n)}</h2>${x.vi?`<p class="amvi">${viLine(x.vi)}</p>`:""}</div></div>
 ${P.length>1?`<div class="amgal">${P.map(p=>`<img src="${esc(p.s)}" data-g="${esc(p.u)}" alt="${esc(p.cap||'')}" loading="lazy">`).join('')}</div>`:''}
 <div class="amb"><p class="amlead">${esc(x.t)}</p>${meta(x)}${x.ss?`<p class="sst${x.ss.off?' off':''}">${esc(x.ss.t)}</p>`:''}${x.x?`<p class="mx">${esc(x.x)}</p>`:''}
 <div class="nav amnav">${saveBtn(x.did,x.i)}${navBtns(x)}</div>
 ${DPL.filter(([k])=>dp[k]).map(([k,t])=>`<section class="ams"><h3>${svg(DPI[k]||'leaf')}${t}</h3><p>${esc(dp[k])}</p></section>`).join('')}
 ${!Object.keys(dp).length&&x.mo?`<section class="ams"><p>${esc(x.mo)}</p></section>`:''}
 ${x.c?`<p class="amcost"><b>עלות:</b> ${esc(x.c)} <small>(מחיר לתיירים זרים, משוער)</small></p>`:''}
 ${attCTA(x,d)}
 ${H&&H.src?`<p class="hsrc">מקורות: ${H.src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}</div>`;}
function bindAttImgs(root,d){const L=photos(d);root.querySelectorAll('.amhero img,.amgal img').forEach(im=>(kbd(im),im).onclick=()=>lightbox(L,Math.max(0,L.findIndex(p=>p.u===im.dataset.g))));}
function attModal(did,i){const h=attBody(did,i);if(!h)return;const d=byId(did);
 let m=document.getElementById('am');if(!m){m=document.createElement('div');m.id='am';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
 m.innerHTML=`<div class="amc"><button class="amx" aria-label="סגירה">✕</button>${h}</div>`;
 m.hidden=false;document.body.classList.add('lb-open');m.scrollTop=0;
 const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');};
 m.querySelector('.amx').onclick=close;m.onclick=e=>{if(e.target===m)close();};bindAttImgs(m,d);}
/* פאנל פרטים: בצד במחשב, גיליון תחתון במובייל */
let poiOpen=null;
function showPoiPanel(did,i){const h=attBody(did,i);if(!h)return;const d=byId(did);
 let P=document.getElementById('poid');if(!P){P=document.createElement('section');P.id='poid';P.setAttribute('role','dialog');P.setAttribute('aria-label','פרטי המקום');document.body.appendChild(P);}
 const mob=innerWidth<980;P.className=mob?'pmob':'pdesk';
 if(!mob){const r=$('#panel').getBoundingClientRect();P.style.cssText=`top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px`;}else P.style.cssText='';
 const inPlan=curView.startsWith('plan'),goc=curView==='now';const xa=goc&&ATT(d).find(a=>a.i===i);P.innerHTML=`<div class="phd"><button class="pbk" type="button">→ ${inPlan?'חזרה לתכנון':'חזרה ל'+esc(d.he)}</button>${goc&&xa?goBtn(did,'a:'+i,xa.n,xa.dur||'',1):''}</div><div class="pin2">${h}</div>`;
 const before=location.hash;const prevF=P.hidden?document.activeElement:P._prevF;P._prevF=prevF;P.hidden=false;P.scrollTop=0;poiOpen={did,i};setTimeout(()=>{const f=P.querySelector('.pbk');if(f)f.focus({preventScroll:true});},60);if(!goc)setHash('#/d/'+did+'/'+i);P._goc=goc;P._back=!goc&&before==='#/d/'+did&&location.hash!==before;document.body.classList.add('poi-open');
 const close=(fromNav)=>{P.hidden=true;poiOpen=null;const pf=P._prevF;P._prevF=null;setTimeout(()=>{try{const t=pf&&document.contains(pf)?pf:document.querySelector(`#pdest .todo li[data-i="${i}"] b`);if(t&&t.focus)t.focus({preventScroll:true});}catch(e){}},80);document.body.classList.remove('poi-open');poiMk.forEach(m=>m.getElement().classList.remove('on'));if(fromNav!==true&&!P._goc){if(P._back){P._back=false;history.back();}else setHash('#/d/'+did,true);}};P._close=close;
 P.querySelector('.pbk').onclick=close;bindAttImgs(P,d);
 if(mob){let y0=null;const hd=P.querySelector('.phd');hd.ontouchstart=e=>{y0=e.touches[0].clientY;};hd.ontouchend=e=>{if(y0!=null&&e.changedTouches[0].clientY-y0>60)close();y0=null;};}
}
{let lw=innerWidth;window.addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;/* באנדרואיד שורת הכתובת משנה רק גובה בזמן גלילה: לא לצייר מחדש */if(poiOpen&&!document.getElementById('poid').hidden)showPoiPanel(poiOpen.did,poiOpen.i);});}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&poiOpen){const P=document.getElementById('poid');P&&P._close&&P._close();}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-am]');if(!b||e.target.closest('.gobm,.gora'))return;e.stopPropagation();const lb=document.getElementById('lb');if(lb&&!lb.hidden&&lb.contains(b))lb.querySelector('.lbx')?.click();const [did,i]=b.dataset.am.split('|');const d=byId(did),x=d&&ATT(d).find(a=>a.i===+i);if(x&&x.ll&&map&&typeof openPoi==='function'&&curDest&&curDest.id===did)openPoi(d,+i);else showPoiPanel(did,+i);},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=document.getElementById('am');if(m&&!m.hidden){m.hidden=true;document.body.classList.remove('lb-open');}}});

function lbInfo(p){if(!p.did)return '';const d=byId(p.did);if(!d)return '';
 if(p.a==null){return `<div class="linf"><b>${esc(d.he)}</b><span class="lreg">${esc(d.region)}</span><p>${esc(d.blurb)}</p></div>`;}
 const x=ATT(d).find(a=>a.i===p.a);if(!x)return '';
 const dp=x.dp||{};const sec=(k,t)=>dp[k]?`<h4>${t}</h4><p>${esc(dp[k])}</p>`:'';
 return `<div class="linf"><b>${esc(x.n)}</b><span class="lreg">${esc(d.he)}</span><p class="llead">${esc(x.t)}</p>${meta(x)}${sec('why','למה ללכת')}${sec('do','מה עושים שם')}${sec('tip','טיפ של מקומי')}${!dp.why&&!dp.do&&x.mo?`<p>${esc(x.mo)}</p>`:''}<button class="morebtn" data-am="${x.did}|${x.i}">לדף המלא: היסטוריה, הגעה, כרטיסים ←</button><div class="nav">${saveBtn(x.did,x.i)}${navBtns(x)}</div></div>`;}
function lightbox(list,start){
 let lb=document.getElementById('lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');document.body.appendChild(lb);}
 lb.innerHTML=`<button class="lbx" aria-label="סגירה">✕</button><div class="lbs">${list.map(p=>{const inf=lbInfo(p);return `<figure class="${inf?'winfo':''}"><img src="${esc(p.u)}" alt="${esc(p.cap)}" loading="lazy"><figcaption>${inf||`<b>${esc(p.cap)}</b>`}<small class="lcred">${CRD(p)}</small></figcaption></figure>`;}).join('')}</div><button class="lbp" aria-label="הקודמת">›</button><button class="lbn" aria-label="הבאה">‹</button><div class="lbc"></div>`;
 lb.hidden=false;document.body.classList.add('lb-open');
 const s=lb.querySelector('.lbs'),figs=[...s.children];const go=i=>{i=Math.max(0,Math.min(figs.length-1,i));figs[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});};
 const cur=()=>{const r=s.getBoundingClientRect();let b=0,bd=1e9;figs.forEach((f,i)=>{const d=Math.abs(f.getBoundingClientRect().left-r.left);if(d<bd){bd=d;b=i;}});return b;};
 const cnt=()=>lb.querySelector('.lbc').textContent=(cur()+1)+' / '+figs.length;
 s.addEventListener('scroll',()=>requestAnimationFrame(cnt));
 requestAnimationFrame(()=>{figs[start].scrollIntoView({inline:'center',block:'nearest'});cnt();});
 const close=()=>{lb.hidden=true;document.body.classList.remove('lb-open');document.removeEventListener('keydown',key);};
 const key=e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(cur()+1);if(e.key==='ArrowRight')go(cur()-1);};
 document.addEventListener('keydown',key);
 lb.querySelector('.lbx').onclick=close;lb.querySelector('.lbn').onclick=()=>go(cur()+1);lb.querySelector('.lbp').onclick=()=>go(cur()-1);
}
function bindPhotos(d){
 const list=photos(d);
 document.querySelectorAll('#pdest .hero img,#pdest .gal img,#pdest .tthumb,#pdest .mbig').forEach(el=>{el.style.cursor='zoom-in';kbd(el);el.onclick=()=>{const u=el.dataset.g||el.getAttribute('src');let i=list.findIndex(p=>p.u===u);lightbox(list,i<0?0:i);};});
}

/* ---------- מלונות ---------- */
const AFF={gyg:'',bookingAid:'',s22:'kosherguides',skyscanner:'',esim:'',visaForm:'https://tally.so/r/Dqd7Wl',visaLive:false};
/* Travelpayouts (פרויקט LinoTrip). קישור רגיל עובר דרך tp.media, והמטייל מגיע לאותו עמוד בדיוק */
const TPM={k:[137,4110],av:[100,4114],ai:[541,8310],kt:[1,647],wp:[627,8919],ys:[224,5998],bb:[57,1767]};
const tpU=(k,u)=>{const c=TPM[k];return c?`https://tp.media/r?campaign_id=${c[0]}&marker=815182.lt_app&p=${c[1]}&trs=611489&u=${encodeURIComponent(u)}`:u;};
/* 12Go: התוכנית ב-Travelpayouts עדיין בבדיקה. כשתאושר מוסיפים ל-TPM את tw:[44,<p>] וכל הקישורים יעברו דרך המעקב */
const t12=u=>TPM.tw?tpU('tw',u):u;
if(window.VP_BOOK&&window.VP_BOOK['12go'])window.VP_BOOK['12go'][1]=t12(window.VP_BOOK['12go'][1]);
const klookQ=q=>tpU('k','https://www.klook.com/en-US/search/result/?query='+encodeURIComponent(q)); // visaLive: להדליק אחרי פרסום הטופס וחיבור תשלום
AFF.esim=tpU('ys','https://yesim.tech/country/vietnam/');
const esimA=(t='eSIM לווייטנאם (Yesim)')=>`<a class="linkbtn" href="${esc(AFF.esim)}" target="_blank" rel="sponsored noopener">${t} ↗</a>`;

/* סיורים להזמנה (Klook): מסוננים לפי גיל הילד הצעיר ומדורגים לפי מה שאוהבים */
const TOURS=d=>((window.VP_TOURS||{})[d.id]||[]);
const tourUrl=t=>tpU('k','https://www.klook.com/en-US/activity/'+String(t.k).split('-')[0]+'/');
const tourImg=(d,t)=>{const L=photos(d);return t.a.map(i=>L.find(e=>e.a===i)).find(Boolean)||L[0];};
function fitTours(d){const y=youngest();const lk=(prof&&!prof.skipped&&prof.likes)||[];const fam=prof&&prof.who==='family';
 return TOURS(d).filter(t=>!(y!=null&&t.ma&&y<t.ma)).map(t=>{const m=t.tg.filter(g=>lk.includes(g)).length;return {...t,sc:m*2+(fam&&t.fam?1.5:0)-(t.from?1:0)+t.r/2,fit:m>0};}).sort((a,b)=>b.sc-a.sc);}
const FAIRP='מזמינים מראש במחיר ידוע וסגור, בלי להתמקח במקום, והאישור מגיע לנייד.';
/* סיורים וחוויות שאינם מקום על המפה: נבחרים במיון המהיר ונשמרים כאן */
const TLVK='vp_tlv';let TLV={};try{TLV=JSON.parse(localStorage.getItem(TLVK)||'{}')||{};}catch(e){}
const tlvOf=(did,k)=>((TLV[did]||{})[k])||'';
function setTlv(did,k,lv){TLV[did]=TLV[did]||{};if(lv)TLV[did][k]=lv;else delete TLV[did][k];if(!Object.keys(TLV[did]).length)delete TLV[did];try{localStorage.setItem(TLVK,JSON.stringify(TLV));}catch(e){}}
const freeTours=d=>{const I=new Set(ATT(d).map(x=>x.i));return fitTours(d).filter(t=>!t.a.some(i=>I.has(i)));};
/* "אפשר לשריין עכשיו": סיבה אמיתית מהנתונים, בלי הבטחות שלא בדקנו */
function bookNow(t,x){const u=x?attBook(x):'';const buy=x&&x.dp&&x.dp.buy?String(x.dp.buy).split('. ')[0]:'';
 const why=u==='urgent'&&buy?buy+'.':/קבוצה קטנה|קבוצות קטנות|small group/i.test(t.t+' '+t.s)?'הקבוצות קטנות והמקומות בכל יום מוגבלים.':'מחיר סגור מראש, בלי להתמקח במקום, והאישור מגיע לנייד.';
 return `<div class="qbn"><a class="hbtn qbgo" href="${esc(tourUrl(t))}" target="_blank" rel="sponsored noopener">הזמינו עכשיו · מ-$${t.p} ↗</a><small>${x?`${esc(t.t)} · <i>★ ${t.r}</i> (${esc(t.n)} ביקורות ב-Klook). `:''}${esc(why)} <span class="affl">קישור שותף</span></small></div>`;}
function attCTA(x,d){let T=fitTours(d).filter(t=>t.a.includes(x.i));if(/לילה/.test((x.dur||'')+' '+(x.n||'')))T=[...T.filter(t=>/ימים/.test(t.d)),...T.filter(t=>!/ימים/.test(t.d))];const t=T[0];if(t){const O=T.slice(1);return bookNow(t,x)+(O.length?`<details class="qbmore"><summary>עוד ${O.length===1?'אפשרות אחת':O.length+' אפשרויות'} להזמנה</summary><ul>${O.map(o=>`<li><a href="${esc(tourUrl(o))}" target="_blank" rel="sponsored noopener"><b>${esc(o.t)}</b><span>${esc(o.d)} · <i>★ ${o.r}</i> (${esc(o.n)}) · מ-$${o.p} ↗</span></a></li>`).join('')}</ul></details>`:'');}const u=attBook(x);if(!u)return '';const buy=x.dp&&x.dp.buy?String(x.dp.buy).split('. ')[0]:'';
 return `<div class="qbn"><a class="hbtn qbgo" href="${esc(actUrl(x,d))}" target="_blank" rel="sponsored noopener">הזמינו עכשיו ↗</a><small>${esc(u==='urgent'&&buy?buy+'.':'מזמינים מראש במחיר ידוע, והאישור מגיע לנייד.')} <span class="affl">קישור שותף</span></small></div>`;}
const tourMeta=t=>`<div class="meta"><i class="cost">מ-$${t.p} לאדם</i><i>${esc(t.d)}</i><i>★ ${t.r} · ${esc(t.n)} ביקורות</i>${t.ma?`<i>מגיל ${t.ma}</i>`:''}</div>`;
const qsFree=d=>freeTours(d).filter(t=>!tlvOf(d.id,t.k)).length;
const qsCnt=(a,b)=>(a?`${a} מקומות`:'')+(b?(a?(b===1?' וחוויה אחת':` ו-${b} חוויות`):(b===1?'חוויה אחת':`${b} חוויות`)):'');
const phTag=p=>!p?'':(p.ai||p.lic==='הדמיית AI')?'<i class="aib">הדמיית AI</i>':p.by?`<small class="phc">צילום: ${esc(cleanBy(p.by))} · ${esc(p.lic||'')}</small>`:'';
function tourCar(d){const L=fitTours(d);if(!L.length)return '';
 return `<section class="tcar" aria-label="סיורים להזמנה"><div class="tch"><h4>הכי מוזמנים ב${esc(d.he)}</h4><small>${esc(FAIRP)}</small></div><div class="tcw"><button type="button" class="tcnav prev" data-tcs="-1" aria-label="סיורים קודמים" tabindex="-1">‹</button><div class="tcs">${L.map(t=>{const p=tourImg(d,t);return `<a class="tcc" href="${esc(tourUrl(t))}" target="_blank" rel="sponsored noopener">${p?`<div class="tci" aria-hidden="true"><img src="${esc(p.m||p.s)}" alt="" loading="lazy">${phTag(p)}</div>`:''}<div class="tcx">${t.fit&&prof&&!prof.skipped?'<span class="tcf">מתאים לכם</span>':''}<b>${esc(t.t)}</b><p>${esc(t.s)}</p><span class="tcm"><i>★ ${t.r}</i> (${esc(t.n)} ביקורות) · ${esc(t.d)}${t.from?' · '+esc(t.from):''}</span><span class="tcb"><em>מ-$${t.p}</em><u>להזמנה ↗</u></span></div></a>`;}).join('')}</div><button type="button" class="tcnav next" data-tcs="1" aria-label="סיורים נוספים" tabindex="-1">›</button></div><p class="tcn">קישורי שותפים ל-Klook: אם תזמינו דרכם, LinoTrip עשוי לקבל עמלה, בלי תוספת למחיר שלכם. דירוג, מספר ביקורות ומחיר התחלתי לאדם לפי Klook, נכון לדצמבר 2026. התמונות להמחשה של המקום, לא של הסיור עצמו. <a href="disclosure.html" target="_blank">גילוי נאות</a></p></section>`;}
const TIER={low:['משתלם','עד 40 דולר'],mid:['נוח ומעוצב','40-120 דולר'],high:['יוקרה','מעל 120 דולר']};
const TIERL={low:'המשתלמים',mid:'הנוחים והמעוצבים',high:'היוקרתיים'};
const PRICE={low:'0-40',mid:'40-120',high:'120-2000'};
function party(){const w=prof&&prof.who;const P=prof&&prof.party;
 if(w==='solo')return{ad:1,ch:[]};if(['romantic','couple'].includes(w)||!w)return{ad:2,ch:[]};
 if(P)return{ad:P.ad,ch:[...(P.ka&&P.ka.length===P.ch?P.ka:Array(P.ch||0).fill(7)),...Array(P.inf||0).fill(1)]};
 return w==='family'?{ad:2,ch:[7,7]}:{ad:2,ch:[]};}
/* תאריכי מלון: תמיד שולחים תאריכים, כדי שבוקינג יציג מחירים מיד */
let HD=ld('vp_hd',{},isObj);Object.keys(HD).forEach(k=>{const h=HD[k];if(!isObj(h)||!/^\d{4}-\d\d-\d\d$/.test(h.ci)||!(h.n>0))delete HD[k];});
const iso=t=>{const z=new Date(t);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0');};
function startGuess(){const today=new Date();today.setHours(12,0,0,0);let ci;
 if(prof&&prof.d1)return new Date(prof.d1+'T12:00');
 if(curMonth()){const m=curMonth()-1;ci=new Date(today.getFullYear(),m,10,12);if(ci<today)ci=new Date(today.getFullYear()+1,m,10,12);if(ci-today<7*864e5)ci=new Date(+today+14*864e5);}
 else ci=new Date(+today+30*864e5);return ci;}
/* לוח זמנים אחד לכל האתר: כל יום בטיול משויך ללילה במקום מסוים. יום מעבר ארוך ביום = לילה ביעד החדש; מעבר לילי = לילה בדרך.
   כשיש תאריכי טיסה, הלילות מתאימים בדיוק לתאריך החזרה. משמש את שלב המלונות, דף הטיול וספר הטיול. */
// לוח הזמנים: לילות = לילות במלון. יום מעבר הוא היום הראשון ביעד שמגיעים אליו (ישנים שם באותו לילה).
// מעבר לילה (אוטובוס/רכבת לילה) צורך לילה בדרך. סך הלילות תמיד שווה לאורך הטיול
function sched(){const S=R.stops;if(!S.length)return {stays:[],items:[],nights:0,days:0,start:iso(startGuess())};
 const base=S.map(s=>Math.max(1,Math.round(s.n)));
 const mv=S.map((s,k)=>{if(!k)return null;const lg=leg(byId(S[k-1].id),byId(s.id));return lg.cost>=1?{lg,night:!!(lg.o&&lg.o.night)}:{lg,short:1};});
 const nightMv=mv.filter(x=>x&&x.night).length;
 const T=prof&&prof.d1&&tripEnd()?nightsOf(prof.d1,tripEnd()):R.days;let g=T-(base.reduce((x,y)=>x+y,0)+nightMv),k=0;
 if(g>0&&g<=base.length*4){const o=base.map((x,i)=>i).sort((i,j)=>base[j]-base[i]||i-j);while(g>0){base[o[k++%o.length]]++;g--;}}
 else if(g<0){let guard=0;while(g<0&&guard++<300){const i=base.indexOf(Math.max(...base));if(base[i]<=1)break;base[i]--;g++;}}
 const st=startGuess();const dt=n=>{const z=new Date(st);z.setDate(z.getDate()+n-1);return z;};
 let day=1;const stays=[],items=[];
 S.forEach((s,k)=>{const d=byId(s.id);const m=mv[k];
  if(m&&!m.short){items.push({type:'move',day,date:dt(day),lg:m.lg,from:byId(S[k-1].id),to:d,night:m.night});if(m.night)day++;}
  const ci=dt(day);
  items.push({type:'stop',s,d,k,day0:day,arr:!!(m&&!m.short&&!m.night),days:Array.from({length:base[k]},(_,j)=>({n:day+j,date:dt(day+j)})),lg:m?m.lg:null,from:k?byId(S[k-1].id):null});
  stays.push({id:d.id,ci:iso(ci),n:base[k]});day+=base[k];});
 // היום האחרון: מעבר לשדה היציאה (אם צריך) וטיסה הביתה
 const last=S[S.length-1].id,ex=exitOf();
 if(ex&&ex!==last){const lg=leg(byId(last),byId(ex));items.push({type:'move',day,date:dt(day),lg,from:byId(last),to:byId(ex),home:1});}
 return {stays,items,nights:day-1,days:day,start:iso(st),end:iso(dt(day))};}
function hDates(d){const today=new Date();today.setHours(12,0,0,0);
 if(HD[d.id]&&new Date(HD[d.id].ci+'T12:00')>=today)return{...HD[d.id],set:1};
 const x=sched().stays.find(s=>s.id===d.id);
 if(x){let ci=new Date(x.ci+'T12:00');if(ci<today)ci=new Date(+today+14*864e5);return{ci:iso(ci),n:x.n,set:0,guess:!(prof&&prof.d1)};}
 let ci=startGuess();if(ci<today)ci=new Date(+today+14*864e5);
 return{ci:iso(ci),n:Math.max(1,Math.round(recDays(d).n)),set:0,guess:!(prof&&prof.d1)};}
const coOf=h=>{const z=new Date(h.ci+'T12:00');z.setDate(z.getDate()+h.n);return iso(z);};
const fmtD=t=>new Date(t+'T12:00').toLocaleDateString('he-IL',{day:'numeric',month:'short'});
/* מלונות דרך Klook (Travelpayouts) עד שיש קוד שותף של Booking. מזהי ערים מ-Klook, נבדק דצמבר 2026 */
const KLH={hanoi:'34|Hanoi',halong:'486|Ha Long',ninhbinh:'30135|Ninh Binh',sapa:'290|Sapa',hagiang:'22489|Ha Giang',caobang:'27008|Cao Bang',phongnha:'8304|Phong Nha Cave|place|50056104|17.5813312,106.2834643',hue:'35|Hue',danang:'74|Da Nang',hoian:'75|Hoi An',quynhon:'402|Quy Nhon',nhatrang:'208|Nha Trang',dalat:'207|Da Lat',muine:'556|Phan Thiet',hcmc:'33|Ho Chi Minh',mekong:'5661|Can Tho',phuquoc:'130|Phu Quoc',condao:'27791|Con Dao'};
function klookHotels(id,hd){const z=KLH[id];if(!z)return null;const [cid,t,st,sv,ll]=z.split('|');const p=party();
 let u='https://www.klook.com/en-US/hotels/searchresult/?room_num='+Math.max(1,Math.min(p.ad,(prof&&prof.rooms)||1))+'&adult_num='+p.ad+'&child_num='+p.ch.length+'&age='+p.ch.join(',')+'&stype='+(st||'city')+'&svalue='+(sv||cid)+'&city_id='+cid+'&title='+encodeURIComponent(t)+(ll?'&latlng='+ll:'');
 if(hd)u+='&check_in='+hd.ci+'&check_out='+coOf(hd);return tpU('k',u);}
/* Booking דרך Stay22 (קוד kosherguides). הקישור נפתח בעברית: .he.html + lang=he */
const s22=(u,hd)=>AFF.s22?'https://www.stay22.com/allez/booking?aid='+AFF.s22+'&campaign=linotrip-p_app&lang=he'+(hd?'&checkin='+hd.ci+'&checkout='+coOf(hd)+'&adults='+party().ad:'')+'&link='+encodeURIComponent(u):u;
const hotelDest=q=>{const H=window.VP_HOTELS||{},nm=q.split(', ')[0];for(const k in H){if(H[k].city===q||H[k].city===nm||H[k].list.some(x=>x[1]===nm))return k;}return null;};
const hLbl=n=>AFF.s22||(window.VP_HBK||{})[n]?'מחירים':'במפה';
function bk(q,tier,hd){const p=party();{const nm=q.split(', ')[0],K=window.VP_HBK||{},H=Object.values(window.VP_HOTELS||{}).find(h=>h.list.some(x=>x[1]===nm));
  if(K[nm]){let u='https://www.booking.com/hotel/vn/'+K[nm]+'.he.html?group_adults='+p.ad+'&no_rooms='+Math.max(1,Math.min(p.ad,(prof&&prof.rooms)||1))+'&group_children='+p.ch.length+p.ch.map(a=>'&age='+a).join('');if(hd)u+='&checkin='+hd.ci+'&checkout='+coOf(hd);if(AFF.bookingAid)u+='&aid='+encodeURIComponent(AFF.bookingAid);return s22(u,hd);}
  if(H&&!AFF.s22)return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(nm+', '+H.city+', Vietnam');}if(!AFF.bookingAid&&!AFF.s22){const k=hotelDest(q),u=k&&klookHotels(k,hd);if(u)return u;}{const AREA={'Ho Chi Minh City District 1':'District 1, Ho Chi Minh City','Hanoi Old Quarter':'Old Quarter, Hanoi'};q=AREA[q]||q.replace(', Ho Chi Minh City District 1',', Ho Chi Minh City').replace(', Hanoi Old Quarter',', Hanoi');}let u='https://www.booking.com/searchresults.he.html?ss='+encodeURIComponent(q)+'&group_adults='+p.ad+'&no_rooms='+Math.max(1,Math.min(p.ad,(prof&&prof.rooms)||1))+'&group_children='+p.ch.length+p.ch.map(a=>'&age='+a).join('');
 if(hd){const co=coOf(hd),Y=x=>x.slice(0,4),M=x=>+x.slice(5,7),Dd=x=>+x.slice(8,10);u+='&checkin='+hd.ci+'&checkout='+co+'&checkin_year='+Y(hd.ci)+'&checkin_month='+M(hd.ci)+'&checkin_monthday='+Dd(hd.ci)+'&checkout_year='+Y(co)+'&checkout_month='+M(co)+'&checkout_monthday='+Dd(co);}
 if(tier)u+='&nflt='+encodeURIComponent('price=USD-'+PRICE[tier]+'-1');if(AFF.bookingAid)u+='&aid='+encodeURIComponent(AFF.bookingAid);return s22(u,hd);}
let htier=null;
function hotels(d){
 const H=(window.VP_HOTELS||{})[d.id];if(!H)return '';
 const t=htier||(prof&&prof.budget)||'mid';
 const list=H.list.filter(h=>h[0]===t);const sp=H.list.find(h=>h[0]==='spec');
 const p=party();const hd=hDates(d);const hr=t===((prof&&prof.budget)||'mid')?hotelRec(list):-1;
 const hs=HSEL[d.id]||{},bkd=!!PS.booked[d.id],pick=n=>`<button type="button" class="hpick${hs.h===n?' on':''}" data-hpick="${esc(n)}" aria-pressed="${hs.h===n}">${hs.h===n?'✓ המלון שלי':'זה המלון שלי'}</button>`;
 const top=bkd?`<div class="hsel ok"><b>✓ הלינה הוזמנה${hs.h?': '+esc(hs.h):''}</b><small>מספר האישור נשמר במרכז ההזמנות בטיול שלכם.</small><button type="button" class="linkbtn" data-hunbook>לא הזמנתי עדיין</button></div>`
  :hs.h?`<div class="hsel ok"><b>✓ בחרתם: ${esc(hs.h)}</b><div class="hsa"><a class="hbtn" href="${esc(bk(hs.h+', '+H.city,null,hd))}" target="_blank" rel="sponsored noopener">להזמנה ↗</a><label class="pchk"><input type="checkbox" data-hbooked> הזמנתי</label><button type="button" class="linkbtn" data-hclear>החלפת מלון</button></div></div>`
  :hs.later?`<div class="hsel wait"><b>${IC_HG} אחליט אחר כך</b><small>זה מחכה לכם ב"הטיול שלי" במרכז ההזמנות, עם התאריכים.</small><button type="button" class="linkbtn" data-hclear>לבחור עכשיו</button></div>`
  :`<div class="hsel"><small>בוחרים מלון ולוחצים <b>"זה המלון שלי"</b>, או משאירים להמשך.</small><button type="button" class="ghost sm" data-hlater>${IC_HG} אחליט אחר כך</button></div>`;
 const fold=bkd||hs.h||hs.later;
 return `<section class="hotels" id="hotels"><div class="dsh"><h3><span class="dnum">2</span>איפה ישנים</h3></div>${R.stops.some(s=>s.id===d.id)?dateNudge('בלי תאריך, המחירים והזמינות בבוקינג הם לדוגמה בלבד.'):''}${top}${fold?`<details class="hmore"><summary>${bkd||hs.h?'כל המלונות והתאריכים':'לראות את המלונות'}</summary>`:''}
 <div class="hdates"><span class="hdl">${hd.set||!hd.guess?'התאריכים שלכם':'תאריכים לדוגמה, כדי שתראו מחירים מיד'}</span>
  <label>כניסה<input type="date" id="hci" value="${hd.ci}" min="${iso(Date.now())}"></label>
  <div class="hn"><button type="button" data-hn="-1" aria-label="פחות לילות">−</button><b>${hd.n}</b> <span>${hd.n===1?'לילה':'לילות'}</span><button type="button" data-hn="1" aria-label="עוד לילה">+</button></div>
  <small>${fmtD(hd.ci)} - ${fmtD(coOf(hd))}${!hd.set&&hd.guess?' · אפשר לשנות כאן או באתר ההזמנה':''}</small></div>
 ${sp?`<div class="hspec"><span class="hsl">✦ הכי מיוחד ב${esc(d.he)}${prof&&['romantic','couple'].includes(prof.who)?' · מושלם לזוג':''}</span><b>${esc(sp[1])}</b><p>${esc(sp[2])}</p><div class="hca"><a class="hbtn" href="${esc(bk(sp[1]+', '+H.city,null,hd))}" target="_blank" rel="sponsored noopener">מחירים</a>${pick(sp[1])}</div></div>`:''}
 <div class="htabs">${Object.keys(TIER).map(k=>`<button class="htab${k===t?' on':''}" data-t="${k}">${TIER[k][0]}<small>${TIER[k][1]}</small></button>`).join('')}</div>
 ${list.length?list.map((h,hi)=>`<div class="hcard${hi===hr?' rec':''}"><div>${hi===hr?`<span class="recf">✓ מומלץ עבורכם${HWHY[prof.who]?' · '+HWHY[prof.who]:''}</span>`:''}<b>${esc(h[1])}</b><p>${esc(h[2])}</p></div><div class="hca"><a class="hbtn" href="${esc(bk(h[1]+', '+H.city,null,hd))}" target="_blank" rel="sponsored noopener">${hLbl(h[1])}</a>${pick(h[1])}</div></div>`).join(''):`<p class="hnone">${esc(H.note||'אין ביעד הזה מלונות מומלצים ברמה הזו. החיפוש למטה מציג את כל האפשרויות.')}</p>`}${list.length===1&&H.note?`<p class="hnone">${esc(H.note)}</p>`:''}
 <a class="hall" href="${esc(bk(H.city,t,hd))}" target="_blank" rel="sponsored noopener">כל המלונות ${AFF.bookingAid||AFF.s22?TIERL[t]+' ':''}ב${esc(d.he)} ←</a>
 <form class="hown" data-hown><label for="hown-${d.id}">מצאתם מלון אחר?</label><div><input id="hown-${d.id}" type="text" maxlength="80" placeholder="שם המלון" autocomplete="off"><button type="submit" class="ghost sm">זה המלון שלי</button></div></form><p class="affn">קישורי שותפים: אם תזמינו דרכם, ייתכן שנקבל עמלה, בלי שום תוספת במחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p>
 <p class="hnote">החיפוש נפתח ל-${p.ad} מבוגרים${p.ch.length?' ו-'+p.ch.length+' ילדים ותינוקות':''}. את מספר האורחים אפשר לשנות גם באתר ההזמנה. המחירים, הזמינות והתנאים נקבעים שם. זה קישור שותפים: ההזמנה לא עולה לכם יותר.</p>${fold?'</details>':''}</section>`;
}
// אחרי "אחליט אחר כך" על המלון: אם "מה עושים" כבר סגור, ממשיכים לבד ליעד הבא
function destNext(d,msg){const st=decState(d);if(!st.S[0].ok){toastMsg(`${msg} נשאר לסגור את "מה עושים" ב${d.he}.`);setTimeout(()=>decGo('do'),500);return;}
 const ri=R.stops.findIndex(s=>s.id===d.id),nx=ri>=0?R.stops[ri+1]:null;
 if(!nx){toastMsg(`${msg} כל היעדים במסלול סגורים.`);return;}
 const n=byId(nx.id);toastMsg(`${msg} עוברים ל${n.he}...`);
 setTimeout(()=>{if(!curDest||curDest.id!==d.id||curView!=='dest')return;const r=RET;showDest(n);RET=r;const b=$('#dbar');if(b&&r)b.outerHTML=decBar(curDest);$('#panel').scrollTop=0;},1400);}
function bindHotels(d){const re=()=>{const s=document.getElementById('hotels');const op=s.querySelector('.hmore[open]');s.outerHTML=hotels(d);bindHotels(d);if(op){const m=document.querySelector('#hotels .hmore');if(m)m.open=true;}};
 const hset=v=>{if(v)HSEL[d.id]=v;else delete HSEL[d.id];saveX();re();decBarUpd();};
 document.querySelectorAll('#hotels [data-hpick]').forEach(b=>b.onclick=()=>{const n=b.dataset.hpick;const y0=b.getBoundingClientRect().top;const keep=()=>{const nb=document.querySelector(`#hotels [data-hpick="${CSS.escape(n)}"]`);const P=$('#panel');if(nb&&P)P.scrollTop+=nb.getBoundingClientRect().top-y0;return nb;};if((HSEL[d.id]||{}).h===n){hset(null);keep();return;}hset({h:n});const nb=keep();addFx(nb||b,null,'המלון נשמר');});
 const on=(q,f)=>{const b=document.querySelector('#hotels '+q);if(b)b.onclick=f;};
 on('[data-hlater]',()=>{hset({later:1});destNext(d,'המלון יחכה לכם במרכז ההזמנות.');});
 on('[data-hclear]',()=>{hset(null);const m=document.querySelector('#hotels .hmore');if(m)m.open=true;});
 on('[data-hunbook]',()=>{delete PS.booked[d.id];savePS();saveX();re();decBarUpd();});
 const hb=document.querySelector('#hotels [data-hbooked]');if(hb)hb.onchange=()=>{PS.booked[d.id]=1;savePS();saveX();re();decBarUpd();toastMsg('מעולה. אפשר לשמור את מספר האישור במרכז ההזמנות.');};
 const f=document.querySelector('#hotels [data-hown]');if(f)f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value.trim();if(v)hset({h:v.slice(0,80),own:1});};
 const sv=h=>{HD[d.id]={ci:h.ci,n:h.n};try{localStorage.setItem('vp_hd',JSON.stringify(HD))}catch(e){}re();};
 document.querySelectorAll('.htab').forEach(b=>b.onclick=()=>{htier=b.dataset.t;re();});
 const ci=$('#hci');if(ci)ci.onchange=()=>{if(ci.value)sv({...hDates(d),ci:ci.value});};
 document.querySelectorAll('[data-hn]').forEach(b=>b.onclick=()=>{const h=hDates(d);sv({...h,n:Math.min(30,Math.max(1,h.n+ +b.dataset.hn))});});}

/* ---------- פאנל יעד ---------- */
let curDest=null;
function showDest(d,fly=true){coach('dest');say('נפתח: '+(d&&d.he||''));setHash('#/d/'+d.id);setView('dest');
 curDest=d;const r=recDays(d);$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;
 el.innerHTML=`${retBar()}<button class="back" id="pback">→ כל היעדים</button>
 <figure class="hero"><img src="${heroM(d)}" data-g="${heroL(d)}" alt="${esc(d.he)}" decoding="async" fetchpriority="high"><figcaption>${heroP(d)?CRD(heroP(d)):credit(d.id+'-hero')}</figcaption></figure>
 <div class="reg">${esc(d.region)}</div>
 <h2>${esc(d.he)}${d.tier==='niche'?'<span class="badge">פחות מתוייר</span>':''}</h2>
 <p class="en">${viDest(d)?viLine(viDest(d)):""}<small lang="en" dir="ltr">${esc(d.en)}</small></p>${destPlanRow(d)}
 <p>${esc(d.blurb)}</p>
 <div class="days"><b>${r.n}</b><span>${r.n===1?'יום':'ימים'} מומלצים<small>${r.why.length?esc(r.why.join(' · ')):'בקצב מאוזן · '+d.days[0]+'-'+d.days[2]+' ימים'}</small></span></div>
 <div class="tagrow">${d.tags.map(t=>`<span class="${prof&&(prof.likes||[]).includes(t)?'hit':''}">${TAGS[t]}</span>`).join('')}</div>
 ${body(d)}`;
 bindHotels(d);bindPhotos(d);bindAtt(d);bindWhen(d);bindCruise();bindSouv();
 $('#pback').onclick=()=>{setHash('#/');clearPois();$('#panel').classList.remove('sheet');document.body.classList.remove('sheet-open');curDest=null;el.hidden=true;$('#pintro').hidden=false;refreshPins();map&&map.flyTo({padding:{top:0,bottom:0,left:0,right:0},center:[106.1,16.1],zoom:startZoom(),pitch:42,bearing:-6,duration:1600});};
 refreshPins();
 showPois(d,fly);
 $('#panel').scrollTop=0;
}

/* ---------- נקודות עניין על המפה ---------- */
let poiMk=[],poiPop=null;
const padFor=()=>innerWidth<980?{bottom:Math.round(innerHeight*.56)+20,top:70,left:30,right:30}:{top:80,bottom:60,left:70,right:70};
function clearPois(){clearZones();poiMk.forEach(m=>m.remove());poiMk=[];foodMk.forEach(m=>m.remove());foodMk=[];const cf=document.getElementById('cityf');if(cf)cf.hidden=true;if(poiPop){poiPop.remove();poiPop=null;}$('#map')&&$('#map').classList.remove('exploring');}
function showPois(d,fly){
 clearPois();if(!map||!window.maplibregl)return;
 const A=ATT(d).filter(x=>x.ll);$('#map').classList.add('exploring');if(d.id==='halong')showZones();
 A.forEach(x=>{const el=document.createElement('button');el.type='button';el.className='poi'+(x.extra?' ex':'')+(ageNote(x)||(x.ss&&x.ss.off)?' warn':'')+(x.boat?' sea':'');el.dataset.i=x.i;
  el.setAttribute('aria-label',(x.i+1)+' '+x.n);el.innerHTML=`<span class="pn">${x.i+1}</span> <span class="pl">${esc(x.n)}</span>`;
  el.onclick=e=>{e.stopPropagation();openPoi(d,x.i,false);};
  poiMk.push(new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(x.ll).addTo(map));el.setAttribute('aria-label',(x.i+1)+' '+x.n);});
 cityF='all';showCity(d);setTimeout(poiMarks,50);if(map.once)map.once('idle',declutter);[700,1800,3500].forEach(t=>setTimeout(declutter,t));
 if(!fly)return;
 const b=new maplibregl.LngLatBounds(d.ll,d.ll);A.forEach(x=>b.extend(x.ll));
 map.fitBounds(b,{padding:padFor(),maxZoom:13,pitch:55,bearing:-15,duration:2200,essential:true});
}
/* שכבת עיר: אוכל וספא על המפה, עם סינון */
let cityF='all',foodMk=[];
const FGL={star:'כוכב מישלן',green:'כוכב ירוק של מישלן',bib:'ביב גורמן של מישלן',fam:'מקום מפורסם',loc:'המקומיים ממליצים',spa:'עיסוי וספא'};
function cityItems(d){const LL=(window.VP_FOODLL||{})[d.id]||{};const F=(window.VP_FOOD||{})[d.id]||{};const out=[];
 ['star','green','bib','fam','loc'].forEach(g=>(F[g]||[]).forEach(r=>{if(LL[r[0]])out.push({k:'food',g,r,ll:LL[r[0]]});}));
 ((window.VP_SPA||{})[d.id]||[]).forEach(r=>{if(LL[r[0]])out.push({k:'spa',g:'spa',r,ll:LL[r[0]]});});return out;}
// סידור המפה: נקודות קרובות נפרשות במניפה קטנה כדי שכולן יהיו לחיצות, ושמות שמתנגשים מוסתרים לפי חשיבות (מופיעים בריחוף או בבחירה)
let decT=null;const declutter=()=>{clearTimeout(decT);decT=setTimeout(declutterNow,60);};
function declutterNow(){if(!map||!map.project)return;
 // 1. נקודות (אטרקציות ואוכל): מניפה לנקודות שנופלות כמעט באותו מקום
 const M=[...poiMk,...foodMk].filter(m=>m.getLngLat&&!m.getElement().hidden);
 // היעד עצמו מוסתר כשרואים את המקומות בתוכו, כדי שלא יכסה אותם
 for(const d of D){const el=pins[d.id];if(el)el.classList.toggle('pcur',!!(curDest&&curDest.id===d.id&&poiMk.length));}
 // הזזה מינימלית: רק נקודות שנוגעות זו בזו נדחפות הצידה, כל אחת קרוב ככל האפשר למקום האמיתי שלה
 const P=M.map(m=>({m,p:map.project(m.getLngLat()),f:m.getElement().classList.contains('fpin')}));
 P.forEach((o,k)=>{o.q={x:o.p.x+(k%3-1)*.01,y:o.p.y+((k>>1)%3-1)*.01};});
 for(let it=0;it<120;it++){let moved=false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i].q,b=P[j].q;let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<32){if(d<.05){const an=(i*7+j*3)%12/12*2*Math.PI;dx=Math.cos(an);dy=Math.sin(an);d=1;}
   const wi=P[i].f&&!P[j].f?.8:!P[i].f&&P[j].f?.2:.5;const k=(32-d)/d;a.x-=dx*k*wi;a.y-=dy*k*wi;b.x+=dx*k*(1-wi);b.y+=dy*k*(1-wi);moved=true;}}if(!moved)break;}
 // הזזה מוגבלת: נקודה לעולם לא מוצגת רחוק מהמיקום האמיתי שלה (עד 16 פיקסלים). בזום רחוק הן חופפות, וזום מקרוב פורש אותן
 P.forEach(o=>{let dx=o.q.x-o.p.x,dy=o.q.y-o.p.y;const r=Math.hypot(dx,dy);if(r>16){dx*=16/r;dy*=16/r;}o.m.setOffset&&o.m.setOffset([Math.round(dx),Math.round(dy)]);});
 // 2. שמות: הכי חשובים קודם, ומה שמתנגש עם שם שכבר הוצג נעלם
 requestAnimationFrame(()=>{const box=document.getElementById('map');if(!box)return;const W=box.getBoundingClientRect();
  const L=[];const add=(el,lab,pri)=>{if(!el||el.hidden||!lab)return;lab.classList.remove('lhide');L.push({el,lab,pri});};
  for(const d of D){const el=pins[d.id];if(!el||el.classList.contains('chid'))continue;const inR=R.stops.some(s=>s.id===d.id);add(el,el.querySelector('.nm'),(inR?300:0)+(d.tier==='core'?200:100)+(curDest&&curDest.id===d.id?500:0));}
  poiMk.forEach(m=>{const el=m.getElement();const i=+el.dataset.i;add(el,el.querySelector('.pl'),(el.classList.contains('on')?900:0)+(el.classList.contains('rec')?80:0)+60-Math.min(50,i));});
  foodMk.forEach(m=>{const el=m.getElement();add(el,el.querySelector('.pl'),(el.classList.contains('on')?900:0)+(el.classList.contains('mich')?30:10));});
  const obst=[...legMk.map(m=>m.getElement().getBoundingClientRect()),...[...poiMk,...foodMk].filter(m=>!m.getElement().hidden).map(m=>{const n=m.getElement().querySelector('.pn');return n&&n.getBoundingClientRect();}).filter(Boolean)];
  const hit=(a,b)=>!(a.right<b.left+1||a.left>b.right-1||a.bottom<b.top+1||a.top>b.bottom-1);
  const placed=[];L.sort((a,b)=>b.pri-a.pri).forEach(o=>{const r=o.lab.getBoundingClientRect();if(!r.width)return;
   const out=r.right<W.left||r.left>W.right||r.bottom<W.top||r.top>W.bottom;const own=o.el.querySelector('.pn,.ic');const or=own&&own.getBoundingClientRect();
   const bad=placed.some(p=>hit(r,p))||obst.some(b=>hit(r,b)&&!(or&&Math.abs(b.left-or.left)<1&&Math.abs(b.top-or.top)<1));
   if(bad&&o.pri<900&&!out)o.lab.classList.add('lhide');else placed.push(r);});});}
function showCity(d){foodMk.forEach(m=>m.remove());foodMk=[];if(!map||!window.maplibregl)return;const lkF=R.stops.some(z=>z.id===d.id)&&decState(d).lkE;if(lkF&&cityF==='food')cityF='all';const I=cityItems(d).filter(x=>!(lkF&&x.k==='food'));
 let bar=document.getElementById('cityf');if(!bar){bar=document.createElement('div');bar.id='cityf';$('#mapcard').appendChild(bar);}
 if(!I.length){bar.hidden=true;return;}const nF=I.filter(x=>x.k==='food').length,nS=I.filter(x=>x.k==='spa').length;
 bar.hidden=false;bar.innerHTML=[['all','הכל'],['att','מה עושים'],nF?['food',`אוכל · ${nF}`]:null,nS?['spa',`ספא · ${nS}`]:null].filter(Boolean).map(([k,t])=>`<button type="button" class="chip${cityF===k?' on':''}" data-cf="${k}">${t}</button>`).join('');
 bar.querySelectorAll('[data-cf]').forEach(b=>b.onclick=()=>{cityF=b.dataset.cf;showCity(d);});
 I.forEach(x=>{const el=document.createElement('button');el.type='button';el.className='poi fpin '+x.k+(x.g==='star'||x.g==='green'?' mich':'');el.setAttribute('aria-label',x.r[0]);
  el.innerHTML=`<span class="pn">${x.k==='spa'?'✿':x.g==='star'||x.g==='green'?'★':svg('food')}</span><span class="pl">${esc(x.r[0])}</span>`;el.hidden=!(cityF==='all'||cityF===x.k);
  el.onclick=e=>{e.stopPropagation();showPlacePanel(d,x);};foodMk.push(new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(x.ll).addTo(map));el.setAttribute('aria-label',x.r[0]);});
 poiMk.forEach(m=>{m.getElement().hidden=!(cityF==='all'||cityF==='att');});declutter();}
function showPlacePanel(d,x){const r=x.r;let P=document.getElementById('poid');if(!P){P=document.createElement('section');P.id='poid';P.setAttribute('role','dialog');P.setAttribute('aria-label','פרטי המקום');document.body.appendChild(P);}
 const mob=innerWidth<980;P.className=mob?'pmob':'pdesk';if(!mob){const rc=$('#panel').getBoundingClientRect();P.style.cssText=`top:${rc.top}px;left:${rc.left}px;width:${rc.width}px;height:${rc.height}px`;}else P.style.cssText='';
 const txt=x.k==='spa'?(r[2]||''):String(r[1]||'');const im=x.k==='food'&&window.VP_DISHOF?window.VP_DISHOF(r[0]+' '+r[1]):null;const adr=(String(r.slice(1).join(' · ')).match(/\d+[A-Za-z]?(?:\/\d+)*\s+[A-Za-zÀ-ỹĐđ][A-Za-zÀ-ỹĐđ\s]+/)||[''])[0].trim();const q=r[0].replace(/\(.*\)/,'').trim()+(adr?', '+adr:'')+', '+d.en;const wz=x.ll?`https://waze.com/ul?ll=${x.ll[1]},${x.ll[0]}&navigate=yes`:waze(q);
 P.innerHTML=`<div class="phd"><button class="pbk" type="button">→ חזרה ל${esc(d.he)}</button>${x.k==='food'?eatBtn(d.id,r[0],r[1]):''}</div><div class="pin2">
  ${im?`<div class="amhero"><img src="${esc(im.u)}" alt="${esc('מנה להמחשה: '+r[0])}"><div class="amt"><span>${esc(FGL[x.g])}</span><h2>${esc(r[0])}</h2></div>${im.ai?'<i class="aib aibig">הדמיית AI</i>':''}</div>`:`<div class="amb" style="padding-bottom:0"><small class="rk">${esc(FGL[x.g])}</small><h2>${esc(r[0])}</h2></div>`}
  <div class="amb"><p class="amlead">${bd(txt)}</p>${x.k==='spa'&&r[1]?`<p class="bnote2">${bd(r[1])}</p>`:''}${x.k==='spa'&&r[3]?`<p><b>מחיר:</b> ${esc(r[3])}</p>`:''}${x.k==='food'&&r[2]?`<p><b>רמת מחירים:</b> ${PR[r[2]]}</p>`:''}
  <a class="cta gbtn" href="${esc(gmaps(q))}" target="_blank" rel="noopener">★ דירוג, ביקורות ושעות בגוגל ↗</a>
  <div class="nav amnav"><a href="${esc(gmaps(q))}" class="nv" target="_blank" rel="noopener">${svg('pin')}<span>מפות</span></a><a href="${esc(wz)}" class="nv" target="_blank" rel="noopener">${svg('nav')}<span>Waze</span></a></div>
  ${im?`<p class="hsrc">בתמונה: מנת הדגל להמחשה, לא מהמקום עצמו. ${CRD(im)}</p>`:''}</div></div>`;
 const prevF=P.hidden?document.activeElement:P._prevF;P._prevF=prevF;P.hidden=false;P.scrollTop=0;document.body.classList.add('poi-open');setTimeout(()=>{const f=P.querySelector('.pbk');if(f)f.focus({preventScroll:true});},60);const close=()=>{P.hidden=true;document.body.classList.remove('poi-open');try{const pf=P._prevF;P._prevF=null;if(pf&&pf.focus&&document.contains(pf))pf.focus({preventScroll:true});}catch(e){}};P._close=close;P.querySelector('.pbk').onclick=close;
 if(map)map.easeTo({center:x.ll,zoom:Math.max(map.getZoom(),14),padding:innerWidth<980?{bottom:Math.round(innerHeight*.62)+10,top:70,left:30,right:30}:padFor(),duration:900});}
function openPoi(d,i,fly=true){
 const x=ATT(d).find(a=>a.i===i);if(!x||!x.ll||!map)return;
 poiMk.forEach(m=>m.getElement().classList.toggle('on',+m.getElement().dataset.i===i));
 const im=photos(d).find(e=>e.a===i);
 if(poiPop){poiPop.remove();poiPop=null;}
 showPoiPanel(x.did,x.i);
 if(fly)map.flyTo({center:x.ll,zoom:Math.max(map.getZoom(),12.5),padding:innerWidth<980?{bottom:Math.round(innerHeight*.62)+10,top:70,left:30,right:30}:padFor(),pitch:60,duration:1500,essential:true});
}
function bindAtt(d){
 document.querySelectorAll('#pdest .todo li').forEach(li=>li.onclick=e=>{if(e.target.closest('.tthumb,a,.more'))return;
  const i=+li.dataset.i;const was=li.classList.contains('on');document.querySelectorAll('#pdest .todo li').forEach(l=>l.classList.toggle('on',l===li&&!was));
  if(!was)openPoi(d,i);});
 const q=document.querySelector('#pdest [data-quiz]');if(q)q.onclick=openQuiz;
}

/* ---------- סינון ---------- */
let filt=null;
function renderFilters(){
 const keys=Object.keys(TAGS);
 const hits=filt?D.filter(d=>d.tags.includes(filt)):[];
 $('#filters').innerHTML=`<span class="flab">איזה סוג יעד?</span><button class="chip${!filt?' on':''}" data-t="">הכל</button>`+keys.map(k=>`<button class="chip${filt===k?' on':''}" data-t="${k}">${TAGS[k]}</button>`).join('')
; let fr=$('#fres');if(!fr){fr=document.createElement('div');fr.id='fres';$('#filters').after(fr);}
 fr.hidden=!filt;fr.innerHTML=(filt?`<div class="fres"><b>${hits.length} יעדים מתאימים ל"${TAGS[filt]}"</b> <span>מודגשים במפה, השאר מעומעמים:</span> ${hits.map(d=>`<button class="fgo" data-go="${d.id}">${esc(d.he)}</button>`).join('')}<button class="fx" aria-label="ביטול הסינון">✕</button></div>`:'');
 const on=$('#filters .chip.on');if(on&&filt)on.scrollIntoView({inline:'center',block:'nearest'});
 fr.querySelectorAll('[data-go]').forEach(c=>c.onclick=()=>showDest(byId(c.dataset.go)));if(fr.querySelector('.fx'))fr.querySelector('.fx').onclick=()=>{filt=null;renderFilters();refreshPins();};
 $('#filters').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{filt=c.dataset.t||null;
  if(curDest&&$('#pback'))$('#pback').click(); // חוזרים למבט על כל המדינה כדי לראות את ההדגשה
  renderFilters();refreshPins();});
}

/* ---------- מפה ---------- */
const startZoom=()=>innerWidth<640?4.55:5.2;
const STYLE={version:8,
 sources:{
  omt:{type:'vector',url:'https://tiles.openfreemap.org/planet'},
  sat:{type:'raster',tiles:['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg'],tileSize:256,maxzoom:8,attribution:'Imagery: NASA Blue Marble (GIBS)'},
  dem:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],tileSize:256,encoding:'terrarium',maxzoom:13,attribution:'<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain: Mapzen/AWS and sources</a>'}
 },
 layers:[
  {id:'bg',type:'background',paint:{'background-color':'#0b3f6b'}},
  {id:'sat',type:'raster',source:'sat',paint:{'raster-saturation':.25,'raster-contrast':.12,'raster-brightness-min':.04,'raster-opacity':['interpolate',['linear'],['zoom'],7.5,1,10,.55]}},
  {id:'wood',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','wood','forest'],paint:{'fill-color':'#1d5a33','fill-opacity':['interpolate',['linear'],['zoom'],7,0,9,.45]}},
  {id:'farm',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','farmland','grass'],paint:{'fill-color':'#4d7a3a','fill-opacity':['interpolate',['linear'],['zoom'],7,0,9,.35]}},
  {id:'urban',type:'fill',source:'omt','source-layer':'landuse',filter:['in','class','residential','commercial','industrial'],paint:{'fill-color':'#c9b48a','fill-opacity':['interpolate',['linear'],['zoom'],7,0,10,.35]}},
  {id:'hill',type:'hillshade',source:'dem',minzoom:6,paint:{'hillshade-shadow-color':'#021612','hillshade-highlight-color':'#f5c46a','hillshade-accent-color':'#06302a','hillshade-exaggeration':.35}},
  {id:'water',type:'fill',source:'omt','source-layer':'water',paint:{'fill-color':['interpolate',['linear'],['zoom'],6,'#0a6f86',10,'#12a3b0'],'fill-opacity':['interpolate',['linear'],['zoom'],6.5,0,9,.9]}},
  {id:'rivers',type:'line',source:'omt','source-layer':'waterway',minzoom:6,paint:{'line-color':'#2fb3c2','line-width':['interpolate',['linear'],['zoom'],6,.4,10,1.6]}},
  {id:'roads',type:'line',source:'omt','source-layer':'transportation',minzoom:7,filter:['in','class','motorway','trunk','primary'],paint:{'line-color':'#f5a524','line-opacity':.22,'line-width':['interpolate',['linear'],['zoom'],7,.5,12,2]}},
  {id:'border',type:'line',source:'omt','source-layer':'boundary',filter:['all',['==','admin_level',2],['!=','maritime',1]],paint:{'line-color':'#f5a524','line-width':['interpolate',['linear'],['zoom'],4,1.2,9,2.4],'line-opacity':.75,'line-blur':.4}}
 ],
 sky:{'sky-color':'#0a2a44','horizon-color':'#3b8fb0','fog-color':'#0a2236','sky-horizon-blend':.6,'horizon-fog-blend':.7,'fog-ground-blend':.4}
};
let map=null;const pins={};
function refreshPins(){
 for(const d of D){const el=pins[d.id];if(!el)continue;
  el.classList.toggle('act',curDest&&curDest.id===d.id);
  el.classList.toggle('dim',!!filt&&!d.tags.includes(filt));
  const m=match(d);el.classList.toggle("match",!!m&&m.p>=85);
  const pc=el.querySelector('.pct');if(pc){pc.textContent=m?m.p+'%':'';pc.hidden=!m;}pinLab(d);}
}
const CTY=[['סין',[107.6,23.25]],['סין',[104.6,23.55],'far2'],['לאוס',[103.35,19.9]],['לאוס',[106.0,15.7],'far2'],['קמבודיה',[104.85,12.75]],['תאילנד',[102.55,15.4]]];
function initMap(){
 if(!window.maplibregl){$('#map').innerHTML='<p style="padding:24px">המפה לא נטענה. נסו לרענן.</p>';return;}
 const COOP=matchMedia('(pointer:coarse)').matches||innerWidth<980;
 map=window.__vpmap=new maplibregl.Map({container:'map',cooperativeGestures:COOP,locale:{'NavigationControl.ZoomIn':'הגדלה','NavigationControl.ZoomOut':'הקטנה','NavigationControl.ResetBearing':'איפוס כיוון','AttributionControl.ToggleAttribution':'קרדיטים של המפה','Map.Title':'מפת וייטנאם','Marker.Title':'נקודה במפה','GeolocateControl.FindMyLocation':'המיקום שלי','FullscreenControl.Enter':'מסך מלא','FullscreenControl.Exit':'יציאה ממסך מלא','CooperativeGesturesHandler.WindowsHelpText':'להגדלה: Ctrl + גלגלת','CooperativeGesturesHandler.MacHelpText':'להגדלה: ⌘ + גלגלת','CooperativeGesturesHandler.MobileHelpText':'להזזה: שתי אצבעות, או "הגדלה" למסך מלא'},style:STYLE,pixelRatio:Math.min(devicePixelRatio||1,innerWidth<980?1.5:2),renderWorldCopies:false,fadeDuration:200,trackResize:false,center:[106.1,16.1],zoom:startZoom(),pitch:42,bearing:-6,maxPitch:75,minZoom:3.5,maxZoom:14,
  maxBounds:[[96,4],[116,27]],attributionControl:{compact:true,customAttribution:'© OpenFreeMap © OpenMapTiles © OpenStreetMap'}});
 /* באנדרואיד שורת הכתובת משנה את גובה החלון בכל גלילה. המפה מתעדכנת רק כשהמסגרת שלה באמת משתנה, אחרת היא מהבהבת */
 {const box=$('#map');let lw=0,lh=0,rq=0;const fit=()=>{rq=0;const w=box.clientWidth,h=box.clientHeight;if(!w||!h||(w===lw&&Math.abs(h-lh)<2))return;lw=w;lh=h;map.resize();};if('ResizeObserver' in window)new ResizeObserver(()=>{if(!rq)rq=requestAnimationFrame(fit);}).observe(box);else addEventListener('resize',()=>{if(!rq)rq=requestAnimationFrame(fit);});}
 map.on('load',()=>setTimeout(()=>document.querySelectorAll('.maplibregl-ctrl-attrib').forEach(a=>a.classList.remove('maplibregl-compact-show')),50));
 if(!COOP&&maplibregl.NavigationControl)try{map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-left');}catch(e){}
 const far=()=>$('#map').classList.toggle('far',map.getZoom()<6.3);
 map.on('zoom',far);
 setTimeout(()=>{if(!$('#mapcard').classList.contains('ready'))$('#mapcard').classList.add('slow');},12000);
 if(innerWidth<640&&map.setPadding)map.setPadding({top:48,bottom:40,left:0,right:0});
 map.on('load',()=>{if(curView==='map'&&R.stops.length)setTimeout(()=>{if(curView==='map'&&R.stops.length)drawRoute(true);},300);});
 map.on('load',()=>{far();$('#mapcard').classList.add('ready');$('#mapcard').classList.remove('slow');if(curView==='map'&&!curDest&&!/^#\/./.test(location.hash)){const c=homeCam();if(map.jumpTo)map.jumpTo({...c,pitch:36});}
  // תלת-ממד רק כשמתקרבים: חוסך עשרות אריחי גובה וזמן עיבוד בתצוגת המדינה
  let ter=false;const terr=()=>{const z=map.getZoom();if(z>=6.8&&!ter&&innerWidth>=980&&!matchMedia('(pointer:coarse)').matches){ter=true;map.setTerrain({source:'dem',exaggeration:1.6});}else if(z<6.2&&ter){ter=false;map.setTerrain(null);}};
  map.on('zoomend',terr);terr();
  for(const d of D){
   const el=document.createElement('button');el.className='pin '+d.tier;el.type='button';
   el.innerHTML=`<span class="peek"><img data-src="${heroS(d)}" alt=""></span><span class="ic">${svg(d.icon)}</span><span class="nm">${esc(d.he)}<span class="pct" hidden></span></span>`;
   el.onclick=e=>{e.stopPropagation();showDest(d);};
   el.addEventListener('mouseenter',()=>{const im=el.querySelector('.peek img');if(im&&!im.src)im.src=im.dataset.src;},{once:true});
   pins[d.id]=el;new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat(d.ll).addTo(map);el.removeAttribute('aria-label');
  }
  refreshPins();cluster();map.on('moveend',cluster);map.on('moveend',declutter);
  // שמות המדינות השכנות, במקום המקובל
  CTY.forEach(([n,ll,cls])=>{const el=document.createElement('div');el.className='cty '+(cls||'');el.textContent=n;el.setAttribute('aria-hidden','true');new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(ll).addTo(map);});
 });
 // הטיה עדינה עם העכבר
 const card=$('#mapcard');
 // הוסרה הטיית העכבר: כל תזוזה גרמה לציור מחדש של המפה
}

function pinLab(d,extra){const el=pins[d.id];if(!el)return;const pc=el.querySelector('.pct');const p=pc&&!pc.hidden?pc.textContent:'';el.setAttribute('aria-label',[d.he+p,el.dataset.more||'',p?'התאמה '+p:'',extra||''].filter(Boolean).join(' '));}
/* קיבוץ סיכות בזום רחוק: סיכות קרובות מדי מתאחדות לסיכה אחת עם מונה, ולחיצה מקרבת */
let cluMode=false;
function cluster(){if(!map||!map.project)return;const on=map.getZoom()<6.3&&curView!=='plan2'&&!curDest;
 D.forEach(d=>{const el=pins[d.id];if(el){el.classList.remove('chid');delete el.dataset.more;el.onclick=e=>{e.stopPropagation();showDest(d);};pinLab(d);}});
 if(!on)return;
 const P=D.filter(d=>pins[d.id]).map(d=>({d,p:map.project(d.ll),core:d.tier!=='niche'})).sort((a,b)=>b.core-a.core);
 const G=[];for(const o of P){const g=G.find(g=>Math.hypot(g[0].p.x-o.p.x,g[0].p.y-o.p.y)<46);if(g)g.push(o);else G.push([o]);}
 G.filter(g=>g.length>1).forEach(g=>{const lead=pins[g[0].d.id];lead.dataset.more='+'+(g.length-1);
  g.slice(1).forEach(o=>pins[o.d.id].classList.add('chid'));
  pinLab(g[0].d,'ועוד: '+g.slice(1).map(o=>o.d.he).join(', ')+'. לחיצה מקרבת');
  lead.onclick=e=>{e.stopPropagation();const b=new maplibregl.LngLatBounds();g.forEach(o=>b.extend(o.d.ll));map.fitBounds(b,{padding:innerWidth<640?{top:90,bottom:80,left:50,right:50}:120,maxZoom:7.2,duration:900});};});}

/* ---------- בונה מסלול ---------- */
const SPINE=['hagiang','caobang','sapa','hanoi','ninhbinh','halong','phongnha','hue','danang','hoian','quynhon','nhatrang','dalat','muine','hcmc','mekong','phuquoc','condao'];
const REG={hagiang:'N',caobang:'N',sapa:'N',hanoi:'N',ninhbinh:'N',halong:'N',phongnha:'C',hue:'C',danang:'C',hoian:'C',quynhon:'C',nhatrang:'S',dalat:'S',muine:'S',hcmc:'S',mekong:'S',phuquoc:'S',condao:'S'};
const RNAME={N:'הצפון',C:'המרכז',S:'הדרום'};
const RIN={N:'בצפון',C:'במרכז',S:'בדרום'};
const ISLAND={phuquoc:1,condao:1};
const GATE={hanoi:1,danang:1,hcmc:1,phuquoc:1};
const LAND={hanoi:'האנוי',danang:'דה נאנג',hcmc:'הו צ\'י מין',phuquoc:'פו קוק'};
// ערך בסיסי: כמה היעד "חובה" לביקור ראשון בווייטנאם (1-10)
const VAL={hanoi:9,hoian:9,halong:9,ninhbinh:8,sapa:7,phuquoc:7,hue:6.5,hcmc:6.5,hagiang:6,phongnha:6,danang:6,mekong:5.5,dalat:5.5,nhatrang:4.5,caobang:4.5,muine:4,quynhon:4,condao:4};
// קבוצות דומות: יעד שני מאותו סוג שווה פחות
const KIND={hanoi:'city',hcmc:'city',danang:'beach',phuquoc:'beach',nhatrang:'beach',muine:'beach',quynhon:'beach',condao:'beach',sapa:'mount',hagiang:'mount',caobang:'mount',dalat:'mount'};
const SIMILAR={sapa:['hagiang','caobang'],hagiang:['sapa','caobang'],caobang:['hagiang','sapa'],halong:['ninhbinh'],ninhbinh:['halong'],phuquoc:['nhatrang','condao','quynhon'],nhatrang:['quynhon','muine','phuquoc'],muine:['nhatrang','dalat'],quynhon:['nhatrang','danang'],condao:['phuquoc'],danang:['hoian','quynhon'],hue:['hoian','phongnha'],dalat:['sapa','muine'],mekong:['hcmc'],hcmc:['mekong'],hanoi:['ninhbinh'],hoian:['hue','danang'],phongnha:['hue']};
const byId=id=>D.find(x=>x.id===id);
const km=(a,b)=>{const R=6371,r=Math.PI/180,[x1,y1]=a.ll,[x2,y2]=b.ll;const dl=(y2-y1)*r,dn=(x2-x1)*r;const h=Math.sin(dl/2)**2+Math.cos(y1*r)*Math.cos(y2*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
const MOUNT={hagiang:1,caobang:1,sapa:1,dalat:1,phongnha:1};
// נמל התעופה הקרוב לכל יעד: [קוד, שם, שעות נסיעה מהיעד לשדה]
const APT={hanoi:['HAN','נוי באי',.75],halong:['HAN','נוי באי',3],ninhbinh:['HAN','נוי באי',2.5],sapa:['HAN','נוי באי',5.5],hagiang:['HAN','נוי באי',6.5],caobang:['HAN','נוי באי',6.5],phongnha:['VDH','דונג הוי',1],hue:['HUI','פו באי',.5],danang:['DAD','דה נאנג',.3],hoian:['DAD','דה נאנג',.9],quynhon:['UIH','פו קאט',.8],nhatrang:['CXR','קאם ראן',.8],dalat:['DLI','ליין קואנג',.6],muine:['SGN','טאן סון נהאט',4],hcmc:['SGN','טאן סון נהאט',.6],mekong:['VCA','קאן טו',.4],phuquoc:['PQC','פו קוק',.3],condao:['VCS','קון דאו',.3]};
const LEGM={};
// קווים ישירים בין שדות (קירוב): האנוי, הו צ'י מין ודה נאנג הם המרכזים
// קווים ישירים מאומתים (FlightConnections, נובמבר 2026): טיסות בחודש בכל כיוון, וחודשי עונה לקווים עונתיים
const FRT={'HAN-SGN':[880],'DAD-HAN':[880],'DAD-SGN':[849],'HAN-HUI':[138],'HUI-SGN':[229],'HAN-VDH':[46],'SGN-VDH':[67],'CXR-VDH':[13,[11,12,1,2,3]],
 'HAN-UIH':[78],'SGN-UIH':[151],'CXR-HAN':[335],'CXR-SGN':[237],'CXR-DAD':[59],'CXR-PQC':[47,[11,12,1,2,3]],'DLI-HAN':[210],'DLI-SGN':[170],'DAD-DLI':[46],'DLI-VCA':[30,[11,12,1,2,3]],
 'HAN-VCA':[89],'DAD-VCA':[37],'PQC-VCA':[17],'VCA-VCS':[17],'HAN-PQC':[393],'PQC-SGN':[671],'DAD-PQC':[123],'SGN-VCS':[361]};
const APN={HAN:'האנוי',SGN:'הו צ\'י מין',DAD:'דה נאנג',HUI:'הואה',VDH:'דונג הוי',UIH:'קווי נון',CXR:'נה טראנג',DLI:'דה לאט',VCA:'קאן טו',PQC:'פו קוק',VCS:'קון דאו'};
const APLL={HAN:[105.807,21.221],SGN:[106.652,10.819],DAD:[108.199,16.044],HUI:[107.703,16.402],VDH:[106.591,17.515],UIH:[109.042,13.955],CXR:[109.219,11.998],DLI:[108.367,11.75],VCA:[105.711,10.085],PQC:[103.993,10.171],VCS:[106.633,8.732]};
function froute(x,y){const r=FRT[[x,y].sort().join('-')];if(!r)return null;const m=curMonth();if(r[1]&&m&&!r[1].includes(m))return null;return r;}
const freqT=r=>r[0]>=120?'הרבה טיסות ביום':r[0]>=55?'כמה טיסות ביום':r[0]>=28?'1-2 טיסות ביום':'כמה טיסות בשבוע';
// הגעה מהיעד לשדה: [אמצעי, תיאור, דולר מינ', מקס', ליחידה: car לרכב / pp לאדם]
const ACC2={hanoi:['car','מונית',12,18,'car'],halong:['bus','שאטל או מיניבוס משותף',12,18,'pp'],ninhbinh:['car','רכב עם נהג',35,50,'car'],sapa:['bus','מיניבוס משותף',15,22,'pp'],hagiang:['bus','מיניבוס משותף',15,22,'pp'],caobang:['bus','מיניבוס משותף',15,22,'pp'],
 phongnha:['car','מונית',25,35,'car'],hue:['car','מונית',8,12,'car'],danang:['car','מונית',3,6,'car'],hoian:['car','מונית',15,20,'car'],quynhon:['car','מונית',15,20,'car'],nhatrang:['car','מונית',15,22,'car'],
 dalat:['car','מונית',12,18,'car'],muine:['bus','אוטובוס',10,15,'pp'],hcmc:['car','מונית',6,10,'car'],mekong:['car','מונית',5,8,'car'],phuquoc:['car','מונית',4,8,'car'],condao:['car','מונית',4,8,'car']};
const HUBC={HAN:'hanoi',SGN:'hcmc',DAD:'danang'};
function flyOpt(a,b){const A=APT[a.id],B=APT[b.id];if(!A||!B||A[0]===B[0])return null;if((A[0]==='HUI'&&B[0]==='DAD')||(A[0]==='DAD'&&B[0]==='HUI'))return null;
 const fh=(x,y)=>km({ll:APLL[x]},{ll:APLL[y]})/700+.45;let path=null;const d=froute(A[0],B[0]);
 if(d)path=[[A[0],B[0],d]];else{let best=null;for(const H of ['HAN','SGN','DAD']){const r1=froute(A[0],H),r2=froute(H,B[0]);if(r1&&r2&&H!==A[0]&&H!==B[0]){const t=fh(A[0],H)+fh(H,B[0]);if(!best||t<best.t)best={t,p:[[A[0],H,r1],[H,B[0],r2]]};}}if(!best)return null;path=best.p;}
 const p=party();const pax=Math.max(1,p.ad+p.ch.length);const seg=[];let lo=0,hi=0,h=0;
 const acc=(id,ap,to)=>{const c=ACC2[id]||['car','מונית',10,20,'car'];const hh=APT[id][2];if(hh<.25)return;const per=c[4]==='car'?Math.ceil(pax/4):pax;
  seg.push({k:c[0],t:to?`${c[1]} לשדה ${APN[ap]}`:`${c[1]} מהשדה ל${byId(id).he}`,h:hh,c:`כ-${c[2]}-${c[3]} דולר ${c[4]==='car'?'לרכב':'לאדם'}`});lo+=c[2]*per/pax;hi+=c[3]*per/pax;h+=hh;};
 acc(a.id,A[0],1);h+=1.6; // הגעה מוקדמת לשדה
 path.forEach(([x,y,r],j)=>{const t=fh(x,y),k=km({ll:APLL[x]},{ll:APLL[y]});seg.push({k:'fly',t:`טיסה${path.length===1?' ישירה':''} מ${APN[x]} ל${APN[y]}`,h:t,c:`כ-${k<700?'35-80':'50-110'} דולר לאדם`,f:freqT(r)});lo+=k<700?35:50;hi+=k<700?80:110;h+=t;
  if(j<path.length-1){seg.push({k:'wait',t:`החלפת מטוס ב${APN[y]}`,h:2.2});h+=2.2;}});
 h+=.4;acc(b.id,B[0],0);
 const via=path.length>1;const rare=path.some(x=>x[2][0]<28);
 return {k:'fly',lo,hi,name:via?'טיסה עם החלפה':'טיסה',h,c:`סה"כ כ-${Math.round(lo/5)*5}-${Math.round(hi/5)*5} דולר לאדם`,night:false,seg,via:via?path[0][1]:null,rare,
  det:seg.filter(x=>x.k!=='wait').map(x=>x.t).join(' ← ')+(rare?'. הקו פועל רק כמה פעמים בשבוע, כדאי לבדוק תאריכים לפני שקובעים':''),combo:seg.length>1};}

function roadKm(a,b){const R1=(window.VP_RJ||{})[a.id+'>'+b.id]||(window.VP_RJ||{})[b.id+'>'+a.id];if(R1)return R1[0];const q=typeof rjPath==='function'?rjPath(a.id,b.id):null;if(q&&q.length>1){let s=0;for(let i=1;i<q.length;i++)s+=km({ll:q[i-1]},{ll:q[i]});return s*1.08;}
 const p=roadPath(a.id,b.id);if(!p)return km(a,b)*1.3;let s=0;for(let i=1;i<p.length;i++)s+=km({ll:p[i-1]},{ll:p[i]});return s*1.12;}
// תחנות רכבת: [שעות נסיעה מהיעד לתחנה, קו]
const TRN={hanoi:[.3,'SE','L'],ninhbinh:[.3,'SE'],phongnha:[1,'SE'],hue:[.2,'SE'],danang:[.2,'SE'],hoian:[1,'SE'],quynhon:[.5,'SE'],nhatrang:[.2,'SE'],muine:[.6,'SE'],hcmc:[.4,'SE'],sapa:[1,'L']};
const PORT={phuquoc:{hcmc:[6,2.5,'אוטובוס לראך זיה או הא טיין ומעבורת'],mekong:[3,2.5,'אוטובוס לראך זיה ומעבורת']},condao:{hcmc:[2.2,3.5,'הסעה לוונג טאו ומעבורת'],mekong:[2,2.5,'הסעה לטראן דה ומעבורת']}};
const KIC={fly:'plane',bus:'bus',train:'train',car:'car',boat:'boat'};
const dayCost=(h,night)=>night?.5:h>=4?.5:h>=2.5?.25:0;
const OPTM={};
function legOptions(a,b){
 const pp=party(),pax=Math.max(1,pp.ad+pp.ch.length),seats=pax+(pp.inf||0);
 const key=a.id+'>'+b.id+'|'+pmode()+'|'+curMonth()+'|'+((prof&&prof.move)||[]).join('')+'|'+pax+'.'+seats;if(OPTM[key])return OPTM[key];
 const O=[];const A=APT[a.id],B=APT[b.id];const isl=ISLAND[a.id]||ISLAND[b.id];
 // טיסה: לפי קווים מאומתים, כולל הדרך לשדה וממנו
 {const f=flyOpt(a,b);if(f)O.push(f);}
 if(!isl){const k=roadKm(a,b);const g=k/60+((MOUNT[a.id]||MOUNT[b.id])?1:.3);
  const bh=g*1.2+.5;O.push({k:'bus',name:bh>=8?'אוטובוס לילה':pax<=2?'אוטובוס או מיניבוס VIP':'אוטובוס או מיניבוס',h:bh,c:'כ-'+Math.max(5,Math.round(k*.035))+'-'+Math.max(8,Math.round(k*.06))+' דולר לאדם',night:bh>=8,
   det:bh>=8?(pax===1?'מיטה באוטובוס שינה. נוסעים בלילה וחוסכים לילה במלון':'אוטובוס שינה, נוסעים בלילה וחוסכים לילה במלון'):pax===1?'קונים מושב אחד: מיניבוס VIP משותף ("לימוזינה") או אוטובוס, עם איסוף מהמלון ברוב החברות. הכי משתלם לבד':pax===2?'שני מושבים במיניבוס VIP משותף או באוטובוס, עם איסוף מהמלון ברוב החברות':`${pax} מושבים במיניבוס או אוטובוס. מכ-6 נוסעים כדאי להשוות למיניבוס פרטי`});
  const ta=TRN[a.id],tb=TRN[b.id];
  if(ta&&tb&&a.id!==b.id){const same=ta.slice(1).some(l=>tb.slice(1).includes(l));const via=!same;const th=k*1.05/45+ta[0]+tb[0]+(via?2:0);
   if(th<30)O.push({k:'train',name:th>=8?'רכבת לילה':'רכבת',h:th,c:'כ-'+Math.max(5,Math.round(k*.035))+'-'+Math.max(10,Math.round(k*.08))+' דולר לאדם',night:th>=8,det:(th>=8?(pax===1?'מיטה בתא שינה של 4, נוסעים בלילה':pax===4?'תא שינה שלם לארבעתכם, נוסעים בלילה':pax===2?'שתי מיטות בתא שינה של 4, נוסעים בלילה':'תא שינה, נוסעים בלילה'):'נוף יפה מהחלון, נוח ובטוח')+(via?' · עם החלפה בהאנוי':'')+((ta[0]>=.6||tb[0]>=.6)?' + נסיעה קצרה מהתחנה':''),combo:ta[0]>=.6||tb[0]>=.6});}
  {const vm=seats<=3?1:seats<=6?1.3:seats<=15?1.9:3.4,vn=seats<=3?'רכב פרטי עם נהג':seats<=6?'רכב 7 מקומות עם נהג':seats<=15?'מיניבוס פרטי עם נהג':'שני מיניבוסים פרטיים';
   const c1=Math.round(k*.55*vm/10)*10,c2=Math.round(k*.8*vm/10)*10,p1=Math.round(c1/pax),p2=Math.round(c2/pax);
   O.push({k:'car',name:vn,h:g,lo:p1,hi:p2,c:pax>1?`כ-${p1}-${p2} דולר לאדם (כ-${c1}-${c2} לרכב)`:`כ-${c1}-${c2} דולר לרכב`,night:false,
    det:pax===1?'לבד זה יקר יחסית. שווה רק כשאין חלופה נוחה, או כשרוצים לעצור לאורך הדרך':pax===2?'נוח וגמיש לזוג, ועוצרים איפה שרוצים. יקר יותר מאוטובוס':pax<=4?`משתלם ל-${pax}: מחלקים את המחיר, ועוצרים איפה שרוצים`:`רכב אחד לכל ${pax} הנוסעים, יוצא זול לאדם ועוצרים איפה שרוצים`});}}
 const P=(PORT[a.id]||{})[b.id]||(PORT[b.id]||{})[a.id];
 if(P)O.push({k:'boat',name:'אוטובוס ומעבורת',h:P[0]+P[1]+.5,c:'כ-20-45 דולר לאדם',night:false,det:P[2]+'. בים סוער מבטלים לפעמים',combo:true});
 const pm=pmode();
 // גיל הזהב ופעוטות: בלי אוטובוס לילה, ונסיעה ביבשה מעל 6 שעות רק אם אין ברירה
 if(['senior','tod'].includes(pm)){const ok=O.filter(o=>!(o.k==='bus'&&o.night));if(ok.length)O.splice(0,O.length,...ok);}
 // העדפות תחבורה: מורידים אפשרויות רק אם נשארת חלופה
 if(MOV('nonight')){const ok=O.filter(o=>!o.night);if(ok.length)O.splice(0,O.length,...ok);}
 if(MOV('nofly')){const ok=O.filter(o=>o.k!=='fly');if(ok.length)O.splice(0,O.length,...ok);}
 O.forEach(o=>{o.heavy=o.h>=(o.night?13:8.5);o.cost=o.k==='fly'?(o.h<=5?.5:1):dayCost(o.h,o.night);const gr=o.k!=='fly';
  const carP=pax===1?4:pax===2?2:pax<=4?.6:-.8;
  let sc=o.h*PAIN[pm]+(o.k==='car'?carP:0)+(o.k==='fly'?1:0)-(o.night?3:0);
  if(pm==='senior'||pm==='tod'){sc=o.h*2+(o.k==='fly'?.5:0)+(o.night?(o.k==='train'?2:6):0)+(gr&&o.h>6?20:gr&&o.h>4?3:0);}
  else if(pm==='kid')sc=o.h*1.3+(o.k==='car'?Math.min(.5,carP):0)+(o.k==='fly'?1:0)-(o.night&&o.k==='train'?2.5:o.night?1:0);
  else if(pm==='bp')sc=o.h*.6+(o.k==='bus'?-1:0)+(o.k==='car'?Math.max(1,carP+1):0)+(o.k==='fly'?1.5:0)-(o.night?3:0);
  if(o.heavy)sc+=pm==='bp'?2:4;if(MOV('driver')&&o.k==='car')sc-=4;o.score=sc;});
 O.sort((x,y)=>x.score-y.score);if(O[0])O[0].rec=1;
 return OPTM[key]=O;}
function leg(a,b){
 const O=legOptions(a,b);const want=(R.lm||{})[a.id+'>'+b.id];const o=O.find(x=>x.k===want)||O[0]||{k:'car',name:'רכב',h:1,cost:0,det:''};
 const h=Math.round(o.h);
 return {mode:o.name,h:'כ-'+h+' שעות'+(o.k==='fly'?' מדלת לדלת':'')+(o.night?' (בלילה)':''),det:o.det,cost:o.cost,fly:o.k==='fly',hours:o.h,k:o.k,o};}
let R={days:14,land:'',must:[],stops:[]};
{const s=ld('vp_route',null,v=>isObj(v)&&Array.isArray(v.stops));if(s){s.stops=s.stops.filter(x=>isObj(x)&&typeof x.id==='string'&&byId(x.id)&&x.n>0).map(x=>({...x,n:Math.min(30,Math.round(x.n))}));s.days=Math.max(3,Math.min(45,+s.days||14));if(!Array.isArray(s.must))s.must=[];R=s;}}
const saveR=()=>{try{localStorage.setItem('vp_route',JSON.stringify(R))}catch(e){}if(typeof updPill==='function')updPill();};
const kidsYoung=()=>prof&&prof.who==='family'&&prof.ages&&prof.ages[0]<12;
function fitMul(d){ // התאמה לפרופיל
 const likes=(prof&&prof.likes)||[];let m=1+.3*likes.filter(t=>d.tags.includes(t)).length;
 if(kidsYoung()){if(d.id==='hagiang')m*=0.05;if(d.id==='caobang')m*=.5;if(['phuquoc','danang','hoian','halong'].includes(d.id))m*=1.15;}
 if(prof&&prof.who==='seniors'&&MOUNT[d.id])m*=.75;
 if(likes.includes('adventure')&&d.id==='hagiang')m*=1.35;
 if(prof&&prof.who==='backpackers'&&['hagiang','phongnha','dalat'].includes(d.id))m*=1.25;
 if(prof&&prof.who==='romantic'&&['hoian','phuquoc','halong','dalat'].includes(d.id))m*=1.2;
 return m;
}
function value(d,chosen){ // ערך שולי בהתחשב במה שכבר נבחר
 let v;if(prof&&!prof.skipped){if(banned(d))return 0;v=Math.pow(Math.max(0,match(d).p-40)/6,1.5)*(1+(VAL[d.id]||4)/30);}else{v=(VAL[d.id]||4)*fitMul(d);const so=seasonOf(d);if(so)v*=so.g==='G'?1.12:so.g==='B'?.55:1;}
 if(prof&&prof.endbeach&&KIND[d.id]==='beach')v*=1.35;
 const same=chosen.filter(id=>KIND[id]&&KIND[id]===KIND[d.id]).length;
 const k=R.days>=18?[.8,.6]:[.5,.3];
 if(same)v*=same===1?k[0]:k[1];
 if(R.must.includes(d.id))v+=1000;
 return v;
}
function why(d,chosen){
 const r=[];if(R.must.includes(d.id))r.push('סימנתם כיעד חובה');if(R.land===d.id)r.push('כאן נוחתים');if(R.exit===d.id&&R.exit!==R.land)r.push('מכאן עוזבים את וייטנאם');
 const mt=match(d);if(mt){r.push(...mt.plus.slice(0,3-r.length));if(!r.length&&GW.includes(d.id))r.push('שער הכניסה והיציאה הנוח');}
 else{const likes=(prof&&prof.likes)||[];const hit=likes.filter(t=>d.tags.includes(t));if((VAL[d.id]||0)>=8)r.push('מהיעדים שאסור לפספס בביקור ראשון');if(hit.length)r.push('מתאים ל'+hit.map(t=>TAGS[t]).join(' ול'));}
 return r.join(' · ')||'משלים את המסלול באזור';
}
// סדר אופטימלי: מינימום שעות נסיעה (תכנון דינמי), כולל הגעה מנמל תעופה בינלאומי ויציאה אליו
const INTL=['hanoi','hcmc'];// שערי יציאה וכניסה: האנוי והו צ'י מין, ודה נאנג (טיסות עם עצירה אחת). כך מסלול שמסתיים במרכז לא חוזר צפונה רק בשביל הטיסה
const GW=['hanoi','hcmc'];
// שער הכניסה: האנוי או הו צ'י מין (אלא אם הזינו טיסה אחרת). אם המסלול מתחיל במקום אחר, ממשיכים אליו מהשער
function entryOf(stops){const S=stops||R.stops;if(!S.length)return null;if(R.land&&byId(R.land))return R.land;const f=S[0].id;if(INTL.includes(f))return f;return INTL.map(g=>[g,legH(g,f)]).sort((a,b)=>a[1]-b[1])[0][0];}
// שער היציאה: היעד האחרון אם הוא האנוי או הו צ'י מין, אחרת השער הקרוב אליו
function exitOf(stops){const S=stops||R.stops;if(!S.length)return null;if(R.exit&&byId(R.exit))return R.exit;const l=S[S.length-1].id;if(GW.includes(l))return l;return GW.map(g=>[g,legH(l,g)-(S.some(x=>x.id===g)?2.5:0)]).sort((a,b)=>a[1]-b[1])[0][0];}
const legH=(a,b)=>{const l=leg(byId(a),byId(b));return l.hours+(l.cost>=1?4:l.cost>=.5?2:0)+(l.o&&l.o.heavy?3:0);};
const gateH=id=>INTL.includes(id)?0:Math.min(...INTL.map(g=>legH(g,id)));
const ORDM={},ORDN={};let ORDT=0;window.ordT=()=>ORDT;
// כמה מסלולים חלקיים החישוב באמת בדק (ספירה אמיתית מתוך האלגוריתם)
const ordChecks=ids=>{const k=[...ids].sort().join(',');if(ORDN[k])return ORDN[k];const n=ids.length;return n<2?0:3*n*n*(1<<(n-1));};
// עלות מעבר לסידור המסלול: זמן ועייפות, ועוד כסף, קילומטרים (כדי לא לעלות צפונה ואז לרדת שוב) וקווים נדירים
const MV={low:7,mid:14,high:35};
function legCost(a,b){const A=byId(a),B=byId(b);const l=leg(A,B);const [lo,hi]=legPP(l.o);const money=(lo+hi)/2;const t=(prof&&prof.budget)||'mid';
 return legH(a,b)+money/(MV[t]||14)+km(A,B)/260+(l.o&&l.o.rare?2:0)+(l.o&&l.o.via?1:0);}
function orderStops(ids){
 if(ids.length<2)return [...ids];
 const key=[...ids].sort().join(',')+'|'+(R.land||'')+'|'+(R.exit||'')+'|'+(prof&&prof.endbeach?'eb':'')+'|g3|'+pmode()+'|'+((prof&&prof.budget)||'mid')+'|'+curMonth();if(ORDM[key])return [...ORDM[key]];
 const n=ids.length,L=R.land&&ids.includes(R.land)?ids.indexOf(R.land):-1;
 const C=ids.map(a=>ids.map(b=>a===b?0:legCost(a,b)));
 const gws=ids.filter(id=>GW.includes(id));
 const startCost=i=>L>=0?(i===L?0:1e9):gws.length?(GW.includes(ids[i])?(INTL.includes(ids[i])?0:1.5):1e9):gateH(ids[i]);
 // סיום: בשער השני אם יש שניים, אחרת עלות החזרה לשער הקרוב (שם טסים הביתה)
 const eb=i=>prof&&prof.endbeach&&!(R.exit&&byId(R.exit))&&ids.some(x=>KIND[x]==='beach')&&KIND[ids[i]]!=='beach'?8:0;
 const endCost=i=>eb(i)+endCost0(i);
 const endCost0=i=>{const id=ids[i];if(R.exit&&byId(R.exit)){if(id===R.exit)return 0;return ids.includes(R.exit)?1e9:legCost(id,R.exit);}if(GW.includes(id))return 0;const g2=gws.length>=2&&L<0;return (g2?1.5:0)+Math.min(...GW.map(g=>legCost(id,g)-(ids.includes(g)?2.5:0)));};
 // הלד-קארפ: הסדר הזול ביותר לפי מטריצת עלויות
 let CNT=0;const hk=M=>{const FULL=1<<n,dp=new Float64Array(FULL*n).fill(1e12),par=new Int16Array(FULL*n).fill(-1);
  for(let i=0;i<n;i++)dp[(1<<i)*n+i]=startCost(i);
  for(let m=1;m<FULL;m++)for(let i=0;i<n;i++){const v=dp[m*n+i];if(v>=1e11||!(m&(1<<i)))continue;
   for(let j=0;j<n;j++){if(m&(1<<j))continue;CNT++;const nm=m|(1<<j),nv=v+M[i][j];if(nv<dp[nm*n+j]){dp[nm*n+j]=nv;par[nm*n+j]=i;}}}
  let best=-1,bv=1e12;for(let i=0;i<n;i++){const v=dp[(FULL-1)*n+i]+endCost(i);if(v<bv){bv=v;best=i;}}
  const o=[];let m=FULL-1,i=best;while(i>=0){o.unshift(i);const p=par[m*n+i];m&=~(1<<i);i=p;}return o;};
 // בלי זיגזג: מסלול שעולה צפונה (או יורד דרומה) נענש על כל קטע שחוזר אחורה
 const lat=ids.map(id=>byId(id).ll[1]);const BK=3.8;
 const pen=(o,dir)=>{if(!dir)return 0;let p=0;for(let k=1;k<o.length;k++){const d=(lat[o[k]]-lat[o[k-1]])*dir;if(d<0)p-=d*BK;}return p;};
 const cost=o=>{let c=startCost(o[0])+endCost(o[o.length-1]);for(let k=1;k<o.length;k++)c+=C[o[k-1]][o[k]];return c;};
 const dirOf=o=>{const a=lat[o[0]],idEnd=ids[o[o.length-1]];const ex=GW.includes(idEnd)?idEnd:GW.map(g=>[g,legCost(idEnd,g)]).sort((x,y)=>x[1]-y[1])[0][0];const b=byId(ex).ll[1];return b-a>1.5?1:a-b>1.5?-1:0;};
 const cand=[hk(C),...[1,-1].map(dir=>hk(C.map((r,i)=>r.map((v,j)=>v+Math.max(0,-(lat[j]-lat[i])*dir)*BK))))];
 let bo=null,bs=1e12;cand.forEach(o=>{if(o.length!==n)return;const sc=cost(o)+pen(o,dirOf(o));if(sc<bs){bs=sc;bo=o;}});
 const out=(bo||cand[0]).map(i=>ids[i]);
 ORDM[key]=out;ORDN[[...ids].sort().join(',')]=CNT;ORDT+=CNT;return [...out];
}
function travelCost(stops){let c=0;for(let i=1;i<stops.length;i++)c+=leg(byId(stops[i-1].id),byId(stops[i].id)).cost;const x=stops.length?exitOf(stops):null;if(x&&x!==stops[stops.length-1].id)c+=leg(byId(stops[stops.length-1].id),byId(x)).cost;return c;}
const hrs=st=>{let h=0;for(let i=1;i<st.length;i++)h+=legH(st[i-1].id,st[i].id);return h+(st.length?gateH(st[0].id)+gateH(st[st.length-1].id):0);};
const nightLegs=stops=>{let c=0;for(let i=1;i<stops.length;i++){const lg=leg(byId(stops[i-1].id),byId(stops[i].id));if(lg.cost>=1&&lg.o&&lg.o.night)c++;}return c;};
const total=stops=>stops.reduce((a,s)=>a+s.n,0)+nightLegs(stops);
// לתכנון בלבד: כמה זמן המסלול באמת דורש, כולל זמן נסיעה
const ttotal=stops=>stops.reduce((a,s)=>a+s.n,0)+travelCost(stops);
const planDays=d=>{let n=prof&&prof.pace==='fast'?d.days[0]:prof&&prof.pace==='slow'?Math.min(d.days[2],d.days[1]+1):d.days[1];const pm=pmode();
 if(pm==='senior'||pm==='tod')n=Math.max(n,Math.min(3,d.days[2]));else if(pm==='bp')n=Math.min(n,Math.max(1,d.days[1]));
 if(SP().work&&NOMAD.includes(d.id))n+=1;return n;};
const mkStops=ids=>orderStops(ids).map(id=>({id,n:planDays(byId(id))}));
function plan(regions){ // בונה מסלול בתוך אזורים נתונים, לפי ערך ליום
 const pool=D.filter(d=>regions.includes(REG[d.id])||R.must.includes(d.id)||R.land===d.id||R.exit===d.id).map(d=>d.id);
 let ids=[...new Set([...R.must,...(R.land?[R.land]:[]),...(R.exit?[R.exit]:[])])].filter(id=>byId(id));
 // המסלול מתחיל (וככל האפשר מסתיים) בהאנוי או בהו צ'י מין, שם השדות הבינלאומיים העיקריים
 let seeded=[];if(!ids.some(id=>GW.includes(id))){if(regions.includes('N'))seeded.push('hanoi');if(regions.includes('S'))seeded.push('hcmc');
  if(!seeded.length)seeded.push(prof&&!prof.skipped&&match(byId('hcmc')).p>match(byId('hanoi')).p?'hcmc':'hanoi');ids.push(...seeded);}
 for(;;){
  let best=null,bv=0;
  for(const id of pool){if(ids.includes(id))continue;const d=byId(id);
   if(banned(d))continue;if(prof&&!prof.skipped&&!R.must.includes(id)&&match(d).p<MINP)continue;if(kroute()==='stick'&&!R.must.includes(id)&&!chabadOk(id))continue;if(seenIt(id)&&!R.must.includes(id)&&id!==R.land&&id!==R.exit)continue; // פחות יעדים, יותר טובים
   const st=mkStops([...ids,id]);const pm=pmode();const extra=ttotal(st)-ttotal(mkStops(ids))+(hrs(st)-hrs(mkStops(ids)))*PAIN[pm]/10+.6*Math.sqrt(PAIN[pm]);
   const minT=st.reduce((a,s)=>a+byId(s.id).days[0],0)+travelCost(st);const slack=prof&&prof.pace==='slow'?1:prof&&prof.pace==='fast'?1.25:1.12;
   // יעד מהחזקים ביותר במה שהכי חשוב לכם נכנס גם אם צריך לקצר קצת יעדים אחרים
   const topHit=prof&&prof.top&&strOf(d,prof.top)>=3;
   if(minT>R.days||(ttotal(st)>R.days*slack&&!(topHit&&minT<=R.days-1)))continue;
   const v=value(d,ids)/Math.max(1,extra);if(v>bv){bv=v;best=id;}}
  if(!best)break;ids.push(best);
 }
 const st=mkStops(ids);// שער שנוסף רק בשביל הנחיתה ולא מתאים לכם: לילה אחד מספיק
 st.forEach(x=>{if(seeded.includes(x.id)&&prof&&!prof.skipped&&match(byId(x.id)).p<MINP+5)x.n=1;});const val=ids.reduce((a,id,i)=>a+value(byId(id),ids.slice(0,i)),0);
 return{st,val};
}
window.__vp={alt:ids=>{const k=R.stops;R.stops=orderStops(ids).map(id=>({id,n:2}));const o=R.stops.map((x,i)=>[x.id,easyAlt(i)]);R.stops=k;return o;},plan:o=>plan(o),value:(id,ch)=>value(byId(id),ch),total:ids=>total(mkStops(ids)),order:ids=>orderStops(ids),R:()=>R};
function autoRoute(){
 const L=R.land?REG[R.land]:null;
 let opts=[['N'],['C'],['S'],['N','C'],['C','S'],['N','S'],['N','C','S']];
 if(L)opts=opts.filter(o=>o.includes(L));if(R.exit&&REG[R.exit])opts=opts.filter(o=>o.includes(REG[R.exit]));
 // מסלולים קצרים: מעדיפים פחות אזורים
 let best=null;
 for(const o of opts){const p=plan(o);const score=p.val-(o.length-1)*(R.days<10?9:R.days<16?6:R.days<22?2.5:.5)*(prof&&prof.pace==='slow'?1.5:1);if(!best||score>best.score)best={...p,score,o};}
 R.stops=best.st;R.regions=best.o;balLast=-1;fit();saveR();
}
function fit(){ // מתאים לילות לסך הכל, לא נוגע בלילות שהמשתמש קבע
 let guard=0;const free=s=>!s.lock;
 while(total(R.stops)>R.days&&guard++<200){const s=R.stops.filter(s=>free(s)&&s.n>byId(s.id).days[0]).sort((a,b)=>b.n-a.n)[0];if(!s)break;s.n--;}
 const grow=cap=>{while(R.days-total(R.stops)>=1&&guard++<400){const s=R.stops.filter(s=>free(s)&&s.n<cap(s)).sort((a,b)=>value(byId(b.id),[])/(b.n+1)-value(byId(a.id),[])/(a.n+1)||a.n-b.n)[0];if(!s)break;s.n++;}};
 grow(s=>byId(s.id).days[2]);
 // אם עדיין נשארו לילות: עוד לילה-שניים במקומות שהכי מתאימים, כדי שלא יישארו לילות "באוויר"
 grow(s=>byId(s.id).days[2]+2);
 if(lateLand()&&R.stops[0]&&R.stops[0].id===R.land&&R.stops[0].n<2&&!R.stops[0].lock){R.stops[0].n=2;const o=R.stops.filter(s=>!s.lock&&s.n>byId(s.id).days[0]&&s!==R.stops[0]).sort((a,b)=>b.n-a.n)[0];if(o)o.n--;}
 shabFix();
}
// שומרי שבת: אף מעבר לא נופל בשבת. מזיזים לילה בין היעד הקודם לבא, בלי לשנות את סך הלילות
function arrivals(){const st=startGuess();let day=1;return R.stops.map((s,k)=>{if(k){const lg=leg(byId(R.stops[k-1].id),byId(s.id));if(lg.o&&lg.o.night)day++;}const a=day;day+=s.n;const z=new Date(st);z.setDate(z.getDate()+a-1);return {k,day:a,date:z};});}
function shabFix(){if(!SP().shab||!(prof&&prof.d1)||R.stops.length<2)return;for(let g=0;g<12;g++){const A=arrivals();const bad=A.find(x=>x.k>0&&x.date.getDay()===6);if(!bad)return;const cur=R.stops[bad.k],prv=R.stops[bad.k-1];
  if(cur.n>1&&!prv.lock){prv.n++;cur.n--;}else if(prv.n>1){prv.n--;cur.n++;}else return;}}
function shabList(){if(!SP().shab||!R.stops.length)return null;if(!(prof&&prof.d1))return [];const Z=sched();const out=[];Z.items.filter(x=>x.type==='stop').forEach(it=>it.days.forEach(dd=>{if(dd.date.getDay()===6)out.push({date:iso(dd.date),d:it.d,ch:chabadOk(it.d.id)});}));return out;}
function load(){
 const used=total(R.stops),minNeed=R.stops.reduce((a,s)=>a+(s.lock?s.n:byId(s.id).days[0]),0)+nightLegs(R.stops);
 const per=R.stops.length?R.stops.reduce((a,s)=>a+s.n,0)/R.stops.length:0;
 const fl=R.stops.filter((s,i)=>i&&leg(byId(R.stops[i-1].id),byId(s.id)).fly).length;
 if(minNeed>R.days+.01)return['over','יומרני מדי','גם במינימום של כל יעד צריך '+Math.ceil(minNeed)+' ימים, ויש לכם '+R.days+'.'];
 if(used>R.days+.01)return['over','יומרני מדי','המסלול דורש '+Math.ceil(used)+' ימים מתוך '+R.days+'.'];
 if(per<2||(fl>=3&&R.days<16))return['busy','צפוף',per<2?'בממוצע פחות משני לילות ביעד. הרבה אריזות ומעברים.':fl+' טיסות פנים במסלול קצר. אפשר לוותר על אזור אחד.'];
 if(R.days-used>=2)return['free','רגוע','נשארו '+Math.floor(R.days-used)+' ימים פנויים. אפשר להוסיף יעד או לנוח.'];
 return['ok','מאוזן','קצב טוב: מספיק זמן בכל מקום, בלי לבזבז ימים.'];
}
function suggestCut(){return R.stops.filter(s=>!R.must.includes(s.id)&&s.id!==R.land).map(s=>({s,v:value(byId(s.id),R.stops.filter(x=>x!==s).map(x=>x.id))})).sort((a,b)=>a.v-b.v)[0]?.s;}
// חלופה נוחה: יעד שנכנס בגלל ההעדפות אבל מוסיף הרבה דרך. היעד נשאר, ומציעים חלופה דומה שחוסכת שעות, עם הסבר מה מפסידים
const rawH=ids=>{if(!ids.length)return 0;const g=id=>INTL.includes(id)?0:Math.min(...INTL.map(x=>leg(byId(x),byId(id)).hours));let h=g(ids[0])+g(ids[ids.length-1]);for(let i=1;i<ids.length;i++)h+=leg(byId(ids[i-1]),byId(ids[i])).hours;return h;};
function easyAlt(i){const S=R.stops,s=S[i];if(!prof||prof.skipped||!s||S.length<2||s.id===R.land)return null;const ids=S.map(x=>x.id);
 const h0=rawH(ids),c0=hrs(S),without=ids.filter(x=>x!==s.id);const detour=h0-rawH(orderStops(without));if(detour<4)return null;
 const tp=prof&&prof.top&&STR_K.includes(prof.top)?prof.top:null;const pool=[...new Set([...(SIMILAR[s.id]||[]),...D.filter(d=>(KIND[d.id]&&KIND[d.id]===KIND[s.id])||(tp&&strOf(d,tp)>=2&&strOf(byId(s.id),tp)>=2)).map(d=>d.id)])];
 let best=null;for(const a of pool){if(ids.includes(a)||a===s.id)continue;const d=byId(a);if(!d||banned(d))continue;if(prof&&!prof.skipped&&match(d).p<MINP-10)continue;if(kroute()==='stick'&&!chabadOk(a))continue;
  const o=orderStops([...without,a]);const save=h0-rawH(o),gain=c0-hrs(o.map(id=>({id,n:1})));if(save<3||gain<2)continue;const sc=save*(d=>{const m=match(d);return m?m.p/100:1;})(d);
  const pa=match(d),ps=match(byId(s.id));if(pa&&ps&&pa.p<ps.p-30)continue;if(!best||sc>best.sc)best={a,save,pa,ps,sc};}
 if(!best)return null;const likes=(prof&&prof.likes||[]).filter(t=>STR_K.includes(t));const lost=likes.filter(t=>strOf(byId(s.id),t)>strOf(byId(best.a),t)).map(t=>TAGS[t]);
 return {...best,detour,lost};}
function altHTML(i){const st=R.stops[i],sb=st&&R.swb&&R.swb[st.id];
 if(sb&&byId(sb.id)&&!R.stops.some(z=>z.id===sb.id))return `<div class="ralt swb">${LINO('idea','lside')}<p><b>החלפתם את ${esc(byId(sb.id).he)} ב${esc(byId(st.id).he)}.</b> רוצים לחזור למה שהיה?</p><button type="button" class="ghost sm" data-sw="${sb.id}" data-i="${i}" data-back="1" data-n="${sb.n}" data-must="${sb.must?1:0}">להחזיר את ${esc(byId(sb.id).he)}</button></div>`;
 const x=easyAlt(i);if(!x)return '';const d=byId(R.stops[i].id),a=byId(x.a);const H=n=>`כ-${Math.round(n)} שעות`;
 const cost=x.pa&&x.ps?(x.pa.p>=x.ps.p?'ומתאים לכם לא פחות.':`אבל ההתאמה להעדפות שלכם יורדת (${x.ps.p}% ← ${x.pa.p}%)${x.lost.length?`: פחות ${x.lost.join(', ')}`:''}.`):'';
 return `<div class="ralt">${LINO('idea','lside')}<p><b>${esc(d.he)} נשאר במסלול כי הוא מתאים לכם.</b> ההגעה אליו מוסיפה ${H(x.detour)} דרך. חלופה נוחה יותר: <b>${esc(a.he)}</b>, שחוסכת ${H(x.save)}, ${esc(cost)}</p><button type="button" class="ghost sm" data-sw="${a.id}" data-i="${i}">להחליף ל${esc(a.he)}</button></div>`;}
// מה התאמנו בשבילכם: תיבה אחת מקופלת, בלי להעמיס על המסלול
function prefLines(){const L=[];if(!prof||prof.skipped||!R.stops.length)return L;const X=SP();const first=byId(R.stops[0].id),last=byId(R.stops[R.stops.length-1].id);
 if(MOV('nonight'))L.push(['בלי נסיעות לילה','בחרנו בכל מעבר דרך שעוברים ביום.']);
 if(MOV('nofly')){const f=R.stops.slice(1).filter((st,i)=>leg(byId(R.stops[i].id),byId(st.id)).fly).map(st=>byId(st.id).he);const lg=R.stops.slice(1).map((st,i)=>({a:byId(R.stops[i].id),b:byId(st.id),l:leg(byId(R.stops[i].id),byId(st.id))})).filter(x=>!x.l.fly&&x.l.hours>=12).sort((x,y)=>y.l.hours-x.l.hours)[0];
  L.push(['בלי טיסות פנים',(f.length?`ל${f.join(', ')} אין דרך סבירה ביבשה, אז נשארה טיסה. `:'כל המעברים ביבשה. ')+(lg?`המעבר מ${lg.a.he} ל${lg.b.he} לוקח כ-${Math.round(lg.l.hours)} שעות. אפשר לפצל אותו עם עצירה בדרך, או לטוס רק את הקטע הזה.`:'')]);}
 if(MOV('driver'))L.push(['נהג פרטי','במעברים ביבשה המלצנו על רכב עם נהג. המחיר לרכב, אז משתלם יותר בקבוצה.']);
 if(MOV('self'))L.push(['נוהגים בעצמכם','צריך רישיון נהיגה בינלאומי לפי אמנת 1968 (מה שמנפיקים בישראל) יחד עם הרישיון הישראלי, ולאופנוע סוג A1 או A. בלי זה הביטוח לרוב לא מכסה.']);
 if(prof.endbeach)L.push(['מסיימים בחוף',KIND[last.id]==='beach'?`היעד האחרון: ${last.he}.`:R.exit?'שדה העזיבה קובע את סוף המסלול, אז החוף לא בסוף.':'לא נכנס חוף בסוף בימים האלה.']);
 if(lateLand())L.push(['נחיתה בלילה',`נוחתים ב-${prof.ftime}, אז הלילה הראשון ב${first.he} ובלי מעבר ביום הנחיתה.`]);
 if(X.walk)L.push(['קושי בהליכה','הורדנו יעדים עם דרכים קשות, ובכל יעד מסומן מה דורש הליכה או מדרגות.']);
 if(X.work){const w=R.stops.filter(st=>NOMAD.includes(st.id)).map(st=>byId(st.id).he);L.push(['עבודה מרחוק',`${X.workD||2} ימי עבודה בשבוע. הוספנו לילה ב${w.join(', ')||'ערים עם אינטרנט טוב'}, עם בתי קפה וחללי עבודה.`]);}
 if(X.seen&&(X.seenL||[]).length)L.push(['כבר הייתם',`לא הצענו שוב את ${X.seenL.map(id=>byId(id).he).join(', ')}.`]);
 if(X.nb&&X.nbC&&NEIGH[X.nbC])L.push([`${(X.nbW||'after')==='after'?'ממשיכים ל':'מגיעים מ'}${NEIGH[X.nbC].he}`,NEIGH[X.nbC].how+((X.nbW||'after')==='after'?' אם חוזרים לווייטנאם אחרי, צריך ויזה לכניסה מרובה.':'')]);
 if(X.shab){const S=shabList();L.push(['שבת',!S.length?'כדי לתכנן את השבתות צריך תאריך נחיתה.':S.map(x=>`שבת ${fmtD(x.date)}: ${x.d.he}${x.ch?' (יש בית חב"ד)':''}`).join(' · ')+'. אין מעברים בשבת.'+(tripEnd()&&new Date(tripEnd()+'T12:00').getDay()===6?' שימו לב: הטיסה הביתה בשבת.':'')]);}
 const ev=eventInfo();if(ev)L.push([ev.t,ev.txt]);
 return L;}
function prefsBox(){const L=prefLines();if(!L.length)return '';return `<details class="pbx"${SP().shab||SP().nb?' open':''}><summary>${LINO('advice','lsum')}התאמנו את המסלול ל-${L.length} דברים שסימנתם</summary><ul>${L.map(([t,x])=>`<li><b>${esc(t)}</b> ${esc(x)}</li>`).join('')}</ul></details>`;}
function eventInfo(){const X=SP();if(!X.event||!(X.evD||X.evDay)||!R.stops.length)return null;const t=EVTT[X.evT]||'אירוע מיוחד';
 if(X.evD&&!(prof&&prof.d1))return {t,txt:`ב-${fmtD(X.evD)}. כשיהיו תאריכי טיסה נראה איפה תהיו באותו יום ונמליץ על ערב.`};
 if(X.evD&&tripEnd()&&(X.evD<prof.d1||X.evD>tripEnd()))return {t,warn:1,txt:`שימו לב: ${fmtD(X.evD)} לא נופל בתאריכי הטיול (${fmtD(prof.d1)} - ${fmtD(tripEnd())}). אפשר לשנות את התאריך או את תאריכי הטיסה.`};
 const Z=sched();const it=X.evDay?Z.items.find(x=>x.type==='stop'&&x.days.some(dd=>dd.n===X.evDay)):Z.items.find(x=>x.type==='stop'&&x.days.some(dd=>iso(dd.date)===X.evD));const when=X.evDay?`ביום ${X.evDay} בטיול`:`ב-${fmtD(X.evD)}`;if(!it)return {t,txt:`${when.replace(/^ב/,'')} מחוץ לימי הטיול.`};
 const F=(window.VP_FOOD||{})[it.d.id]||{},N=(window.VP_NIGHT||{})[it.d.id]||[];const r=(F.star||[])[0]||(F.green||[])[0];const nb=N.find(x=>x[0]==='roof')||N.find(x=>x[0]==='bar')||N.find(x=>x[0]==='show');
 const cut=x=>String(x).split(' · ')[0].replace(/[.\s]+$/,'');const idea=r?`ארוחה ב-${r[0]} (${cut(r[1])})`:nb?`${nb[1]}: ${cut(nb[2])}`:'שייט שקיעה או ארוחה עם נוף';
 return {t,d:it.d,txt:`${when} אתם ב${it.d.he}. רעיון לערב: ${idea}. כדאי להזמין מראש.`};}
function chabadBox(){const k=kroute();if(!k||!R.stops.length)return '';const ids=R.stops.map(s=>s.id);const C=chabadList();
 const on=R.stops.filter(s=>chabadOk(s.id)).map(s=>byId(s.id).he),off=R.stops.filter(s=>!chabadOk(s.id)).map(s=>byId(s.id).he);
 return `<div class="kroute">${LINO('candle','lside')}<b>בתי חב"ד במסלול</b><p>${on.length?`יש בית חב"ד או אחד קרוב ב${on.join(', ')}.`:'אין במסלול יעד עם בית חב"ד.'}${off.length?` בלי בית חב"ד: ${off.join(', ')}. בדף של כל יעד כתוב איך מצטיידים.`:''}</p>
 <p class="krl">בתי חב"ד בווייטנאם: ${C.map(c=>c.he).join(' · ')}</p><div class="krb"><button type="button" class="chip${k==='stick'?' on':''}" data-kr="stick">צמוד לבתי חב"ד</button><button type="button" class="chip${k==='flex'?' on':''}" data-kr="flex">אפשר לחרוג</button></div>${k==='stick'&&off.length?'<p class="krh">כדי להוציא את היעדים בלי חב"ד, לוחצים "בנו לי מסלול מחדש".</p>':''}</div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-kr]');if(!b||!prof)return;prof.kroute=b.dataset.kr;save();if(curView==='plan2')showRoute();});
// תאריך נחיתה: מציעים במקומות שבהם הוא משנה משהו (מלונות, הזמנות, הדבר הבא)
function dateNudge(why){if(!R.stops.length||(prof&&prof.d1))return '';return `<div class="dnudge">${LINO('calendar','lnudge')}<div><b>מתי נוחתים בווייטנאם?</b><small>${esc(why)}</small></div><div class="dnr"><label class="sr" for="dn${++dateNudge.n}">תאריך נחיתה</label><input type="date" id="dn${dateNudge.n}" data-dnudge min="${iso(Date.now())}" max="${iso(Date.now()+2*365*864e5)}"><button type="button" class="linkbtn" data-dnx>עוד לא יודעים</button></div></div>`;}
dateNudge.n=0;
document.addEventListener('click',e=>{const b=e.target.closest('[data-dnx]');if(b){const c=b.closest('.dnudge');if(c)c.hidden=true;}});
document.addEventListener('change',e=>{const i=e.target.closest('[data-dnudge]');if(!i||!i.value)return;const v=i.value;
 if(v<iso(Date.now())){toastMsg('התאריך כבר עבר. בחרו תאריך עתידי.');i.value='';return;}
 prof=prof||{skipped:true,likes:[]};const pa=prof.d1,pb=prof.d2,ps=prof.d2set;prof.d1=v;prof.d2=addD(v,R.days);prof.d2set=false;delete PS.flyLater;
 R.stops.forEach(s=>delete HD[s.id]);try{localStorage.setItem('vp_hd',JSON.stringify(HD))}catch(x){}
 const rr=()=>{save();updPill();const y=$('#panel').scrollTop;if(curView==='dest'&&curDest)showDest(curDest,false);else if(curView==='plan6')showTrip(true);else if(curView==='plan2')showRoute();else if(/^plan\d/.test(curView))showPlan(+curView.slice(4),true);$('#panel').scrollTop=y;};
 const gated=monthGate(prof,v,prof.d2,{prevD1:pa,built:!!R.stops.length,after:rr,revert:()=>{prof.d1=pa;prof.d2=pb;prof.d2set=ps;}});save();savePS();updPill();
 if(!gated)toastMsg(`נוחתים ב-${fmtD(v)}. המלונות, ההזמנות ומזג האוויר עודכנו לפי התאריכים.`);rr();});
function addCandidates(){
 const ids=R.stops.map(s=>s.id);
 return D.filter(d=>!ids.includes(d.id)).map(d=>{const st=mkStops([...ids,d.id]);const extra=Math.round((total(st)-total(R.stops))*2)/2;const near=ids.some(id=>REG[id]===REG[d.id]);return{d,extra,near,v:value(d,ids)*(near?1.3:1)};}).sort((a,b)=>b.v-a.v);
}
function insertStop(id){ // מוסיף במקום הכי הגיוני גיאוגרפית ושומר על הימים שנקבעו
 const old=R.stops;const n=mkStops([...old.map(s=>s.id),id]).map(s=>old.find(o=>o.id===s.id)||s);R.stops=n;fit();saveR();
}
function shareUrl(){return location.origin+location.pathname+'#r='+R.days+'.'+(R.land||'x')+'.'+R.stops.map(s=>s.id+'-'+s.n).join('_');}
function readHash(){const m=location.hash.match(/^#r=(\d+)\.(\w+)\.(.+)$/);if(!m)return false;
 const st=m[3].split('_').map(x=>{const[i,n]=x.split('-');return byId(i)?{id:i,n:Math.max(1,Math.min(9,+n||2)),lock:true}:null}).filter(Boolean);
 if(!st.length)return false;const same=R.stops.length===st.length&&R.stops.every((s,k)=>s.id===st[k].id&&s.n===st[k].n);
 if(R.stops.length&&!same){try{localStorage.setItem('vp_route_prev',JSON.stringify(R));}catch(e){}SHARED=true;}
 R={days:Math.max(3,Math.min(45,+m[1])),land:LAND[m[2]]?m[2]:'',must:[],stops:st};saveR();try{history.replaceState(null,'','#/plan/2');}catch(e){}return true;}
let SHARED=false;
function sharedBar(){if(!SHARED)return '';return `<div class="shbar" role="status"><p><b>פתחתם מסלול ששיתפו איתכם.</b> המסלול הקודם שלכם שמור.</p><div><button type="button" class="cta sm" id="shkeep">להמשיך עם המסלול הזה</button><button type="button" class="linkbtn" id="shback">לחזור למסלול שלי</button></div></div>`;}
function bindShared(){const k=$('#shkeep'),b=$('#shback');if(k)k.onclick=()=>{SHARED=false;try{localStorage.removeItem('vp_route_prev')}catch(e){}showRoute();};if(b)b.onclick=()=>{try{const p=JSON.parse(localStorage.getItem('vp_route_prev')||'null');if(p&&p.stops){R=p;saveR();}localStorage.removeItem('vp_route_prev');}catch(e){}SHARED=false;showRoute();toastMsg('חזרתם למסלול שלכם.');};}
let ui={add:false,swap:-1};
function homeBox(){ // הדרך הביתה: משער היציאה לישראל
 const T=window.VP_TIPS;if(!T||!T.flights.home||!R.stops.length)return'';
 const last=byId(R.stops[R.stops.length-1].id);
 let g=exitOf(),pre='';
 if(g!==last.id){const l=leg(last,byId(g));
  pre=`<p class="hpre">קודם מגיעים מ${esc(last.he)} ל${esc(byId(g).he)}: ${l.fly?'טיסת פנים':'נסיעה'} של כ-${Math.round(l.hours)} שעות מדלת לדלת. כדאי לישון שם את הלילה האחרון.</p>`;}
 const h=T.flights.home[g];
 return `<div class="homeb"><div class="hhd"><span>✈</span><div><b>טיסה הביתה מ${esc(LAND[g])}</b><small>${esc(h[0])}</small></div></div>${pre}<p>${esc(h[1])}</p>
 <details><summary>דגשים לטיסה הביתה</summary><ul>${T.flights.homeTips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details></div>`;
}
function showRoute(){
 const el=openPanel();setView('plan2');curDest=null;markTab('plan');setHash('#/plan/2');
 const L=load();const cut=L[0]==='over'?suggestCut():null;
 const regs=[...new Set(R.stops.map(s=>REG[s.id]))];
 const first=R.stops[0],last=R.stops[R.stops.length-1];
 const exitGate=last?exitOf():null;
 const ids=R.stops.map(s=>s.id);
 el.innerHTML=`${stepHead(2)}${sharedBar()}
 <div class="rform">
  <label class="rlab" for="rdays">כמה ימים בווייטנאם? <b id="rdv">${R.days+1}</b> <small id="rdn">${R.days} לילות</small></label>
  <input type="range" id="rdays" min="5" max="35" value="${R.days}">
  <span class="rlab">איפה נוחתים? <small>(לא חובה)</small></span>
  <div class="rland">${[['','לא משנה'],...Object.entries(LAND)].map(([k,v])=>`<button class="chip${R.land===k?' on':''}" data-l="${k}">${esc(v)}</button>`).join('')}</div>
  <span class="rlab">מאיפה עוזבים את וייטנאם? <small>(לא חובה)</small></span>
  <div class="rland">${[['','הכי נוח למסלול'],...Object.entries(LAND)].map(([k,v])=>`<button class="chip${(R.exit||'')===k?' on':''}" data-xg="${k}">${esc(v)}</button>`).join('')}</div>
  <details class="rmust"${R.must.length?' open':''}><summary>יעדי חובה ${R.must.length?'('+R.must.length+')':''}</summary><div class="rland">${SPINE.map(id=>`<button class="chip${R.must.includes(id)?' on':''}" data-m="${id}">${esc(byId(id).he)}</button>`).join('')}</div></details>
  <button class="cta" id="rgo">${R.stops.length?'בנו לי מסלול מחדש':'תמליצו לי מסלול'}</button>
  <details class="rpre"${R.stops.length?'':' open'}><summary>או בחרו מסלול מוכן</summary><div class="rpres">${(window.VP_PRESETS||[]).map((p,i)=>`<button class="rpbtn" data-pre="${i}"><b>${esc(p[0])}</b><small>${esc(p[1])}</small></button>`).join('')}</div></details>
 </div>
 ${R.stops.length?`<p class="rsum">${R.stops.length} יעדים ${regs.map(r=>RIN[r]).join(' ו')}${first&&GATE[first.id]?` · נחיתה ב${esc(byId(first.id).he)}`:''}${exitGate&&exitGate!==first.id?` · טיסה הביתה מ${esc(byId(exitGate).he)}`:''}</p>
 <div class="meter m-${L[0]}"><div class="mbar"><i style="width:${Math.min(100,total(R.stops)/R.days*100)}%"></i></div><b>${L[1]}</b><p>${esc(L[2])}${cut?` כדאי לשקול לוותר על <a href="#" id="rcut">${esc(byId(cut.id).he)}</a>.`:''}</p></div>
 ${balHTML()}${prefsBox()}${chabadBox()}${dateNudge('עם תאריך נחיתה נחשב לכם את תאריכי המלונות, הטיסה הביתה ומזג האוויר.')}
 <ol class="rlist">${R.stops.map((s,i)=>{const d=byId(s.id);const lg=i?leg(byId(R.stops[i-1].id),d):null;
  const alts=(SIMILAR[s.id]||[]).filter(a=>!ids.includes(a));
  return `${lg?legUI(byId(R.stops[i-1].id),d,i):''}<li class="rstop"><span class="rn">${i+1}</span><div><b>${esc(d.he)}${R.must.includes(s.id)?' <em class="rpin">חובה</em>':''}</b><small>${esc(why(d,ids.filter(x=>x!==s.id)))}</small></div>
  <div class="rctl"><button data-a="-" data-i="${i}" aria-label="פחות לילה ב${esc(d.he)}">−</button><span>${s.n} ${s.n===1?'לילה':'לילות'}${s.lock?' ✎':''}</span><button data-a="+" data-i="${i}" aria-label="עוד לילה ב${esc(d.he)}">+</button></div>
  <div class="rmv"><button class="rtxt${PS.booked[s.id]?' on':''}" data-bkd="${i}" aria-pressed="${!!PS.booked[s.id]}">${PS.booked[s.id]?'✓ הוזמן':'כבר הזמנו'}</button>${alts.length?`<button class="rtxt" data-a="sw" data-i="${i}">החלפה</button>`:''}<button data-a="up" data-i="${i}" aria-label="הזזה למעלה">▲</button><button data-a="dn" data-i="${i}" aria-label="הזזה למטה">▼</button><button data-a="x" data-i="${i}" aria-label="הסרה">✕</button></div>
  ${tetStop(i)}${altHTML(i)}${ui.swap===i?`<div class="rswap"><span>במקום ${esc(d.he)}:</span>${alts.map(a=>`<button class="chip" data-sw="${a}" data-i="${i}">${esc(byId(a).he)}</button>`).join('')}</div>`:''}</li>`}).join('')}</ol>
 ${homeBox()}
 ${(()=>{const w=whyNot();return w.length?`<div class="wnot"><b>למה לא הכנסנו</b>${w.map(x=>`<p><span>${esc(x.d.he)}:</span> ${esc(x.r)}</p>`).join('')}</div>`:'';})()}
 ${tetWarn()?`<p class="tetw">${esc(tetWarn())}</p>`:''}
 <p class="rtot">סה"כ ${R.stops.reduce((a,s)=>a+s.n,0)} לילות ביעדים${nightLegs(R.stops)?` ו-${nightLegs(R.stops)} בנסיעת לילה`:''}, מתוך ${R.days} לילות. יום מעבר הוא היום הראשון ביעד שאליו מגיעים. ✎ = לילות שקבעתם בעצמכם, ההמלצה לא תשנה אותם.</p>
 ${R.stops.length?budgetBox():''}
 <button class="ghost radd" id="radd">${ui.add?'סגירה':'+ הוספת יעד'}</button>
 ${ui.add?`<div class="raddl">${addCandidates().slice(0,10).map(c=>`<button class="addc" data-add="${c.d.id}"><b>${esc(c.d.he)}</b><small>${c.near?'באזור שכבר במסלול':RNAME[REG[c.d.id]]} · ${addInfo(c)}</small></button>`).join('')}</div>`:''}
 <div class="rshare"><a class="cta" id="rwa" href="https://wa.me/?text=${encodeURIComponent('המסלול שלי בווייטנאם: '+R.stops.map(s=>byId(s.id).he+' '+s.n).join(' ← ')+'\n'+shareUrl())}" target="_blank" rel="noopener">שליחה בוואטסאפ</a><button class="ghost" id="rcopy">העתקת קישור</button></div>`:`<p class="rhint">בחרו מספר ימים ונבנה מסלול לפי הפרופיל שלכם. המערכת בוחרת אזורים לפי משך הטיול: בשבוע מתמקדים באזור אחד, ובשלושה שבועות אפשר את כל המדינה.</p>`}`;
 el.insertAdjacentHTML('beforeend',stepFoot(2));updPill();
 $('#rdays').oninput=e=>{$('#rdv').textContent=+e.target.value+1;$('#rdn').textContent=e.target.value+' לילות';};
 bindShared();$('#rdays').onchange=e=>{R.days=+e.target.value;if(R.stops.length)fit();saveR();showRoute();};
 el.querySelectorAll('[data-bkd]').forEach(b=>b.onclick=()=>{const st=R.stops[+b.dataset.bkd];if(PS.booked[st.id]){delete PS.booked[st.id];}else{PS.booked[st.id]=1;st.lock=true;toastMsg(`סומן כמוזמן. הלילות ב${byId(st.id).he} נעולים, והמסלול יסתדר סביבם.`);}savePS();saveR();showRoute();});
 el.querySelectorAll('[data-xg]').forEach(b=>b.onclick=()=>{R.exit=b.dataset.xg;R.exitAp='';if(R.stops.length){if(R.exit&&!R.stops.find(s=>s.id===R.exit))insertStop(R.exit);else{R.stops=orderStops(R.stops.map(s=>s.id)).map(id=>R.stops.find(s=>s.id===id));fit();}}saveR();showRoute();});
 el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{R.land=b.dataset.l;R.landAp='';if(R.stops.length){if(R.land&&!R.stops.find(s=>s.id===R.land))insertStop(R.land);else{R.stops=orderStops(R.stops.map(s=>s.id)).map(id=>R.stops.find(s=>s.id===id));fit();}}saveR();showRoute();});
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const id=b.dataset.m;R.must=R.must.includes(id)?R.must.filter(x=>x!==id):[...R.must,id];if(R.stops.length&&R.must.includes(id)&&!R.stops.find(s=>s.id===id))insertStop(id);saveR();showRoute();});
 el.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{const P=window.VP_PRESETS[+b.dataset.pre];R.stops=orderStops(P[2].map(x=>x[0])).map(id=>({id,n:P[2].find(x=>x[0]===id)[1],lock:true}));R.days=Math.max(5,Math.ceil(total(R.stops)));R.land=R.stops[0].id in LAND?R.stops[0].id:'';saveR();ui={add:false,swap:-1};showRoute();});
 el.querySelectorAll('[data-lo]').forEach(b=>b.onclick=()=>{const i=+b.dataset.lo;openLeg=openLeg===i?-1:i;showRoute();setTimeout(()=>document.querySelector(`[data-lo="${i}"]`)?.scrollIntoView({block:'nearest',behavior:'smooth'}),30);});
 el.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{R.lm=R.lm||{};R.lm[b.dataset.from+'>'+b.dataset.to]=b.dataset.lk;fit();saveR();showRoute();drawRoute();});
 el.querySelectorAll('[data-stopat]').forEach(b=>b.onclick=()=>{R.stops.splice(+b.dataset.stopi,0,{id:b.dataset.stopat,n:1,lock:true});fit();saveR();showRoute();drawRoute();toastMsg('הוספנו לילה ב'+byId(b.dataset.stopat).he+' באמצע הדרך');});
 $('#rgo').onclick=e=>{const b=e.currentTarget;if(R.stops.length&&!b.classList.contains('sure')){b.classList.add('sure');b.textContent='לחצו שוב: המסלול הנוכחי יוחלף';setTimeout(()=>{if(b.isConnected){b.classList.remove('sure');b.textContent='בנו לי מסלול מחדש';}},4000);return;}R.stops.forEach(s=>delete s.lock);autoRoute();ui={add:false,swap:-1};showRoute();};
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,a=b.dataset.a,s=R.stops[i];
  if(a==='+'){s.n=Math.min(9,s.n+1);s.lock=true;balLast=i;}if(a==='-'){s.n=Math.max(1,s.n-1);s.lock=true;balLast=i;}
  if(a==='x'){R.must=R.must.filter(x=>x!==s.id);R.stops.splice(i,1);fit();}
  if(a==='up'&&i)[R.stops[i-1],R.stops[i]]=[R.stops[i],R.stops[i-1]];if(a==='dn'&&i<R.stops.length-1)[R.stops[i+1],R.stops[i]]=[R.stops[i],R.stops[i+1]];
  if(a==='sw'){ui.swap=ui.swap===i?-1:i;showRoute();return;}
  saveR();showRoute();});
 el.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,id=b.dataset.sw;const old=R.stops[i];const back=b.dataset.back;R.swb=R.swb||{};if(back){delete R.swb[old.id];}else R.swb[id]={id:old.id,n:old.n,must:R.must.includes(old.id)};R.must=R.must.filter(x=>x!==R.stops[i].id);R.stops[i]={id,n:back?+b.dataset.n||planDays(byId(id)):planDays(byId(id))};if(back&&b.dataset.must==='1'&&!R.must.includes(id))R.must.push(id);R.stops=orderStops(R.stops.map(s=>s.id)).map(x=>R.stops.find(s=>s.id===x));fit();ui.swap=-1;saveR();showRoute();});
 bindBal(el,()=>{showRoute();drawRoute();});
 if($('#radd'))$('#radd').onclick=()=>{ui.add=!ui.add;showRoute();};
 el.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{insertStop(b.dataset.add);ui.add=false;showRoute();});
 if($('#rcut'))$('#rcut').onclick=e=>{e.preventDefault();R.stops=R.stops.filter(s=>s!==cut);fit();saveR();showRoute();};
 if($('#rcopy'))$('#rcopy').onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl());$('#rcopy').textContent='הקישור הועתק';}catch(e){prompt('העתיקו את הקישור:',shareUrl());}};
 drawRoute();
}
const LEGC=['#f5a524','#2fbf9b','#ff7a3d','#5ec8ff','#e879c9','#c6e05a','#ffd166','#8fa8ff'];
let RG=null;
function roadGraph(){if(RG)return RG;const W=window.VP_ROADS||{n:{},e:[]};const P={...W.n};D.forEach(d=>P[d.id]=d.ll);const adj={};
 for(const [a,b] of W.e){if(!P[a]||!P[b])continue;const w=km({ll:P[a]},{ll:P[b]});(adj[a]=adj[a]||[]).push([b,w]);(adj[b]=adj[b]||[]).push([a,w]);}
 return RG={P,adj};}
function roadPath(a,b){const {P,adj}=roadGraph();if(!adj[a]||!adj[b])return null;
 const dist={[a]:0},prev={},done=new Set();
 while(true){let u=null,best=1e18;for(const k in dist)if(!done.has(k)&&dist[k]<best){best=dist[k];u=k;}
  if(u===null)return null;if(u===b)break;done.add(u);
  for(const [v,w] of adj[u]){const nd=best+w;if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=u;}}}
 const ids=[b];while(ids[0]!==a)ids.unshift(prev[ids[0]]);return ids.map(k=>P[k]);}
function smooth(pts,n=3){for(let k=0;k<n;k++){if(pts.length<3)return pts;const o=[pts[0]];
 for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1];o.push([x0*.75+x1*.25,y0*.75+y1*.25],[x0*.25+x1*.75,y0*.25+y1*.75]);}
 o.push(pts[pts.length-1]);pts=o;}return pts;}
// קווי מסלול: נסיעות לאורך הכבישים האמיתיים (routes.json, מחושב מראש מ-OSRM/OpenStreetMap), טיסות בקשת, מעבורות בנקודות
let legMk=[],routeOn=false;const RJ=window.VP_RJ||{};
function dePl(s){const o=[];let i=0,x=0,y=0;while(i<s.length){for(const k of [0,1]){let r=0,sh=0,b;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);const v=(r&1)?~(r>>1):(r>>1);if(k)x+=v;else y+=v;}o.push([x/1e3,y/1e3]);}return o;}
function rj1(a,b){let r=RJ[a+'>'+b],rev=false;if(!r){r=RJ[b+'>'+a];rev=true;}if(!r)return null;if(!r.c)r.c=dePl(r[2]);return rev?r.c.slice().reverse():r.c;}
// זוג בלי מסלול ישיר (נסיעה ארוכה מאוד): מחברים מקטעים אמיתיים דרך היעדים שבדרך
function rjPath(a,b){const d=rj1(a,b);if(d)return d;const adj={};for(const k in RJ){const [x,y]=k.split('>');(adj[x]=adj[x]||[]).push([y,RJ[k][0]]);(adj[y]=adj[y]||[]).push([x,RJ[k][0]]);}
 if(!adj[a]||!adj[b])return null;const dist={[a]:0},prev={},done=new Set();
 while(true){let u=null,bs=1e18;for(const k in dist)if(!done.has(k)&&dist[k]<bs){bs=dist[k];u=k;}if(u===null)return null;if(u===b)break;done.add(u);
  for(const [v,w] of adj[u]){if(PORTLL[v]&&v!==b)continue;const nd=bs+w;if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=u;}}}
 const ids=[b];while(ids[0]!==a)ids.unshift(prev[ids[0]]);let o=[];for(let i=1;i<ids.length;i++)o=o.concat(rj1(ids[i-1],ids[i]));return o;}
const FERRY={phuquoc:{hcmc:['rachgia',[104.047,10.158]],mekong:['rachgia',[104.047,10.158]]},condao:{hcmc:['vungtau',[106.565,8.658]],mekong:['trande',[106.565,8.658]]}};
const PORTLL={rachgia:[105.075,10.012],vungtau:[107.085,10.36],trande:[106.205,9.5]};
function arc(a,b,k=.16){const [x0,y0]=a,[x1,y1]=b;const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0;
 let ox=dy*k,oy=-dx*k;if(ox<0||(Math.abs(ox)<.05&&oy<0)){ox=-ox;oy=-oy;}// הקשת תמיד נוטה מזרחה, אל הים, ולא מעל לאוס וקמבודיה
 const cx=mx+ox,cy=my+oy;const o=[];for(let t=0;t<=1.0001;t+=.04)o.push([(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1,(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*y1]);return o;}
function road(a,b){const p=rjPath(a.id,b.id);if(p)return smooth([a.ll,...p,b.ll],1);const q=roadPath(a.id,b.id);return q?smooth(q):[a.ll,b.ll];}
function legGeom(a,b){const lg=leg(a,b);
 if(lg.fly)return{k:'fly',seg:[{m:'fly',c:arc(a.ll,b.ll)}]};
 if(lg.k==='boat'){let isl=a,land=b,rev=false;if(!FERRY[isl.id]){isl=b;land=a;rev=true;}const f=(FERRY[isl.id]||{})[land.id];
  if(f){const port=PORTLL[f[0]];const p=rjPath(land.id,f[0]);const r=p?smooth([land.ll,...p],1):[land.ll,port];const sea=[...arc(port,f[1],.08),isl.ll];
   const seg=[{m:'road',c:r},{m:'sea',c:sea}];if(!rev){seg.reverse();seg.forEach(x=>x.c=x.c.slice().reverse());}return{k:'boat',seg};}}
 return{k:lg.k,seg:[{m:lg.k==='train'?'rail':'road',c:road(a,b)}]};}
// כל קטעי המסלול, כולל החזרה לשער היציאה (טיסה הביתה) כשהיעד האחרון אינו האנוי או הו צ'י מין
function legPairs(){const S=R.stops,o=[];{const e=entryOf();if(e&&S.length&&e!==S[0].id)o.push([byId(e),byId(S[0].id),0,true,'in']);}for(let i=1;i<S.length;i++)o.push([byId(S[i-1].id),byId(S[i].id),i,false]);const x=exitOf();if(x&&S.length&&x!==S[S.length-1].id)o.push([byId(S[S.length-1].id),byId(x),S.length,true]);return o;}
function midOf(c){let L=0;const d=[];for(let i=1;i<c.length;i++){const s=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);d.push(s);L+=s;}let h=L/2;for(let i=0;i<d.length;i++){if(h<=d[i]){const t=d[i]?h/d[i]:0;return[c[i][0]+(c[i+1][0]-c[i][0])*t,c[i][1]+(c[i+1][1]-c[i][1])*t];}h-=d[i];}return c[0];}
const LW=(w)=>['interpolate',['linear'],['zoom'],4,w*.8,6,w,9,w*1.4];
function drawRoute(re){
 if(!map||!map.isStyleLoaded||!map.isStyleLoaded()){setTimeout(drawRoute,400);return;}
 routeOn=true;const feats=[];legMk.forEach(m=>m.remove());legMk=[];
 for(const [a,b,i,ret] of legPairs()){const g=legGeom(a,b),c=ret?'#cfd9d6':LEGC[(i-1)%LEGC.length];
  g.seg.forEach(s=>feats.push({type:'Feature',properties:{c,m:s.m,i,ret:ret?1:0},geometry:{type:'LineString',coordinates:s.c}}));
  const all=g.seg.length>1?g.seg.find(s=>s.m==='sea').c:g.seg[0].c;const lg=leg(a,b);
  const el=document.createElement('div');el.className='lgb lgb-'+g.k;el.style.setProperty('--lc',c);el.setAttribute('aria-hidden','true');
  el.innerHTML=svg(KIC[g.k]||'car')+`<b>${ret?'לטיסה הביתה · ':''}${Math.max(1,Math.round(lg.hours))} ש׳</b>`;if(ret)el.classList.add('lgb-ret');
  const mk=new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(midOf(all)).addTo(map);mk._ab=[a.ll,b.ll];legMk.push(mk);}
 if(!drawRoute.ev){drawRoute.ev=1;map.on('zoomend',legVis);}legVis();
 const data={type:'FeatureCollection',features:feats};
 if(map.getSource('route'))map.getSource('route').setData(data);
 else{map.addSource('route',{type:'geojson',data});
  const M=(...m)=>['in',['get','m'],['literal',m]],RL={'line-cap':'round','line-join':'round'};
  map.addLayer({id:'route-glow',type:'line',source:'route',filter:M('road','rail'),layout:RL,paint:{'line-color':['get','c'],'line-width':LW(16),'line-opacity':.2,'line-blur':6}});
  map.addLayer({id:'route-casing',type:'line',source:'route',filter:M('road','rail'),layout:RL,paint:{'line-color':'#041a1f','line-width':LW(8),'line-opacity':.9}});
  map.addLayer({id:'route',type:'line',source:'route',filter:M('road','rail'),layout:RL,paint:{'line-color':['get','c'],'line-width':LW(6),'line-opacity':['case',['==',['get','ret'],1],.6,1]}});
  map.addLayer({id:'route-hi',type:'line',source:'route',filter:M('road'),layout:RL,paint:{'line-color':'#fff','line-width':LW(1.2),'line-opacity':.45}});
  map.addLayer({id:'route-rail',type:'line',source:'route',filter:M('rail'),layout:{'line-join':'round'},paint:{'line-color':'#041a1f','line-width':LW(2.4),'line-dasharray':[1.4,1.4]}});
  map.addLayer({id:'route-sea',type:'line',source:'route',filter:M('sea'),layout:RL,paint:{'line-color':['get','c'],'line-width':LW(5),'line-dasharray':[0,2]}});
  map.addLayer({id:'route-fly-glow',type:'line',source:'route',filter:M('fly'),layout:RL,paint:{'line-color':['get','c'],'line-width':LW(8),'line-opacity':.18,'line-blur':4}});
  map.addLayer({id:'route-fly',type:'line',source:'route',filter:M('fly'),layout:{'line-cap':'butt'},paint:{'line-color':['get','c'],'line-width':LW(2.8),'line-dasharray':[3,2.5]}});
  map.addLayer({id:'route-hit',type:'line',source:'route',layout:RL,paint:{'line-color':'#000','line-width':22,'line-opacity':0}});
  bindLegHover();}
 const rk=R.stops.map(x=>x.id).join(',');if(!re&&rk&&rk!==drawRoute.k&&curView==='plan2'){drawRoute.k=rk;const b=new maplibregl.LngLatBounds();R.stops.forEach(x=>b.extend(byId(x.id).ll));
  map.fitBounds(b,{padding:innerWidth<980?{top:60,bottom:Math.round(innerHeight*.5),left:30,right:30}:{top:70,bottom:50,left:60,right:60},maxZoom:8,pitch:30,duration:1100,essential:true});}
 // במפה הראשית המסלול מוצג בעדינות, ובמסך המסלול רואים רק את יעדי המסלול
 const soft=curView==='map';document.body.classList.toggle('rview',curView==='plan2');document.body.classList.toggle('rsoft',soft);
 try{['route','route-fly','route-sea'].forEach(l=>map.getLayer(l)&&map.setPaintProperty(l,'line-opacity',soft?.45:(l==='route'?['case',['==',['get','ret'],1],.6,1]:1)));['route-glow','route-fly-glow','route-hi'].forEach(l=>map.getLayer(l)&&map.setLayoutProperty(l,'visibility',soft?'none':'visible'));}catch(e){}
 for(const d of D){const el=pins[d.id];if(!el)continue;const i=R.stops.findIndex(s=>s.id===d.id);el.classList.toggle('inroute',i>=0);el.classList.toggle('rstart',i===0);el.dataset.n=i>=0?i+1:'';el.classList.toggle('dim',!soft&&R.stops.length>0&&i<0);}
}

// מעבר עם העכבר (או נגיעה) על קו: מה אומר הקו
let legPop=null;
function legInfo(i){const ret=i>=R.stops.length;const a=byId(R.stops[i-1].id),b=ret?byId(exitOf()):byId(R.stops[i].id);const lg=leg(a,b);const o=lg.o||{};const chosen=!!((R.lm||{})[a.id+'>'+b.id]);
 const kind={fly:'טיסה',bus:'נסיעה',train:'רכבת',car:'נסיעה',boat:'נסיעה ומעבורת'}[lg.k]||'נסיעה';
 const kmv=lg.k==='fly'?Math.round(km(a,b)):Math.round(roadKm(a,b));
 const alt=legOptions(a,b).filter(x=>x.k!==lg.k).slice(0,3).map(x=>`${x.name} ${Math.round(x.h)} ש׳`).join(' · ');
 return `<div class="lp" style="--lc:${LEGC[(i-1)%LEGC.length]}"><div class="lph">${svg(KIC[lg.k]||'car')}<b>${esc(a.he)} ← ${esc(b.he)}</b></div>
 <p class="lpm"><em>${chosen?'בחרתם':'ההמלצה שלנו'}</em> ${esc(chosen||!lg.mode||lg.mode.startsWith(kind)?lg.mode||kind:kind+': '+lg.mode)}</p>
 <p class="lpd">${esc(lg.h)}${lg.k==='fly'?` · כ-${kmv} ק"מ באוויר`:` · כ-${kmv} ק"מ בכביש`}${o.c?' · '+esc(o.c):''}</p>
 ${o.seg&&o.seg.length>1?segHTML(o):lg.det?`<p class="lpx">${esc(lg.det)}</p>`:''}${o.heavy?`<p class="lpw">יום מעבר ארוך. אפשר לעצור לילה באמצע</p>`:''}${alt?`<p class="lpa">אפשר גם: ${esc(alt)}</p>`:''}
 <button type="button" class="lpb" data-legopen="${i}">${chosen?'לשנות':'לבחור'} אמצעי מעבר ←</button></div>`;}
function bindLegHover(){if(bindLegHover.on||!map.on)return;bindLegHover.on=1;
 // בלי חלונות קופצים על המפה: לחיצה על קו פותחת את פרטי המעבר בצד
 map.on('mouseenter','route-hit',()=>{map.getCanvas().style.cursor='pointer';});
 map.on('mouseleave','route-hit',()=>{map.getCanvas().style.cursor='';});
 map.on('click','route-hit',e=>{const f=e.features&&e.features[0];if(!f)return;const i=+f.properties.i;if(!(i>0&&i<=R.stops.length))return;if(document.body.classList.contains('mapfull'))mapFull(false);openLeg=i;showPlan(2);setTimeout(()=>{const t=document.querySelector(`[data-lo="${i}"]`);if(t){t.scrollIntoView({block:'center',behavior:'smooth'});t.focus({preventScroll:true});}},450);});}
// מפה במסך מלא בנייד: בתצוגה הרגילה היא לא זזה בגלילה, ובמסך מלא יש שליטה מלאה
function mapFull(on,fromPop){const was=document.body.classList.contains('mapfull');if(was===!!on)return;document.body.classList.toggle('mapfull',on);if(on)ovPush(()=>mapFull(false,true));else if(!fromPop)ovDone();const b=$('#mapfs');if(b){b.setAttribute('aria-expanded',on);b.innerHTML=on?'✕ סגירה':'⤢ הגדלה';b.setAttribute('aria-label',on?'סגירה של המפה במסך מלא':'הגדלה של המפה למסך מלא');}
 try{if(map&&map.cooperativeGestures)on?map.cooperativeGestures.disable():(matchMedia('(pointer:coarse)').matches||innerWidth<980)&&map.cooperativeGestures.enable();}catch(e){}setTimeout(()=>{try{map&&map.resize&&map.resize();if(on&&curDest&&poiMk.length){const b=new maplibregl.LngLatBounds(curDest.ll,curDest.ll);poiMk.forEach(m=>b.extend(m.getLngLat()));map.fitBounds(b,{padding:{top:70,bottom:50,left:40,right:40},maxZoom:13,duration:700});}}catch(e){}},60);}
{const c=document.getElementById('mapcard');if(c){const b=document.createElement('button');b.type='button';b.id='mapfs';b.className='mapfs';b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','הגדלה של המפה למסך מלא');b.innerHTML='⤢ הגדלה';b.onclick=()=>mapFull(!document.body.classList.contains('mapfull'));c.appendChild(b);
 // גרירה באצבע אחת על המפה הקטנה גוללת את העמוד: מאירים את כפתור ההגדלה כדי שיהיה ברור איך מזיזים את המפה
 let nt=0;c.addEventListener('touchmove',e=>{if(e.touches.length!==1||document.body.classList.contains('mapfull'))return;clearTimeout(nt);b.classList.add('nudge');nt=setTimeout(()=>b.classList.remove('nudge'),1800);},{passive:true});}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('mapfull'))mapFull(false);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-legopen]');if(!b)return;const i=+b.dataset.legopen;openLeg=i;showPlan(2);setTimeout(()=>document.querySelector(`[data-lo="${i}"]`)?.scrollIntoView({block:'center',behavior:'smooth'}),400);});

// תגית מעבר מוצגת רק כשיש לה מקום על המסך, כדי שלא תסתיר את היעדים
function legVis(){for(const m of legMk){const p=map.project(m._ab[0]),q=map.project(m._ab[1]);m.getElement().classList.toggle('hid',Math.hypot(p.x-q.x,p.y-q.y)<120);}}
function clearRoute(){routeOn=false;document.body.classList.remove('rview','rsoft');legMk.forEach(m=>m.remove());legMk=[];if(map&&map.getSource&&map.getSource('route'))map.getSource('route').setData({type:'FeatureCollection',features:[]});for(const d of D){const el=pins[d.id];if(el){el.classList.remove('inroute','rstart');el.dataset.n='';}}refreshPins();}


/* ---------- הערכת תקציב ---------- */
let openLeg=-1;
// כמה הבחירה הזו מייקרת או מוזילה ביחס למה שנבחר עכשיו, לאדם
function odlTxt(d){d=Math.round(d/5)*5;if(Math.abs(d)<5)return '<em class="odl eq">אותו מחיר</em>';return `<em class="odl ${d>0?'up':'dn'}"><bdi dir="ltr">${d>0?'+':'−'}$${Math.abs(d).toLocaleString('he-IL')}</bdi> לאדם</em>`;}
function odl(x,y){return odlTxt((x[0]+x[1])/2-(y[0]+y[1])/2);}
// טיפ להזמנת טיסת פנים, רק בטיסה הראשונה במסלול (לפי המלצות VietJet)
function flyTip(l,a,b){if(!l||!l.fly)return '';const f=legPairs().find(x=>leg(x[0],x[1]).fly);if(!f||f[0].id!==a.id||f[1].id!==b.id)return '';
 return `<p class="ftip"><b>${svg('spark')} מתי הכי זול להזמין טיסה פנימית</b>בדרך כלל 1-3 חודשים מראש. טיסות בתחילת השבוע ובשעות מוקדמות מאוד או מאוחרות זולות יותר. סביב טט (Tết, ראש השנה הירחי הווייטנאמי) המחירים קופצים והטיסות מתמלאות, אז מזמינים מוקדם ככל האפשר. בכרטיס הבסיסי של VietJet יש רק תיק יד עד 7 ק"ג, ומזוודה עולה בנפרד. בדרך כלל זול יותר להוסיף אותה כבר בהזמנה.</p>`;}
function legUI(a,b,i){const O=legOptions(a,b);const lg=leg(a,b);const mx=Math.max(...O.map(o=>o.h),1);
 return `<li class="rleg" style="--lc:${LEGC[(i-1)%LEGC.length]}"><button class="lsel" data-lo="${i}"><span class="lic">${svg(KIC[lg.k])}</span><span><b>${esc(lg.mode)}</b> · ${esc(lg.h)}${lg.cost>=1?'<em>יום נסיעה</em>':lg.cost>=.5?'<em>חצי יום</em>':''}<small>${lg.o&&lg.o.seg&&lg.o.seg.length>1?'':esc(lg.det||'')}</small></span><u>${O.length>1?O.length+' אפשרויות':''}</u></button>${segHTML(lg.o)}${heavyHTML(a,b,lg.o,i)}${flyTip(lg,a,b)}${tetLeg(a,b)}
 <button class="rideinfo" type="button" data-ride="${rideKey(lg.o||{k:lg.k})}">איך זה לנסוע ב${esc(lg.mode)}? ←</button>
 ${openLeg===i?`<div class="lopts">${O.map(o=>`<button class="lopt${o.k===lg.k?' on':''}" data-lk="${o.k}" data-from="${a.id}" data-to="${b.id}"><span class="lic">${svg(KIC[o.k])}</span><span class="lt"><b>${esc(o.name)}${o.rec?'<em class="rec">מומלץ</em>':''}${o.combo?'<em>שילוב</em>':''}${o.k===lg.k?'<em class="odl cur">הבחירה שלך</em>':odl(legPP(o),legPP(lg.o))}</b><span class="lbar"><i style="width:${Math.round(o.h/mx*100)}%"></i></span><small>כ-${Math.round(o.h)} שעות · ${esc(o.c)}</small><small>${esc(o.det)}</small></span></button>`).join('')}</div>`:''}</li>`;}
const rideKey=o=>o.k==='bus'?(o.night?'sleeper':'limo'):o.k==='train'?(o.night?'nighttrain':'daytrain'):o.k;
function rideHTML(key){const r=(window.VP_RIDE||{})[key];if(!r)return '';const B=window.VP_BOOK||{};const im=r.img||[];
 return `${im.length?`<div class="amhero"><img src="${esc(im[0].u)}" data-g="${esc(im[0].u)}" alt="${esc(im[0].cap)}"><div class="amt"><span>איך זה לנסוע</span><h2>${esc(r.n)}</h2></div></div>`:`<div class="amb" style="padding-bottom:0"><small class="rk">איך זה לנסוע</small><h2>${esc(r.n)}</h2></div>`}
 ${im.length>1?`<div class="amgal">${im.map(x=>`<img src="${esc(x.s)}" data-g="${esc(x.u)}" alt="${esc(x.cap)}" loading="lazy">`).join('')}</div>`:''}
 <div class="amb"><p class="amlead">${esc(r.lead)}</p>
 ${r.rows.map(x=>`<section class="ams"><h3>${esc(x[0])}</h3><p>${bd(x[1])}</p></section>`).join('')}
 ${r.tips&&r.tips.length?`<section class="ams"><h3>מה שמומחה היה אומר לכם</h3><ul class="tl">${r.tips.map(t=>`<li>${bd(t)}</li>`).join('')}</ul></section>`:''}
 ${r.book&&r.book.length?`<p class="rbook">מזמינים ב: ${r.book.filter(k=>B[k]).map(k=>`<a href="${esc(B[k][1])}" target="_blank" rel="noopener">${esc(B[k][0])}</a>`).join(' · ')}</p>`:''}
 ${im.length?`<p class="hsrc">${im.map(x=>esc(x.cap)+': '+CRD(x)).join('<br>')}</p>`:''}</div>`;}
function rideModal(key){const h=rideHTML(key);if(!h)return;let m=document.getElementById('am');if(!m){m=document.createElement('div');m.id='am';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
 m.innerHTML=`<div class="amc"><button class="amx" aria-label="סגירה">✕</button>${h}</div>`;m.hidden=false;document.body.classList.add('lb-open');m.scrollTop=0;
 const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');};m.querySelector('.amx').onclick=close;m.onclick=e=>{if(e.target===m)close();};
 const r=window.VP_RIDE[key];const L=(r.img||[]).map(x=>({u:x.u,cap:x.cap,by:x.by,lic:x.lic,src:x.src}));m.querySelectorAll('.amhero img,.amgal img').forEach(im=>(kbd(im),im).onclick=()=>lightbox(L,Math.max(0,L.findIndex(p=>p.u===im.dataset.g))));}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ride]');if(!b)return;e.preventDefault();e.stopPropagation();rideModal(b.dataset.ride);},true);
// תקציב: לינה לפי סגנון ויעד, אוכל, תחבורה בעיר ואטרקציות לכל יום, ומעברים לפי המחיר האמיתי של כל מעבר במסלול
const BLOC={halong:2.2,phuquoc:1.25,condao:1.3,hanoi:1.1,hcmc:1.1,danang:1.05,hoian:1.05,hagiang:.75,caobang:.7,phongnha:.85,mekong:.8,ninhbinh:.9,muine:.95};
function legPP(o){if(!o)return[0,0];if(o.lo!=null)return[o.lo,o.hi];const m=(o.c||'').match(/(\d[\d,]*)\D+(\d[\d,]*)/);if(!m)return[0,0];const a=+m[1].replace(/,/g,''),b=+m[2].replace(/,/g,'');
 if(/לרכב/.test(o.c)){const p=party();const pax=Math.max(1,p.ad+p.ch.length);const cars=Math.ceil(pax/4);return[a*cars/pax,b*cars/pax];}return[a,b];}
// לינה: המחיר בטבלה הוא חצי חדר זוגי. מחשבים לפי סוג החדרים שההרכב צריך ומחלקים בין המטיילים
// ילדים עד 12 אוכלים פחות ונכנסים בחצי מחיר לרוב האטרקציות: כ-60% ממבוגר. תינוקות עד שנתיים - בחינם ולא נספרים
function kidF(p){p=p||party();const k=p.ch.filter(a=>a>=2);const ppl=p.ad+k.length;if(!ppl)return 1;return (p.ad+k.reduce((t,a)=>t+(a<12?.6:1),0))/ppl;}
function lodgeF(){const p=party();const kids=p.ch.filter(a=>a>=2).length;const ad=Math.max(1,p.ad);const ppl=ad+kids;
 // ביחידות של חדר זוגי: לבד - חדר יחיד (כ-85% מזוגי), מספר אי-זוגי - חדר אחד לשלושה (כ-130%), ילד - מיטה נוספת (כ-25%)
 let u;if(ad===1)u=.85;else{const pr=Math.floor(ad/2),odd=ad%2;u=(pr-odd)+odd*1.3;}u+=kids*.25;return u*2/ppl;}
function budget(){const B=window.VP_BUDGET;const t=(prof&&prof.budget)||'mid';const c=B[t];const p=party();const ppl=p.ad+p.ch.filter(a=>a>=2).length;
 const nights=R.stops.reduce((a,s)=>a+s.n,0);const lf=lodgeF();const lodge=R.stops.reduce((a,s)=>a+s.n*c[0]*lf*(BLOC[s.id]||1),0);
 const kf=kidF(p);const food=nights*c[1]*kf,local=nights*c[2]*kf,act=nights*c[3]*kf;let tl=0,th=0,fl=0,rides=0;
 legPairs().forEach(([a,b])=>{const l=leg(a,b);const [x,y]=legPP(l.o);tl+=x;th+=y;if(l.fly)fl++;else if(l.hours>=3)rides++;});
 const extra=25+15;// ויזה אלקטרונית וכרטיס סים/eSIM
 const base=lodge+food+local+act+extra;const lo=Math.round((base*.88+tl)/10)*10,hi=Math.round((base*1.15+th)/10)*10;
 return {t,lo,hi,per:Math.round((lo+hi)/2),all:[lo*ppl,hi*ppl],ppl,fl,rides,nights,parts:[lodge,food,local,act,(tl+th)/2,extra],tr:[Math.round(tl),Math.round(th)]};}
/* עלויות לפי ציר הזמן: כל יום בטיול, איפה ישנים, כמה עולה (לאדם), כולל ימי המעבר. מתואם לסכום הכולל */
function budDays(){const b=budget();const c=window.VP_BUDGET[b.t];const Z=sched();const D=Math.max(1,Z.days||R.days+1);const rows=[];
 const legC=l=>{const [x,y]=legPP(l&&l.o);return (x+y)/2;};
 for(let n=1;n<=D;n++)rows.push({n,date:null,place:'',lodge:0,food:0,local:0,act:0,move:0,extra:0,mv:[]});
 const R0=n=>rows[Math.min(D,Math.max(1,n))-1];
 Z.items.forEach(it=>{if(it.type==='move')return;
  const f=BLOC[it.d.id]||1;let q=[];try{q=[...bookPicks(it.d,it.s.n).L];}catch(e){}
  it.days.forEach((dd,j)=>{const r=R0(dd.n);r.place=it.d.he;r.did=it.d.id;r.date=dd.date;r.lodge+=c[0]*f*lodgeF();r.food+=c[1]*kidF();r.local+=c[2]*kidF();r.act+=(j===0&&it.arr?c[3]*.4:c[3])*kidF();r.arr=r.arr||(j===0&&it.arr);
   const cap=j===0&&it.lg?1:2;r.att=(r.att||[]).concat(q.splice(0,cap));if(j===it.days.length-1&&q.length)r.att=r.att.concat(q.splice(0));});
  if(it.lg&&it.from){const r=R0(it.day0);r.move+=legC(it.lg);r.mv.push({k:it.lg.k,m:it.lg.mode,from:it.from.he,to:it.d.he});}});
 {const h=Z.items.find(x=>x.home);const r=rows[D-1];if(!r.place){const last=Z.items.filter(x=>x.type==='stop').pop();r.place=last?last.d.he:'';r.did=last&&last.d.id;}r.food+=c[1]*.6;r.last=1;if(h){r.move+=legC(h.lg);r.mv.push({k:h.lg.k,m:h.lg.mode,from:h.from.he,to:h.to.he});}}
 {const inL=legPairs().find(l=>l[4]==='in');if(inL){const l=leg(inL[0],inL[1]);rows[0].move+=legC(l);rows[0].mv.push({k:l.k,m:l.mode,from:inL[0].he,to:inL[1].he});}}rows[0].extra+=40;rows.forEach(r=>{r.sum=r.lodge+r.food+r.local+r.act+r.move+r.extra;});
 const tot=rows.reduce((a,r)=>a+r.sum,0)||1,k=b.per/tot;rows.forEach(r=>{r.sum*=k;['lodge','food','local','act','move','extra'].forEach(x=>r[x]*=k);});
 const groups=[];rows.forEach(r=>{const g=groups[groups.length-1];if(g&&g.did===r.did&&!r.mv.length)g.rows.push(r);else groups.push({did:r.did,place:r.place,rows:[r]});});
 groups.forEach(g=>g.sum=g.rows.reduce((a,r)=>a+r.sum,0));
 return {rows,groups,avg:b.per/D,days:D,max:Math.max(...rows.map(r=>r.sum)),b};}
function dayLines(r,book){const n=v=>Math.round(v).toLocaleString('he-IL');const T={low:'משתלם',mid:'נוח ומעוצב',high:'יוקרה'};const t=(prof&&prof.budget)||'mid';
 const hs=r.did?(HSEL[r.did]||{}):{};const L=[];
 if(r.lodge>=1)L.push(['לינה',hs.h?`${hs.h}${PS.booked[r.did]?' (הוזמן)':''}`:`מלון ברמת "${T[t]}", לחלק לאדם`,r.lodge]);
 if(r.food>=1)L.push(['אוכל',r.last?'ארוחת בוקר וצהריים לפני הטיסה':'בוקר, צהריים וערב, כולל שתייה',r.food]);
 if(r.act>=1)L.push(['אטרקציות',(r.att||[]).length?(r.att||[]).map(x=>x.n+(x.c?` (${x.c})`:'')).join(' · '):r.arr?'זמן חופשי אחרי ההגעה':'זמן חופשי או אטרקציה לבחירה',r.act]);
 if(r.local>=1)L.push(['תחבורה בעיר','גראב, מוניות ואופנוע-מונית',r.local]);
 r.mv.forEach(m=>L.push(['מעבר',`${m.m} מ${m.from} ל${m.to}`,r.move/Math.max(1,r.mv.length)]));
 if(r.extra>=1)L.push(['ויזה ו-eSIM','ויזה אלקטרונית (כ-25 $) ו-eSIM לכל הטיול (כ-15 $)',r.extra]);
 if(book)return `<p class="bdl">${L.map(l=>`${l[0]} <b dir="ltr">$${n(l[2])}</b>`).join(' · ')}</p>`;
 return `<ul class="bdx">${L.map(l=>`<li><span><b>${esc(l[0])}</b><small>${esc(l[1])}</small></span><em dir="ltr">$${n(l[2])}</em></li>`).join('')}</ul>`;}
function budDaysHTML(book){const X=budDays();const n=v=>Math.round(v).toLocaleString('he-IL');const has=!!(prof&&prof.d1);
 const dt=d=>has&&d?d.toLocaleDateString('he-IL',{weekday:'short',day:'numeric',month:'numeric'}):'';
 const what=r=>[r.lodge&&!r.last?'לינה':'',r.food?'אוכל':'',r.act?'אטרקציות':'',...r.mv.map(m=>`${m.m} מ${m.from}`),r.extra?'ויזה ו-eSIM':'',r.last?'יום עזיבה':''].filter(Boolean).join(' · ');
 const body=X.groups.map(g=>`<div class="bdg"><div class="bdgh"><b>${esc(g.place)}</b><small>${g.rows.length>1?`ימים ${g.rows[0].n}-${g.rows[g.rows.length-1].n}`:`יום ${g.rows[0].n}`}</small><b dir="ltr">$${n(g.sum)}</b></div>
  ${g.rows.map(r=>{const head=`<span class="bdn">יום ${r.n}${dt(r.date)?`<small>${esc(dt(r.date))}</small>`:''}</span><span class="bdb"><i style="width:${Math.max(6,Math.round(r.sum/X.max*100))}%"></i></span><b dir="ltr">$${n(r.sum)}</b><em>${esc(what(r))}</em>`;
   return book?`<div class="bdr${r.mv.length?' mv':''}">${head}</div>${dayLines(r,true)}`:`<details class="bdd"><summary><div class="bdr${r.mv.length?' mv':''}">${head}<i class="bdc" aria-hidden="true">⌄</i></div></summary>${dayLines(r)}</details>`;}).join('')}</div>`).join('');
 if(book)return `<div class="bkdays"><h3>לפי ימים <small>ממוצע כ-$${n(X.avg)} ליום לאדם</small></h3>${body}</div>`;
 return `<details class="bdays"><summary><span><b>פירוט לפי ימים</b><small>ממוצע כ-$${n(X.avg)} ליום לאדם · ${X.days} ימים</small></span><i aria-hidden="true">⌄</i></summary>${body}<p class="bdnote">לאדם, באמצע טווח ההערכה. ימי מעבר כוללים את מחיר הנסיעה, ולכן בולטים.</p></details>`;}
function budgetBox(){const b=budget();const T={low:'משתלם',mid:'נוח ומעוצב',high:'יוקרה'};const L=['לינה','אוכל','תחבורה בעיר','אטרקציות','מעברים בין יעדים','ויזה ו-eSIM'];const n=v=>Math.round(v).toLocaleString('he-IL');
 const ils=v=>FX&&FX.r&&FX.r.ILS?n(Math.round(v*FX.r.ILS/10)*10):'';const tot=b.parts.reduce((a,x)=>a+x,0)||1;
 return `<section class="rbud"><h3>כמה זה יעלה, בערך</h3><p class="bwhat">כל מה שבתוך וייטנאם, לפי המסלול שלכם, הסגנון "${T[b.t]}" ומחירי המעברים שבחרתם. <b>לא כולל טיסות מישראל.</b></p>
 <div class="bnum"><b dir="ltr">$${n(b.lo)}-${n(b.hi)}</b><span>לאדם</span>${ils(b.lo)?`<span class="bils">כ-${ils(b.lo)}-${ils(b.hi)} ש"ח</span>`:''}${b.ppl>1?`<em>כ-${n(b.all[0])}-${n(b.all[1])} דולר ל-${b.ppl} מטיילים</em>`:''}</div>
 <div class="bbar" role="img" aria-label="חלוקת התקציב">${b.parts.map((x,i)=>`<i class="c${i}" style="flex:${x}"></i>`).join('')}</div>
 <p class="bavg">ממוצע כ-<b dir="ltr">$${n(b.per/Math.max(1,(sched().days||R.days+1)))}</b> ליום לאדם</p>
 <ul class="blist">${b.parts.map((x,i)=>`<li><i class="c${i}"></i><span>${L[i]}</span><b dir="ltr">$${n(x)}</b><small>${Math.round(x/tot*100)}%</small></li>`).join('')}</ul>
 ${budDaysHTML()}
 <div class="bfly"><span>✈ טיסות הלוך-חזור מישראל</span><b>כ-1,000-1,300 דולר לאדם</b><small>לא כלול בסכום למעלה. משתנה לפי עונה, חברה ועצירות.</small></div>
 <div class="btot"><span>הכל ביחד, כולל טיסות</span><b dir="ltr">~$${n(b.lo+1000)}-${n(b.hi+1300)}</b></div>
 <small>${b.nights} לילות, ${b.fl} טיסות פנים ו-${b.rides} נסיעות ארוכות. בלי ביטוח נסיעות. הערכה לפי מחירים לתיירים: בפועל משתנה לפי עונה ובחירות.</small>
 <button type="button" class="linkbtn" data-wallet>לתעד הוצאות בארנק המשותף ←</button></section>`;}
function eatBlock(did){const E=EAT[did];if(!E||!Object.keys(E).length)return '';
 const ord={b:1,l:2,d:3,s:4,x:5,'':6};const L=Object.entries(E).sort((a,b)=>ord[a[1].m]-ord[b[1].m]);
 return `<div class="teat"><h4>איפה אוכלים</h4>${L.map(([n,v])=>`<div class="terow"><div><b dir="ltr">${esc(n)}</b>${v.i?`<small>${esc(v.i)}</small>`:''}</div><div class="meals">${MEALS.slice(1).map(([k,t])=>`<button class="${v.m===k?'on':''}" data-meal="${k}" data-md="${did}" data-mn="${esc(n)}">${t}</button>`).join('')}<button class="tdel" data-edel data-md="${did}" data-mn="${esc(n)}">הסרה</button></div></div>`).join('')}<small class="tnote">בוחרים לאיזו ארוחה כל מקום מתאים (לא חובה). הרשימה מסתדרת לפי סדר היום.</small></div>`;}
function tasteBlock(){const K=Object.keys(TASTE);if(!K.length)return '';const D=(window.VP_DISHES||[]).filter(x=>K.includes(x.id));const done=D.filter(x=>TASTE[x.id]).length;
 return `<section class="ttaste"><h3>חייבים לטעום <small>${done}/${D.length} טעמנו</small></h3><div class="tlist">${D.map(x=>{const im=x.img?(window.VP_DISHIMG||{})[x.img]:null;return `<label class="titem${TASTE[x.id]?' done':''}">${im?`<img src="${esc(im.s)}" alt="">`:''}<input type="checkbox" data-tasted="${x.id}"${TASTE[x.id]?' checked':''}><span><b>${esc(x.n)}</b><small dir="ltr">${esc(x.vi)}</small></span><button class="tdel" data-tdel="${x.id}" type="button">הסרה</button></label>`;}).join('')}</div></section>`;}

/* ---------- הטיול שלי: לתכנן · להזמין · בטיול ---------- */
let TT='plan';
const decChips=(id,ds)=>`<div class="tdec">${ds.S.map((x,k)=>`<button type="button" class="tdc${x.opt?' opt':''}${x.ok?' ok':''}${x.wait?' wait':''}${x.lock?' lock':''}" data-dopen="${id}|${x.k}"><i aria-hidden="true">${x.ok?'✓':x.lock?LKIC:x.wait?IC_HG:x.opt?'+':k+1}</i><span><b>${x.t}${x.pend?`<em class="pendb">${x.pend} ממתינים</em>`:''}</b><small>${esc(x.sum)}</small></span></button>`).join('')}</div>`;
const tripIds=()=>{const rIds=R.stops.map(s=>s.id);return [...rIds,...[...new Set([...Object.keys(SV),...Object.keys(MB),...Object.keys(EAT),...Object.keys(HSEL)])].filter(id=>!rIds.includes(id)&&byId(id))];};
// כמה החלטות נשארו: 4 לכל יעד במסלול (או לכל יעד ששמרו בו משהו, כשאין מסלול)
function decLeft(){const ids=R.stops.length?R.stops.map(s=>s.id):tripIds();return ids.reduce((a,id)=>{const d=byId(id);return a+(d?(s=>s.core-s.done)(decState(d)):0);},0);}
// אפשר להזמין מראש? urgent = נגמר מהר, book = כדאי להזמין לפני, אחרת משלמים במקום
const TOURRE=/שייט|קיאק|שיעור|סיור|טרק|צלילה|רכבל|זיפליין|קניונינג|ספארי|גבעות באנה|מופע|תיאטרון|לינה אצל משפחה|סירה/;
function attBook(x){const b=(x.dp&&x.dp.buy)||'';if(/בקופה|בכניסה|במקום|חינם|אין צורך/.test(b)&&!/מראש|נמכר|מקוון/.test(b))return '';if(/נמכר|Oxalis|הרשמה|מבחן כושר|מקומות מוגבל/.test(b))return 'urgent';if(/מראש|באתר|פלטפורמ|מקוון|לפי שם הסירה/.test(b)||TOURRE.test(x.n+' '+(x.t||'')))return 'book';return '';}
const tourFor=(x,d)=>fitTours(d).find(t=>t.a.includes(x.i));
const actUrl=(x,d)=>tourFor(x,d)?tourUrl(tourFor(x,d)):AFF.gyg?'https://www.getyourguide.com/s/?q='+encodeURIComponent((x.q||x.n)+' '+d.en)+'&partner_id='+encodeURIComponent(AFF.gyg):klookQ((x.q||x.n)+' '+d.en);
/* 12Go: קישור ישיר למסלול, עם תאריך הנסיעה ומספר הנוסעים */
const G12={hanoi:'hanoi',halong:'halong-bay',ninhbinh:'ninh-binh',sapa:'sapa',hagiang:'ha-giang',caobang:'cao-bang',phongnha:'phong-nha',hue:'hue',danang:'da-nang',hoian:'hoi-an',quynhon:'quy-nhon',nhatrang:'nha-trang',dalat:'da-lat',muine:'mui-ne',hcmc:'ho-chi-minh-city',mekong:'can-tho',phuquoc:'phu-quoc',condao:'con-dao'};
function legDate(a,b){let dt='';if(prof&&prof.d1){try{const S=sched();const it=S.items.find(i=>i.type==='move'&&i.from&&i.from.id===a.id&&i.to.id===b.id);if(it)dt=iso(it.date);else{const k=S.stays.findIndex((x,j)=>x.id===b.id&&j&&S.stays[j-1].id===a.id);if(k>0)dt=S.stays[k].ci;}}catch(e){}}return dt;}
/* טיסה פנימית ב-Aviasales (עמלה דרך Travelpayouts) */
function avDom(a,b){const f=apOf(a.id)[0],t=apOf(b.id)[0];if(!f||!t||f===t)return '';const dt=legDate(a,b);if(!dt)return tpU('av','https://www.aviasales.com/');let n=1;try{const p=party();n=Math.max(1,p.ad+p.ch.filter(c=>c>=2).length);}catch(e){}return tpU('av',`https://www.aviasales.com/search/${f}${dt.slice(8,10)}${dt.slice(5,7)}${t}${n}`);}
function g12(a,b){const x=G12[a.id],y=G12[b.id];if(!x||!y)return '';const dt=legDate(a,b);
 let n=1;try{const p=party();n=Math.max(1,p.ad+p.ch.filter(c=>c>=2).length);}catch(e){}
 return t12(`https://12go.asia/he/travel/${x}/${y}?${dt?'date='+dt+'&':''}people=${n}`);}
function flyLinks(a,b){const sk=skyUrl();const go=prof&&prof.d1?addD(prof.d1,-1):'';const back=prof&&prof.d1?tripEnd():'';
 if(!go)return {href:tpU('av','https://www.aviasales.com/'),cta:'חיפוש טיסות (Aviasales)',alt:[sk,'להשוואה ב-Skyscanner']};
 if(a[0]!==b[0])return {href:tpU('av',avUrl(a[0],go,'')),cta:`הלוך ל${a[1]} (Aviasales)`,alt:[tpU('av',avBack(b[0],back)),`חזור מ${b[1]} (Aviasales)`]};
 return {href:tpU('av',avUrl(a[0],go,back)),cta:'חיפוש טיסות (Aviasales)',alt:[sk,'להשוואה ב-Skyscanner']};}
function avBack(from,d){const p=party();const kids=p.ch.filter(a=>a>=2).length,inf=p.ch.filter(a=>a<2).length;const[y,m,dd]=d.split('-');return 'https://www.aviasales.com/search/'+from+dd+m+'TLV'+p.ad+(kids||inf?''+kids+inf:'');}

/* "נגמר מהר": אחרי בניית המסלול - רק טיסות; אחרי שבחרו מה עושים - סיורים ואטרקציות */
function fastBox(mode){let U=[];try{U=bookItems().filter(it=>it.href&&!isOk(it));}catch(e){}
 if(mode==='fly'){U=U.filter(it=>it.k==='fly'||(it.k.startsWith('l:')&&it.ic==='plane'&&it.g===1)).slice(0,3);if(!U.length)return '';
  return `<h3 class="h4">קודם כל: הטיסות</h3><ul class="bfast">${U.map(fastLi).join('')}</ul><p class="bfair">מחירי הטיסות עולים ככל שמתקרבים לתאריך, ולכן כדאי לסגור אותן ראשונות. בשלב הבא בוחרים מה עושים בכל יעד.</p><p class="affn">חלק מהקישורים הם קישורי שותפים, בלי תוספת למחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p>`;}
 const A=U.filter(it=>it.k.startsWith('a:')&&it.g===1);const T=[];
 for(const st of R.stops){const d=byId(st.id);const t=d&&fitTours(d)[0];if(t)T.push({k:'t:'+t.k,t:t.t,sub:`${esc(d.he)} · ★ ${t.r} · מ-$${t.p}`,href:tourUrl(t),cta:'להזמנה',aff:true,sc:t.r+Math.log10(1+parseFloat(String(t.n).replace(/[^\d.]/g,''))*(/K/.test(t.n)?1000:1))});}
 T.sort((a,b)=>b.sc-a.sc);const L=[...A,...T].slice(0,3);if(!L.length)return '';
 return `<div class="bfbox"><h3 class="h4">נגמר מהר: מה להזמין ראשון</h3><ul class="bfast">${L.map(fastLi).join('')}</ul><p class="bfair">${esc(FAIRP)}</p><p class="affn">קישורי שותפים: אם תזמינו דרכם, ייתכן שנקבל עמלה, בלי תוספת למחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p></div>`;}
const fastLi=it=>`<li><span><b>${esc(it.t)}</b><small>${it.sub}</small></span><span class="bfa"><a class="hbtn sm" href="${esc(it.href)}" target="_blank" rel="${it.aff?'sponsored ':''}noopener">${esc(it.cta||'להזמנה')} ↗</a>${it.alt?`<a class="bkalt" href="${esc(it.alt[0])}" target="_blank" rel="sponsored noopener">${esc(it.alt[1])} ↗</a>`:''}</span></li>`;
function bookItems(){const L=[];const B=window.VP_BOOK||{};const X=window.VP_FOODX||{};const ids=tripIds();
 if(R.stops.length){const a=apOf(entryOf()),b=apOf(exitOf());L.push({g:1,k:'fly',ic:'plane',t:'טיסה לווייטנאם',sub:`${a[1]}${a[0]!==b[0]?' · חזרה מ'+b[1]:''}${prof&&prof.d1?' · '+fmtD(prof.d1):''}`,ok:!!PS.prep.fly,...flyLinks(a,b),aff:true});}
 if(R.stops.length){const a1=byId(entryOf());L.push({g:2,k:'sim',ic:'link',t:'eSIM לגלישה',sub:'מתקינים לפני הטיסה, ויש אינטרנט כבר בנחיתה',ok:!!PS.prep.sim,href:tpU('ys','https://yesim.tech/country/vietnam/'),cta:'eSIM לווייטנאם (Yesim)',aff:true});
  L.push({g:2,k:'tr',ic:'car',t:'הסעה מהשדה למלון',sub:`בנחיתה ב${a1?esc(a1.he):'וייטנאם'}, עם נהג שמחכה עם שלט. אפשר גם Grab במקום`,ok:!!(CONF.tr&&CONF.tr.ok),href:tpU('kt','https://kiwitaxi.com/'),cta:'הזמנת הסעה (Kiwitaxi)',aff:true});}
 if(R.stops.some(s=>s.id==='hagiang'))L.push({g:2,k:'bike',ic:'car',t:'אופנוע ללופ של הא גיאנג',sub:'שוכרים בהאנוי ועולים צפונה, או מצטרפים לסיור עם נהג (Easy Rider) למי שלא רוכב',ok:!!(CONF.bike&&CONF.bike.ok),href:tpU('bb','https://bikesbooking.com/en/rent-a-motorcycle-in-Hanoi/'),cta:'השכרת אופנוע בהאנוי (BikesBooking)',alt:[klookQ('Ha Giang loop tour'),'או סיור עם נהג (Klook)'],aff:true});
 ids.forEach(id=>{const d=byId(id),H=(window.VP_HOTELS||{})[id];if(!H)return;const inR=R.stops.some(s=>s.id===id);const hs=HSEL[id]||{};if(!inR&&!hs.h&&!hs.later)return;const hd=hDates(d);
  L.push({g:1,k:'h:'+id,ic:'house',t:`לינה ב${d.he}`,sub:`${hs.h?esc(hs.h):'<em>עוד לא נבחר מלון</em>'} · ${hd.guess?'לדוגמה: ':''}${fmtD(hd.ci)}, ${hd.n} ${hd.n===1?'לילה':'לילות'}`,ok:!!PS.booked[id],href:hs.h?bk(hs.h+', '+H.city,null,hd):'',cta:hs.h?'להזמנה':'',pick:hs.h?'':id,aff:true});});
 R.stops.slice(1).forEach((s,k)=>{const a=byId(R.stops[k].id),b=byId(s.id),lg=leg(a,b),key=a.id+'>'+b.id;const BK={fly:['vna','vj'],bus:['12go','vexere'],train:['rail','12go'],car:(lg.hours||0)>1.5?['12go','grab']:['grab','12go'],boat:['12go']};const o=(BK[lg.k]||[]).find(x=>B[x]);
  L.push({g:lg.fly||lg.k==='train'?1:2,k:'l:'+key,ic:lg.fly?'plane':lg.k==='boat'?'boat':'car',t:`${a.he} ← ${b.he}`,sub:`${esc(lg.mode)} · ${esc(lg.h)}`,ok:!!PS.legs[key],href:o==='12go'&&g12(a,b)?g12(a,b):o?B[o][1]:'',cta:o?(lg.k==='car'&&o==='12go'?'רכב עם נהג (12Go)':o==='12go'&&g12(a,b)?'12Go, בתאריך שלכם':B[o][0]):''});});
 // המעבר האחרון: מהיעד האחרון לשדה שממנו טסים הביתה
 if(R.stops.length){const last=byId(R.stops[R.stops.length-1].id),ex=exitOf();if(ex&&ex!==last.id){const b=byId(ex),lg=leg(last,b),key=last.id+'>'+ex;const BK={fly:['vna','vj'],bus:['12go','vexere'],train:['rail','12go'],car:(lg.hours||0)>1.5?['12go','grab']:['grab','12go'],boat:['12go']};const o=(BK[lg.k]||[]).find(x=>B[x]);
  L.push({g:1,k:'l:'+key,ic:lg.fly?'plane':'car',t:`${last.he} ← ${b.he} (לטיסה הביתה)`,sub:`${esc(lg.mode)} · ${esc(lg.h)} · ביום האחרון, לפני הטיסה הביתה`,ok:!!PS.legs[key],href:o==='12go'&&g12(last,b)?g12(last,b):o?B[o][1]:'',cta:o?(lg.k==='car'&&o==='12go'?'רכב עם נהג (12Go)':o==='12go'&&g12(last,b)?'12Go, בתאריך שלכם':B[o][0]):''});}}
 ids.forEach(id=>{const d=byId(id);ATT(d).forEach(x=>{const lv=lvOf(id,x.i);if(lv!=='must'&&lv!=='maybe')return;const u=attBook(x);if(!u)return;const ck='a:'+id+':'+x.i;
  L.push({g:u==='urgent'?1:2,k:ck,ic:'star',t:x.n,sub:`${d.he} · ${lv==='must'?'★ חובה':'אם יהיה זמן'}${x.dp&&x.dp.buy?' · '+esc(x.dp.buy.split('. ')[0]):''}`,ok:!!(CONF[ck]&&CONF[ck].ok),href:actUrl(x,d),cta:'כרטיסים וסיורים',aff:true});});
  Object.entries(EAT[id]||{}).forEach(([n,v])=>{const x=X[n];if(!x||!x.b)return;const ck='r:'+id+':'+n;
   L.push({g:x.b===2?1:3,k:ck,ic:'food',t:n,ltr:1,sub:`${d.he} · ${(v.lv||'must')==='must'?'★ אסור לפספס':'אם יהיה זמן'} · ${x.b===2?'חובה להזמין מראש':'מומלץ להזמין'}${x.n?' · '+esc(x.n):''}`,ok:!!(CONF[ck]&&CONF[ck].ok),href:gmaps(n+' '+d.en),cta:'פרטים והזמנה'});});});

 ids.forEach(id=>{const d=byId(id);if(!d)return;freeTours(d).forEach(t=>{const lv=tlvOf(id,t.k);if(lv!=='must'&&lv!=='maybe')return;const ck='x:'+id+':'+t.k.split('-')[0];
  L.push({g:2,k:ck,ic:'star',t:t.t,sub:`${esc(d.he)} · ${lv==='must'?'★ חובה':'אם יהיה זמן'} · ★ ${t.r} · מ-$${t.p}`,ok:!!(CONF[ck]&&CONF[ck].ok),href:tourUrl(t),cta:'להזמנה',aff:true});});});
 // טיסות פנימיות: קודם Aviasales (עם עמלה), חברת התעופה כחלופה
 L.forEach(it=>{if(!it.k.startsWith('l:')||it.ic!=='plane')return;const[x,y]=it.k.slice(2).split('>').map(byId);const av=x&&y?avDom(x,y):'';if(!av)return;it.alt=it.href?[it.href,it.cta||'אתר חברת התעופה']:it.alt;it.href=av;it.cta='חיפוש טיסה (Aviasales)';it.aff=true;});
 return L;}
const isOk=it=>it.k==='fly'?!!PS.prep.fly:it.k==='sim'?!!PS.prep.sim:it.k.startsWith('h:')?!!PS.booked[it.k.slice(2)]:it.k.startsWith('l:')?!!PS.legs[it.k.slice(2)]:!!(CONF[it.k]&&CONF[it.k].ok);
function setOk(k,v){if(k==='fly'){if(v){PS.prep.fly=1;delete PS.flyLater;}else delete PS.prep.fly;}else if(k==='sim'){if(v)PS.prep.sim=1;else delete PS.prep.sim;}else if(k.startsWith('h:')){if(v)PS.booked[k.slice(2)]=1;else delete PS.booked[k.slice(2)];}else if(k.startsWith('l:')){if(v)PS.legs[k.slice(2)]=1;else delete PS.legs[k.slice(2)];}
 if(v)CONF[k]={...(CONF[k]||{}),ok:1};else if(CONF[k]){delete CONF[k].ok;if(!CONF[k].c)delete CONF[k];}savePS();saveX();}
function bookTab(){const L=bookItems();if(!L.length)return `<div class="tempty"><p>כאן יופיע כל מה שצריך להזמין: טיסה, מלונות, מעברים, סיורים ומסעדות שדורשות הזמנה. זה נבנה מתוך מה שבחרתם.</p><button type="button" class="cta" data-tt="plan">לתכנון ←</button></div>`;
 const done=L.filter(isOk).length;const G=[[1,'קודם כל','נגמר מהר או קובע את כל השאר'],[2,'לפני הטיסה','כדאי לסגור מראש, בלי לחץ'],[3,'אפשר גם במקום','מומלץ להזמין, אבל אפשר יום-יומיים לפני']];
 const row=it=>{const ok=isOk(it),c=(CONF[it.k]||{}).c||'';return `<li class="bki${ok?' ok':''}"><span class="bic" aria-hidden="true">${svg(it.ic)}</span><div class="bkb"><b${it.ltr?' dir="auto"':''}>${esc(it.t)}</b><small>${it.sub}</small>
  <div class="bka">${!ok&&it.href?`<a class="hbtn sm" href="${esc(it.href)}" target="_blank" rel="${it.aff?'sponsored ':''}noopener">${esc(it.cta)} ↗</a>`:''}${!ok&&it.alt?`<a class="bkalt" href="${esc(it.alt[0])}" target="_blank" rel="${it.aff?'sponsored ':''}noopener">${esc(it.alt[1])} ↗</a>`:''}${!ok&&it.pick?`<button type="button" class="ghost sm" data-dopen="${it.pick}|stay">לבחירת מלון ←</button>`:''}<label class="pchk"><input type="checkbox" data-bok="${esc(it.k)}"${ok?' checked':''}> הוזמן</label></div>
  ${ok&&it.k==='fly'?flyForm():''}${ok?`<label class="bconf"><span>מספר אישור</span><input type="text" inputmode="text" maxlength="40" value="${esc(c)}" data-bconf="${esc(it.k)}" placeholder="לא חובה" autocomplete="off"></label>`:''}</div></li>`;};
 return `${dateNudge('התאריכים כאן לדוגמה. עם תאריך נחיתה, כל המלונות והקישורים מתעדכנים לתאריכים הנכונים.')}<div class="bkhead"><div class="pbar"><i style="width:${Math.round(done/L.length*100)}%"></i></div><p><b>${done} מתוך ${L.length}</b> הוזמנו</p></div>
 ${G.map(([g,t,s])=>{const I=L.filter(x=>x.g===g);if(!I.length)return '';const I2=[...I.filter(x=>!isOk(x)),...I.filter(isOk)];return `<section class="bkg"><h3>${t} <small>${s}</small></h3><ul class="bkl">${I2.map(row).join('')}</ul></section>`;}).join('')}
 <p class="affn">חלק מהקישורים הם קישורי שותפים: אם תזמינו דרכם, ייתכן שנקבל עמלה, בלי שום תוספת במחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p>
 <p class="pnote">ההזמנה נעשית באתר של הספק ולפי התנאים שלו. כאן רק מסמנים מה סגור ושומרים את מספר האישור.</p>`;}


/* ---------- "להזמין": כל ההזמנות במקום אחד, מכל מסך ---------- */
function bookHub(){const has=R.stops.length>0;let L=[];try{L=has?bookItems():[];}catch(e){}
 const card=(ic,t,s,u,c,alt)=>u?`<li class="bhi"><span class="bic" aria-hidden="true">${svg(ic)}</span><div><b>${t}</b><small>${s}</small><span class="bha"><a class="hbtn sm" href="${esc(u)}" target="_blank" rel="sponsored noopener">${esc(c)} ↗</a>${alt?`<a class="bkalt" href="${esc(alt[0])}" target="_blank" rel="sponsored noopener">${esc(alt[1])} ↗</a>`:''}</span></div></li>`:'';
 const sec=(h,x)=>x.trim()?`<section class="bhs"><h3>${h}</h3><ul>${x}</ul></section>`:'';
 const fl=L.find(i=>i.k==='fly');
 const pre=(fl?card('plane',esc(fl.t),fl.sub,fl.href,fl.cta,fl.alt):card('plane','טיסה לווייטנאם','משווים מחירים לכל שדות התעופה',tpU('av','https://www.aviasales.com/'),'חיפוש טיסות (Aviasales)'))
  +card('link','eSIM לגלישה','מתקינים לפני הטיסה, ויש אינטרנט כבר בנחיתה',AFF.esim||tpU('ys','https://yesim.tech/country/vietnam/'),'eSIM לווייטנאם (Yesim)')
  +card('car','הסעה מהשדה למלון','נהג מחכה עם שלט, מחיר סגור מראש',tpU('kt','https://kiwitaxi.com/'),'הזמנת הסעה (Kiwitaxi)');
 const stays=has?R.stops.map(s=>{const d=byId(s.id);let hd=null;try{hd=hDates(d);}catch(e){}const H=(window.VP_HOTELS||{})[s.id],u=AFF.s22&&H?bk(H.city,null,hd):klookHotels(s.id,hd);return u?card('house',`לינה ב${esc(d.he)}`,`${s.n} ${s.n===1?'לילה':'לילות'}${hd&&!hd.guess?' · '+fmtD(hd.ci):''}`,u,'מלונות פנויים'):'';}).join('')
  :card('house','מלונות בכל וייטנאם','בוחרים עיר ותאריכים ורואים מה פנוי',AFF.s22?s22('https://www.booking.com/country/vn.he.html'):klookHotels('hanoi'),'חיפוש מלונות');
 const legs=L.filter(i=>i.k.startsWith('l:')&&i.href).map(i=>card(i.ic,esc(i.t),i.sub,i.href,i.cta,i.alt)).join('')
  +(R.stops.some(s=>s.id==='hagiang')?'':card('car','אופנוע לשכירה','לרוכבים עם רישיון מתאים',tpU('bb','https://bikesbooking.com/en/rent-a-motorcycle-in-Hanoi/'),'השכרת אופנוע'))
  +(L.find(i=>i.k==='bike')?card('car',esc(L.find(i=>i.k==='bike').t),L.find(i=>i.k==='bike').sub,L.find(i=>i.k==='bike').href,'השכרת אופנוע'):'')
  +(has?'':card('bus','אוטובוסים, רכבות ומעבורות','כל הקווים בין הערים, עם מושבים ושעות',t12('https://12go.asia/he/travel/vietnam'),'חיפוש ב-12Go'));
 const ids=has?[...new Set(R.stops.map(s=>s.id))]:['hanoi','halong','ninhbinh','hoian','danang','hcmc','phuquoc'];
 const tours=ids.map(id=>{const d=byId(id);return d?fitTours(d).slice(0,has?2:1).map(t=>card('star',esc(t.t),`${esc(d.he)} · ★ ${t.r} (${esc(t.n)}) · ${esc(t.d)} · מ-$${t.p}`,tourUrl(t),'להזמנה')).join(''):'';}).join('');
 const m=amOpen(`<h2 class="emh">להזמין</h2><p class="emsub">${has?'כל מה שצריך לטיול שבניתם, במקום אחד.':'כל מה שאפשר לסגור מראש לטיול בווייטנאם.'}</p>
 <p class="bfair">${esc(FAIRP)}</p>
 ${sec('לפני הטיסה',pre)}${sec(has?'לינה לפי המסלול':'לינה',stays)}${sec('נסיעות',legs)}${sec(has?'סיורים ואטרקציות במסלול':'סיורים ואטרקציות מבוקשים',tours)}
 ${has?'<button type="button" class="ghost bhall" data-bhall>לרשימה המלאה ולסימון מה הוזמן ←</button>':''}
 <p class="affn">חלק מהקישורים הם קישורי שותפים: אם תזמינו דרכם, ייתכן שנקבל עמלה, בלי שום תוספת במחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p>`,'bhc');
 const b=m.querySelector('[data-bhall]');if(b)b.onclick=()=>{m.hidden=true;document.body.classList.remove('lb-open');location.hash='#/plan/6';setTimeout(()=>{const t=document.querySelector('[data-tt="book"]');if(t)t.click();},500);};}
/* ---------- כרטיס חירום: עובד גם בלי אינטרנט (הכל שמור במכשיר) ---------- */
const EMK='vp_emerg';const emG=()=>{try{return JSON.parse(localStorage.getItem(EMK)||'{}')}catch(e){return {}}};
function amOpen(html,cls){let m=document.getElementById('am');if(!m){m=document.createElement('div');m.id='am';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
 m.innerHTML=`<div class="amc ${cls||''}"><button class="amx" aria-label="סגירה">✕</button><div class="amb">${html}</div></div>`;m.hidden=false;document.body.classList.add('lb-open');m.scrollTop=0;
 const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');};m.querySelector('.amx').onclick=close;m.onclick=x=>{if(x.target===m)close();};return m;}
function emergCard(){const E=emG();const t=todayStop();const d=t?byId(t.id):(R.stops[0]?byId(R.stops[0].id):null);const hs=d?(HSEL[d.id]||{}):{};
 const tel=(n,l,s)=>`<a class="emn" href="tel:${n.replace(/[^\d+]/g,'')}"><b dir="ltr">${n}</b><span>${l}</span>${s?`<small>${s}</small>`:''}</a>`;
 const m=amOpen(`<h2 class="emh">כרטיס חירום</h2><p class="emsub">עובד גם בלי אינטרנט. כדאי לצלם מסך.</p>
 <h3>מספרי חירום בווייטנאם</h3><div class="emg">${tel('113','משטרה')}${tel('114','כיבוי אש')}${tel('115','אמבולנס')}</div>
 <h3>ישראל</h3><div class="emg">${tel('+972-2-5303155','חדר המצב של משרד החוץ','לישראלים בחו"ל, בכל שעה')}</div>
 <div class="emaddr"><b>שגרירות ישראל, האנוי</b><span>קומה 10 · <bdi dir="ltr">Hanoi Tower, 49 Hai Ba Trung, Hoan Kiem</bdi></span><span lang="vi" dir="ltr">Tháp Hà Nội, 49 P. Hai Bà Trưng, Trần Hưng Đạo, Hà Nội</span><a href="https://new.embassies.gov.il/vietnam/en/contacts" target="_blank" rel="noopener">פרטי קשר עדכניים ↗</a></div>
 <h3>הביטוח שלכם</h3><div class="emins"><input id="emi1" placeholder="חברת הביטוח" value="${esc(E.co||'')}"><input id="emi2" placeholder="טלפון חירום של הביטוח" dir="ltr" value="${esc(E.ph||'')}"><input id="emi3" placeholder="מספר פוליסה" dir="ltr" value="${esc(E.no||'')}"></div>${E.ph?`<a class="emn" href="tel:${esc(E.ph.replace(/[^\d+]/g,''))}"><b dir="ltr">${esc(E.ph)}</b><span>להתקשר לביטוח</span></a>`:''}
 ${d?`<h3>${esc(d.he)}</h3><a class="emlink" href="${esc(gmaps('international hospital '+d.en+' Vietnam'))}" target="_blank" rel="noopener">בית חולים בינלאומי קרוב (מפות) ↗</a>
 ${hs.h?`<div class="emdrv"><small>להראות לנהג:</small><b dir="ltr">${esc(hs.h)}</b><span dir="ltr">${esc(d.en)}, Vietnam</span></div>`:''}`:''}
 <p class="emnote">בחירום אמיתי מתקשרים קודם למספרי החירום המקומיים, ואחר כך לביטוח.</p>`,'emc');
 ['emi1','emi2','emi3'].forEach((id,i)=>{const x=m.querySelector('#'+id);x.oninput=()=>{const E2=emG();E2[['co','ph','no'][i]]=x.value.slice(0,60);try{localStorage.setItem(EMK,JSON.stringify(E2))}catch(e){}};});}
document.addEventListener('click',e=>{if(e.target.closest('[data-emerg]')){e.preventDefault();emergCard();}});

/* ---------- שמירה לטיול: מורידים מראש את כל התמונות של היעדים במסלול, כדי שהכל יעבוד בלי אינטרנט ---------- */
const OFK='vp_offline';const offKey=()=>R.stops.map(s=>s.id).join(',');
const offG=()=>{try{return JSON.parse(localStorage.getItem(OFK)||'null')}catch(e){return null}};
function offUrls(){const U=new Set();R.stops.forEach(s=>{const d=byId(s.id);if(!d)return;photos(d).forEach(p=>{if(p.s)U.add(p.s);if(p.m)U.add(p.m);});
 try{dishList(d).forEach(x=>{const im=(window.VP_DISHIMG||{})[x.img];if(im)U.add(im.s);});}catch(e){}});
 ['img/lino/coach-2.webp','img/lino/celebrate.webp','img/brand/linotrip-mark.svg'].forEach(u=>U.add(u));return [...U];}
let OFFRUN=false;
async function offPack(quiet){if(OFFRUN||!('serviceWorker' in navigator))return;OFFRUN=true;const L=offUrls();let n=0,ok=0;const st=document.getElementById('offst');
 const upd=()=>{const e=document.getElementById('offst');if(e)e.textContent=`שומרים... ${Math.round(n/L.length*100)}%`;};upd();
 const q=[...L];const work=async()=>{while(q.length){const u=q.shift();try{const r=await fetch(u,{mode:'no-cors'});if(r)ok++;}catch(e){}n++;upd();}};
 await Promise.all([work(),work(),work(),work()]);OFFRUN=false;
 try{localStorage.setItem(OFK,JSON.stringify({k:offKey(),at:Date.now(),n:ok}))}catch(e){}
 const e=document.getElementById('offst');if(e)e.textContent=`✓ נשמר ${new Date().toLocaleDateString('he-IL')} · ${ok} תמונות`;if(!quiet)toastMsg('הטיול נשמר. אפשר להשתמש בו גם בלי אינטרנט.');else toastMsg('לקראת הטיסה שמרנו לכם את הטיול לשימוש בלי אינטרנט.');}
function offCard(){const o=offG();const fresh=o&&o.k===offKey();return `<button type="button" class="gtool" data-offpack><b>לשמור את הטיול לשימוש בלי אינטרנט</b><small id="offst">${fresh?`✓ נשמר ${new Date(o.at).toLocaleDateString('he-IL')}. אפשר לרענן אחרי שינויים.`:'מוריד מראש את כל היעדים במסלול. נשמר גם לבד שבוע לפני הטיסה.'}</small></button>`;}
document.addEventListener('click',e=>{if(e.target.closest('[data-offpack]')){e.preventDefault();offPack(false);}});
// אוטומטית: שבוע לפני הטיסה ובמהלך הטיול, אם עוד לא נשמר למסלול הנוכחי (ולא בחיבור חסכוני)
setTimeout(()=>{try{if(!prof||!prof.d1||!R.stops.length)return;const days=(new Date(prof.d1+'T12:00')-Date.now())/864e5;const end=tripEnd?tripEnd():null;
 const inWin=(days<=7&&days>=-1)||(days<0&&end&&new Date(end+'T23:59')>Date.now());const o=offG();const sd=navigator.connection&&navigator.connection.saveData;
 if(inWin&&!(o&&o.k===offKey())&&!sd)offPack(true);}catch(e){}},6000);

/* ---------- קישור צפייה: המסלול והתאריכים בתוך הקישור עצמו. מי שמקבל רואה, ולא משנה כלום אצלו ---------- */
function viewUrl(){let S=[];try{S=sched().stays.map(x=>[x.id,x.n,x.ci]);}catch(e){S=R.stops.map(s=>[s.id,s.n,'']);}
 const o={v:1,t:NAMES?NAMES():'',d1:prof&&prof.d1||'',d2:prof&&prof.d1?tripEnd():'',s:S,l:R.land||'',e:R.exit||''};
 const b=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return location.origin+location.pathname+'#v='+b;}
function viewOpen(){const m=location.hash.match(/^#v=([\w-]+)$/);if(!m)return false;let o;try{o=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))));}catch(e){return false;}
 try{history.replaceState(null,'',location.pathname+'#/');}catch(e){}
 const st=(o.s||[]).filter(x=>byId(x[0]));if(!st.length)return false;const fd=t=>t?fmtD(t):'';
 const end=(ci,n)=>{if(!ci)return '';const z=new Date(ci+'T12:00');z.setDate(z.getDate()+n);return iso(z);};
 setTimeout(()=>{const mm=amOpen(`<div class="vwh">${LINO('map','lvw')}<div><small>מסלול ששיתפו איתכם</small><h2>${o.t?'הטיול של '+esc(o.t):'טיול לווייטנאם'}</h2><p>${o.d1?`${esc(fd(o.d1))} - ${esc(fd(o.d2))} · `:''}${st.length} יעדים · ${st.reduce((a,x)=>a+x[1],0)} לילות</p></div></div>
  <ol class="vwl">${st.map((x,i)=>{const d=byId(x[0]);const ph=photos(d)[0];return `<li><img src="${esc(ph.s)}" alt="" loading="lazy"><div><b>${i+1}. ${esc(d.he)}</b><small>${x[1]} ${x[1]===1?'לילה':'לילות'}${x[2]?` · ${esc(fd(x[2]))} - ${esc(fd(end(x[2],x[1])))}`:''}</small><span>${esc(d.blurb||'')}</span></div></li>`;}).join('')}</ol>
  <p class="vwn">זו תצוגה בלבד. התכנון שלכם באפליקציה לא השתנה.</p><button type="button" class="cta" id="vwmine">לתכנן טיול כזה בעצמי ←</button>`,'vwc');
  mm.querySelector('#vwmine').onclick=()=>{location.hash='#r='+(st.reduce((a,x)=>a+x[1],0))+'.'+(o.l||'x')+'.'+st.map(x=>x[0]+'-'+x[1]).join('_');location.reload();};},900);return true;}
setTimeout(viewOpen,300);addEventListener('hashchange',()=>{if(/^#v=/.test(location.hash))viewOpen();});
function goTab(){const t=todayStop();const d=t?byId(t.id):null;
 const today=d?(()=>{const A=ATT(d).filter(x=>isSaved(d.id,x.i)),AM=ATT(d).filter(x=>isMaybe(d.id,x.i));const E=Object.entries(EAT[d.id]||{});
  return `<section class="gotoday"><small>יום ${t.day} מתוך ${t.days}</small><h3>היום ב${esc(d.he)}</h3><p>${t.left>1?`עוד ${t.left} לילות כאן`:'הלילה האחרון כאן'}${t.next?` · אחר כך ${esc(byId(t.next).he)}`:''}</p>
  ${A.length?`<h4 class="tlv must">★ חובה</h4><ul class="gol2">${A.map(x=>`<li><b>${esc(x.n)}</b><div class="nav">${navBtns(x)}</div></li>`).join('')}</ul>`:''}
  ${AM.length?`<h4 class="tlv maybe">${IC_HG} אם יהיה זמן</h4><ul class="gol2">${AM.map(x=>`<li><b>${esc(x.n)}</b><div class="nav">${navBtns(x)}</div></li>`).join('')}</ul>`:''}
  ${E.length?`<h4>איפה אוכלים</h4><ul class="gol2">${E.map(([n,v])=>`<li><b dir="auto">${esc(n)}</b>${placeNav(n,'',d)}</li>`).join('')}</ul>`:autoEat(d).length?`<h4>איפה אוכלים <small class="autot">המלצה שלנו</small></h4><ul class="gol2">${autoEat(d).map(([n,t])=>`<li><b dir="auto">${esc(n)}</b>${t?`<small>${esc(t)}</small>`:''}${placeNav(n,'',d)}</li>`).join('')}</ul><button type="button" class="linkbtn" data-dopen="${d.id}|eat">להחליף או להוסיף ←</button>`:''}
  <button type="button" class="cta" data-nowgo="${d.id}">מצב יעד אחד: ${esc(d.he)} ←</button></section>`;})()
  :`<div class="tempty"><p>${prof&&prof.d1?`הטיול מתחיל ב-${fmtD(prof.d1)}. מאותו יום יופיע כאן מה מתוכנן להיום, עם ניווט לכל מקום.`:'כשתהיו בווייטנאם, כאן יופיע מה מתוכנן להיום, עם ניווט לכל מקום. כדי שזה יעבוד, מכניסים תאריך נחיתה בשלב "טיסה, לינה ומעברים".'}</p></div>`;
 return today+`<div class="gotools"><button type="button" class="gtool emt" data-emerg><b>כרטיס חירום</b><small>מספרי חירום, משרד החוץ, הביטוח שלכם ובית חולים קרוב. עובד בלי אינטרנט</small></button>${R.stops.length?offCard():''}<button type="button" class="gtool" data-nowgo=""><b>מצב יעד אחד</b><small>כשאתם כבר במקום: מה קרוב, מה פתוח ומה שמרתם</small></button><button type="button" class="gtool" data-tip="phrases"><b>שיחון ומחשבון מטבע</b><small>כמה מילים בווייטנאמית, ודונג לשקל</small></button></div>${walletCard()}`;}
// "הדבר הבא": פעולה אחת ברורה, ותזכורת לפי הזמן שנשאר עד הטיסה
function nextCard(){if(!R.stops.length)return '';const DN={stay:'לבחור מלון',do:'למיין מה עושים',taste:'לבחור מה טועמים',eat:'לבחור איפה אוכלים'};
 let t='',sub='',btn='';
 if(!(prof&&prof.d1)&&!PS.flyLater)return `<section class="nxcard"><small>הדבר הבא</small><b>לקבוע תאריך נחיתה</b><span>כל המלונות, ההזמנות וספר הטיול נבנים מהתאריך. אפשר לשנות אחר כך.</span><div class="dnr"><label class="sr" for="nxd">תאריך נחיתה</label><input type="date" id="nxd" data-dnudge min="${iso(Date.now())}"></div></section>`;
 for(const s of R.stops){const d=byId(s.id);const st=decState(d);const x=st.C.find(x=>!x.ok&&!x.wait)||st.C.find(x=>!x.ok);if(x){t=`${DN[x.k]} ב${d.he}`;sub=/^לבחור/.test(x.sum)?`${leftT(decLeft())} בכל הטיול`:x.sum;btn=`<button type="button" class="cta sm" data-dopen="${d.id}|${x.k}">לעשות את זה ←</button>`;break;}}
 const L=bookItems().filter(x=>!isOk(x));const urg=L.filter(x=>x.g===1);
 if(!t&&L.length){const it=urg[0]||L[0];t=`להזמין: ${it.t}`;sub=it.g===1?'נגמר מהר או קובע את כל השאר':'כדאי לסגור לפני הטיסה';btn=`<button type="button" class="cta sm" data-tt="book">למרכז ההזמנות ←</button>`;}
 if(!t){t='הכל מוכן ✓';sub='אפשר להוריד את ספר הטיול ולצאת לדרך';btn=`<button type="button" class="cta sm" data-bookopen>ספר הטיול (PDF) ←</button>`;}
 let al=!(prof&&prof.d1)?`<p class="nxal">עוד אין תאריך נחיתה, אז המלונות בתאריכים לדוגמה. <label class="sr" for="nxd2">תאריך נחיתה</label><input type="date" id="nxd2" data-dnudge min="${iso(Date.now())}"></p>`:'';if(prof&&prof.d1){const dd=Math.round((new Date(prof.d1+'T12:00')-new Date(iso(new Date())+'T12:00'))/864e5);
  if(dd>0&&dd<=120){const u=urg.filter(x=>x.k!=='fly')[0];al=`<p class="nxal">עוד ${dd===1?'יום אחד':dd+' ימים'} לטיסה${!PS.prep.fly?'. הטיסה עוד לא סומנה כסגורה':u?`. זה הזמן להזמין: ${esc(u.t)}`:''}.</p>`;}}
 return `<section class="nxcard"><small>הדבר הבא</small><b>${esc(t)}</b><span>${esc(sub)}</span>${btn}${al}</section>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bookopen]');if(b){e.preventDefault();openBook();}});
function planTab(){const ids=tripIds();const m=curMonth();const ZS=sched();const rIds=R.stops.map(s=>s.id);
 if(!ids.length&&!Object.keys(TASTE).length)return `<div class="tempty"><p>כאן נאסף כל מה שבוחרים: המסלול, המלונות, מה עושים ואיפה אוכלים.</p><ol><li>בונים מסלול בשלב "המסלול", או</li><li>פותחים יעד במפה ומסמנים בו מה מעניין אתכם.</li></ol><button class="cta" id="trgo">לבנות מסלול</button></div>`;
 const left=decLeft();
 const blocks=ids.map(id=>{const d=byId(id);const st=R.stops.find(s=>s.id===id);const ri=rIds.indexOf(id);const lg=ri>0?leg(byId(rIds[ri-1]),d):null;const ds=decState(d);
  const A=ATT(d).filter(x=>isSaved(id,x.i)),AM=ATT(d).filter(x=>isMaybe(id,x.i));const so=seasonOf(d);
  const zi=st?ZS.items.find(x=>x.type==='stop'&&x.d.id===id):null;const zs=st?ZS.stays.find(x=>x.id===id):null;const dr=zi?(zi.days.length>1?`ימים ${zi.day0}-${zi.day0+zi.days.length-1}`:`יום ${zi.day0}`):'לא במסלול';
  const nSel=A.length+AM.length+Object.keys(EAT[id]||{}).length;
  return `${lg?`<p class="tleg">${lg.fly?'✈':'⇣'} ${esc(lg.mode)} · ${esc(lg.h)}</p>`:''}<section class="tday"><div class="thead"><span class="rn">${st?ri+1:'·'}</span><div><h3>${esc(d.he)}</h3><small>${dr}${zs?` · ${zs.n} ${zs.n===1?'לילה':'לילות'}`:''}${so?` · <em class="g-${so.g}">${SVERD[so.g]}</em>`:''}</small></div><span class="tdone${ds.done===ds.core?' ok':''}">${ds.done}/${ds.core}</span></div>
  ${decChips(id,ds)}
  ${!Object.keys(EAT[id]||{}).length&&autoEat(d).length?`<p class="tauto"><span>איפה אוכלים, <em>המלצה שלנו:</em> <b dir="auto">${autoEat(d).map(r=>esc(r[0].replace(/\s*\(.*?\)/g,''))).join(' · ')}</b></span><button type="button" class="linkbtn" data-dopen="${id}|eat">להחליף ←</button></p>`:''}
  ${nSel?`<details class="tdet"><summary>מה בחרתם ב${esc(d.he)} <small>${nSel}</small></summary>
  ${A.length?`<h4 class="tlv must">★ חובה <small>${A.length}</small></h4><ul class="tatt">${A.map(x=>`<li><b>${esc(x.n)}</b>${viLine(x.vi)}${meta(x,1)}<div class="nav">${navBtns(x)}<button class="tmv" data-sd="${id}" data-si="${x.i}" data-to="maybe">${IC_HG} ל"אם יהיה זמן"</button><button class="tdel" data-sd="${id}" data-si="${x.i}">הסרה</button></div></li>`).join('')}</ul>`:''}
  ${AM.length?`<h4 class="tlv maybe">${IC_HG} אם יהיה זמן <small>${AM.length}</small></h4><ul class="tatt maybe">${AM.map(x=>`<li><b>${esc(x.n)}</b>${viLine(x.vi)}${meta(x,1)}<div class="nav">${navBtns(x)}<button class="tmv" data-sd="${id}" data-si="${x.i}" data-to="must">★ לחובה</button><button class="tdel" data-sd="${id}" data-si="${x.i}">הסרה</button></div></li>`).join('')}</ul>`:''}
  ${eatBlock(id)}</details>`:''}</section>`;}).join('');
 return `<div class="tleft${left?'':' ok'}">${left?`<b>${leftT(left)}</b><small>לוחצים על החלטה פתוחה, והיא נפתחת בדיוק במקום הנכון ביעד.</small>`:'<b>✓ כל ההחלטות סגורות</b><small>עכשיו ללשונית "להזמין".</small>'}</div>
 ${(()=>{const ev=eventInfo();const S=SP().shab?shabList():null;return (ev?`<div class="tev${ev.warn?' warn':''}"><b>${esc(ev.t)}</b><span>${esc(ev.txt)}</span></div>`:'')+(S&&S.length?`<div class="tev sh"><b>השבתות בטיול</b><span>${S.map(x=>`${fmtD(x.date)}: ${esc(x.d.he)}${x.ch?' (יש בית חב"ד)':''}`).join(' · ')}</span></div>`:'');})()}${tasteBlock()}${blocks}${R.stops.length?budgetBox():''}<p class="tfoot">המחירים, הזמנים והעונות משוערים ונכונים ל${esc(window.VP_CHECKED||'')}. כדאי לאמת לפני הנסיעה.</p>`;}
function showTrip(keep){say('הטיול שלי');const y0=$('#panel').scrollTop;
 const el=openPanel();setView('plan6');curDest=null;clearPois();markTab('trip');setHash('#/plan/6');
 const p=party(),m=curMonth(),total=R.stops.length?sched().days:0,left=decLeft();const L=bookItems(),bdone=L.filter(isOk).length;
 el.innerHTML=`<div class="thd"><h2>${NAMES()?'הטיול של '+esc(NAMES()):'הטיול שלי'}</h2><button type="button" class="linkbtn" data-step="0">שלבי התכנון ←</button></div><button type="button" class="syncb mini${SY?' on':''}" data-sync><i aria-hidden="true">⇄</i><span><b>להמשיך במכשיר אחר</b><small>${SY?'מסונכרן':'נייד ומחשב'}</small></span></button><div class="tsum">${R.stops.length?`<span><b>${total}</b> ימים</span><span><b>${R.stops.length}</b> יעדים</span>`:''}${m?`<span>ב<b>${MON[m-1]}</b></span>`:''}<span><b>${p.ad}</b> מבוגרים${p.ch.length?` ו-<b>${p.ch.length}</b> ילדים`:''}</span></div>
 <div class="ttabs" role="tablist" aria-label="הטיול שלי">${[['plan','לתכנן',left?leftT(left):tripIds().length?'✓ הכל סגור':''],['book','להזמין',L.length?`${bdone}/${L.length}`:''],['go','בטיול','']].map(([k,t,s])=>`<button type="button" role="tab" data-tt="${k}" aria-selected="${TT===k}" class="${TT===k?'on':''}"><b>${t}</b>${s?`<small>${s}</small>`:''}</button>`).join('')}</div>
 ${nextCard()}<div class="tpane" role="tabpanel">${R.stops.length||tripIds().length?`<div class="tact"><button class="ghost" id="trroute">עריכת המסלול</button><button class="ghost" id="trpdf">ספר הטיול (PDF)</button>${R.stops.length?'<button class="ghost" id="trshare">שיתוף</button>':''}</div>`:''}${TT==='book'?bookTab():TT==='go'?goTab():planTab()}</div>`;
 el.insertAdjacentHTML('beforeend','<p class="clrl"><button type="button" class="linkbtn" data-clear>מחיקת כל הנתונים שלי מהמכשיר</button></p>');
 const on=(id,f)=>{const b=$('#'+id);if(b)b.onclick=f;};
 on('trroute',()=>showPlan(2));on('trpdf',openBook);on('trgo',()=>showPlan(2));
 const sh=$('#trshare');if(sh)sh.onclick=()=>{const u=viewUrl();if(navigator.share)navigator.share({title:'המסלול שלנו בווייטנאם',text:'ככה נראה הטיול שלנו:',url:u}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(u);sh.textContent='קישור הצפייה הועתק';}};
 el.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>{TT=b.dataset.tt;showTrip();});
 el.querySelectorAll('.tdel').forEach(b=>b.onclick=()=>{setLevel(b.dataset.sd,+b.dataset.si,'');showTrip(true);});el.querySelectorAll('.tmv').forEach(b=>b.onclick=()=>{setLevel(b.dataset.sd,+b.dataset.si,b.dataset.to);showTrip(true);toastMsg(b.dataset.to==='must'?'הועבר לחובה':'הועבר ל"אם יהיה זמן"');});
 el.querySelectorAll('[data-meal]').forEach(b=>b.onclick=()=>{const [did,n]=[b.dataset.md,b.dataset.mn];if(EAT[did]&&EAT[did][n]){EAT[did][n].m=EAT[did][n].m===b.dataset.meal?'':b.dataset.meal;saveTE();showTrip(true);}});
 el.querySelectorAll('[data-edel]').forEach(b=>b.onclick=()=>{toggleEat(b.dataset.md,b.dataset.mn);showTrip(true);});
 el.querySelectorAll('[data-tasted]').forEach(c=>c.onchange=()=>{TASTE[c.dataset.tasted]=c.checked?1:0;saveTE();});
 el.querySelectorAll('[data-tdel]').forEach(b=>b.onclick=()=>{toggleTaste(b.dataset.tdel);showTrip(true);});
 el.querySelectorAll('[data-bok]').forEach(c=>c.onchange=()=>{setOk(c.dataset.bok,c.checked);showTrip(true);if(c.checked)toastMsg('סומן כהוזמן. אפשר להוסיף מספר אישור.');});
 el.querySelectorAll('[data-bconf]').forEach(i=>i.onchange=()=>{const k=i.dataset.bconf;CONF[k]={...(CONF[k]||{}),c:i.value.trim().slice(0,40)};saveX();});
 el.querySelectorAll('[data-nowgo]').forEach(b=>b.onclick=()=>showNow(b.dataset.nowgo||null));
 if(R.stops.length)drawRoute();
 $('#panel').scrollTop=keep?y0:0;
}
// מעבר מהטיול שלי לשלב מסוים ביעד, וחזרה בלחיצה
document.addEventListener('click',e=>{const b=e.target.closest('[data-dopen]');if(!b)return;e.preventDefault();const [id,k]=b.dataset.dopen.split('|');const d=byId(id);if(!d)return;
 RET=/^plan(\d)/.test(curView)?+curView.slice(4):6;markTab('map');showDest(d);setTimeout(()=>decGo(k),380);});

/* ---------- טיפים וויזה ---------- */
const AIR={HAN:'האנוי',SGN:'הו צ\'י מין',DAD:'דה נאנג',PQC:'פו קוק'};
function avUrl(to,d1,d2){const p=party();const kids=p.ch.filter(a=>a>=2).length,inf=p.ch.filter(a=>a<2).length;
 const dm=s=>{const[y,m,d]=s.split('-');return d+m;};
 return 'https://www.aviasales.com/search/TLV'+dm(d1)+to+(d2?dm(d2):'')+p.ad+(kids||inf?''+kids+inf:'');}
/* ---------- מחשבון מטבע ---------- */
const FXC={VND:['דונג','₫'],USD:['דולר','$'],ILS:['שקל','₪']};
let FX={t:0,r:{USD:1,VND:26300,ILS:3.6,EUR:.92},live:0};try{const c=JSON.parse(localStorage.getItem('vp_fx')||'null');if(c&&c.r&&c.r.VND)FX={...c,r:{EUR:.92,...c.r},live:1};}catch(e){}
let fxS={amt:100000,cur:'VND'};
const fmtN=(n,c)=>{const d=c==='VND'?0:n<10?2:n<100?1:0;return n.toLocaleString('he-IL',{maximumFractionDigits:d,minimumFractionDigits:0});};
function fxLoad(){if(FX.live&&FX.r.EUR&&Date.now()-FX.t<6*36e5)return Promise.resolve();
 return fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(j=>{if(j&&j.result==='success'&&j.rates&&j.rates.VND&&j.rates.ILS){FX={t:j.time_last_update_unix*1000||Date.now(),r:{USD:1,VND:j.rates.VND,ILS:j.rates.ILS,EUR:j.rates.EUR||.92},live:1};try{localStorage.setItem('vp_fx',JSON.stringify(FX))}catch(e){}}}).catch(()=>{});}
function fxBox(){return `<div class="fx" id="fx"><div class="fxin"><input type="text" inputmode="decimal" id="fxa" aria-label="סכום להמרה" aria-describedby="fxerr" value="${fxS.amt.toLocaleString('en-US')}"><small id="fxerr" class="fxerr" role="alert" hidden>מקלידים רק מספר חיובי, למשל 50000</small><div class="fxc">${Object.keys(FXC).map(c=>`<button type="button" data-fx="${c}" class="${fxS.cur===c?'on':''}">${FXC[c][1]} ${FXC[c][0]}</button>`).join('')}</div></div>
 <div class="fxout" id="fxo"></div><div class="fxq">${[20000,50000,100000,500000,1000000].map(v=>`<button type="button" data-fq="${v}">${v>=1e6?'מיליון':v/1000+' אלף'} ₫</button>`).join('')}</div>
 <p class="fxt" id="fxt"></p></div>`;}
function fxRender(){const o=$('#fxo');if(!o)return;const usd=fxS.amt/FX.r[fxS.cur];
 o.innerHTML=Object.keys(FXC).filter(c=>c!==fxS.cur).map(c=>`<div><b dir="ltr">${FXC[c][1]}${fmtN(usd*FX.r[c],c)}</b><span>${FXC[c][0]}</span></div>`).join('');
 const k=100000/FX.r.VND*FX.r.ILS;
 $('#fxt').innerHTML=`כלל אצבע: 100 אלף דונג ≈ ${fmtN(k,'ILS')} ש"ח ≈ ${fmtN(100000/FX.r.VND,'USD')} דולר. `+(FX.live?`שער עדכני מ-${new Date(FX.t).toLocaleDateString('he-IL',{day:'numeric',month:'numeric'})}, <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates by Exchange Rate API</a>. בצ'נג' ובכרטיס השער שונה מעט.`:'שער משוער, בלי חיבור לרשת. בצ\'נג\' ובכרטיס השער שונה מעט.');}
function bindFx(){const a=$('#fxa');if(!a)return;
 const parse=()=>{const raw=a.value.trim();const bad=raw!==''&&!/^[\d,.\s]+$/.test(raw);a.setAttribute('aria-invalid',bad?'true':'false');a.classList.toggle('bad',bad);const er=$('#fxerr');if(er)er.hidden=!bad;if(bad)return;const v=parseFloat(raw.replace(/[^\d.]/g,''));fxS.amt=isFinite(v)&&v>=0?Math.min(v,1e12):0;fxRender();};
 a.oninput=parse;a.onfocus=()=>a.select();a.onblur=()=>{a.value=fxS.amt.toLocaleString('en-US');a.classList.remove('bad');a.setAttribute('aria-invalid','false');const er=$('#fxerr');if(er)er.hidden=true;};
 document.querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{fxS.cur=b.dataset.fx;document.querySelectorAll('[data-fx]').forEach(x=>x.classList.toggle('on',x===b));fxRender();});
 document.querySelectorAll('[data-fq]').forEach(b=>b.onclick=()=>{fxS={amt:+b.dataset.fq,cur:'VND'};a.value=fxS.amt.toLocaleString('en-US');document.querySelectorAll('[data-fx]').forEach(x=>x.classList.toggle('on',x.dataset.fx==='VND'));fxRender();});
 fxRender();fxLoad().then(fxRender);}
/* ---------- הקראה בווייטנאמית (Web Speech, חינם, בתוך המכשיר) ---------- */
const TTS={ok:'speechSynthesis' in window,v:null,slow:false};
function viVoice(){if(!TTS.ok)return null;const V=speechSynthesis.getVoices().filter(v=>/^vi/i.test(v.lang));if(!V.length)return null;
 const fem=/linh|לין|hoai|hoài|my\b|an\b|female|nữ|google/i,male=/nam ?minh|male|nam\b/i;
 return V.find(v=>fem.test(v.name)&&!male.test(v.name))||V.find(v=>!male.test(v.name))||V[0];}
if(TTS.ok){TTS.v=viVoice();speechSynthesis.onvoiceschanged=()=>{TTS.v=viVoice();};}
function speakVi(t,btn){if(!TTS.ok){toastMsg('הדפדפן הזה לא תומך בהקראה');return;}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';TTS.v=TTS.v||viVoice();if(TTS.v)u.voice=TTS.v;u.rate=TTS.slow?.6:.85;
 if(btn){btn.classList.add('on');u.onend=u.onerror=()=>btn.classList.remove('on');}
 speechSynthesis.speak(u);
 setTimeout(()=>{if(!TTS.v&&!viVoice())toastMsg('אין קול וייטנאמי במכשיר. אפשר להוסיף בהגדרות: שפה וקלט, המרת טקסט לדיבור');},400);}
function say(m){const r=document.getElementById('srlive');if(!r)return;r.textContent='';setTimeout(()=>{r.textContent=m;},60);}
const kbd=el=>{if(!el||el.tagName==='BUTTON'||el.tagName==='A')return;el.tabIndex=0;el.setAttribute('role','button');if(el.tagName==='IMG'&&!el.getAttribute('aria-label'))el.setAttribute('aria-label','הגדלת התמונה'+(el.alt?': '+el.alt:''));};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('[role=button]:not(button):not(a)')){e.preventDefault();e.target.click();}});
function toastLino(p,m){toastMsg(m);const t=document.getElementById('vtoast');if(t){t.innerHTML=LINO(p,'ltoast')+'<span></span>';t.lastChild.textContent=m;}}
/* ביטול פעולה: כל לחיצה ששינתה את המסלול (יעדים, לילות, סדר, ימים) מציגה הודעה עם "ביטול" ל-8 שניות */
{let snap=null;const key=()=>JSON.stringify({s:R.stops,d:R.days,m:R.must,l:R.land,e:R.exit});
 document.addEventListener('click',e=>{if(e.target.closest('#undot'))return;const q=$('#quiz');if(q&&!q.hidden&&sk!=='review')return;snap={k:key(),r:JSON.stringify(R)};
  setTimeout(()=>{if(!snap)return;const s0=snap;snap=null;if(key()===s0.k)return;undoShow(s0.r);},150);},true);
 function undoShow(old){let t=document.getElementById('undot');if(!t){t=document.createElement('div');t.id='undot';t.setAttribute('role','status');document.body.appendChild(t);}
  t.innerHTML='<span>המסלול השתנה</span><button type="button">ביטול</button>';t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),8000);
  t.querySelector('button').onclick=()=>{const o=JSON.parse(old);Object.keys(R).forEach(k=>{if(!(k in o))delete R[k];});Object.assign(R,o);saveR();t.classList.remove('on');
   const q=$('#quiz');if(q&&!q.hidden&&sk==='review')renderStep();else{const m=(curView||'').match(/^plan(\d)/);if(m)showPlan(+m[1],true);else if(curView==='dest'&&curDest)showDest(curDest);}
   if(typeof drawRoute==='function'&&curView==='map')drawRoute(true);toastMsg('השינוי בוטל');};}}
function toastMsg(m){let t=document.getElementById('vtoast');if(!t){t=document.createElement('div');t.id='vtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),3500);}
const sayBtn=t=>TTS.ok&&TTSM()?`<button type="button" class="say" data-say="${esc(t)}" aria-label="השמעה בווייטנאמית"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none"/></svg></button>`:'';
const isVi=t=>/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹáàãéèíìóòõúùýđ]/i.test(t||'');
const viLine=t=>t?`<span class="vin"><span lang="vi" dir="ltr">${esc(t)}</span>${sayBtn(t)}</span>`:'';
const viDest=d=>((window.VP_VI||{}).dest||{})[d.id]||'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;e.preventDefault();e.stopPropagation();speakVi(b.dataset.say,b);},true);
let phCat='basic';
function phraseBox(){const P=window.VP_PHRASE||[];if(!P.length)return '';const c=P.find(x=>x.id===phCat)||P[0];
 return `<div class="phb" id="phb"><p class="tnote">לוחצים על ${TTS.ok?'הרמקול':'המשפט'} ושומעים איך אומרים את זה. ההגייה בעברית היא רק קירוב: בווייטנאמית יש 6 טונים, ואותה מילה בטון אחר היא מילה אחרת. ההקראה היא בהגייה של הצפון.</p>
 <div class="phc">${P.map(x=>`<button type="button" class="chip${x.id===c.id?' on':''}" data-phc="${x.id}">${esc(x.n)}</button>`).join('')}${TTS.ok?`<label class="phs"><input type="checkbox" id="phslow"${TTS.slow?' checked':''}> לאט</label>`:''}</div>
 <ul class="phl">${c.l.map(x=>`<li>${sayBtn(x[0])}<div><b>${esc(x[2])}</b><span lang="vi" dir="ltr">${esc(x[0])}</span><small>${esc(x[1])}</small></div></li>`).join('')}</ul></div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-phc]');if(!b)return;phCat=b.dataset.phc;const box=document.getElementById('phb');if(box){box.outerHTML=phraseBox();bindPh();}});
function bindPh(){const s=document.getElementById('phslow');if(s)s.onchange=()=>{TTS.slow=s.checked;};}
document.addEventListener('toggle',e=>{if(e.target.id==='t-phrases')bindPh();},true);
function guideSecs(sec){const G=window.VP_GUIDE;if(!G)return '';
 const tl=L=>`<ul class="tl">${L.map(v=>`<li><b>${esc(v[0])}</b>${bd(v[1])}</li>`).join('')}</ul>`;
 return sec('money','כסף, כרטיסים והמרה',`<p>${esc(G.money.intro)}</p><p><a href="#t-fx" class="fxlink" onclick="const t=document.getElementById('t-fx');if(t){t.open=true;t.scrollIntoView({behavior:'smooth'});}return false;">למחשבון המטבע ←</a></p>${tl(G.money.items)}`)
  +sec('tipping','טיפים (תשר): כמה ולמי',tl(G.tips||[]))
  +sec('expert','מה שמומחה היה אומר לכם',tl(G.expert))
  +sec('scams','עוקצים נפוצים ואיך להימנע',tl(G.scams))
  +sec('moto','אם שוכרים קטנוע או אופנוע',`<p>${esc(G.moto.intro)}</p>${tl(G.moto.items)}`)
  +sec('culture','האנשים, התרבות והאווירה',tl(G.culture))
  +sec('nice','הישראלי היפה: כמה דגשים קטנים',tl(G.nice||[]))
  +sec('dishes','מאכלים שחייבים לטעום',`<p class="tnote">לוחצים על "חייב לטעום", והמאכל נכנס לרשימה ב"הטיול שלי". ${DIET()==='veg'?'מוצגים רק מאכלים שיש להם גרסה צמחונית. מבקשים "chay".':DIET()==='nopork'?'בלי מאכלים של חזיר ופירות ים.':'רוב המאכלים מכילים בשר או פירות ים.'+(kosOff()?'':' מי ששומר כשרות ימצא אפשרויות בבתי חב"ד.')}</p><div class="dishes grid">${(window.VP_DISHES||[]).filter(x=>{const D=DIET();return (D!=='veg'||x.tags.includes('veg'))&&(D!=='nopork'||!x.tags.every(t=>t==='pork'||t==='sea'));}).map(dishCard).join('')}</div>`)
  +sec('buy','טיפים לרכישת כרטיסים',tl(G.buy||[]))
  +sec('arrival','רגע הנחיתה',tl(G.arrival||[])+`<p class="tnote">רוצים אינטרנט כבר כשהמטוס נוחת? ${esimA('eSIM לווייטנאם, מותקן מהבית')}</p>`)
  +sec('health','בריאות',tl(G.health||[]))
  +sec('phrases','שיחון: מילים ומשפטים עם הקראה',phraseBox())
  +sec('events','חגים ואירועים',tl(G.events||[]))
  +sec('faq','שאלות נפוצות',tl(G.faq||[]))
  +sec('shop','קניות ומזכרות',`<div class="souvs grid">${(window.VP_SOUV||[]).map(souvCard).join('')}</div><h4>כדאי לדעת</h4><ul class="dots">${(window.VP_SOUV_TIPS||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);}
// כרטיסי "איך זה לנסוע": תמונה אמיתית לכל סוג נסיעה, ולחיצה פותחת הסבר מלא עם עוד תמונות
function rideGrid(){const R0=window.VP_RIDE||{};const FB={boat:'img/tour/v-boat.webp'};
 return `<p class="rgl">איך נראים אוטובוס שינה, מיניבוס VIP, תא ברכבת לילה ושאר הדרכים לנסוע. הקישו על כרטיס להסבר מלא ולתמונות.</p><div class="rgrid">${Object.entries(R0).map(([k,r])=>{const im=(r.img||[])[0];const src=im?im.s:(FB[k]||'');return `<button type="button" class="rgc" data-ride="${k}">${src?`<img src="${esc(src)}" alt="" loading="lazy"${im?'':' class="ill"'}>`:''}<b>${esc(r.n)}</b><small>${esc((r.lead||'').split('.')[0])}</small></button>`;}).join('')}</div>`;}
function showTips(){say('המדריך');
 const T=window.VP_TIPS;if(!T)return;
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 let done={};try{done=JSON.parse(localStorage.getItem('vp_check')||'{}')}catch(e){}
 const today=new Date(Date.now()+30*864e5).toISOString().slice(0,10),back=new Date(Date.now()+44*864e5).toISOString().slice(0,10);
 const kos=kosInt();
 const sec=(id,t,body,open)=>`<details class="tsec"${open?' open':''} id="t-${id}"><summary>${t}</summary><div class="tbody">${body}</div></details>`;
 el.innerHTML=`${RET?retBar():'<button class="back" id="tback">→ חזרה למפה</button>'}<h2>המדריך: טיפים וויזה</h2><p>כל מה שצריך לסגור לפני הנסיעה. המידע נבדק ב${esc(T.checked)}.</p>
 ${sec('visa','ויזה',`<ul class="tl">${T.visa.map(v=>`<li><b>${esc(v[0])}</b>${bd(v[1])}</li>`).join('')}</ul><a class="cta tcta" href="https://evisa.gov.vn" target="_blank" rel="noopener">לפורטל הוויזה הרשמי</a>${AFF.visaLive?`<div class="vserv"><b>לא בא לכם להתעסק עם טופס באנגלית?</b><p>נמלא אותו בשבילכם, נבדוק כל פרט מול הדרכון, והוויזה תגיע אליכם למייל. 149 ש"ח לכניסה אחת, כולל האגרה הממשלתית.</p><a href="${esc(AFF.visaForm)}" target="_blank" rel="noopener">ממלאים בשבילי ←</a><small>שירות פרטי של LinoTrip, לא קשור לממשלת וייטנאם. אפשר תמיד להגיש לבד באתר הרשמי ב-25 דולר.</small></div>`:''}<p class="srcs">מקורות: ${T.visaSrc.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`,true)}
 ${sec('fx','מחשבון מטבע: דונג, דולר ושקל',fxBox())}
 ${sec('fly','טיסות מישראל',`<h4>טיסות ישירות</h4><ul class="tl">${T.flights.direct.map(f=>`<li><b>${esc(f[0])} · ${esc(f[1])}</b>${esc(f[2])}</li>`).join('')}</ul><p class="tnote">${esc(T.flights.directNote)}</p>
  <h4>עם עצירה</h4><ul class="tl">${T.flights.connect.map(f=>`<li><b>דרך ${esc(f[0])}</b><small>${esc(f[1])}</small>${esc(f[2])}</li>`).join('')}</ul>${T.flights.connectNote?`<p class="tnote">${esc(T.flights.connectNote)}</p>`:''}<h4>הדרך הביתה</h4><ul class="tl">${Object.entries(T.flights.home).map(([k,v])=>`<li><b>מ${esc(LAND[k])}: ${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul><ul class="tl">${T.flights.homeTips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p>${esc(T.flights.inside)}</p>
  <div class="fsearch"><h4>חיפוש טיסה</h4><label>לאן<select id="fto">${Object.entries(AIR).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
  <label>הלוך<input type="date" id="fd1" value="${today}"></label><label>חזור<input type="date" id="fd2" value="${back}"></label>
  <a class="cta tcta" id="fgo" href="#" target="_blank" rel="noopener">חיפוש טיסות</a><small>החיפוש נפתח באתר השוואת הטיסות Aviasales, ל-${party().ad} מבוגרים${party().ch.length?' ו-'+party().ch.length+' ילדים ותינוקות':''}.</small></div>`)}
 ${guideSecs(sec)}
 ${sec('move','איך מתניידים: אוטובוסים, רכבות, לימוזינות',`${rideGrid()}<ul class="tl">${T.transport.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul>`)}
 ${sec('apps','אפליקציות שכדאי להתקין',`<div class="apps">${T.apps.map(v=>`<div class="app"><b>${esc(v[0])}</b><span>${esc(v[1])}</span>${v[5]?(AFF[v[5]]?`<div class="st"><a href="${esc(AFF[v[5]])}" target="_blank" rel="sponsored noopener">לרכישה ↗</a></div>`:''):`<div class="st"><a href="https://play.google.com/store/apps/details?id=${esc(v[2])}" target="_blank" rel="noopener">Android</a><a href="https://apps.apple.com/app/${esc(v[3])}" target="_blank" rel="noopener">iPhone</a></div>`}</div>`).join('')}</div>`)}
 ${sec('check','צ\'ק ליסט לנסיעה',T.checklist.map((g,gi)=>`<h4>${esc(g[0])}</h4>${g[1].map((x,xi)=>{const k=gi+'-'+xi;return `<label class="chk"><input type="checkbox" data-c="${k}"${done[k]?' checked':''}><span>${esc(x)}</span></label>`}).join('')}`).join('')+'<small>הסימונים נשמרים בדפדפן שלכם.</small>')}
 ${sec('pack','מה לארוז',`<h4>בכל עונה</h4><ul class="dots">${T.packing.base.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${T.packing.season.map(v=>`<h4>${esc(v[0])}</h4><p>${esc(v[1])}</p>`).join('')}`)}
 ${sec('tet','חג טט',`<p>${esc(T.tet)}</p>`)}
 ${kos?sec('kosher','כשרות בווייטנאם',`<p>בתי חב"ד עם אוכל כשר יש בהאנוי, בסאפה, בהוי אן ובהו צ'י מין, בהשגחת Kosher Vietnam. לשאר היעדים אפשר להזמין משלוח מ-Kosher Saigon. הפרטים המלאים מופיעים בדף כל יעד.</p><a href="https://www.jewishvietnam.com/5158433" target="_blank" rel="noopener">חב"ד וייטנאם ↗</a>`):''}
 ${sec('sos','חירום',`<div class="sos">${T.emergency.map(e=>`<div><b>${esc(e[1])}</b><span>${esc(e[0])}</span></div>`).join('')}</div><p><a href="${esc(T.embassy[1])}" target="_blank" rel="noopener">${esc(T.embassy[0])} ↗</a></p>`)}`;
 const upd=()=>{$('#fgo').href=tpU('av',avUrl($('#fto').value,$('#fd1').value,$('#fd2').value));};
 ['fto','fd1','fd2'].forEach(i=>$('#'+i).onchange=upd);upd();bindFx();
 bindSouv();
 el.querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{done[c.dataset.c]=c.checked;try{localStorage.setItem('vp_check',JSON.stringify(done))}catch(e){}});
 {const tb=$('#tback');if(tb)tb.onclick=()=>document.querySelector('.tab[data-view=map]').click();}
 $('#panel').scrollTop=0;
}

/* ---------- תכנון הטיול: תהליך מודרך בשישה שלבים, עם התקדמות שנשמרת ---------- */
const savePS=()=>{try{localStorage.setItem('vp_steps',JSON.stringify(PS))}catch(e){}updPill();};
const STEPN=[{t:'התכנון שלי'},
 {t:'אתם והטיול',s:'מי נוסע, מתי ובאיזה סגנון. על זה נבנות כל ההמלצות.'},
 {t:'המסלול',s:'כמה ימים, אילו יעדים ובאיזה סדר. אפשר לבנות אוטומטית ולשנות ידנית.'},
 {t:'ההחלטות ביעדים',s:'בכל יעד: איפה ישנים ומה עושים. אוכל וטעימות - רשות, אפשר גם בהמשך.'},
 {t:'טיסה, לינה ומעברים',s:'קודם הטיסה, ואז מלון לכל עצירה עם התאריכים הנכונים ואיך עוברים בין היעדים. מסמנים מה כבר הוזמן.'},
 {t:'הכנות לנסיעה',s:'מה סוגרים מהבית לפני הטיסה. מסמנים כל דבר שסגרתם.'},
 {t:'הטיול שלי',s:'הכל במקום אחד: המסלול, האטרקציות, האוכל והלינה. להדפסה ולשיתוף.'}];
const PREP=[
 ['visa','ויזה אלקטרונית','מגישים באתר הרשמי evisa.gov.vn, כ-25 דולר. לוקח 3-5 ימי עסקים, אז מגישים לפחות שבועיים לפני.','visa'],
 ['fly','טיסות','ישירה של ארקיע להאנוי, או עם עצירה בבנגקוק, בדובאי או באבו דאבי.','fly'],
 ['ins','ביטוח נסיעות','בודקים שיש כיסוי לרכיבה על קטנוע ולפעילויות כמו קיאק וטרקים.','check'],
 ['sim','eSIM לגלישה','מתקינים לפני הטיסה, ויש אינטרנט כבר בנחיתה.','apps'],
 ['money','כסף וכרטיסים','כרטיס בלי עמלת המרה, וקצת דולרים במזומן להמרה במקום.','money'],
 ['apps','אפליקציות','Grab להסעות, מפות אופליין ותרגום. מורידים מהבית.','apps'],
 ['pack','ציוד','רשימת ציוד לפי העונה והיעדים במסלול.','pack'],
 ['phr','שיחון ומחשבון מטבע','כמה מילים בסיסיות בווייטנאמית ומחשבון דונג-שקל.','phrases']];
const lab=(k,v)=>{const S=STEPS.find(s=>s.k===k);const o=S&&S.o&&S.o.find(o=>o[0]===v);return o?o[1]:'';};
function profSum(){if(!prof||prof.skipped)return '';const p=party();const m=curMonth();
 return [WHO[prof.who]||'',prof.d1?`מ-${fmtD(prof.d1)}`:m?`ב${MON[m-1]}`:'',lab('budget',prof.budget)?'תקציב '+lab('budget',prof.budget):''].filter(Boolean).join(' · ');}
function planState(){const set=!!(prof&&!prof.skipped);const n=R.stops.length;
 const withAtt=R.stops.filter(s=>(x=>x.done===x.core)(decState(byId(s.id)))).length,booked=R.stops.filter(s=>PS.booked[s.id]).length,prep=PREP.filter(p=>PS.prep[p[0]]).length;
 const S=[null,
  {done:set,sum:set?profSum():'עוד לא סיפרתם לנו עליכם'},
  {done:n>0,sum:n?`${n} יעדים · ${R.days+1} ימים, ${R.days} לילות`:'עוד אין מסלול'},
  {done:n>0&&withAtt===n,part:withAtt>0||R.stops.some(s=>decState(byId(s.id)).done>0),sum:n?`${withAtt} מתוך ${n} יעדים סגורים${decLeft()?' · '+leftT(decLeft()):''}`:'אחרי שיש מסלול'},
  {done:n>0&&booked===n&&!!(PS.prep.fly||PS.flyLater),part:booked>0||!!PS.prep.fly,sum:n?`${PS.prep.fly?'טיסה סגורה · ':''}לינה סגורה ב-${booked} מתוך ${n} יעדים`:'אחרי שיש מסלול'},
  {done:prep===PREP.length,part:prep>0,sum:`${prep} מתוך ${PREP.length} סגורים`},
  {done:false,sum:'המסלול, האטרקציות והלינה, מוכן להדפסה'}];
 S[6].done=S.slice(1,6).every(x=>x.done);return S;}
const nextStep=()=>{const S=planState();for(let i=1;i<=5;i++)if(!S[i].done)return i;return 6;};
const planPct=()=>{const S=planState();return Math.round(S.slice(1,6).filter(x=>x.done).length/5*100);};
function updPill(){const b=$('#meBtn');if(!b)return;const p=planPct(),nx=nextStep();
 b.style.setProperty('--p',p+'%');b.classList.toggle('set',p>0);
 const L=R.stops.length?decLeft():0;$('#meLabel').textContent=!p?'מתחילים לתכנן':L?`הטיול שלי · נשארו ${L}`:`התכנון שלי · ${p}%`;b.title=p<100?`השלב הבא: ${STEPN[nx].t}`:'התכנון הושלם';
 const rb=$('#recBtn');if(rb)rb.textContent=p?`להמשיך לתכנן: ${STEPN[nx].t}`:'מתחילים לתכנן את הטיול';
 const ip=$('#pprog');if(ip){ip.hidden=!p;ip.innerHTML=p?`<div class="pbar"><i style="width:${p}%"></i></div><small>${L?leftT(L)+' בטיול':'התכנון שלכם: '+p+'%'} · השלב הבא: ${STEPN[nx].t}</small>`:'';}}
function markTab(v){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.view===v));}
function openPanel(){$('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');sheetMini(false);return el;}
function sheetMini(on){const p=$('#panel');if(!p)return;p.classList.toggle('mini',!!on);document.body.classList.toggle('sheet-mini',!!on);const g=$('#sgrip');if(g){g.setAttribute('aria-expanded',on?'false':'true');g.setAttribute('aria-label',on?'להגדיל את החלונית':'להקטין את החלונית ולראות את המפה');}}
(function(){const p=document.getElementById('panel');if(!p)return;const g=document.createElement('button');g.id='sgrip';g.type='button';g.className='sgrip';p.prepend(g);sheetMini(false);
 g.onclick=()=>sheetMini(!p.classList.contains('mini'));
 let y0=null;p.addEventListener('touchstart',e=>{if(!p.classList.contains('sheet')||innerWidth>=980)return;const t=e.target;y0=(t===g||p.scrollTop<=0||p.classList.contains('mini'))?e.touches[0].clientY:null;},{passive:true});
 p.addEventListener('touchend',e=>{if(y0==null)return;const dy=e.changedTouches[0].clientY-y0;y0=null;if(dy>70&&!p.classList.contains('mini')&&p.scrollTop<=0)sheetMini(true);else if(dy<-50&&p.classList.contains('mini'))sheetMini(false);},{passive:true});})();
const retBar=()=>RET?`<button class="retbar" data-step="${RET}" type="button"><span>→</span> ${RET===6?'חזרה ל"הטיול שלי"':`חזרה לתכנון: ${STEPN[RET].t}`}</button>`:'';
function stepHead(n){const S=planState();
 return `<div class="shd"><button class="back" data-step="0" type="button">→ כל שלבי התכנון</button>
 <ol class="sdots" aria-label="שלבי התכנון">${[1,2,3,4,5,6].map(i=>`<li><button type="button" data-step="${i}" class="${i===n?'on':S[i].done?'ok':''}"${i===n?' aria-current="step"':''}><span class="sr">שלב </span><i>${S[i].done&&i!==n?'✓':i}</i><span>${STEPN[i].t}</span></button></li>`).join('')}</ol>
 <div class="stt"><small>שלב ${n} מתוך 6</small><h2>${STEPN[n].t}</h2><p>${STEPN[n].s}</p></div></div>`;}
function stepFoot(n){return `<div class="sft">${n>1?`<button class="ghost" data-step="${n-1}" type="button">→ ${STEPN[n-1].t}</button>`:'<span></span>'}${n<6?`<button class="cta" data-step="${n+1}" data-mark="${n}" type="button">הבא: ${STEPN[n+1].t} ←</button>`:`<button class="ghost" data-step="0" type="button">לכל השלבים</button>`}</div>`;}
const needRoute=()=>`<div class="pempty">${LINO('suitcase','lempty')}<p>השלב הזה נבנה מתוך המסלול שלכם, ועוד אין מסלול.</p><button class="cta" data-step="2" type="button">לבניית המסלול ←</button></div>`;
function hubHTML(){const S=planState(),p=planPct(),nx=nextStep();
 return `${retBar()}<h2>התכנון שלי</h2><p class="plead">שישה שלבים, מהרעיון ועד דף טיול מוכן. ההתקדמות נשמרת, ואפשר לעצור בכל רגע ולחזור בדיוק לאותה נקודה.</p>
 <div class="pbar big"><i style="width:${p}%"></i></div><p class="ppct">${p?`${p}% מהתכנון הושלם`:'עוד לא התחלנו'}</p>
 <button class="cta pgo" data-step="${nx}" type="button">${p===100?'לדף הטיול שלי':(p?'להמשיך':'להתחיל')+`: שלב ${nx}, ${STEPN[nx].t}`} ←</button>
 <ol class="psteps">${[1,2,3,4,5,6].map(i=>`<li><button type="button" data-step="${i}" class="pst${S[i].done?' ok':i===nx?' nx':''}"><span class="num">${S[i].done?'✓':i}</span><span class="ptx"><b>${STEPN[i].t}</b><small>${esc(S[i].sum)}</small></span><em>${S[i].done?'הושלם':i===nx?'הבא בתור':S[i].part?'בתהליך':''}</em></button></li>`).join('')}</ol>
 <button type="button" class="syncb${SY?' on':''}" data-sync><i aria-hidden="true">⇄</i><span><b>להמשיך במכשיר אחר</b><small>${SY?'מסונכרן':'נייד ומחשב'}</small></span></button>
 <p class="pnote">אפשר גם לשוטט חופשי במפה. כל יעד ואטרקציה ששומרים שם נכנסים לתכנון אוטומטית.</p>`;}
function step1(){if(!prof||prof.skipped)return `<div class="pempty"><p>כמה שאלות קצרות, פחות מדקה, ונתאים לכם יעדים, מספר ימים, מלונות ואוכל.</p><button class="cta" data-quiz type="button">בואו נתחיל</button></div>`;
 const p=party(),m=curMonth();const row=(k,v)=>`<div><dt>${k}</dt><dd>${v||'<span class="muted">לא נבחר</span>'}</dd></div>`;
 const X=SP();const mv={nonight:'בלי נסיעות לילה',nofly:'בלי טיסות פנים',driver:'נהג פרטי',self:'נוהגים בעצמנו'};const ex=[X.shab?'שומרים שבת':'',X.seen?'כבר היינו':'',X.nb&&X.nbC?'ממשיכים ל'+NEIGH[X.nbC].he:'',X.walk?'קושי בהליכה':'',X.work?'עובדים מרחוק':'',X.event?(EVTT[X.evT]||'אירוע'):''].filter(Boolean);
 return `<dl class="prof">${NAMES()?row('השמות',esc(NAMES())):''}${(prof.move||[]).length?row('תחבורה',(prof.move||[]).map(k=>mv[k]).filter(Boolean).join(' · ')):''}${prof.stype||prof.endbeach||(prof.rooms>1)?row('לינה',[prof.stype?STYPE.find(x=>x[0]===prof.stype)[1]:'',prof.rooms>1?prof.rooms+' חדרים':'',prof.endbeach?'מסיימים בחוף':''].filter(Boolean).join(' · ')):''}${ex.length?row('עוד',ex.join(' · ')):''}${row('מי נוסע',`${esc(WHO[prof.who]||'')} · ${p.ad} מבוגרים${p.ch.length?` ו-${p.ch.length} ילדים`:''}`)}${row('מתי',prof.d1?`${fmtD(prof.d1)} - ${fmtD(tripEnd())}`:m?MON[m-1]:'')}${row('מה מושך אתכם',(prof.likes||[]).map(x=>lab('likes',x)).filter(Boolean).join(', '))}${row('קצב',lab('pace',prof.pace))}${row('תקציב ללילה',lab('budget',prof.budget))}${row('כשרות ואוכל',lab('kosher',prof.kosher))}</dl>
 <button class="ghost" data-quiz type="button">עריכת הפרטים</button>${wxHTML()}`;}
/* לוח המסלול: קוביות לפי הסדר עם קו מחבר, צבע לפי אזור, ובכל קובייה כמה כבר הוחלט. בוחרים יעד ורואים רק אותו */
let T3SEL=null;
const SEL3=()=>{if(T3SEL&&R.stops.some(s=>s.id===T3SEL))return T3SEL;const f=R.stops.find(s=>{const ds=decState(byId(s.id));return ds.done<ds.core;});return (f||R.stops[0]).id;};
function routeBoard(){const sel=SEL3();const ent=entryOf(),ex=exitOf();let tot=0,dn=0;
 const cells=R.stops.map((s,k)=>{const d=byId(s.id),ds=decState(d);tot+=ds.core;dn+=ds.done;const pc=Math.round(ds.done/Math.max(1,ds.core)*100);const rc=RGN[REG[d.id]]?RGN[REG[d.id]].c:'#2fbf9b';
  return `<button type="button" class="rbc${sel===d.id?' on':''}${ds.done===ds.core?' ok':''}" data-rbsel="${d.id}" style="--rc:${rc}" aria-pressed="${sel===d.id}"><span class="rbi"><img src="${TIMG['lm-'+d.id]||'img/tour/lm-'+d.id+'.webp'}" alt="" loading="lazy" onerror="this.src='${heroM(d)}'"><i class="rbn">${k+1}</i></span><b>${esc(d.he)}</b><small>${s.n} ${s.n===1?'לילה':'לילות'}</small><span class="rbp" style="--p:${pc}"><i></i></span><em>${ds.done===ds.core?'הכל מוכן ✓':`${ds.core-ds.done} החלטות`}</em></button>`;});
 const ends=(t,id)=>`<span class="rbe">${svg('plane')}<small>${t}</small><b>${esc(byId(id).he)}</b></span>`;
 return `<div class="rboard"><div class="rbh"><b>המסלול שלכם</b><span>${dn}/${tot} החלטות · בוחרים יעד ורואים רק אותו</span></div>
  <div class="rbrow">${ends('נחיתה',ent)}${cells.map(c=>'<i class="rbl" aria-hidden="true"></i>'+c).join('')}<i class="rbl" aria-hidden="true"></i>${ends('המראה',ex)}</div>
  <button type="button" class="linkbtn rball" data-rball>להציג את כל היעדים ברשימה אחת</button></div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rbsel]');if(b){T3SEL=b.dataset.rbsel;document.querySelectorAll('.rbc').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});
  document.querySelectorAll('section.tday[id^="t3-"]').forEach(sct=>sct.hidden=sct.id!=='t3-'+T3SEL);const sc=document.getElementById('t3-'+T3SEL);if(sc)sc.scrollIntoView({behavior:'smooth',block:'start'});b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});return;}
 if(e.target.closest('[data-rball]')){document.querySelectorAll('section.tday[id^="t3-"]').forEach(sct=>sct.hidden=false);document.querySelectorAll('.rbc').forEach(x=>x.classList.remove('on'));}});
function step3(){if(!R.stops.length)return needRoute();
 return `${(()=>{const pool=nPool();if(pool<1||(NMSG&&Date.now()-(NMSG.at||0)<120000&&NMSG.t.startsWith('הלילה התפנה')))return '';const rcp=R.stops.filter(x=>!PS.booked[x.id]&&x.n<9).sort((a,b)=>nWant(b)-nWant(a)).slice(0,3);const fixed=!!(prof&&prof.d1&&prof.d2set);return `<div class="nctl npbar"><div class="npool">${LINO('idea','lside')}<b>${pool===1?'יש לילה פנוי במסלול':`יש ${pool} לילות פנויים במסלול`}</b><div class="nbtns">${rcp.map(x=>`<button type="button" class="balb" data-nadd="${x.id}">+1 לילה ב${esc(byId(x.id).he)}${nWant(x)>0?'<small>חסר שם</small>':''}</button>`).join('')}${fixed?'':`<button type="button" class="balb ext" data-nshr="${pool}">${pool===1?'לקצר את הטיול ביום':'לקצר את הטיול ב-'+pool+' ימים'}</button>`}</div></div></div>`;})()}<p class="dhint">${decLeft()?leftT(decLeft())+'. ':''}בכל יעד בוחרים קודם מה עושים, ולפי זה כמה לילות ואיפה ישנים. זה בסיס המסלול. אוכל וטעימות (+) הם רשות: אפשר עכשיו, בהמשך או בזמן הטיול, ועד אז נמליץ בעצמנו.</p>`+routeBoard()+R.stops.map((s,k)=>{const d=byId(s.id);const ds=decState(d);
  return `<section class="tday" id="t3-${d.id}"${SEL3()!==d.id?' hidden':''}><div class="thead"><span class="rn">${k+1}</span><div><h3>${esc(d.he)}</h3></div><span class="tdone${ds.done===ds.core?' ok':''}">${ds.done}/${ds.core}</span></div>${decChips(d.id,ds)}${nightsCtl(d)}${ds.left+qsFree(d)?`<button type="button" class="qsbtn wide" data-qs="att" data-qsd="${d.id}">${svg('bolt')} מיון מהיר: ${qsCnt(ds.left,qsFree(d))} ב${esc(d.he)}</button>`:''}</section>`;}).join('');}
/* ---------- טיסה: נגזרת מהמסלול, ואפשר להתאים את המסלול לטיסה ---------- */
const AIRP={N:['HAN','האנוי'],C:['DAD','דה נאנג'],S:['SGN','הו צ\'י מין'],phuquoc:['PQC','פו קוק']};
const VNAP=[['SGN','הו צ\'י מין','hcmc','טאן סון נהאת'],['HAN','האנוי','hanoi','נוי באי'],['DAD','דה נאנג','danang',''],['PQC','פו קוק','phuquoc',''],['CXR','נה טראנג','nhatrang','קאם ראן'],['HPH','הייפונג','halong','קאט בי, כשעה וחצי מהאלונג'],['VDO','ואן דון','halong','כשעה מהאלונג'],['HUI','הואה','hue','פו באי'],['DLI','דה לאט','dalat','ליין קואנג'],['UIH','קווי נון','quynhon','פו קאט'],['VCA','קאן טו','mekong','דלתת המקונג'],['VDH','דונג הוי','phongnha','כשעה מפונג נה'],['VCS','קון דאו','condao','']];
const APC=c=>{const a=VNAP.find(x=>x[0]===c);return a?[a[0],a[1]]:null;};
const apOf=id=>(id===R.land&&R.landAp&&APC(R.landAp))||(id===R.exit&&R.exitAp&&APC(R.exitAp))||AIRP[id]||AIRP[REG[id]==='C'?'C':REG[id]==='N'?'N':'S'];
const addD=(t,k)=>{const z=new Date(t+'T12:00');z.setDate(z.getDate()+k);return iso(z);};
const nightsOf=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
function tripEnd(){if(!prof||!prof.d1)return '';if(prof.d2&&(PS.prep.fly||prof.d2set))return prof.d2;return addD(prof.d1,R.days);}
function skyUrl(){const a=apOf(entryOf()),b=apOf(exitOf());const p=party();const q=`?adultsv2=${p.ad||2}${p.ch.length?'&childrenv2='+p.ch.map(c=>c||8).join('|'):''}&cabinclass=economy`;
 const go=prof&&prof.d1?addD(prof.d1,-1):'';const back=tripEnd();
 const u=!go?`https://www.skyscanner.co.il/transport/flights/tlv/${a[0].toLowerCase()}/`
  :a[0]===b[0]?`https://www.skyscanner.co.il/transport/flights/tlv/${a[0].toLowerCase()}/${go.slice(2).replace(/-/g,'')}/${back.slice(2).replace(/-/g,'')}/${q}`
  :`https://www.skyscanner.co.il/transport/d/tlv/${go}/${a[0].toLowerCase()}/${b[0].toLowerCase()}/${back}/tlv/${q}`;
 return AFF.skyscanner?AFF.skyscanner+encodeURIComponent(u):u;}
let FEDIT=false;
// פרטי הטיסה (לא חובה): נכנסים לספר הטיול ככרטיס עלייה למטוס, מזכרת מהטיול
const flLegs=()=>{if(!R.stops.length)return [];const a=apOf(entryOf()),b=apOf(exitOf());const d1=prof&&prof.d1||'',d2=tripEnd();
 return [['o','הלוך',['TLV','תל אביב'],a,d1?addD(d1,-1):''],['r','חזור',b,['TLV','תל אביב'],d2]];};
function flyForm(){const F=PS.fl||{};const any=flLegs().some(([k])=>F[k]&&(F[k].n||F[k].t));
 return `<details class="flform"${any?' open':''}><summary><b>✈ הטיסה שלכם בספר הטיול</b><small>${any?'נשמר. אפשר לעדכן בכל רגע':'מספר טיסה ושעה, חצי דקה, ונכין לכם כרטיס עלייה למטוס מעוצב בספר. מזכרת יפה מהדרך'}</small></summary>
 ${flLegs().map(([k,t,f,to,dd])=>{const v=F[k]||{};return `<div class="flrow"><span class="fll">${t}<i dir="ltr">${f[0]} → ${to[0]}</i></span>
  <label><span>מספר טיסה</span><input type="text" dir="ltr" maxlength="9" autocapitalize="characters" autocomplete="off" placeholder="LY 081" value="${esc(v.n||'')}" data-fl="${k}.n"></label>
  <label><span>תאריך</span><input type="date" value="${esc(v.d||dd)}" data-fl="${k}.d"></label>
  <label><span>המראה</span><input type="time" value="${esc(v.t||'')}" data-fl="${k}.t"></label></div>`;}).join('')}
 <p class="flnote">לא חובה. נשמר רק אצלכם.</p></details>`;}
document.addEventListener('input',e=>{const i=e.target.closest('[data-fl]');if(!i)return;const [k,f]=i.dataset.fl.split('.');PS.fl=PS.fl||{};PS.fl[k]={...(PS.fl[k]||{}),[f]:f==='n'?i.value.toUpperCase().replace(/[^A-Z0-9 ]/g,'').slice(0,9):i.value};if(f==='n'&&i.value!==PS.fl[k].n)i.value=PS.fl[k].n;clearTimeout(flyForm.t);flyForm.t=setTimeout(savePS,400);});
function flightHTML(){const n0=R.stops.length;if(!n0)return '';const a=apOf(entryOf()),b=apOf(exitOf());const d1=prof&&prof.d1||'',d2=tripEnd();const bk=!!PS.prep.fly;
 const nights=d1&&d2?nightsOf(d1,d2):0;const mism=nights&&Math.abs(nights-R.days)>=1;
 const dates=`<div class="fdates"><label>נוחתים בווייטנאם<input type="date" id="pd1" value="${d1}" min="${iso(Date.now())}" max="${iso(Date.now()+2*365*864e5)}"></label><label>ממריאים הביתה<input type="date" id="pd2" value="${d2}" min="${d1?addD(d1,1):iso(Date.now())}" max="${d1?addD(d1,90):''}"${d1?'':' disabled'}></label></div>`;
 const fit=mism?`<div class="fmis"><p>${bk?'הטיסה שלכם':'התאריכים'}: <b>${nights} לילות</b> בווייטנאם, והמסלול בנוי ל-<b>${R.days} ימים</b>.</p><button type="button" class="cta sm" id="ffit">התאמת המסלול ל-${nights} ימים</button></div>`:'';
 const disc=`<details class="fdisc"><summary>לפני שסוגרים טיסה</summary><ul>
  <li>בודקים את מסלול הטיסה המלא, כולל איפה העצירה. לא כל מדינת מעבר מתאימה לבעלי דרכון ישראלי: יש מדינות שלא מאפשרות כניסה או מעבר לישראלים, וגם כשמותר, כדאי לבדוק את הנחיות ההתנהגות של המטה לביטחון לאומי לאותה מדינה.</li>
  <li>כרטיס אחד לכל המסלול עדיף על כרטיסים נפרדים. בכרטיסים נפרדים, עיכוב בטיסה הראשונה לא מחייב את החברה השנייה, והמזוודה לא עוברת לבד.</li>
  <li>בודקים זמן מעבר, כבודה כלולה, מדיניות שינוי וביטול, ושהשם בכרטיס זהה לשם בדרכון ובוויזה.</li>
  <li>בווייטנאם נכנסים עם e-Visa בלבד, ושדה הכניסה בבקשה צריך להתאים לשדה שבו נוחתים.</li>
  <li>ההזמנה נעשית מול סקייסקאנר וחברות התעופה או סוכני הנסיעות שהוא מציג, לפי התנאים שלהם. LinoTrip לא מוכרת כרטיסים ולא אחראית על הטיסה, על שינויים בה או על התאמתה לצרכים שלכם.</li></ul></details>`;
 if(bk&&!FEDIT)return `<section class="pfly ok"><div class="psh"><span class="lic">✈</span><span class="ptx"><b>הטיסה סגורה</b><small>${d1?`נוחתים ב${a[1]} ${fmtD(d1)} · ממריאים הביתה ${fmtD(d2)}`:'עדכנו כאן את תאריכי הטיסה, והמלונות יסתדרו לפיהם'}</small></span><label class="pchk"><input type="checkbox" data-flyb checked> סגרתי</label></div>
  <div class="plegact"><button type="button" class="linkbtn" id="fedit">הטיסה השתנתה? עדכון תאריכים ←</button></div>${fit}${flyForm()}</section>`;
 if(PS.flyLater&&!bk&&!FEDIT)return `<section class="pfly later"><div class="psh"><span class="lic">✈</span><span class="ptx"><b>טיסה: נסגור בהמשך</b><small>${d1?`התאריכים כרגע לפי המסלול: ${fmtD(d1)} - ${fmtD(d2)}`:'בינתיים התאריכים של המלונות הם לדוגמה'}</small></span></div>
  <div class="plegact"><button type="button" class="linkbtn" id="fnow">לסגור טיסה עכשיו ←</button></div></section>`;
 return `<section class="pfly"><h3 class="plh">✈ הטיסה לווייטנאם</h3>
  <p class="fsug">${a[0]===b[0]?`הכי נוח למסלול שלכם: הלוך-חזור ל<b>${a[1]}</b>.`:`הכי נוח למסלול שלכם: נוחתים ב<b>${a[1]}</b> וחוזרים מ<b>${b[1]}</b>, בלי לחזור אחורה בסוף הטיול.`} ${d1?'':'בוחרים תאריך נחיתה, ותאריך החזרה יחושב לפי אורך המסלול.'}</p>
  ${dates}${d1?`<p class="fnote">בדרך כלל ממריאים מישראל יום לפני הנחיתה (${fmtD(addD(d1,-1))}). אפשר לשנות כל תאריך, ונציע להתאים את המסלול.</p>`:''}${fit}
  <div class="fact"><a class="cta sm" href="${esc(skyUrl())}" target="_blank" rel="sponsored noopener">חיפוש טיסות בסקייסקאנר ↗</a><label class="pchk"><input type="checkbox" data-flyb${bk?' checked':''}> סגרתי טיסה</label>${FEDIT?'<button type="button" class="linkbtn" id="fdone">סיום עדכון</button>':`<button type="button" class="linkbtn" id="flater">קודם אתכנן, את הטיסה אסגור אחר כך</button>`}</div>
  ${disc}<p class="pnote">טיסות הלוך-חזור מישראל עולות בדרך כלל כ-1,000-1,300 דולר לאדם, לפי עונה וחברה.</p><p class="affn">קישורי שותפים: אם תזמינו דרכם, ייתכן שנקבל עמלה, בלי שום תוספת במחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p></section>`;}
function bindFlight(){const r=()=>showPlan(4,true);
 const i1=$('#pd1'),i2=$('#pd2');
 if(i1)i1.onchange=()=>{if(!i1.value)return;if(i1.value<iso(Date.now())){toastMsg('תאריך הנחיתה כבר עבר. בחרו תאריך עתידי.');i1.value=prof&&prof.d1||'';return;}if(i1.value>iso(Date.now()+2*365*864e5)){toastMsg('אפשר לתכנן עד שנתיים קדימה.');i1.value=prof&&prof.d1||'';return;}prof=prof||{skipped:true,likes:[]};const pa0=prof.d1,pb0=prof.d2;const keep=PS.prep.fly||prof.d2set;const len=prof.d1&&prof.d2?nightsOf(prof.d1,prof.d2):0;prof.d1=i1.value;
  if(keep&&len>0)prof.d2=addD(i1.value,len);else prof.d2=addD(i1.value,R.days);if(prof.d2<=prof.d1)prof.d2=addD(prof.d1,R.days);
  R.stops.forEach(s=>delete HD[s.id]);try{localStorage.setItem('vp_hd',JSON.stringify(HD))}catch(x){}
  monthGate(prof,prof.d1,prof.d2,{prevD1:pa0,built:!!R.stops.length,after:()=>{save();updPill();r();},revert:()=>{prof.d1=pa0;prof.d2=pb0;},focus:()=>{const i=$('#pd1');if(i)i.focus();}});save();updPill();r();};
 if(i2)i2.onchange=()=>{if(!i2.value||!prof||!prof.d1)return;if(i2.value<=prof.d1){toastMsg('תאריך החזרה חייב להיות אחרי הנחיתה.');i2.value=tripEnd();return;}if(nightsOf(prof.d1,i2.value)>90){toastMsg('ויזה רגילה לווייטנאם היא עד 90 יום.');i2.value=tripEnd();return;}const pb1=prof.d2;prof.d2=i2.value;prof.d2set=1;monthGate(prof,prof.d1,prof.d2,{prevD1:prof.d1,built:!!R.stops.length,after:()=>{save();r();},revert:()=>{prof.d2=pb1;},focus:()=>{const i=$('#pd2');if(i)i.focus();}});save();r();};
 const on=(id,f)=>{const b=$('#'+id);if(b)b.onclick=f;};
 on('ffit',()=>{const n=nightsOf(prof.d1,tripEnd());R.days=Math.min(35,Math.max(5,n));prof.d2=tripEnd();if(R.days!==n)toastMsg('המסלול מותאם ל-5 עד 35 ימים.');fit();saveR();save();R.stops.forEach(s=>delete HD[s.id]);try{localStorage.setItem('vp_hd',JSON.stringify(HD))}catch(x){}
  const L=load();r();toastMsg(L[0]==='over'?`המסלול עודכן ל-${R.days} ימים, אבל הוא צפוף מדי. כדאי לוותר על יעד בשלב "המסלול".`:`המסלול עודכן ל-${R.days} ימים, והמלונות לפי התאריכים החדשים.`);});
 on('fedit',()=>{FEDIT=true;r();});on('fdone',()=>{FEDIT=false;r();});
 on('flater',()=>{PS.flyLater=1;savePS();updPill();r();});on('fnow',()=>{delete PS.flyLater;savePS();r();});}

/* ---------- מזג האוויר בתאריכים שנבחרו: ממוצע רב-שנתי, סטטי ---------- */
function wxHTML(){const Z=window.VP_WXZ||{},T=window.VP_WXMON||[],ZN=window.VP_WXZN||{};const C=window.VP_CLIM||{};
 const ids=R.stops.length?R.stops.map(s=>s.id):[];const m0=curMonth();if(!(prof&&prof.d1)&&!m0)return '';
 const rows=(ids.length?ids:[]).map(id=>{const d=byId(id);let m=m0;if(prof&&prof.d1){const h=hDates(d);const z=new Date(h.ci+'T12:00');z.setDate(z.getDate()+Math.floor(h.n/2));m=z.getMonth()+1;}return {d,m};});
 const ms=rows.length?[...new Set(rows.map(r=>r.m))]:[m0];
 const zones=rows.length?[...new Set(rows.map(r=>Z[r.d.id]))]:['N','C','S'];
 const G={G:['עונה מצוינת','g-G'],O:['אפשרי','g-O'],B:['פחות מומלץ','g-B']};
 return `<section class="pwx"><h3 class="plh">מזג האוויר בתאריכים שלכם</h3>
  ${ms.map(m=>`<div class="wxm"><b>${MON[m-1]}</b>${zones.filter(z=>T[m-1]&&T[m-1][z]).map(z=>`<p><span>${ZN[z]}:</span> ${esc(T[m-1][z])}</p>`).join('')}</div>`).join('')}
  ${rows.length?`<ul class="wxl">${rows.map(({d,m})=>{const c=(C[d.id]||[])[m-1];const so=seasonOf(d,m);const g=so&&G[so.g];return `<li><b>${esc(d.he)}</b>${c?`<span class="wxn">${c[0]}°/${c[1]}° · ${c[3]} ימי גשם</span>`:''}${g?`<i class="wxg ${g[1]}">${g[0]}</i>`:''}${so&&so.t?`<small>${esc(so.t)}</small>`:''}</li>`;}).join('')}</ul>`:''}
  <p class="pnote">ממוצעים רב-שנתיים לחודש (טמפרטורת יום/לילה וימי גשם), לא תחזית. תחזית אמיתית מופיעה בדף של כל יעד כמה ימים לפני.</p></section>`;}
function step4(){if(!R.stops.length)return needRoute();const tier=(prof&&prof.budget)||'mid';
 const top=flightHTML()+`<h3 class="plh">הלינה</h3>`;
 return top+R.stops.map((s,k)=>{const d=byId(s.id);const hd=hDates(d);const H=(window.VP_HOTELS||{})[d.id];const L=H?(H.list.filter(h=>h[0]===tier).length?H.list.filter(h=>h[0]===tier):H.list.filter(h=>h[0]!=="spec")).slice(0,2):[];const bkd=!!PS.booked[d.id];
  return `<section class="pstay${bkd?' ok':''}"><div class="psh"><span class="rn">${k+1}</span><span class="ptx"><b>${esc(d.he)}</b><small>${fmtD(hd.ci)} - ${fmtD(coOf(hd))} · ${hd.n} ${hd.n===1?'לילה':'לילות'}</small></span><label class="pchk"><input type="checkbox" data-book="${d.id}"${bkd?' checked':''}> הזמנתי</label></div>
  ${bkd?'':(()=>{const sp=H&&H.list.find(h=>h[0]==='spec');return sp?`<div class="phot pspec"><span class="ptx"><b>✦ הכי מיוחד: ${esc(sp[1])}</b><small>${esc(sp[2])}</small></span><a class="hbtn" href="${esc(bk(sp[1]+', '+H.city,null,hd))}" target="_blank" rel="sponsored noopener">מחירים</a></div>`:'';})()}${bkd?'':L.map(h=>`<div class="phot"><span class="ptx"><b>${esc(h[1])}</b><small>${esc(h[2])}</small></span><a class="hbtn" href="${esc(bk(h[1]+', '+H.city,null,hd))}" target="_blank" rel="sponsored noopener">${hLbl(h[1])}</a></div>`).join('')+(H?`<a class="hall" href="${esc(bk(H.city,tier,hd))}" target="_blank" rel="sponsored noopener">כל המלונות ${AFF.bookingAid||AFF.s22?TIERL[tier]+' ':''}ב${esc(d.he)} ←</a>`:'')}</section>`;}).join('')
  +legsHTML()+wxHTML()+`<p class="pnote">ההזמנות נעשות באתרים עצמם, והאתר לא גובה עליהן כלום. מסמנים "הזמנתי" כדי לעקוב.</p><p class="affn">קישורי שותפים: אם תזמינו דרכם, ייתכן שנקבל עמלה, בלי שום תוספת במחיר שלכם. <a href="disclosure.html" target="_blank">גילוי נאות</a></p>`;}
function legsHTML(){if(R.stops.length<2)return '';const B=window.VP_BOOK||{};
 const BK={fly:['vna','vj'],bus:['12go','vexere'],train:['rail','12go'],car:['grab','12go'],boat:['12go']};
 return `<h3 class="plh">המעברים בין היעדים</h3>`+R.stops.slice(1).map((s,k)=>{const a=byId(R.stops[k].id),b=byId(s.id),lg=leg(a,b),key=a.id+'>'+b.id,ok=!!PS.legs[key];
  return `<section class="pstay pleg${ok?' ok':''}"><div class="psh"><span class="lic">${svg(KIC[lg.k])}</span><span class="ptx"><b>${esc(a.he)} ← ${esc(b.he)}</b><small>${esc(lg.mode)} · ${esc(lg.h)}${lg.o&&lg.o.c?' · '+esc(lg.o.c):''}</small></span><label class="pchk"><input type="checkbox" data-legb="${key}"${ok?' checked':''}> הזמנתי</label></div>
  <div class="plegact"><button type="button" class="linkbtn" data-ride="${rideKey(lg.o||{k:lg.k})}">איך זה לנסוע? ←</button><button type="button" class="linkbtn" data-step="2">החלפת אמצעי ←</button>${ok?'':(BK[lg.k]||[]).filter(x=>B[x]).map(x=>`<a class="linkbtn" href="${esc(B[x][1])}" target="_blank" rel="noopener">${esc(B[x][0])} ↗</a>`).join('')}</div></section>`;}).join('');}
/* מה להזמין ומתי: ציר זמן לפי תאריך הטיסה. מה שנסגר מוקדם למעלה, ומה שכבר עבר את הזמן המומלץ - מסומן */
function bkTL(){const d1=prof&&prof.d1;const ids=R.stops.map(s=>s.id);const L=[];const add=(days,k,t,x)=>L.push({days,k,t,x});
 const T=typeof tetFor==='function'?tetFor():null;
 if(T)add(120,'tet','כל התחבורה סביב טט','בשבועות שסביב טט (Tết) הכרטיסים לטיסות, רכבות ואוטובוסים נגמרים והמחירים קופצים. מזמינים ברגע שהמסלול סגור.');
 const pd=byId('phongnha');if(ids.includes('phongnha')&&pd){const sd=ATT(pd).find(a=>/סון דונג/.test(a.n));if(sd&&(lvOf('phongnha',sd.i)==='must'||lvOf('phongnha',sd.i)==='maybe'))add(240,'sd','משלחת לסון דונג','קבוצות קטנות ומעט מקומות בשנה. נסגרת חודשים מראש, ויוצאת רק בעונה היבשה.');}
 add(90,'fly','טיסות לווייטנאם','בדרך כלל הכי משתלם 2-4 חודשים לפני. בחגים ובקיץ - מוקדם יותר.');
 add(60,'ins','ביטוח נסיעות','מוציאים כשקונים את הטיסה, כדי שיכסה גם ביטול. בודקים כיסוי לקטנוע ולפעילויות.');
 if(R.stops.length>1)add(60,'dom','טיסות פנים ומלונות','טיסות פנים - בדרך כלל 1-3 חודשים לפני. מלונות מבוקשים בעונה מתמלאים, וברוב המלונות אפשר לבטל בחינם.');
 if(ids.includes('halong'))add(30,'hl','שייט לינה במפרץ האלונג','הספינות הטובות מתמלאות, בעיקר בסופי שבוע ובעונה. בודקים מדיניות ביטול בגלל מזג האוויר.');
 if(typeof legPairs==='function'&&legPairs().some(l=>{const g=leg(l[0],l[1]);return g.o&&g.o.night;}))add(21,'nt','רכבות ואוטובוסי לילה','תאים ברכבת לילה ומיטות טובות באוטובוס נגמרים. מזמינים 2-3 שבועות לפני.');
 add(21,'visa','ויזה אלקטרונית','באתר הרשמי evisa.gov.vn, כ-25 דולר. לוקח 3-5 ימי עסקים, אז מגישים לפחות שבועיים-שלושה לפני.');
 if(ids.includes('hagiang'))add(14,'hg','נהג אופנוע בלולאת הא ג\'יאנג','מזמינים Easy Rider מראש דרך הוסטל או סוכנות מקומית. בעונה (ספטמבר-נובמבר) מוקדם יותר.');
 add(3,'sim','eSIM לגלישה','מתקינים כמה ימים לפני, ויש אינטרנט כבר בנחיתה.');
 L.sort((a,b)=>b.days-a.days);PS.bt=PS.bt||{};const done=k=>PS.prep[k]||PS.bt[k];const today=iso(new Date());
 const due=x=>{if(!d1)return null;const z=new Date(d1+'T12:00');z.setDate(z.getDate()-x.days);return iso(z);};
 const rel=n=>n>=60?`כ-${Math.round(n/30)} חודשים לפני`:n>=14?`כ-${Math.round(n/7)} שבועות לפני`:`כמה ימים לפני`;
 return `<section class="bktl"><h3>מה להזמין ומתי</h3><p class="bksub">${d1?`לפי טיסה ב-${esc(fmtD(d1))}. מסמנים מה שכבר סגור.`:'כשתקבעו תאריך טיסה, נראה כאן תאריך לכל דבר. בינתיים - כמה זמן לפני.'}</p>
 <ol>${L.map(x=>{const d=due(x),late=d&&d<today&&!done(x.k);return `<li class="${done(x.k)?'ok':''}${late?' late':''}"><label><input type="checkbox" data-bt="${x.k}"${done(x.k)?' checked':''}><span class="bkd">${d?esc(fmtD(d)):rel(x.days)}</span><b>${esc(x.t)}</b></label><small>${late?'<em>כדאי לסגור כבר עכשיו.</em> ':''}${esc(x.x)}</small>${x.k==='sim'&&!done(x.k)?esimA():''}</li>`;}).join('')}</ol></section>`;}
document.addEventListener('change',e=>{const b=e.target.closest('[data-bt]');if(!b)return;const k=b.dataset.bt;PS.bt=PS.bt||{};
 if(['visa','fly','ins','sim'].includes(k)){if(b.checked)PS.prep[k]=1;else delete PS.prep[k];document.querySelectorAll(`[data-prep="${k}"]`).forEach(x=>{x.checked=b.checked;x.closest('li').classList.toggle('ok',b.checked);});}
 else{if(b.checked)PS.bt[k]=1;else delete PS.bt[k];}savePS();const li=b.closest('li');li.classList.toggle('ok',b.checked);if(b.checked)li.classList.remove('late');});
function step5(){return `${fastBox('do')}${bkTL()}<h3 class="pph">ההכנות מהבית</h3><ul class="pprep">${PREP.map(p=>`<li class="${PS.prep[p[0]]?'ok':''}"><label><input type="checkbox" data-prep="${p[0]}"${PS.prep[p[0]]?' checked':''}><b>${p[1]}</b></label><small>${bd(p[2])}</small><button type="button" class="linkbtn" data-tip="${p[3]}">איך עושים ←</button>${p[0]==='fly'&&!PS.prep.fly?`<button type="button" class="linkbtn" data-step="4">לתאריכים ולחיפוש טיסה ←</button>`:''}${p[0]==='sim'&&!PS.prep.sim?esimA():''}${p[0]==='visa'&&AFF.visaLive?`<a class="linkbtn" href="${esc(AFF.visaForm)}" target="_blank" rel="noopener">או: נמלא את הוויזה בשבילכם ↗</a>`:''}</li>`).join('')}</ul>`;}
function showPlan(n,keep){n=Math.max(0,Math.min(6,+n||0));if(!keep)coach('p'+n);say(n?'שלב '+n+': '+STEPN[n].t:'כל שלבי התכנון');RET=null;const y0=$('#panel').scrollTop;
 if(n===2){showRoute();return;}if(n===6){showTrip();return;}
 const el=openPanel();setView('plan'+n);curDest=null;clearPois();markTab('plan');setHash(n?'#/plan/'+n:'#/plan');
 el.innerHTML=n===0?hubHTML():stepHead(n)+`<div class="sbody">${[0,step1,0,step3,step4,step5][n]()}</div>`+stepFoot(n);
 if(n===4)bindFlight();
 if(R.stops.length&&(n===0||n>=3))drawRoute();else clearRoute();
 $('#panel').scrollTop=keep?y0:0;updPill();}
function afterSave(did){{const nc=document.querySelector(`.nctl[data-nid="${did}"]`);if(nc&&byId(did))nc.outerHTML=nightsCtl(byId(did));}if(curView==='plan3'){const c=document.querySelector(`[data-cnt="${did}"]`);const s=R.stops.find(x=>x.id===did);const k=(SV[did]||[]).length,m=(MB[did]||[]).length;if(c&&s)c.textContent=`${s.n} לילות · ${k||m?[k?`${k} חובה`:'',m?`${m} אם יהיה זמן`:''].filter(Boolean).join(' · '):'עוד לא נבחרו'}`;}updPill();}
document.addEventListener('click',e=>{
 const st=e.target.closest('[data-step]');if(st){e.preventDefault();const m=st.dataset.mark;if(m==='3'){PS.done[3]=1;savePS();}showPlan(+st.dataset.step);return;}
 const q=e.target.closest('[data-quiz]');if(q){openQuiz();return;}
 const g=e.target.closest('[data-godest]');if(g){RET=+curView.replace('plan','')||null;markTab('map');showDest(byId(g.dataset.godest));return;}
 const t=e.target.closest('[data-tip]');if(t){RET=+curView.replace('plan','')||null;const id=t.dataset.tip;document.querySelector('.tab[data-view=tips]').click();setTimeout(()=>{const s=document.getElementById('t-'+id);if(s){s.open=true;s.scrollIntoView({behavior:'smooth'});}},80);return;}
 const a=e.target.closest('[data-addroute]');if(a){e.preventDefault();insertStop(a.dataset.addroute);updPill();if(curDest)showDest(curDest,false);toastMsg('נוסף למסלול. אפשר לשנות ימים וסדר בשלב "המסלול".');return;}
});
document.addEventListener('change',e=>{const fb=e.target.closest('[data-flyb]');if(fb){if(fb.checked){PS.prep.fly=1;delete PS.flyLater;if(prof&&prof.d1){prof.d2=tripEnd();save();}}else delete PS.prep.fly;FEDIT=false;savePS();showPlan(4,true);return;}
 const lb=e.target.closest('[data-legb]');if(lb){if(lb.checked)PS.legs[lb.dataset.legb]=1;else delete PS.legs[lb.dataset.legb];savePS();showPlan(4,true);return;}
 const b=e.target.closest('[data-book]');if(b){if(b.checked)PS.booked[b.dataset.book]=1;else delete PS.booked[b.dataset.book];savePS();showPlan(4,true);return;}
 const p=e.target.closest('[data-prep]');if(p){if(p.checked)PS.prep[p.dataset.prep]=1;else delete PS.prep[p.dataset.prep];savePS();p.closest('li').classList.toggle('ok',p.checked);}});
function destPlanRow(d){const s=R.stops.find(x=>x.id===d.id);
 return s?`<div class="dplan in"><span>✓ חלק מהמסלול שלכם · ${s.n} ${s.n===1?'לילה':'לילות'}</span><button type="button" class="linkbtn" data-step="2">למסלול ←</button></div>`
  :`<div class="dplan"><button type="button" class="cta sm" data-addroute="${d.id}">+ הוספה למסלול</button><small>${R.stops.length?'נשבץ אותו במקום הגיוני במסלול':'נתחיל ממנו מסלול חדש'}</small></div>`;}

/* ---------- ספר הטיול: מסמך מעוצב להדפסה ול-PDF, עם תצוגה מקדימה ---------- */
const BOOKCFG={paywall:false,previewPct:.3,price:'30 ש"ח'}; // paywall: להדליק אחרי חיבור תשלום ואימות הזמנה
const fmtL=t=>new Date(t+'T12:00').toLocaleDateString('he-IL',{day:'numeric',month:'long'});
function fmtR(a,b){const A=new Date(a+'T12:00'),B=new Date(b+'T12:00');const M=x=>x.toLocaleDateString('he-IL',{month:'long'});
 return A.getMonth()===B.getMonth()&&A.getFullYear()===B.getFullYear()?`${A.getDate()}-${B.getDate()} ב${M(B)}`:`${fmtL(a)} - ${fmtL(b)}`;}
function bookDays(){const Z=sched();const has=!!(prof&&prof.d1);
 const ds=z=>has?z.toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'long'}):'';
 const items=Z.items.map(it=>it.type==='move'?{...it,date:ds(it.date)}:{...it,days:it.days.map(x=>({n:x.n,date:ds(x.date)}))});
 return {items,stays:Z.stays,total:Z.nights,nights:Z.nights,days:Z.days,start:Z.start,end:Z.end};}
const multiDay=x=>/(\d+)(-\d+)? ימים/.test(x.dur||'');
function bookPicks(d,n){const A=ATT(d);const sv=SV[d.id]||[];let L=A.filter(x=>sv.includes(x.i));const M=A.filter(x=>isMaybe(d.id,x.i));const mine=L.length>0||M.length>0;
 if(!mine)L=A.filter(x=>!(x.ss&&x.ss.off)&&!x.boat&&!multiDay(x)).slice(0,Math.max(2,Math.min(n*2,6)));return {L,M,mine};}
function bookFood(d){const E=EAT[d.id]||{};const MN={b:'בוקר',l:'צהריים',d:'ערב',s:'נשנוש',x:'קינוח','':''};
 const mine=Object.entries(E).map(([n,o])=>({n,m:MN[o.m||''],i:o.i}));
 const F=foodRows(d);const sug=[...(F.loc||[]),...(F.bib||[]),...(F.fam||[])].slice(0,4).map(r=>({n:r[0],t:String(r[1]||'').split(' · ')[0]}));
 return {mine,sug};}
function bookImg(src,cls,cr){return src?`<img class="${cls||''}" src="${esc(src)}" alt="" loading="eager" decoding="sync">`:'';}
const bNav=(ll,q)=>ll&&ll.length===2?`https://www.google.com/maps/dir/?api=1&destination=${ll[1]},${ll[0]}`:gmaps(q);
const bA=(u,t,c)=>`<a class="${c||'blnk'}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const bTel=t=>esc(t).replace(/(‎?\+84[\d\s]{7,14}\d)/g,m=>`<a class="btel" href="tel:${m.replace(/[^\d+]/g,'')}" dir="ltr">${m.replace('‎','')}</a>`);
function buildBook(){const B=bookDays();const p=party();const m=curMonth();const S=planState();const used=[];
 const pic=(d,big)=>{const ph=photos(d)[0];used.push({cap:d.he,...ph});return big?ph.u:(ph.m||ph.s);};
 const first=(()=>{const ids=R.stops.map(x=>x.id);const pref=['halong','ninhbinh','sapa','hagiang','phuquoc','quynhon','nhatrang','condao','dalat','phongnha','hoian'].find(x=>ids.includes(x));return byId(pref||ids[0]||'halong');})();
 const has=!!(prof&&prof.d1);const dates=has?fmtR(B.start,B.end):m?'ב'+MON[m-1]:'';
 const cover=`<section class="bp cover"><div class="cimg" style="background-image:url('${esc(pic(first,true))}')"></div><div class="cin"><img class="clogo" src="img/brand/logo-dark.png" alt="LinoTrip"><small>ספר הטיול</small><h1>וייטנאם</h1>${NAMES()?`<p class="cnames">הטיול של ${esc(NAMES())}</p>`:''}<p class="csub">${esc([WHO[prof&&prof.who]||'',B.nights?`${B.days} ימים, ${B.nights} לילות`:''].filter(Boolean).join(' · '))}</p>${dates?`<p class="cdates">${esc(dates)}</p>`:''}
  <ol class="croute">${R.stops.map((s,k)=>`<li><b>${k+1}</b>${esc(byId(s.id).he)}</li>`).join('')}</ol></div><div class="cfoot">נבנה ב-LinoTrip · ${new Date().toLocaleDateString('he-IL')}</div></section>`;
 const bud=budget();
 const FL=PS.fl||{};const passes=flLegs().filter(([k])=>FL[k]&&(FL[k].n||FL[k].t));
 const bpass=passes.length?`<div class="bpass">${passes.map(([k,t,f,to,dd])=>{const v=FL[k];const dt=v.d||dd;return `<div class="bpc"><div class="bpt"><small>${t}</small><b dir="ltr">${esc(v.n||'')}</b></div><div class="bpr" dir="ltr"><div><b>${f[0]}</b><small>${esc(f[1])}</small></div><i>✈</i><div><b>${to[0]}</b><small>${esc(to[1])}</small></div></div><div class="bpd">${dt?`<span>${esc(new Date(dt+'T12:00').toLocaleDateString('he-IL',{weekday:'short',day:'numeric',month:'long',year:'numeric'}))}</span>`:''}${v.t?`<span>המראה <b dir="ltr">${esc(v.t)}</b></span>`:''}</div></div>`;}).join('')}</div>`:'';
 const over=`<section class="bp"><header class="bh"><small>במבט אחד</small><h2>המסלול שלכם</h2></header>${bpass}
  <ol class="tline">${B.items.filter(it=>!it.home).map(it=>it.type==='move'?`<li class="mv"><span class="tdn">יום ${it.day}</span><div><b>${esc(it.from.he)} ← ${esc(it.to.he)}</b><small>${esc(it.lg.mode)} · ${esc(it.lg.h)}</small></div></li>`
   :`<li><span class="tdn">${it.days.length>1?`ימים ${it.day0}-${it.day0+it.days.length-1}`:`יום ${it.day0}`}</span>${bookImg(photos(it.d)[0].s,'tth')}<div><b>${esc(it.d.he)}</b><small>${(()=>{const n=(B.stays[it.k]||{n:it.s.n}).n;return n+' '+(n===1?'לילה':'לילות');})()}${it.lg?` · מגיעים ב${esc(it.lg.mode)}, ${esc(it.lg.h)}`:''}${m&&(window.VP_CLIM||{})[it.d.id]?` · בערך ${window.VP_CLIM[it.d.id][m-1][0]}°/${window.VP_CLIM[it.d.id][m-1][1]}°`:''}</small></div></li>`).join('')}<li class="mv"><span class="tdn">יום ${B.days}</span><div><b>עוזבים את וייטנאם ✈</b><small>${(()=>{const h=B.items.find(x=>x.home);return [h?`קודם ${esc(h.lg.mode)} מ${esc(h.from.he)} ל${esc(h.to.he)}, ${esc(h.lg.h)}`:'',has?esc(fmtL(B.end)):''].filter(Boolean).join(' · ');})()}</small></div></li></ol>
  <div class="bbud"><div><span>בתוך וייטנאם, לאדם</span><b>כ-${bud.per.toLocaleString('he-IL')} $</b></div><div><span>טיסות הלוך-חזור מישראל</span><b>כ-1,000-1,300 $</b></div><div class="t"><span>הכל ביחד, לאדם</span><b>כ-${(bud.per+1000).toLocaleString('he-IL')}-${(bud.per+1300).toLocaleString('he-IL')} $</b></div></div>
  ${budDaysHTML(true)}
  <p class="bnote">הערכה בלבד, לפי סגנון "${({low:'משתלם',mid:'נוח ומעוצב',high:'יוקרה'})[bud.t]}". המחירים בפועל משתנים לפי עונה ובחירות.</p></section>`;
 const chap=B.items.map(it=>{if(it.type==='move')return '';
  const d=it.d;const {L,M,mine}=bookPicks(d,it.s.n);const F=bookFood(d);const H=(window.VP_HOTELS||{})[d.id];const tier=(prof&&prof.budget)||'mid';const h=H&&(H.list.find(x=>x[0]===tier)||H.list.find(x=>x[0]!=="spec"));const hd=hDates(d);
  const per=[];let q=[...L];it.days.forEach((dd,j)=>{const cap=j===0&&it.lg?1:2;per.push({...dd,L:q.splice(0,cap)});});if(q.length)per[per.length-1].L.push(...q);
  const DISH=dishList(d).slice(0,3);
  return `<section class="bp chap"><div class="chero" style="background-image:url('${esc(pic(d,true))}')"><div><small>${it.days.length>1?`ימים ${it.day0}-${it.day0+it.days.length-1}`:`יום ${it.day0}`} · ${esc(d.region)}</small><h2>${esc(d.he)}</h2></div></div>
   <p class="lead">${esc(d.blurb)}</p>
   ${it.lg&&it.from?(()=>{const r=(window.VP_RIDE||{})[rideKey(it.lg.o||{k:it.lg.k})];return `<div class="barr"><b>מגיעים מ${esc(it.from.he)}${it.arr?` · יום ${it.day0} הוא יום הנסיעה`:''}</b><span>${esc(it.lg.mode)}, ${esc(it.lg.h)}.${it.lg.det?' '+esc(it.lg.det):''}</span>${r&&r.tips&&r.tips[0]?`<small>טיפ: ${esc(r.tips[0])}</small>`:''}</div>`;})():''}
   <div class="stay"><b>איפה ישנים</b><span>${(()=>{const hs=HSEL[d.id]||{};const cr=d.id==='halong'&&lvOf('halong',CRUISE.halong);const conf=(CONF['h:'+d.id]||{}).c;
     const nm=hs.h?bA(gmaps(hs.h+', '+d.en),esc(hs.h)):cr&&cr!=='no'?'שייט עם לינה (לילה-שניים על הסירה), ושאר הלילות במלון שעוד לא נבחר':'עוד לא נבחר מלון';
     return `${nm} · ${esc(fmtR(hd.ci,coOf(hd)))}, ${hd.n} ${hd.n===1?'לילה':'לילות'}${PS.booked[d.id]?` · ✓ הוזמן${conf?' · אישור '+esc(conf):''}`:''}`;})()}</span></div>
   ${per.map(dd=>`<div class="bday"><h3>יום ${dd.n}${dd.date?` <small>${esc(dd.date)}</small>`:''}</h3>${dd.L.length?dd.L.map(x=>{const ph=photos(d).find(e=>e.a===x.i);if(ph)used.push({cap:x.n,...ph});const dp=x.dp||{};
     return `<article class="batt${multiDay(x)?' multi':''}">${ph?bookImg(ph.s,'aim'):''}<div><b>${esc(x.n)}</b><p>${esc(x.t)}</p><div class="bchips">${x.dur?`<span>${esc(x.dur)}</span>`:''}${LV[x.lv||1]?`<span>קושי: ${esc(LV[x.lv||1])}</span>`:''}${x.c?`<span>${esc(x.c)}</span>`:''}${bA(bNav(x.ll,(x.q||x.n)+', '+d.en),'ניווט ↗','bnav')}</div>${multiDay(x)?`<p class="bwarn">מסע של ${esc(x.dur)}: דורש ימים נוספים במסלול, והזמנה חודשים מראש.</p>`:''}${dp.tip?`<p class="btip"><b>טיפ:</b> ${esc(dp.tip)}</p>`:''}${dp.eff?`<p class="beff"><b>מאמץ:</b> ${esc(dp.eff)}</p>`:''}</div></article>`;}).join(''):`<p class="free">יום חופשי: להסתובב, לנוח, או לחזור למקום שאהבתם.</p>`}</div>`).join('')}
   ${(()=>{const T=fitTours(d).slice(0,3);return T.length?`<div class="btours"><h3>סיורים מומלצים להזמנה ב${esc(d.he)}</h3><ul>${T.map(t=>`<li><b>${bA(tourUrl(t),esc(t.t))}</b> · ★ ${t.r} · מ-$${t.p} · ${esc(t.d)}<br><small>${esc(t.s)}</small></li>`).join('')}</ul><p class="bnote">${esc(FAIRP)} קישורי שותפים ל-Klook (LinoTrip עשוי לקבל עמלה, בלי תוספת למחיר). מחירים ודירוגים לפי Klook, נכון לדצמבר 2026.</p></div>`:'';})()}
   ${M&&M.length?`<div class="bmaybe"><h3>${IC_HG} אם יישאר זמן</h3><ul>${M.map(x=>`<li><b>${esc(x.n)}</b>${x.vi?` <small lang="vi">${esc(x.vi)}</small>`:''}${x.dur?' · '+esc(x.dur):''}</li>`).join('')}</ul></div>`:''}
   ${(()=>{const k=((window.VP_CONTENT||{})[d.id]||{}).kosher||{};if(k.level!=='cert'||!(kroute()||DIET()==='cert'))return '';const ph=(String(k.note||'').match(/\+84[\d\s]{7,14}\d/)||[])[0];
     return `<div class="bkos"><b>${esc(k.name||'בית חב"ד')}</b><span>${bA(bNav(null,k.q||k.addr),esc(k.addr||k.q||''))}${ph?` · ${bTel(ph)}`:''}</span></div>`;})()}
   ${!mine?`<p class="bnote">לא בחרתם עדיין אטרקציות כאן, אז הצענו את המומלצות ביותר לעונה.</p>`:''}
   ${F.mine.length||F.sug.length||DISH.length?`<div class="bfood"><h3>${F.mine.length||F.sug.length?'איפה אוכלים':'מה טועמים'} ב${esc(d.he)}</h3>${F.mine.length?`<ul>${F.mine.map(f=>`<li><b>${bA(gmaps(f.n+', '+d.en),esc(f.n))}</b>${f.m?` <small>${esc(f.m)}</small>`:''}${f.i?` · ${esc(f.i)}`:''}</li>`).join('')}</ul>`:''}${!F.mine.length&&F.sug.length?`<ul>${F.sug.map(f=>`<li><b>${bA(gmaps(f.n+', '+d.en),esc(f.n))}</b> · ${esc(f.t)}</li>`).join('')}</ul>`:''}
   ${DISH.length?`<div class="bdish">${DISH.map(x=>{const im=x.img?(window.VP_DISHIMG||{})[x.img]:null;if(im)used.push({cap:x.n,u:im.u,by:im.by,lic:im.lic,src:im.src,ai:im.ai});return `<div>${im?bookImg(im.s):''}<b>${esc(x.n)}</b><small>${esc(x.vi)}</small></div>`;}).join('')}</div>`:''}</div>`:''}</section>`;}).join('');
 const G=window.VP_GUIDE||{};const PH=(window.VP_PHRASE||[]).flatMap(c=>c.l).slice(0,14);
 const prac=`<section class="bp"><header class="bh"><small>שימושי בדרך</small><h2>מה חשוב לדעת</h2></header>
  <div class="bgrid"><div><h3>מספרי חירום</h3><table class="bsos"><tr><td>משטרה</td><td><a class="btel" href="tel:113"><b>113</b></a></td></tr><tr><td>כבאות</td><td><a class="btel" href="tel:114"><b>114</b></a></td></tr><tr><td>אמבולנס</td><td><a class="btel" href="tel:115"><b>115</b></a></td></tr></table>
  <h3>כסף</h3><p>כלל אצבע: 100,000 דונג הם כ-3.9 דולר, או כ-14 ש"ח. משלמים בכרטיס בלי עמלת המרה, ומזומן לדוכנים ולשווקים.</p>
  <h3>ההכנות שלכם</h3><ul class="bchk">${PREP.map(x=>`<li class="${PS.prep[x[0]]?'ok':''}"><b>${PS.prep[x[0]]?'☑':'☐'} ${esc(x[1])}</b><small>${esc(x[2])}</small></li>`).join('')}</ul></div>
  <div><h3>שיחון קצר</h3><table class="bphr"><tr><th>עברית</th><th>איך אומרים</th><th>בווייטנאמית</th></tr>${PH.map(x=>`<tr><td>${esc(x[2])}</td><td>${esc(x[1])}</td><td dir="ltr">${esc(x[0])}</td></tr>`).join('')}</table></div></div>
  ${(G.tips||[]).length?`<h3>טיפים (תשר)</h3><ul class="btips">${G.tips.slice(0,4).map(t=>`<li><b>${esc(t[0])}:</b> ${esc(t[1])}</li>`).join('')}</ul>`:''}</section>`;
 const seen=new Set();const cr=used.filter(x=>x&&x.u&&!seen.has(x.u)&&seen.add(x.u));
 const credits=`<section class="bp bcred"><header class="bh"><small>קרדיטים</small><h2>תמונות ורישיונות</h2></header><p class="bnote">התצלומים מ-Wikimedia Commons, לפי הרישיון של כל אחד, והוקטנו או נחתכו. תמונות שמסומנות "הדמיית AI" אינן צילום של המקום. המידע נבדק בקפידה, אבל כדאי לאמת מחירים ושעות לפני הנסיעה.</p>
  <div class="bcrl">${cr.map(x=>{const ai=x.ai||x.lic==='הדמיית AI';return `<p><b>${esc(x.cap||'')}</b> · ${ai?'הדמיית AI':`<bdi>${esc(cleanBy(x.by)||'לא צוין')}</bdi> · <bdi>${esc(x.lic||'')}</bdi>`}</p>`;}).join('')}</div></section>`;
 // ההזמנות שלי: כל מה שסומן כהוזמן, עם מספר אישור, במקום אחד לשדה התעופה
 const BI=bookItems().filter(isOk);const bks=BI.length?`<section class="bp"><header class="bh"><small>לשמור בהישג יד</small><h2>ההזמנות שלי</h2></header>
  <table class="bbk"><tr><th>מה</th><th>פרטים</th><th>מספר אישור</th></tr>${BI.map(it=>`<tr><td><b${it.ltr?' dir="auto"':''}>${esc(it.t)}</b></td><td>${String(it.sub).replace(/<[^>]+>/g,'')}</td><td dir="ltr">${esc((CONF[it.k]||{}).c||'')}</td></tr>`).join('')}</table>
  <p class="bnote">כדאי לשמור גם צילום מסך של כל אישור, למקרה שאין קליטה.</p></section>`:'';
 return [cover,over,...chap.split('</section>').filter(Boolean).map(x=>x+'</section>'),...(bks?[bks]:[]),prac,credits];}
function openBook(){coach('book');if(!R.stops.length){toastMsg('קודם בונים מסלול, ואז נכין לכם את ספר הטיול.');showPlan(2);return;}
 const pages=buildBook();const lockAt=BOOKCFG.paywall?Math.max(2,Math.ceil(pages.length*BOOKCFG.previewPct)):pages.length;
 let v=document.getElementById('bview');if(!v){v=document.createElement('div');v.id='bview';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');document.body.appendChild(v);}
 v.innerHTML=`<div class="bvbar"><button class="ghost" id="bvx" type="button">→ סגירה</button><b>${innerWidth<700?`${pages.length} עמודים`:`ספר הטיול שלכם · ${pages.length} עמודים`}</b>${innerWidth<700?'<button class="ghost sm" id="bvz" type="button" aria-pressed="false">תצוגת עמוד</button>':''}<button class="cta" id="bvdl" type="button">${BOOKCFG.paywall?'להורדת הספר המלא':'הורדה כ-PDF'}</button></div>
  <div class="bvwrap"><div class="bsz"><div class="book" id="book">${pages.slice(0,lockAt).join('')}${lockAt<pages.length?`<section class="bp block"><div class="blk"><h2>אהבתם? יש עוד ${pages.length-lockAt} עמודים</h2><p>הספר המלא כולל את כל הימים, האוכל, הלינה והמעברים, מוכן להדפסה ולטלפון.</p><button class="cta" type="button" data-unlock>לפתוח את הספר המלא · ${BOOKCFG.price}</button><small>או בחינם, כשמזמינים לפחות מלון אחד דרך הקישורים שלנו לבוקינג.</small></div></section>`:''}</div></div></div>`;
 v.hidden=false;document.body.classList.add('lb-open');
 const fit=()=>{const bk0=v.querySelector('.book'),sz0=v.querySelector('.bsz');if(v.classList.contains('rd')){bk0.style.removeProperty('--bs');sz0.style.width=sz0.style.height='';return;}const w=v.querySelector('.bvwrap').clientWidth-24;const s=v._z?Math.max(.8,Math.min(1,w/794)):Math.min(1,w/794);const bk=v.querySelector('.book'),sz=v.querySelector('.bsz');bk.style.setProperty('--bs',s);sz.style.width=Math.round(794*s)+'px';sz.style.height=Math.ceil(bk.offsetHeight*s)+'px';};fit();addEventListener('resize',fit);v.querySelectorAll('.book img').forEach(im=>{im.addEventListener('load',fit);const bad=()=>{im.style.display='none';fit();};im.addEventListener('error',bad);if(im.complete&&!im.naturalWidth&&im.src)bad();});setTimeout(fit,600);
 v._z=false;v.classList.toggle('rd',innerWidth<700);fit();{const z=v.querySelector('#bvz');if(z)z.onclick=()=>{const rd=!v.classList.contains('rd');v.classList.toggle('rd',rd);z.setAttribute('aria-pressed',!rd);z.textContent=rd?'תצוגת עמוד':'תצוגת קריאה';v.querySelector('.bvwrap').scrollTop=0;fit();};}
 const shut=fromPop=>{if(v.hidden)return;v.hidden=true;document.body.classList.remove('lb-open');removeEventListener('resize',fit);document.removeEventListener('keydown',esc1);if(!fromPop)ovDone();};
 const esc1=e=>{if(e.key==='Escape'&&!document.getElementById('pdfov'))shut();};document.addEventListener('keydown',esc1);ovPush(()=>shut(true));
 v.querySelector('#bvx').onclick=()=>shut();
 v.querySelector('#bvdl').onclick=()=>{if(BOOKCFG.paywall){toastMsg('התשלום עוד לא מחובר.');return;}makePdf(pages);};}
/* ---------- הורדת PDF אמיתי ישירות בדפדפן (בלי הדפסה ובלי שרת) ---------- */
const SRI={'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js':'sha384-mZT2gIty7ZDdOGkxfP6joZcYdMW1Jvj9dRlfpTmaJAKKXTqzygtB22k7FLe+KZC1','https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js':'sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js':'sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk'};
const ldJs=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');if(SRI[src]){s.integrity=SRI[src];s.crossOrigin='anonymous';}s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});
let PDFBUSY=false;
async function makePdf(pages){if(PDFBUSY){toastMsg('הקובץ כבר בהכנה, עוד רגע.');return;}PDFBUSY=true;
 const ov=document.createElement('div');ov.id='pdfov';ov.innerHTML='<div>'+LINO('trip-book','lpdf')+'<b>מכינים את ספר הטיול</b><small id="pdfst">טוענים...</small><span class="pdfbar"><i id="pdfpr"></i></span><small>זה לוקח כחצי דקה. אפשר להמתין כאן.</small></div>';document.body.appendChild(ov);
 const st=(t,f)=>{const e=document.getElementById('pdfst');if(e)e.textContent=t;const b=document.getElementById('pdfpr');if(b&&f!=null)b.style.width=Math.round(f*100)+'%';};
 const box=document.createElement('div');box.id='pdfsrc';box.innerHTML=`<div class="book">${pages.join('')}</div>`;document.body.appendChild(box);
 const cache={};
 try{
  await ldJs('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
  await ldJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  st('טוענים תמונות...');let done=0;
  const toBlob=u=>{if(!u||u.startsWith('data:')||u.startsWith('blob:'))return Promise.resolve(u);if(cache[u])return cache[u];
   const abs=new URL(u,location.href);const same=abs.origin===location.origin;if(!same)abs.searchParams.set('vpdf','1');
   return cache[u]=fetch(abs.href,{mode:same?'same-origin':'cors',cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>URL.createObjectURL(b)).catch(()=>null);};
  const imgs=[...box.querySelectorAll('img')],bgs=[...box.querySelectorAll('[style*="background-image"]')];const tot=imgs.length+bgs.length;const tick=()=>{++done;st(`טוענים תמונות... ${done} מתוך ${tot}`,.3*done/Math.max(1,tot));};
  await Promise.all([...imgs.map(async i=>{i.loading='eager';const b=await toBlob(i.getAttribute('src'));tick();if(!b){i.style.display='none';return;}i.src=b;if(!i.complete)await new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,8000);});}),
   ...bgs.map(async e=>{const m=e.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);const b=m&&await toBlob(m[1]);tick();if(b)e.style.backgroundImage=`url("${b}")`;})]);
  if(document.fonts&&document.fonts.ready)await document.fonts.ready;
  flowChapters(box);splitPages(box);packPages(box);const {jsPDF}=window.jspdf;const P=[...box.querySelectorAll('.bp')];const mob=innerWidth<700;const sc=mob?1.5:2;let pdf=null;
  for(let k=0;k<P.length;k++){st(`מעמדים עמוד ${k+1} מתוך ${P.length}`,.3+.68*k/P.length);
   const c=await html2canvas(P[k],{scale:sc,useCORS:false,allowTaint:false,backgroundColor:'#fffdf7',logging:false,windowWidth:900});
   const wmm=210,hmm=Math.max(297,c.height/c.width*wmm);const img=c.toDataURL('image/jpeg',.86);
   if(!pdf)pdf=new jsPDF({unit:'mm',format:[wmm,hmm],orientation:'portrait',compress:true});else pdf.addPage([wmm,hmm],'portrait');
   pdf.addImage(img,'JPEG',0,0,wmm,hmm,undefined,'FAST');
   {const pr=P[k].getBoundingClientRect(),f=wmm/pr.width;P[k].querySelectorAll('a[href]').forEach(a=>{const u=a.href;if(!/^(https?:|tel:|mailto:)/.test(u))return;[...a.getClientRects()].forEach(r=>{if(r.width<2)return;try{pdf.link((r.left-pr.left)*f,(r.top-pr.top)*f,r.width*f,r.height*f,{url:u});}catch(e){}});});}c.width=c.height=0;await new Promise(r=>setTimeout(r,0));}
  st('שומרים...',1);const name=(()=>{let d='';try{const B=bookDays();d=B.days?`-${B.days}-days`:'';}catch(e){}return `LinoTrip-Vietnam${d}.pdf`;})();const blob=pdf.output('blob');const file=new File([blob],name,{type:'application/pdf'});
  if(mob&&navigator.canShare&&navigator.canShare({files:[file]})){ov.remove();try{await navigator.share({files:[file],title:'ספר הטיול שלי'});}catch(e){if(e&&e.name!=='AbortError')dlBlob(blob,name);}}
  else{dlBlob(blob,name);toastMsg('הקובץ ירד למכשיר שלכם.');}
 }catch(e){console.warn('pdf',e);toastMsg('לא הצלחנו ליצור קובץ. פותחים חלון הדפסה, ושם בוחרים "שמירה כ-PDF".');ov.remove();box.remove();PDFBUSY=false;printBook(pages);return;}
 Object.values(cache).forEach(p=>p.then(u=>u&&u.startsWith('blob:')&&URL.revokeObjectURL(u)));ov.remove();box.remove();PDFBUSY=false;}
// עמוד ארוך מדי מתפצל לעמוד המשך, בגבול של בלוק שלם (יום, אוכל וכו'), כדי שכותרת לא תיחתך בתחתית
function splitPages(root){const H=1123,PAD=56;let guard=0;
 for(let p of [...root.querySelectorAll('.bp')]){while(p.scrollHeight>H+4&&guard++<60){const kids=[...p.children];const top=p.getBoundingClientRect().top;
  let cut=kids.findIndex((c,j)=>j>0&&c.getBoundingClientRect().bottom-top>H-PAD);if(cut<1)break;
  // כותרת או תמונת פתיחה של פרק לא נשארות לבד בתחתית העמוד
  while(cut>1&&kids[cut-1].matches('.chero,h2,h3,header'))cut--;
  const n=document.createElement('section');n.className='bp bcont';kids.slice(cut).forEach(c=>n.appendChild(c));p.after(n);p=n;}}}
// עמודים קצרים מתאחדים: פרק שנכנס בשארית העמוד הקודם ממשיך שם, ואין עמודים חצי ריקים או עמוד עם זנב בלבד
// כל הפרקים זורמים ברצף, ופרק חדש מתחיל באמצע עמוד אם יש מקום, כמו בספר טיולים
function flowChapters(root){const C=[...root.querySelectorAll('.bp.chap')];for(let i=1;i<C.length;i++){const a=C[i-1],b=C[i];if(b.previousElementSibling!==a)continue;
 const k=[...b.children];if(k[0])k[0].style.marginTop='30px';k.forEach(c=>a.appendChild(c));b.remove();C[i]=a;}}
function packPages(root){const H=1123,PAD=56;const used=p=>{const k=[...p.children];if(!k.length)return 0;return k[k.length-1].getBoundingClientRect().bottom-p.getBoundingClientRect().top;};
 let P=[...root.querySelectorAll('.bp')];
 for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];if(a.classList.contains('cover')||!(b.classList.contains('chap')||b.classList.contains('bcont')||b.classList.contains('bcred')))continue;
  const top=b.classList.contains('chap')?0:PAD;const need=used(b)-top;if(used(a)+28+need>H-PAD)continue;
  const k=[...b.children];if(k[0])k[0].style.marginTop=(b.classList.contains('chap')?'28px':'18px');k.forEach(c=>a.appendChild(c));b.remove();P.splice(i,1);i--;}}
function dlBlob(blob,name){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}
function printBook(pages){let b=document.getElementById('bprint');if(!b){b=document.createElement('div');b.id='bprint';document.body.appendChild(b);}
 b.innerHTML=`<div class="book">${pages.join('')}</div>`;document.body.classList.add('booking');
 const imgs=[...b.querySelectorAll('img')];const bg=[...b.querySelectorAll('[style*="background-image"]')].map(e=>e.style.backgroundImage.slice(5,-2));
 imgs.forEach(i=>i.loading='eager');Promise.all([...imgs.map(i=>i.complete?(i.naturalWidth||(i.style.display='none'),1):new Promise(r=>{i.onload=r;i.onerror=()=>{i.style.display='none';r();};})),...bg.map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u;}))]).then(()=>setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove('booking'),500);},150));}

/* ---------- קרדיטים ורישיונות לכל האתר ---------- */
function legalModal(){const L=[
 ['מפה','MapLibre GL JS (רישיון BSD-3). אריחי מפה: OpenFreeMap ו-OpenMapTiles, נתונים © תורמי OpenStreetMap (ODbL). צילום לוויין: NASA GIBS, Blue Marble (נחלת הכלל). גבהים: Terrain Tiles של Mapzen ב-AWS, לפי רשימת המקורות שלהם.','https://github.com/tilezen/joerd/blob/master/docs/attribution.md'],
 ['סיורים וחוויות להזמנה','שמות המוצרים, הדירוגים, מספר הביקורות והמחירים ההתחלתיים לקוחים מדפי המוצר ב-Klook, כפי שהופיעו בתאריך המצוין, והתקצירים בעברית נכתבו על ידינו. הקישורים הם קישורי שותפים דרך Travelpayouts. תמונות הספקים לא מוצגות באתר: לצד הסיורים מופיעות תמונות של המקום עצמו, להמחשה.','https://www.klook.com'],
 ['קווי המסלול','הדרכים בין היעדים חושבו מראש עם OSRM על נתוני OpenStreetMap (© תורמי OpenStreetMap, ODbL), ופושטו לתצוגה. זה לא ניווט.','https://www.openstreetmap.org/copyright'],
 ['המפה המאוירת','קווי המתאר בסטודיו הטיול: Natural Earth (נחלת הכלל) דרך world-atlas.','https://www.naturalearthdata.com'],
 ['מיקום מסעדות וספא','OpenStreetMap דרך Nominatim (ODbL), עם בדיקה מול הכתובות.','https://www.openstreetmap.org/copyright'],
 ['מזג אוויר','תחזית: MET Norway (CC BY 4.0). ממוצעי אקלים: ERA5 של Copernicus דרך Open-Meteo (CC BY 4.0).','https://open-meteo.com/'],
 ['עונות מומלצות','הדירוג לפי חודש מוצלב מול Lonely Planet, Rough Guides, Vietnam Airlines ורשות התיירות של וייטנאם, ומול ממוצעי הגשם של ERA5.','https://www.lonelyplanet.com/articles/best-time-to-visit-vietnam'],
 ['שערי מטבע','ExchangeRate-API, שירות חינמי עם קרדיט.','https://www.exchangerate-api.com'],
 ['צליל הקופה','"Cash Register (Kaching)" מאת Modestas123123, ברישיון Pixabay Content License. קוצר.','https://pixabay.com/sound-effects/film-special-effects-cash-register-kaching-sound-effect-125042/'],
 ['מוזיקה בסיור','"Vietnam Bamboo Flute" מאת VPRODMUSIC_Asia_BGM, ברישיון Pixabay Content License. קוצר ונדחס.','https://pixabay.com/music/world-vietnam-bamboo-flute-143601/'],
 ['תמונות','תצלומים מ-Wikimedia Commons, כל אחד לפי הרישיון שלו (CC0, CC BY, CC BY-SA או נחלת הכלל), עם קרדיט לצלם וקישור למקור. הם הוקטנו ונחתכו. פירוט מלא בכל יעד, בקישור "קרדיטים ורישיונות לתמונות".','https://commons.wikimedia.org'],
 ['הדמיות ואיורים ב-AI','הדמות לינו, איורי השאלון ומדבקות היעדים נוצרו בכלי בינה מלאכותית. גם חלק מתמונות המקומות והמנות נוצרו כך, והן מסומנות "הדמיית AI": הן להמחשה, ואינן צילום של המקום או של העסק. המקום בפועל עשוי להיראות אחרת.',''],
 ['גופנים','Rubik ו-Assistant מ-Google Fonts (רישיון SIL Open Font License).','https://fonts.google.com'],
 ['הקראה','קולות ההקראה בווייטנאמית הם של המכשיר שלכם, ולא נשלח שום מידע החוצה.',''],
 ['סימני מסחר','שמות כמו Booking, Google, Waze, Grab, Michelin ואחרים שייכים לבעליהם. הם מוזכרים לצורך הפניה בלבד, ואין קשר עסקי ביניהם לבין LinoTrip אלא אם נכתב אחרת.',''],
 ['המידע באתר','נאסף ונבדק ממקורות רשמיים ככל האפשר, ונכון לתאריך הבדיקה. מחירים, שעות ותנאים משתנים, וכדאי לאמת לפני הנסיעה.','']];
 let m=document.getElementById('am');if(!m){m=document.createElement('div');m.id='am';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
 m.innerHTML=`<div class="amc crm"><button class="amx" aria-label="סגירה">✕</button><div class="amb"><h2>קרדיטים ורישיונות</h2><dl class="lgl">${L.map(x=>`<dt>${x[0]}</dt><dd>${bd(x[1])}${x[2]?` <a href="${esc(x[2])}" target="_blank" rel="noopener">מקור ↗</a>`:''}</dd>`).join('')}</dl></div></div>`;
 m.hidden=false;document.body.classList.add('lb-open');m.scrollTop=0;const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');};m.querySelector('.amx').onclick=close;m.onclick=e=>{if(e.target===m)close();};}
document.addEventListener('click',e=>{if(e.target.closest('[data-legal]')){e.preventDefault();legalModal();}});

/* ---------- מצב "יעד אחד": לחקור יעד בלי מסלול מלא, לפני הטיול או כשכבר שם ---------- */
let MODE=ld('vp_mode','plan',v=>v==='plan'||v==='go');
const NOWK='vp_now';
var GOIMP=0;// מצב "יעד אחד" שנכנס רק כי לחצו על הלשונית "יעד" - חוזרים ממנו כשעוברים ללשונית אחרת
function setMode(m,nav=true){MODE=m;try{localStorage.setItem('vp_mode',JSON.stringify(m))}catch(e){}document.body.classList.toggle('mode-go',m==='go');
 document.querySelectorAll('[data-mode]').forEach(b=>{const on=b.dataset.mode===m;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
 if(nav){if(m==='go')showNow();else if(curView==='now')showPlan(0);}say(m==='go'?'מצב יעד אחד':'מצב מסלול מלא');}
const HEREK='vp_here';const hereOf=id=>{try{return JSON.parse(localStorage.getItem(HEREK)||'null')===id}catch(e){return false}};
// איפה אתם היום לפי התכנון והתאריכים
function todayStop(){if(!prof||!prof.d1||!R.stops.length)return null;const t=iso(new Date());const S=sched();const st=S.stays;
 for(let i=0;i<st.length;i++){const ci=st[i].ci,co=addD(ci,st[i].n);if(t>=ci&&t<co){const day=Math.round((new Date(t+'T12:00')-new Date(S.start+'T12:00'))/864e5)+1;return{id:st[i].id,day,days:S.days,left:Math.round((new Date(co+'T12:00')-new Date(t+'T12:00'))/864e5),next:st[i+1]?st[i+1].id:null};}}
 return null;}
// --- "היעדים שלי": כל יעד הוא סביבת עבודה נפרדת, עם רשימת שמורים משלו (נפרדת מהמסלול המלא) ---
const GOK='vp_go';let GO=ld(GOK,{l:[],s:{}},v=>v&&Array.isArray(v.l)&&v.s&&typeof v.s==='object');
const saveGO=()=>{try{localStorage.setItem(GOK,JSON.stringify(GO))}catch(e){}};
// השמירה ב"יעד אחד" היא אותה שמירה של הטיול: אטרקציה = ★ חובה, אוכל = ★ אסור לפספס, מלון = המלון שבחרתם
const goHas=(did,k)=>{const t=k[0],v=k.slice(2);return t==='a'?!!lvOf(did,+v)&&lvOf(did,+v)!=='no':t==='h'?(HSEL[did]||{}).h===v:!!eatLv(did,v);};
function goList(did){const d=byId(did);if(!d)return [];const A=ATT(d);const L=[];
 A.forEach(x=>{const lv=lvOf(did,x.i);if(lv==='must'||lv==='maybe')L.push({k:'a:'+x.i,n:x.n,m:lv==='must'?'★ חובה':'אם יהיה זמן'});});
 Object.entries(EAT[did]||{}).forEach(([n,v])=>L.push({k:'e:'+n,n,m:v.i||'אוכל'}));
 const h=(HSEL[did]||{}).h;if(h)L.push({k:'h:'+h,n:h,m:'המלון שלכם'});return L;}
const goCnt=did=>goList(did).length;
function goTog(did,k,n,m){const t=k[0],v=k.slice(2),on=goHas(did,k);
 if(t==='a')setLevel(did,+v,on?'':'must');
 else if(t==='h'){const hs={...(HSEL[did]||{})};if(on)delete hs.h;else{hs.h=v;delete hs.later;}if(Object.keys(hs).length)HSEL[did]=hs;else delete HSEL[did];saveX();}
 else setEat(did,v,m||'',on?null:'must');
 goShelf(did);saveGO();if(typeof tcount==='function')tcount();return !on;}
// מעבירים שמירות ישנות של "יעד אחד" לטיול, פעם אחת
(()=>{const S=GO.s||{};if(!Object.keys(S).length)return;Object.entries(S).forEach(([did,a])=>{if(!byId(did))return;a.forEach(o=>{try{if(!goHas(did,o.k))goTog(did,o.k,o.n,o.m)}catch(e){}});});GO.s={};saveGO();})();
function goShelf(did){if(!GO.l.includes(did))GO.l.unshift(did);}
const BMK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10a1 1 0 0 1 1 1V21l-6-4-6 4V4.5a1 1 0 0 1 1-1z"/></svg>';
const goBtn=(did,k,n,m,big)=>{const on=goHas(did,k);return `<button type="button" class="gobm${big?' big':''}${on?' on':''}" data-gd="${did}" data-gk="${esc(k)}" data-gn="${esc(n)}" data-gm="${esc(m||'')}" aria-pressed="${on}" aria-label="${on?'שמור ביעד':'לשמור ביעד'}: ${esc(n)}">${BMK}${big?`<span>${on?'שמור ביעד':'לשמור ביעד'}</span>`:''}</button>`;};
document.addEventListener('click',e=>{const b=e.target.closest('.gobm');if(!b)return;e.preventDefault();e.stopPropagation();
 const {gd,gk,gn,gm}=b.dataset;const on=goTog(gd,gk,gn,gm);
 document.querySelectorAll('.gobm').forEach(x=>{if(x.dataset.gd===gd&&x.dataset.gk===gk){x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);x.setAttribute('aria-label',(on?'שמור ביעד':'לשמור ביעד')+': '+gn);const sp=x.querySelector('span');if(sp)sp.textContent=on?'שמור ביעד':'לשמור ביעד';}});
 const c=document.getElementById('gocnt');if(c){const n=goCnt(gd);c.textContent=n;c.parentElement.classList.toggle('has',n>0);}
 if(on){const tg=document.getElementById('gosv');addFx(b,tg&&tg.getBoundingClientRect().bottom>0&&!b.closest('#poid')?tg:null,'נשמר ב'+(byId(gd)||{}).he);if(b.classList.contains('big'))autoClose(b);}
 else if(NOWP==='ov'&&b.closest('.gosaved'))nowPane(byId(gd),'ov');},true);

let NOWP='ov';const NOWTABS=[['ov','סקירה'],['do','לעשות'],['eat','לאכול'],['sleep','לישון'],['go','הגעה']];
function attThumb(d,x){const ph=photos(d).find(p=>p.a===x.i);return ph?(ph.s||ph.m):'';}
function nowShelf(){const ts=todayStop();const L=GO.l.map(byId).filter(Boolean);
 return `<div class="goshelf"><header class="goshh"><p class="kick">${svg('pin')} יעד אחד</p><h2>היעדים שלי</h2><p class="sub">מה שאתם שומרים כאן נשמר גם ב"הטיול שלי", ולהפך. הכל במקום אחד.</p></header>
 ${ts&&!GO.l.includes(ts.id)?`<button type="button" class="nowts" data-now="${ts.id}"><b>לפי התכנון אתם היום ב${esc(byId(ts.id).he)}</b><span>יום ${ts.day} מתוך ${ts.days} · לפתוח ←</span></button>`:''}
 <div class="gocards">${L.map(d=>{const n=goCnt(d.id),here=hereOf(d.id)||(ts&&ts.id===d.id);return `<div class="gocard"><button type="button" class="gcopen" data-now="${d.id}"><img src="${heroS(d)}" alt="" loading="lazy"><span class="gcin"><b>${esc(d.he)}</b><small>${here?'<i class="gchere">אתם כאן</i>':''}${n===1?'מקום אחד שמור':n?`${n} מקומות שמורים`:'עוד לא שמרתם מקומות'}</small></span></button><button type="button" class="gcrm" data-gorm="${d.id}" aria-label="להסיר את ${esc(d.he)} מהיעדים שלי">${svg('x')}</button></div>`;}).join('')}
 <button type="button" class="gocard gcnew" id="gonew"><span>+</span><b>יעד חדש</b></button></div>
 <button type="button" class="ghost nowplan" data-mode="plan">${svg('flag')} לתכנון מסלול מלא</button></div>`;}
function nowPick(){const in1=R.stops.map(s=>s.id);const L=[...in1.map(id=>byId(id)),...D.filter(d=>!in1.includes(d.id))].filter(d=>!GO.l.includes(d.id));
 return `<div class="nowpick">${GO.l.length?`<button type="button" class="linkbtn gobk" data-goshelf>→ היעדים שלי</button>`:`<p class="kick">${svg('pin')} יעד אחד</p>`}<h2>${GO.l.length?'איזה יעד להוסיף?':'איזה יעד מעניין אתכם?'}</h2><p class="sub">לא חייבים מסלול מלא. בוחרים יעד ומקבלים את כל מה שיש בו, ושומרים את המקומות שאהבתם. התכנון שלכם נשמר כמו שהוא.</p>
 <button type="button" class="ghost nowgeo" id="nowgeo">${svg('nav')} אני כבר בווייטנאם: לפי המיקום שלי</button><p class="nowgerr" id="nowgerr" aria-live="polite"></p>
 <div class="nowgrid">${L.map((d,i)=>`${i===0&&in1.filter(x=>!GO.l.includes(x)).length?'<h3 class="nowh">במסלול שלכם</h3>':''}${i===in1.filter(x=>!GO.l.includes(x)).length&&i>0?'<h3 class="nowh">כל היעדים</h3>':''}<button type="button" class="nowd" data-now="${d.id}"><img src="${heroS(d)}" alt="" loading="lazy"><span>${esc(d.he)}</span></button>`).join('')}</div></div>`;}
function bindShelf(el){el.querySelectorAll('[data-now]').forEach(b=>b.onclick=()=>showNow(b.dataset.now));
 const nw=$('#gonew');if(nw)nw.onclick=()=>{el.innerHTML=nowPick();bindNowPick(el);setHash('#/now/new');$('#panel').scrollTop=0;};
 el.querySelectorAll('[data-gorm]').forEach(b=>b.onclick=()=>{const id=b.dataset.gorm,n=goCnt(id);
    GO.l=GO.l.filter(x=>x!==id);saveGO();try{if(JSON.parse(localStorage.getItem(NOWK)||'null')===id)localStorage.removeItem(NOWK)}catch(e){}showNow(null);toastMsg(byId(id).he+' הוסר מהרשימה. המקומות ששמרתם נשארים בטיול שלכם');});
 el.querySelectorAll('.nowplan[data-mode]').forEach(b=>b.onclick=()=>setMode('plan'));}
function showNow(id){const el=openPanel();setView('now');curDest=null;markTab('now');clearRoute();
 if(MODE!=='go'){setMode('go',false);GOIMP=1;}
 if(id==='new'){el.innerHTML=nowPick();bindNowPick(el);setHash('#/now/new');$('#panel').scrollTop=0;return;}
 const d=id&&byId(id);
 if(!d){setHash('#/now');if(!GO.l.length){const ts=todayStop();if(ts&&id!==null)return showNow(ts.id);el.innerHTML=nowPick();bindNowPick(el);}else{el.innerHTML=nowShelf();bindShelf(el);}$('#panel').scrollTop=0;return;}
 setHash('#/now/'+d.id);goShelf(d.id);saveGO();
 try{if(JSON.parse(localStorage.getItem(NOWK)||'null')!==d.id)NOWP='ov';localStorage.setItem(NOWK,JSON.stringify(d.id))}catch(e){}
 if(map&&map.flyTo)map.flyTo({center:d.ll,zoom:10.5,pitch:45,duration:1400,essential:true});
 const ts=todayStop();const plan=ts&&ts.id===d.id;const here=plan||hereOf(d.id);const n=goCnt(d.id);
 el.innerHTML=`<div class="gohero"><img src="${heroM(d)}" alt="" onerror="this.src='${heroS(d)}'"><div class="gohtop"><button type="button" class="gobk" data-goshelf>→ היעדים שלי</button><button type="button" class="gosv${n?' has':''}" id="gosv" aria-label="השמורים שלי ב${esc(d.he)}">${BMK}<b id="gocnt">${n}</b></button></div>
  <div class="gohtx"><p class="gorg">${esc(d.region)}<span id="nowwx"></span></p><h2>${here?'<small>אתם ב</small>':''}${esc(d.he)}</h2>${viDest(d)?`<p class="govi">${viLine(viDest(d))}</p>`:''}<p class="goblurb">${esc(d.blurb||'')}</p></div></div>
 ${plan?`<p class="goday">יום ${ts.day} מתוך ${ts.days} בטיול · ${ts.left===1?'הלילה האחרון כאן':`עוד ${ts.left} לילות כאן`}</p>`:`<div class="goseg" role="radiogroup" aria-label="מצב"><button type="button" role="radio" data-here="0" aria-checked="${!here}">מתכננים</button><button type="button" role="radio" data-here="1" aria-checked="${here}">אנחנו כבר כאן</button></div>`}
 <div class="gotabs" role="tablist">${NOWTABS.map(([k,t])=>`<button type="button" role="tab" data-np="${k}" aria-selected="${NOWP===k}">${t}</button>`).join('')}</div>
 <div class="gopane" id="gopane" role="tabpanel"></div>`;
 nowPane(d,NOWP);bindNow(el,d);$('#panel').scrollTop=0;el.scrollTop=0;
 wxGet(d).then(w=>{const p=$('#nowwx');if(p&&w)p.textContent=` · ${WXI(w.s)} ${w.t}°`;}).catch(()=>{});}
function nowPane(d,k){NOWP=k;const el=$('#gopane');if(!el)return;document.querySelectorAll('.gotabs [data-np]').forEach(b=>b.setAttribute('aria-selected',b.dataset.np===k));
 const ts=todayStop();const plan=ts&&ts.id===d.id;const here=plan||hereOf(d.id);const A=ATT(d).filter(x=>!(x.ss&&x.ss.off));
 const row=(img,title,sub,btn,att)=>{const tg=att!=null?'button':'div';return `<li class="gor"><${tg} class="gotap"${att!=null?` type="button" data-am="${d.id}|${att}"`:''}>${img?`<img src="${esc(img)}" alt="" loading="lazy">`:`<i class="gorph">${svg(d.icon)}</i>`}<span class="gotx"><b>${esc(title)}</b>${sub?`<small>${sub}</small>`:''}</span></${tg}>${btn||''}</li>`;};
 const attRow=x=>row(attThumb(d,x),x.n,`${x.vi?`<span lang="vi" dir="ltr" class="vis">${esc(x.vi)}</span> · `:''}${isRec(x)?'<i class="recf">מומלץ עבורכם</i> ':''}${x.dur?esc(x.dur):''}`,`<span class="gora">${x.vi?sayBtn(x.vi):''}${goBtn(d.id,'a:'+x.i,x.n,x.dur||'')}</span>`,x.i);
 const F=foodRows(d);const eat=['star','green','bib','fam','loc'].flatMap(k=>(F[k]||[]).map(x=>[k,x]));
 const C=((window.VP_CAFE||{})[d.id]||[]).map(x=>({x,f:cafeFit(x)})).sort((a,b)=>b.f-a.f);
 const N=((window.VP_NIGHT||{})[d.id]||[]).map(x=>({x,f:nightFit(x)})).filter(o=>o.f>0).sort((a,b)=>b.f-a.f);
 const H=(window.VP_HOTELS||{})[d.id];const tier=(prof&&prof.budget)||'mid';const hd=here?{ci:iso(new Date()),n:1}:hDates(d);
 let h='';
 if(k==='ov'){const sv=goList(d.id);const top=[...A].sort((a,b)=>(isRec(b)-isRec(a))||a.i-b.i).slice(0,3);const inR=R.stops.some(x=>x.id===d.id);
  h=`<section class="gosaved"><h3>${BMK} השמורים שלי</h3>${sv.length?`<ul class="gol">${sv.map(o=>{const [t,v]=[o.k.slice(0,1),o.k.slice(2)];const x=t==='a'?A.find(a=>a.i===+v):null;return row(x?attThumb(d,x):'',o.n,esc(o.m||({a:'אטרקציה',e:'אוכל',c:'בית קפה',n:'ערב',h:'מלון'})[t]||''),goBtn(d.id,o.k,o.n,o.m),x?x.i:null);}).join('')}</ul>`:`<p class="goempty">לוחצים על ${BMK} ליד מקום, והוא נשמר כאן וגם ב"הטיול שלי".</p>`}</section>
  <section class="gosec"><h3>${here?'מה עושים היום':'לא לפספס'}</h3><ul class="gol">${top.map(attRow).join('')}</ul><button type="button" class="nowmore" data-np2="do">כל ${A.length} המקומות ←</button></section>
  <div class="gofacts"><div><b>${d.days?`${d.days[0]}-${d.days[2]}`:'2-3'}</b><span>ימים מומלצים</span></div><div><b>${A.length}</b><span>מקומות</span></div><div><b>${eat.length+C.length}</b><span>אוכל וקפה</span></div></div>
  ${here?`<section class="gosec nowu"><h3>שימושי</h3><div class="nowbtns">${((window.VP_TIPS||{}).emergency||[]).map(e=>`<a class="nowb" href="tel:${e[1]}"><b>${e[1]}</b><span>${esc(e[0])}</span></a>`).join('')}<a class="nowb" href="https://embassies.gov.il/vietnam/" target="_blank" rel="noopener"><b>🇮🇱</b><span>שגרירות ישראל</span></a><a class="nowb" href="#/tips"><b>${svg('chat')}</b><span>שיחון ומדריך</span></a></div></section>`:''}
  <div class="golinks">${inR?'<span class="nowin">✓ חלק מהמסלול המלא שלכם</span>':`<button type="button" class="linkbtn" id="nowadd">+ להוסיף גם למסלול המלא</button>`}<button type="button" class="linkbtn" id="nowfull">הדף המלא של ${esc(d.he)} ←</button></div>`;}
 else if(k==='do')h=`<ul class="gol">${[...A].sort((a,b)=>(isRec(b)-isRec(a))||a.i-b.i).map(attRow).join('')}</ul>`;
 else if(k==='eat')h=`${eat.length?`<h3 class="goh">מסעדות ואוכל רחוב</h3><ul class="gol">${eat.map(([g,x])=>row('',x[0],esc(FGL[g]||'')+' · '+esc(x[1]),`<span class="gora">${isVi(x[0])?sayBtn(x[0].replace(/\(.*\)/,'').trim()):''}${placeNav(x[0],'',d)}${goBtn(d.id,'e:'+x[0],x[0],FGL[g]||'')}</span>`)).join('')}</ul>`:''}
  ${C.length?`<h3 class="goh">בתי קפה מיוחדים</h3><ul class="gol">${C.map(({x})=>row('',x[1],esc((window.VP_CAFET||{})[x[0]]||'')+' · '+esc(x[2]),`<span class="gora">${placeNav(x[1],x[3],d)}${goBtn(d.id,'c:'+x[1],x[1],(window.VP_CAFET||{})[x[0]]||'')}</span>`)).join('')}</ul>`:''}
  ${N.length?`<h3 class="goh">בערב</h3><ul class="gol">${N.map(({x})=>row('',x[1],esc(((window.VP_NIGHTT||{})[x[0]]||[])[0]||'')+' · '+esc(x[2]),`<span class="gora">${placeNav(x[1],x[4],d)}${goBtn(d.id,'n:'+x[1],x[1],((window.VP_NIGHTT||{})[x[0]]||[])[0]||'')}</span>`)).join('')}</ul>`:''}
  ${eat.length||C.length||N.length?'':'<p class="goempty">עוד אין לנו המלצות אוכל ליעד הזה.</p>'}<button type="button" class="nowmore" data-jump="sec-food">כל האוכל בדף היעד ←</button>`;
 else if(k==='sleep'){const TN={low:'חסכוני',mid:'בינוני',high:'יוקרתי',top:'הכי מיוחד'};const L=H?[...H.list].sort((a,b)=>(b[0]===tier)-(a[0]===tier)):[];
  h=H?`<p class="nowd8">${here?'פנוי הלילה':`לתאריכים ${fmtD(hd.ci)}, ${hd.n} לילות`} · <button type="button" class="linkbtn" data-jump="hotels">שינוי תאריכים</button></p><ul class="gol">${L.map(x=>row('',x[1],`${x[0]===tier?'<i class="recf">בתקציב שלכם</i> ':''}${esc(TN[x[0]]||'')} · ${esc(x[2])}`,`<span class="gora"><a class="hbtn sm" href="${esc(bk(x[1]+', '+H.city,null,hd))}" target="_blank" rel="noopener">${(window.VP_HBK||{})[x[1]]?(here?'פנוי?':'מחירים'):'במפה'}</a>${goBtn(d.id,'h:'+x[1],x[1],TN[x[0]]||'')}</span>`)).join('')}</ul><a class="nowmore" href="${esc(bk(H.city,tier,hd))}" target="_blank" rel="sponsored noopener">כל המלונות ב${esc(d.he)} ←</a>`:'<p class="goempty">עוד אין לנו המלצות לינה ליעד הזה.</p>';}
 else if(k==='go'){const nxt=plan&&ts.next?[byId(ts.next)]:D.filter(x=>x.id!==d.id&&!ISLAND[x.id]).map(x=>[x,legH(d.id,x.id)]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(x=>x[0]);
  h=`<h3 class="goh">${here?'ממשיכים מכאן':'יעדים קרובים'}</h3><ul class="gol">${nxt.map(x=>{const lg=leg(d,x);return row(`${heroS(x)}`,x.he,esc(lg.mode)+' · '+esc(lg.h),`<button type="button" class="linkbtn" data-nowgo="${x.id}">${plan&&ts.next===x.id?'הבא בתכנון':'פתיחה'}</button>`);}).join('')}</ul><button type="button" class="nowmore" data-jump="sec-go">איך מגיעים ויוצאים, כולל שדות תעופה ←</button>`;}
 el.innerHTML=h;bindPane(el,d);}
function bindPane(el,d){el.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const k=b.dataset.jump;showDest(d);setTimeout(()=>{const t=k==='todo'?document.querySelector('#pdest .todo'):document.getElementById(k);if(t)t.scrollIntoView({block:'start',behavior:k==='hotels'?'auto':'smooth'});},350);});
 el.querySelectorAll('[data-nowgo]').forEach(b=>b.onclick=()=>showNow(b.dataset.nowgo));
 el.querySelectorAll('[data-np2]').forEach(b=>b.onclick=()=>{nowPane(d,b.dataset.np2);const t=document.querySelector('.gotabs');if(t)t.scrollIntoView({block:'start',behavior:'smooth'});});
 const ad=$('#nowadd');if(ad)ad.onclick=()=>{insertStop(d.id);fit();saveR();toastMsg(d.he+' נוסף למסלול המלא');nowPane(d,'ov');};
 const fl=$('#nowfull');if(fl)fl.onclick=()=>showDest(d);}
function bindNowPick(el){el.querySelectorAll('[data-now]').forEach(b=>b.onclick=()=>showNow(b.dataset.now));
 el.querySelectorAll('[data-goshelf]').forEach(b=>b.onclick=()=>showNow(null));
 const g=$('#nowgeo');if(g)g.onclick=()=>{const er=$('#nowgerr');if(!navigator.geolocation){er.textContent='הדפדפן לא תומך באיתור מיקום. בחרו יעד מהרשימה.';return;}
  g.disabled=true;er.textContent='מאתרים...';navigator.geolocation.getCurrentPosition(p=>{const me={ll:[p.coords.longitude,p.coords.latitude]};const n=D.map(d=>[d,km(me,d)]).sort((a,b)=>a[1]-b[1])[0];
   if(n[1]>120){er.textContent=`היעד הקרוב אליכם הוא ${n[0].he}, כ-${Math.round(n[1])} ק"מ מכם.`;g.disabled=false;return;}try{localStorage.setItem(HEREK,JSON.stringify(n[0].id))}catch(e){}showNow(n[0].id);},
   ()=>{g.disabled=false;er.textContent='לא הצלחנו לאתר את המיקום. בחרו יעד מהרשימה.';},{timeout:9000,maximumAge:6e5});};}
function bindNow(el,d){el.querySelectorAll('[data-goshelf]').forEach(b=>b.onclick=()=>showNow(null));
 el.querySelectorAll('.gotabs [data-np]').forEach((b,i,all)=>{b.onclick=()=>nowPane(d,b.dataset.np);b.onkeydown=e=>{const dir=e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0;if(!dir)return;const n=all[(i+dir+all.length)%all.length];n.focus();n.click();};});
 el.querySelectorAll('[data-here]').forEach(b=>b.onclick=()=>{try{localStorage.setItem(HEREK,JSON.stringify(b.dataset.here==='1'?d.id:null))}catch(e){}showNow(d.id);});
 const sv=$('#gosv');if(sv)sv.onclick=()=>{nowPane(d,'ov');const t=document.querySelector('.gosaved');if(t)t.scrollIntoView({block:'start',behavior:'smooth'});};}
document.addEventListener('click',e=>{const b=e.target.closest('.mode [data-mode]');if(!b)return;(GOIMP=0,setMode(b.dataset.mode));});
/* ---------- הארנק המשותף: מי שילם מה, בכל מטבע, ומי מעביר למי בסוף ---------- */
const WK='vp_wallet';const WCUR={ILS:['₪','שקל'],USD:['$','דולר'],EUR:['€','יורו'],VND:['₫','דונג']};
const WCAT={food:['אוכל','food'],sleep:['לינה','house'],ride:['תחבורה','bus'],fun:['אטרקציות','star'],shop:['קניות','gem'],other:['אחר','spark']};
let WAL=ld(WK,null,v=>isObj(v)&&Array.isArray(v.p)&&Array.isArray(v.x));
const wSave=()=>{try{localStorage.setItem(WK,JSON.stringify(WAL))}catch(e){}};
const wId=()=>Math.random().toString(36).slice(2,9);
const WDEF=['אני','שותף/ה','חבר/ה 3','חבר/ה 4','חבר/ה 5','חבר/ה 6'];
// שמות הנוסעים מהשאלון נכנסים לארנק (מבוגרים בלבד). אפשר לשנות, להוסיף ולהסיר בארנק עצמו
const wTravNames=()=>((prof&&prof.trav)||[]).filter(t=>t.k==='ad').map(t=>(t.n||'').trim().slice(0,16));
function wInit(){if(WAL)return;const p=party();const n=Math.max(1,Math.min(6,p.ad));const TN=wTravNames();WAL={base:'ILS',cur:'VND',p:Array.from({length:n},(_,i)=>({id:wId(),n:TN[i]||(n===1?'אני':WDEF[i])})),x:[]};wSave();}
// אם הארנק עוד עם שמות ברירת מחדל, מעדכנים לפי השמות שהוזנו (בלי לגעת בשמות שהמשתמש שינה בארנק)
function wSyncNames(){if(!WAL)return;const TN=wTravNames();if(!TN.some(Boolean))return;let ch=0;WAL.p.forEach((p,i)=>{if(TN[i]&&(WDEF.includes(p.n)||p.n==='אני')){p.n=TN[i];ch=1;}});if(ch)wSave();}
const wRate=c=>FX.r[c]||({ILS:3.6,EUR:.92,VND:26300,USD:1})[c];
const wTo=(usd,c)=>usd*wRate(c);
const wFmt=(v,c)=>{const a=Math.abs(v);const d=c==='VND'?0:a<100?2:0;return (v<0?'-':'')+WCUR[c][0]+a.toLocaleString('he-IL',{maximumFractionDigits:d,minimumFractionDigits:c==='VND'||a>=100?0:a%1?2:0});};
const wName=id=>(WAL.p.find(p=>p.id===id)||{n:'?'}).n;
function wBal(){const B={};WAL.p.forEach(p=>B[p.id]=0);WAL.x.forEach(x=>{const sp=(x.s&&x.s.length?x.s:WAL.p.map(p=>p.id)).filter(id=>id in B);if(!sp.length)return;if(x.py in B)B[x.py]+=x.u;sp.forEach(id=>B[id]-=x.u/sp.length);});return B;}
function wSettle(B){const P=Object.entries(B).map(([id,v])=>({id,v})).filter(o=>Math.abs(o.v)>.005);const cr=P.filter(o=>o.v>0).sort((a,b)=>b.v-a.v),db=P.filter(o=>o.v<0).sort((a,b)=>a.v-b.v);const T=[];let i=0,j=0;
 while(i<cr.length&&j<db.length){const m=Math.min(cr[i].v,-db[j].v);if(m>.01)T.push({f:db[j].id,t:cr[i].id,u:m});cr[i].v-=m;db[j].v+=m;if(cr[i].v<.01)i++;if(db[j].v>-.01)j++;}return T;}
let wEdit=null;
function showWallet(){wInit();fxLoad().then(()=>{if(curView==='wallet')wRender();});const el=openPanel();setView('wallet');curDest=null;markTab('trip');clearRoute();setHash('#/wallet');wRender();$('#panel').scrollTop=0;}
function wRender(){const el=$('#pdest');if(!el||curView!=='wallet')return;const b=WAL.base;const tot=WAL.x.reduce((a,x)=>a+x.u,0);const B=wBal();const T=wSettle(B);const multi=WAL.p.length>1;
 const byC={};WAL.x.forEach(x=>byC[x.c||'other']=(byC[x.c||'other']||0)+x.u);const bud=R.stops.length?budget():null;const pp=multi?tot/WAL.p.length:tot;
 const ed=wEdit?WAL.x.find(x=>x.id===wEdit):null;const f=ed||{a:'',cur:WAL.cur,py:WAL.p[0].id,s:WAL.p.map(p=>p.id),c:'food',d:''};
 el.innerHTML=`<button type="button" class="linkbtn wback" data-step="6">→ הטיול שלי</button>
 <header class="whd"><p class="kick">${svg('coin')} הארנק המשותף</p><h2>${multi?'מי שילם מה':'ההוצאות שלי'}</h2><p class="sub">${multi?'כל אחד רושם מה שילם, ובסוף רואים בדיוק מי מעביר למי. בכל מטבע.':'רושמים הוצאות בכל מטבע ורואים כמה הוצאתם. אפשר להוסיף שותפים לטיול בכל רגע.'}</p></header>
 <section class="wsum"><div class="wtot"><small>הוצאנו עד עכשיו</small><b dir="ltr">${wFmt(wTo(tot,b),b)}</b>${multi?`<span>כ-<bdi>${wFmt(wTo(pp,b),b)}</bdi> לאדם</span>`:''}</div>
  <div class="wbase" role="radiogroup" aria-label="מטבע התצוגה">${Object.keys(WCUR).map(c=>`<button type="button" role="radio" aria-checked="${c===b}" data-wbase="${c}">${WCUR[c][0]}</button>`).join('')}</div>
  ${bud?`<div class="wbud"><div class="wbudb"><i style="width:${Math.min(100,Math.round(pp/bud.per*100))}%"></i></div><small>${Math.round(pp/bud.per*100)}% מהתקציב המשוער לאדם (<bdi>${wFmt(wTo(bud.per,b),b)}</bdi>)</small></div>`:''}
  ${tot?`<div class="wcats">${Object.entries(byC).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<span>${svg(WCAT[k][1])}${WCAT[k][0]} <b dir="ltr">${wFmt(wTo(v,b),b)}</b></span>`).join('')}</div>`:''}</section>
 <section class="wadd" id="wadd"><h3>${ed?'עריכת הוצאה':'הוצאה חדשה'}</h3>
  <div class="wamt"><input type="text" inputmode="decimal" id="wa" placeholder="0" value="${ed?String(ed.a):''}" aria-label="סכום" autocomplete="off"><div class="wcur" role="radiogroup" aria-label="מטבע">${Object.keys(WCUR).map(c=>`<button type="button" role="radio" aria-checked="${c===f.cur}" data-wcur="${c}">${WCUR[c][0]} ${WCUR[c][1]}</button>`).join('')}</div></div>
  <p class="wconv" id="wconv" aria-live="polite"></p>${f.cur==='VND'?`<div class="wk">${[50000,100000,200000,500000].map(v=>`<button type="button" data-wq="${v}">${v/1000} אלף</button>`).join('')}</div>`:''}
  <input type="text" id="wd" class="wdesc" placeholder="על מה? למשל: ארוחת ערב בהוי אן" value="${esc(f.d||'')}" aria-label="תיאור" maxlength="60">
  <div class="wrow"><span>קטגוריה</span><div class="wchips" role="radiogroup">${Object.entries(WCAT).map(([k,v])=>`<button type="button" role="radio" aria-checked="${k===f.c}" data-wcat="${k}">${svg(v[1])}${v[0]}</button>`).join('')}</div></div>
  ${multi?`<div class="wrow"><span>מי שילם</span><div class="wchips" role="radiogroup">${WAL.p.map(p=>`<button type="button" role="radio" aria-checked="${p.id===f.py}" data-wpy="${p.id}">${esc(p.n)}</button>`).join('')}</div></div>
  <div class="wrow"><span>מתחלקים</span><div class="wchips">${WAL.p.map(p=>`<button type="button" aria-pressed="${f.s.includes(p.id)}" data-wsp="${p.id}">${esc(p.n)}</button>`).join('')}</div></div>`:''}
  <p class="werr" id="werr" role="alert" hidden></p>
  <div class="wact">${ed?'<button type="button" class="ghost" id="wcancel">ביטול</button>':''}<button type="button" class="cta" id="wsave">${ed?'שמירה':'+ להוסיף'}</button></div></section>
 ${multi&&tot?`<section class="wset"><h3>מי מעביר למי</h3>${T.length?`<ul>${T.map(t=>`<li><b>${esc(wName(t.f))}</b><span class="warr">מעביר/ה ל</span><b>${esc(wName(t.t))}</b><em dir="ltr">${wFmt(wTo(t.u,b),b)}</em></li>`).join('')}</ul>`:'<p class="wok">✓ כולם מאוזנים</p>'}
  <div class="wbal">${WAL.p.map(p=>`<span><b>${esc(p.n)}</b><bdi class="${B[p.id]>=0?'pos':'neg'}">${B[p.id]>=0?'+':''}${wFmt(wTo(B[p.id],b),b)}</bdi></span>`).join('')}</div></section>`:''}
 <p class="wdisc">כלי עזר לחישוב בלבד: ההמרה לפי שערים משוערים, והחלוקה לפי מה שהוזן. לפני שמעבירים כסף, בדקו את הסכומים ביניכם. LinoTrip לא מעביר כספים ואינו צד להתחשבנות.</p>
 <section class="wlist"><h3>כל ההוצאות <small>${WAL.x.length}</small></h3>${WAL.x.length?`<ul>${[...WAL.x].reverse().map(x=>`<li><i>${svg(WCAT[x.c||'other'][1])}</i><div><b>${esc(x.d||WCAT[x.c||'other'][0])}</b><small>${multi?esc(wName(x.py))+' שילם/ה · ':''}${new Date(x.t).toLocaleDateString('he-IL',{day:'numeric',month:'short'})}${multi&&x.s&&x.s.length<WAL.p.length?' · '+x.s.map(wName).map(esc).join(', '):''}</small></div><span class="wamtx"><b dir="ltr">${wFmt(x.a,x.cur)}</b>${x.cur!==b?`<small dir="ltr">${wFmt(wTo(x.u,b),b)}</small>`:''}</span><button type="button" class="wed" data-wed="${x.id}" aria-label="עריכה">✎</button></li>`).join('')}</ul>`:'<p class="wempty">עוד אין הוצאות. הראשונה בדרך.</p>'}</section>
 <section class="wppl"><h3>המטיילים</h3><div class="wpl">${WAL.p.map(p=>`<span class="wp"><input type="text" value="${esc(p.n)}" data-wpn="${p.id}" aria-label="שם" maxlength="16">${WAL.p.length>1?`<button type="button" data-wpx="${p.id}" aria-label="להסיר את ${esc(p.n)}">${svg('x')}</button>`:''}</span>`).join('')}${WAL.p.length<8?'<button type="button" class="chip wpadd" id="wpadd">+ מטייל/ת</button>':''}</div></section>
 <section class="wshare"><h3>לשתף עם השותפים</h3><p>ההוצאות שמורות במכשיר שלכם. שולחים קישור, והשותפים מקבלים את כל ההוצאות. כשכל אחד רושם אצלו ושולח בחזרה, הכל מתאחד בלי כפילויות.</p>
  <div class="wsh"><button type="button" class="ghost" id="wlink">${svg('link')} שליחת קישור לארנק</button><button type="button" class="ghost" id="wtxt">${svg('chat')} סיכום לוואטסאפ</button><button type="button" class="ghost" id="wcsv">קובץ לאקסל</button></div>
  <small>השער: ${FX.live?'עדכני מ-'+new Date(FX.t).toLocaleDateString('he-IL',{day:'numeric',month:'numeric'}):'משוער'}. כל הוצאה נשמרת לפי השער ביום שנרשמה.</small></section>`;
 wBind(el,f);}
function wBind(el,f){const st={cur:f.cur,py:f.py,s:[...f.s],c:f.c};const a=$('#wa');
 const num=()=>{const v=parseFloat((a.value||'').replace(/[^\d.]/g,''));return isFinite(v)?v:0;};
 const conv=()=>{const v=num();const o=$('#wconv');if(!o)return;o.textContent=v?Object.keys(WCUR).filter(c=>c!==st.cur).map(c=>'≈ '+wFmt(v/wRate(st.cur)*wRate(c),c)).join('   '):'';};
 a.oninput=()=>{const raw=a.value.replace(/[^\d.]/g,'');if(!raw){a.value='';conv();return;}const [i,dd]=raw.split('.');a.value=(+i||0).toLocaleString('en-US')+(dd!==undefined?'.'+dd.slice(0,2):'');conv();};conv();
 const grp=(sel,key,multi)=>el.querySelectorAll(sel).forEach(b=>b.onclick=()=>{const v=b.dataset[key];if(multi){const i=st.s.indexOf(v);i>=0?st.s.splice(i,1):st.s.push(v);b.setAttribute('aria-pressed',i<0);}else{el.querySelectorAll(sel).forEach(x=>x.setAttribute('aria-checked',x===b));}
  if(key==='wcur'){st.cur=v;WAL.cur=v;wSave();const k=el.querySelector('.wk');if(k)k.hidden=v!=='VND';conv();}if(key==='wpy')st.py=v;if(key==='wcat')st.c=v;});
 grp('[data-wcur]','wcur');grp('[data-wpy]','wpy');grp('[data-wcat]','wcat');grp('[data-wsp]','wsp',1);
 el.querySelectorAll('[data-wq]').forEach(b=>b.onclick=()=>{a.value=(+b.dataset.wq).toLocaleString('en-US');conv();});
 el.querySelectorAll('[data-wbase]').forEach(b=>b.onclick=()=>{WAL.base=b.dataset.wbase;wSave();wRender();});
 $('#wsave').onclick=()=>{const v=num();const er=$('#werr');if(!v){er.textContent='מקלידים סכום, למשל 120000';er.hidden=false;a.focus();return;}if(WAL.p.length>1&&!st.s.length){er.textContent='בוחרים לפחות מטייל אחד שמתחלק בהוצאה';er.hidden=false;return;}
  const it={a:v,cur:st.cur,u:v/wRate(st.cur),py:st.py,s:WAL.p.length>1&&st.s.length<WAL.p.length?[...st.s]:[],c:st.c,d:$('#wd').value.trim().slice(0,60)};
  if(wEdit){const x=WAL.x.find(x=>x.id===wEdit);if(x){const keepRate=x.cur===it.cur&&x.a?x.u/x.a:null;Object.assign(x,it);if(keepRate)x.u=it.a*keepRate;x.m=Date.now();}wEdit=null;toastMsg('ההוצאה עודכנה');}
  else{WAL.x.push({id:wId(),t:Date.now(),...it});toastMsg('נרשם: '+wFmt(v,st.cur));}wSave();wRender();const w=$('#wadd');if(w)w.scrollIntoView({block:'start'});};
 const cn=$('#wcancel');if(cn)cn.onclick=()=>{wEdit=null;wRender();};
 el.querySelectorAll('[data-wed]').forEach(b=>b.onclick=()=>{wEdit=b.dataset.wed;wRender();$('#wadd').scrollIntoView({block:'start',behavior:'smooth'});const del=document.createElement('button');del.type='button';del.className='linkbtn wdel';del.textContent='למחוק את ההוצאה';del.onclick=()=>{if(del.dataset.sure){WAL.x=WAL.x.filter(x=>x.id!==wEdit);wEdit=null;wSave();wRender();toastMsg('ההוצאה נמחקה');}else{del.dataset.sure=1;del.textContent='בטוח? לחיצה נוספת מוחקת';}};$('#wadd').appendChild(del);});
 el.querySelectorAll('[data-wpn]').forEach(i=>i.onchange=()=>{const p=WAL.p.find(p=>p.id===i.dataset.wpn);if(p){p.n=i.value.trim().slice(0,16)||p.n;wSave();wRender();}});
 el.querySelectorAll('[data-wpx]').forEach(b=>b.onclick=()=>{const id=b.dataset.wpx;if(WAL.x.some(x=>x.py===id||(x.s||[]).includes(id))){toastMsg('יש הוצאות על השם הזה. קודם עורכים או מוחקים אותן');return;}WAL.p=WAL.p.filter(p=>p.id!==id);wSave();wRender();});
 const ad=$('#wpadd');if(ad)ad.onclick=()=>{WAL.p.push({id:wId(),n:'מטייל/ת '+(WAL.p.length+1)});wSave();wRender();const ins=el.querySelectorAll('[data-wpn]');const l=ins[ins.length-1];if(l){l.focus();l.select();}};
 $('#wlink').onclick=()=>{const u=location.origin+location.pathname+'#w='+btoa(unescape(encodeURIComponent(JSON.stringify(WAL))));const t='הארנק המשותף שלנו לטיול בווייטנאם: '+u;
  if(navigator.share)navigator.share({title:'הארנק המשותף',text:t}).catch(()=>{});else navigator.clipboard.writeText(u).then(()=>toastMsg('הקישור הועתק'),()=>toastMsg('לא הצלחנו להעתיק'));};
 $('#wtxt').onclick=()=>{const b=WAL.base;const B=wBal();const T=wSettle(B);const tot=WAL.x.reduce((a,x)=>a+x.u,0);
  const t=`💰 הארנק המשותף - וייטנאם\nסה"כ: ${wFmt(wTo(tot,b),b)}\n`+(WAL.p.length>1?`\nמי מעביר למי:\n${T.length?T.map(x=>`• ${wName(x.f)} ← ${wName(x.t)}: ${wFmt(wTo(x.u,b),b)}`).join('\n'):'כולם מאוזנים ✓'}\n`:'')+`\nנוצר ב-LinoTrip`;
  if(navigator.share)navigator.share({text:t}).catch(()=>{});else navigator.clipboard.writeText(t).then(()=>toastMsg('הסיכום הועתק'),()=>{});};
 $('#wcsv').onclick=()=>{const rows=[['תאריך','תיאור','קטגוריה','סכום','מטבע','בדולרים','שילם','מתחלקים']].concat(WAL.x.map(x=>[new Date(x.t).toLocaleDateString('he-IL'),x.d||'',WCAT[x.c||'other'][0],x.a,x.cur,x.u.toFixed(2),wName(x.py),(x.s&&x.s.length?x.s:WAL.p.map(p=>p.id)).map(wName).join(' + ')]));
  const csv='﻿'+rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));l.download='wallet-vietnam.csv';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),2e3);};}
// קישור ארנק שהתקבל: מאחדים בלי כפילויות
function wImport(h){try{const o=JSON.parse(decodeURIComponent(escape(atob(h))));if(!isObj(o)||!Array.isArray(o.p)||!Array.isArray(o.x))return false;wInit();
 const ok=x=>isObj(x)&&typeof x.id==='string'&&isFinite(+x.a)&&isFinite(+x.u)&&WCUR[x.cur];let add=0;const fresh=!WAL.x.length&&WAL.p.every(p=>/^(אני|שותף\/ה|חבר\/ה \d)$/.test(p.n));if(fresh&&o.p.length)WAL.p=[];
 o.p.filter(p=>isObj(p)&&typeof p.id==='string').forEach(p=>{if(!WAL.p.some(q=>q.id===p.id)){WAL.p.push({id:p.id,n:String(p.n||'מטייל/ת').slice(0,16)});}});
 o.x.filter(ok).forEach(x=>{const e=WAL.x.find(y=>y.id===x.id);const c={id:x.id,t:+x.t||Date.now(),a:+x.a,cur:x.cur,u:+x.u,py:String(x.py),s:Array.isArray(x.s)?x.s.map(String):[],c:WCAT[x.c]?x.c:'other',d:String(x.d||'').slice(0,60),m:+x.m||0};
  if(!e){WAL.x.push(c);add++;}else if((c.m||0)>(e.m||0))Object.assign(e,c);});WAL.x.sort((a,b)=>a.t-b.t);wSave();toastMsg(add?`נוספו ${add} הוצאות לארנק`:'הארנק כבר מעודכן');return true;}catch(e){return false;}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wallet]');if(!b)return;e.preventDefault();if(!$('#quiz').hidden)closeQuiz();showWallet();});
function walletCard(){const n=WAL?WAL.x.length:0;const tot=WAL?WAL.x.reduce((a,x)=>a+x.u,0):0;return `<button type="button" class="wcard" data-wallet><i>${svg('coin')}</i><span><b>הארנק המשותף</b><small>${n?`${n} הוצאות · ${wFmt(wTo(tot,WAL.base),WAL.base)}`:'מי שילם מה, בשקל, יורו, דולר ודונג, ומי מעביר למי בסוף'}</small></span><em>←</em></button>`;}
/* ---------- מחיקת הנתונים: עם הסבר ואישור ---------- */
function clearDataModal(){let m=document.getElementById('clrm');if(!m){m=document.createElement('div');m.id='clrm';m.className='clrm';m.setAttribute('role','alertdialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','clrt');m.setAttribute('aria-describedby','clrd');document.body.appendChild(m);}
 const n=Object.keys(localStorage).filter(k=>k.indexOf('vp_')===0).length;const hasR=R.stops.length>0;const ret=document.activeElement;
 m.innerHTML=`<div class="clrb"><div class="clri" aria-hidden="true">${svg('x')}</div><h2 id="clrt">למחוק את כל הנתונים שלכם?</h2>
 <div id="clrd"><p>זה ימחק מהמכשיר הזה את כל מה שבניתם באתר:</p><ul><li>התשובות לשאלון: מי נוסע, מה אוהבים, תקציב, כשרות</li><li>המסלול, הלילות בכל יעד ותאריכי הטיסה</li><li>האטרקציות, המסעדות והמלונות שסימנתם</li><li>רשימת ההכנות לנסיעה וההגדרות</li></ul>
 <p class="clrw"><b>אי אפשר לבטל את זה.</b> הנתונים שמורים רק אצלכם במכשיר, אז אין לנו עותק לשחזר מהם.</p></div>
 ${hasR?`<button type="button" class="ghost" id="clrsave">${svg('link')} קודם להעתיק קישור למסלול, כדי שאפשר יהיה לחזור אליו</button>`:''}
 <div class="clra"><button type="button" class="ghost" id="clrno">ביטול</button><button type="button" class="danger" id="clryes">כן, למחוק הכל</button></div></div>`;
 m.hidden=false;document.body.classList.add('lb-open');const close=()=>{m.hidden=true;document.body.classList.remove('lb-open');if(ret&&ret.focus)ret.focus();};
 $('#clrno').onclick=close;m.onclick=e=>{if(e.target===m)close();};m.onkeydown=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const F=[...m.querySelectorAll('button')];const a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}};
 const sv=$('#clrsave');if(sv)sv.onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl());sv.textContent='✓ הקישור הועתק. שמרו אותו במקום בטוח';}catch(e){prompt('העתיקו את הקישור:',shareUrl());}};
 $('#clryes').onclick=()=>{try{Object.keys(localStorage).filter(k=>k.indexOf('vp_')===0).forEach(k=>localStorage.removeItem(k));sessionStorage.clear();}catch(e){}
  m.querySelector('.clrb').innerHTML=`<div class="clri ok" aria-hidden="true">✓</div><h2 id="clrt">הנתונים נמחקו</h2><p>האתר נטען מחדש, נקי לגמרי.</p>`;say('הנתונים נמחקו');setTimeout(()=>{location.hash='';location.reload();},1300);};
 setTimeout(()=>$('#clrno').focus(),30);}
document.addEventListener('click',e=>{if(e.target.closest('[data-clear]')){e.preventDefault();clearDataModal();}});
/* ---------- ניווט: כתובת לכל מסך, וכפתור "חזור" של הדפדפן עובד ---------- */
let navLock=false;
let TABNAV=false;
function setHash(h,replace){if(navLock)return;if(TABNAV)replace=true;if(location.hash===h||(h==='#/'&&!location.hash))return;try{history[replace?'replaceState':'pushState'](null,'',h);}catch(e){}}
function applyHash(){const h=location.hash;if(/^#[rwsv]=/.test(h))return;navLock=true;
 try{const m=h.match(/^#\/(\w+)?(?:\/(\w+))?(?:\/(\d+))?/)||[];const v=m[1]||'',id=m[2],i=m[3];
  const pd=document.getElementById('poid');const poiShut=()=>{if(pd&&!pd.hidden&&pd._close)pd._close(true);};
  const tab=x=>{const t=document.querySelector(`.tab[data-view=${x}]`);if(t&&!t.classList.contains('on'))t.click();else if(t&&x!=='map')t.click();};
  if(v==='plan'||v==='route'||v==='trip'){poiShut();showPlan(v==='route'?2:v==='trip'?6:+id||0);}
  else if(v==='tips'){poiShut();tab(v);}
  else if(v==='wallet'){poiShut();showWallet();}
  else if(v==='now'){poiShut();showNow(id==='new'?'new':id&&byId(id)?id:null);}
  else if(v==='d'&&byId(id)){const d=byId(id);document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.view==='map'));
   if(!curDest||curDest.id!==id)showDest(d);
   if(i!=null){if(typeof openPoi==='function'&&map)setTimeout(()=>openPoi(d,+i),curDest&&curDest.id===id?0:500);else showPoiPanel(id,+i);}else poiShut();}
  else{poiShut();if(curDest&&$('#pback'))$('#pback').click();else{const t=document.querySelector('.tab[data-view=map]');if(!t.classList.contains('on'))t.click();}}
 }finally{setTimeout(()=>{navLock=false;},0);}}
/* שכבות על המסך (מפה מלאה, ספר הטיול): כפתור "חזור" של הדפדפן סוגר אותן ולא עוזב את המסך */
const OVS=[];let ovSkip=0;
function ovPush(close){OVS.push(close);try{history.pushState({ov:OVS.length},'',location.href);}catch(e){}}
function ovDone(){if(!OVS.length)return;OVS.pop();if(history.state&&history.state.ov){ovSkip++;history.back();}}
addEventListener('popstate',()=>{if(ovSkip){ovSkip--;return;}if(OVS.length){const c=OVS.pop();c();return;}applyHash();});
/* כל חלון שנפתח נרשם בהיסטוריה: כפתור "חזור" (וגם החלקה אחורה באייפון) סוגר את החלון ולא עוזב את המסך.
   בסטודיו "חזור" חוזר שלב אחד, ובשלב הראשון סוגר את הסטודיו - אף פעם לא יוצא מהאתר */
{const clk=(e,q)=>{const x=e.querySelector(q);if(x){x.click();return true;}return false;};
 const DW=[
  {s:'#quiz',on:e=>!e.hidden,close:e=>{if(TOUR){vizTourStop();return;}const i=SQ.indexOf(sk);if(i>0&&sk!=='done'&&!$('#quiz').classList.contains('building')){$('#qback').click();}else{$('#qskip').click();}}},
  {s:'#lb',on:e=>!e.hidden,close:e=>{if(!clk(e,'.lbx')){e.hidden=true;document.body.classList.remove('lb-open');}}},
  {s:'#am',on:e=>!e.hidden,close:e=>{if(!clk(e,'.amx')){e.hidden=true;document.body.classList.remove('lb-open');}}},
  {s:'.qsm',on:e=>!!e.isConnected,close:e=>{if(!clk(e,'[data-q=x]')&&!clk(e,'.qsx')&&!clk(e,'[aria-label="סגירה"]'))e.remove();}},
  {s:'#poid',on:e=>!e.hidden,close:e=>{if(e._close)e._close(true);else e.hidden=true;}},
  {s:'#sbox',on:e=>!e.hidden&&getComputedStyle(e).display!=='none',close:e=>{if(!clk(e,'.sx,[aria-label="סגירה"]'))e.hidden=true;}}];
 const ST=new Map();
 const tick=()=>{DW.forEach(d=>{const e=document.querySelector(d.s);const on=!!e&&d.on(e);const f=ST.get(d.s);
  if(on&&!f){const g=()=>{ST.delete(d.s);const e2=document.querySelector(d.s);if(e2&&d.on(e2))d.close(e2);};ST.set(d.s,g);ovPush(g);}
  else if(!on&&f){ST.delete(d.s);if(OVS[OVS.length-1]===f)ovDone();else{const i=OVS.indexOf(f);if(i>=0)OVS.splice(i,1);}}});};
 setInterval(tick,200);}

/* ---------- ניווט ---------- */
const VN_BB=[[102.3,8.5],[109.6,23.4]];
function homePad(){const m=document.getElementById('map');if(!m)return 20;const r=m.getBoundingClientRect();const f=document.getElementById('filters'),lg=document.querySelector('.legend'),wx=document.getElementById('wxBtn');
 const top=f&&f.offsetParent?Math.max(20,f.getBoundingClientRect().bottom-r.top+10):20;
 const bot=Math.max(20,r.bottom-Math.min(lg&&lg.offsetParent?lg.getBoundingClientRect().top:r.bottom,wx&&wx.offsetParent?wx.getBoundingClientRect().top:r.bottom)+10);
 return {top:Math.min(top,r.height*.35),bottom:Math.min(bot,r.height*.35),left:20,right:20};}
function homeCam(){if(!map||typeof map.cameraForBounds!=='function')return {center:[106.1,16.1],zoom:startZoom()};try{const c=map.cameraForBounds(VN_BB,{padding:homePad(),bearing:-6});return c?{center:c.center,zoom:Math.max(3.8,c.zoom-.18)}:{center:[106.1,16.1],zoom:startZoom()};}catch(e){return {center:[106.1,16.1],zoom:startZoom()};}}
function homeView(){if(map){const c=homeCam();map.flyTo({...c,pitch:36,bearing:-6,duration:1200,essential:true});}}
document.querySelectorAll('.tab').forEach(t=>t.onclick=e=>{TABNAV=true;setTimeout(()=>TABNAV=false,0);if(e&&e.isTrusted){RET=null;document.querySelectorAll('.retbar,.dbret').forEach(x=>x.remove());}clearPois();const pd=document.getElementById('poid');if(pd&&!pd.hidden&&pd._close)pd._close();
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));const v=t.dataset.view;
 if(v!=='now'&&GOIMP&&MODE==='go'&&R.stops.length){setMode('plan',false);}if(v!=='now')GOIMP=0;
 if(v==='map'||v==='tips')setHash(v==='map'?'#/':'#/tips');
 if(v==='tips'||v==='trip')homeView();
 if(v==='plan'){if(MODE==='go')setMode('plan',false);showPlan(0);}
 else if(v==='tips'){clearRoute();curDest=null;setView('tips');showTips();}
 else if(v==='trip'){showTrip();}
 else if(v==='now'){showNow();}
 else{setView('map');if(R.stops.length)drawRoute(true);else clearRoute();$('#panel').classList.remove('sheet');document.body.classList.remove('sheet-open');$('#pdest').hidden=true;$('#pintro').hidden=false;}
});
$('#recBtn').onclick=()=>showPlan(nextStep());

/* ---------- חיפוש ---------- */
let SIDX=null;
function sIndex(){if(SIDX)return SIDX;SIDX=[];
 for(const d of D){SIDX.push({t:d.he,e:d.en,s:d.en+' '+d.region,k:'יעד',d});
  ATT(d).forEach(x=>SIDX.push({t:x.n,s:d.he+' '+(x.q||''),k:'אטרקציה · '+d.he,d,i:x.i}));
  const F=(window.VP_FOOD||{})[d.id]||{};['loc','star','green','bib','fam'].forEach(g=>(F[g]||[]).forEach(r=>SIDX.push({t:r[0],s:r[1]+' '+d.he,k:'אוכל · '+d.he,d,sec:'.eat'})));
  ((window.VP_SPA||{})[d.id]||[]).forEach(r=>SIDX.push({t:r[0],s:'ספא עיסוי '+d.he,k:'עיסוי · '+d.he,d,sec:'.shop'}));}
 (window.VP_DISHES||[]).forEach(x=>{const d=byId(x.reg[0]);if(d)SIDX.push({t:x.n,e:x.vi,s:x.vi+' מנה אוכל '+x.reg.map(r=>(byId(r)||{}).he||'').join(' '),k:'מנה · '+x.reg.map(r=>(byId(r)||{}).he).filter(Boolean).join(', '),d,sec:'.dishes'});});
 [['מחשבון מטבע: דונג, דולר, שקל','fx'],['שיחון והקראה בווייטנאמית','phrases'],['טיפ תשר','tipping'],['כסף','money'],['עוקצים','scams'],['ויזה','visa'],['טיסות','fly'],['אופנוע קטנוע','moto'],['בריאות חיסונים','health'],['מילים שימושיות','phrases'],['חגים','events'],['הישראלי היפה נימוסים','nice'],['צ\'ק ליסט','check'],['ציוד לארוז','pack'],['נחיתה שדה תעופה','arrival'],['אפליקציות','apps'],['eSIM סים וגלישה','apps'],['Grab מוניות והסעות','apps'],['ביטוח נסיעות','check'],['תחבורה בתוך וייטנאם אוטובוס רכבת','move']].forEach(([t,id])=>SIDX.push({t,s:'טיפים',k:'טיפים',tip:id}));
 return SIDX;}
const nrm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/["'׳״`\-]/g,'').replace(/\s+/g,' ').trim();
const nsp=s=>nrm(s).replace(/ /g,'');
function sRun(q){const r=$('#sres');q=nrm(q);if(!q){r.innerHTML='<div class="lnone">'+LINO('searching')+'<p>מה מחפשים? יעד, אטרקציה, מנה או טיפ.</p></div>';return;}const qs=q.replace(/ /g,'');
 const sc=x=>{const t=nrm(x.t),ts=t.replace(/ /g,''),s=nsp(x.s);const e=x.e?nsp(x.e):'';const v=t.startsWith(q)||ts.startsWith(qs)||(e&&e.startsWith(qs))?3:t.includes(q)||ts.includes(qs)||(e&&e.includes(qs))?2:(' '+nrm(x.s)).includes(' '+q)?1:0;return v?v+(x.k==='יעד'?.5:0):0;};
 const all=sIndex().map(x=>({x,sc:sc(x)})).filter(o=>o.sc).sort((a,b)=>b.sc-a.sc);const L=all.slice(0,24);
 r.innerHTML=L.length?L.map((o,i)=>`<button data-si="${SIDX.indexOf(o.x)}"><b>${esc(o.x.t)}</b><small>${esc(o.x.k)}</small></button>`).join('')+(all.length>24?`<p class="smore">ועוד ${all.length-24} תוצאות. נסו לחדד את החיפוש.</p>`:''):'<div class="lnone">'+LINO('shrug')+'<p>לא מצאנו. נסו מילה אחרת, או חפשו באנגלית.</p></div>';{const sc=$('#scount');if(sc)sc.textContent=all.length?`נמצאו ${all.length} תוצאות`:'אין תוצאות';}
 r.querySelectorAll('[data-si]').forEach(b=>b.onclick=()=>{const x=SIDX[+b.dataset.si];$('#sbox').hidden=true;if(x.sec&&/eat|dishes/.test(x.sec)&&x.d&&typeof PEEK!=='undefined')PEEK.add(x.d.id);
  if(x.tip){document.querySelector('.tab[data-view=tips]').click();setTimeout(()=>{const t=document.getElementById('t-'+x.tip);if(t){t.open=true;t.scrollIntoView({behavior:'smooth'});}},80);return;}
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.view==='map'));showDest(x.d);
  setTimeout(()=>{if(x.i!=null){const li=document.querySelector(`#pdest .todo li[data-i="${x.i}"]`);if(li){li.click();li.scrollIntoView({behavior:'smooth',block:'center'});}}else if(x.sec){document.querySelector('#pdest '+x.sec)?.scrollIntoView({behavior:'smooth'});}},350);});}
{const hb=$('#hubBtn');if(hb)hb.onclick=()=>bookHub();}
$('#srchBtn').onclick=()=>{$('#sbox').hidden=false;$('#sq').value='';$('#sres').innerHTML='';setTimeout(()=>$('#sq').focus(),30);};
$('#sx').onclick=()=>$('#sbox').hidden=true;$('#sbox').onclick=e=>{if(e.target.id==='sbox')$('#sbox').hidden=true;};
$('#sq').oninput=e=>sRun(e.target.value);$('#sq').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();$('#sbox').hidden=true;$('#srchBtn').focus();return;}if(e.key==='Enter'){e.preventDefault();sRun(e.target.value);const f=$('#sres [data-si]');if(f)f.click();}};document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#sbox').hidden=true;});

document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.dataset.err){t.dataset.err=1;if(t.classList.contains('dimg')||t.closest('.dish')||t.closest('.tthumb')||t.classList.contains('mbig'))t.style.display='none';}},true);
renderFilters();initMap();applyProfile();tcount();if((AFF.bookingAid||AFF.s22)&&$('#affnote'))$('#affnote').hidden=false;
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{});});setInterval(()=>reg.update().catch(()=>{}),15*60*1000);}).catch(()=>{}));
 // גרסה חדשה עלתה בזמן שהאפליקציה פתוחה: מציעים לרענן, כדי שלא יישארו על קוד ישן
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||document.getElementById('vupd'))return;const b=document.createElement('button');b.id='vupd';b.type='button';b.textContent='יש גרסה חדשה · לרענן';b.onclick=()=>location.reload();document.body.appendChild(b);});}$('#wxBtn').onclick=wxMap;
if(/^#w=/.test(location.hash)){const ok=wImport(location.hash.slice(3));try{history.replaceState(null,'','#/wallet')}catch(e){}if(ok)setTimeout(showWallet,300);}
else if(readHash()){markTab('plan');showRoute();}
else if(/^#\/./.test(location.hash))setTimeout(applyHash,300);
if(!prof&&(!location.hash||location.hash==='#'||location.hash==='#/')){const go=()=>{if(!prof&&$('#quiz').hidden&&MODE!=='go')openQuiz();};if(document.readyState==='complete')setTimeout(go,900);else addEventListener('load',()=>setTimeout(go,900));}

setMode(MODE,false);if(MODE==='go'&&(!location.hash||location.hash==='#'||location.hash==='#/'))setTimeout(()=>showNow(),300);

/* ---------- סנכרון "קוד טיול": אותו טיול בנייד ובמחשב, ואפשר לשתף עם מי שמטייל איתכם ---------- */
// כל מפתח נשמר עם זמן השינוי האחרון שלו. במיזוג, הגרסה החדשה יותר של כל מפתח מנצחת
const SYNC_URL='https://gm-sync.eliranashuri.workers.dev';
/* ---------- סטטיסטיקה אנונימית: על מה לוחצים ואילו מסכים נצפים. בלי שם, מייל, IP או מה שמקלידים (ראו מדיניות הפרטיות) ---------- */
{const Q=[];let sid='',off=false;
 try{off=location.hostname==='localhost'||location.hostname==='127.0.0.1';if(/[?&]notrack\b/.test(location.search))localStorage.setItem('lt_notrack','1');if(/[?&]track\b/.test(location.search))localStorage.removeItem('lt_notrack');off=off||!!localStorage.getItem('lt_notrack');}catch(e){}
 try{sid=sessionStorage.getItem('lt_sid')||'';if(!sid){sid=Math.random().toString(36).slice(2,12);sessionStorage.setItem('lt_sid',sid);}}catch(e){sid=Math.random().toString(36).slice(2,12);}
 const dev=matchMedia('(pointer:coarse)').matches?'m':'d';
 const route=()=>{const h=(location.hash||'#/').replace(/^#\/?/,'');const m=h.match(/^d\/(\w+)/);if(m){const d=byId(m[1]);return 'יעד: '+(d?d.he:m[1]);}
  const n={'':'מפה','plan':'שלבי התכנון','plan/1':'שלב 1','plan/2':'המסלול','plan/3':'שלב 3','plan/4':'טיסות','plan/5':'הכנות','plan/6':'הטיול שלי','tips':'מדריך','now':'בטיול'};const b=h.split('/').slice(0,2).join('/');return n[b]||n[h.split('/')[0]]||('#'+h.slice(0,30));};
 const M=(()=>{let m=null;try{m=JSON.parse(sessionStorage.getItem('lt_m')||'null')}catch(e){}if(m)return m;const r=document.referrer;let q=null;try{q=new URLSearchParams(location.search).get('utm_source')}catch(e){}let h='';try{h=r?new URL(r).hostname.replace(/^www\./,''):''}catch(e){}const same=!!h&&h===location.hostname.replace(/^www\./,'');const C=[[/gemini\.google/,'Gemini'],[/google\./,'גוגל'],[/bing\.com/,'בינג'],[/chatgpt\.com|openai\.com/,'ChatGPT'],[/perplexity/,'Perplexity'],[/claude\.ai/,'Claude'],[/copilot/,'Copilot'],[/facebook\.com|fb\.com|fb\.me/,'פייסבוק'],[/instagram/,'אינסטגרם'],[/whatsapp|wa\.me/,'וואטסאפ'],[/^t\.co$|twitter|x\.com/,'X'],[/duckduckgo/,'DuckDuckGo'],[/yahoo/,'Yahoo'],[/linotrip\.com|kohsher\.com/,'אתר אחות']];const s=q?('utm: '+q):(!h||same)?'ישיר':((C.find(c=>c[0].test(h))||[0,h])[1]);const ret=0;m={src:String(s).slice(0,24),land:String(location.pathname+(location.hash||'').slice(0,24)).slice(0,60),ret};try{sessionStorage.setItem('lt_m',JSON.stringify(m))}catch(e){}return m})();
 const flush=()=>{if(off||!Q.length)return;const b=JSON.stringify({sid,dev,m:M,e:Q.splice(0,60)});try{if(!(navigator.sendBeacon&&navigator.sendBeacon(SYNC_URL+'/e',new Blob([b],{type:'text/plain'}))))fetch(SYNC_URL+'/e',{method:'POST',body:b,keepalive:true,headers:{'content-type':'text/plain'}}).catch(()=>{});}catch(e){}};
 const push=(k,l,v)=>{if(off)return;Q.push({k,l:String(l||'').replace(/\s+/g,' ').trim().slice(0,80),v:v||'',p:route()});if(Q.length>=40)flush();};
 window.ltTrack=push;
 let lastV='';const view=()=>{const r=route();if(r!==lastV){lastV=r;push('view',r);}};
 addEventListener('hashchange',()=>setTimeout(view,50));setTimeout(view,1500);
 document.addEventListener('click',e=>{const el=e.target.closest('a,button,summary,[role=tab],[role=button],.opt,label,[data-hpick],[data-dopen]');if(!el||el.closest('#undot'))return;
  if(el.tagName==='LABEL'&&el.querySelector('input:not([type=checkbox]):not([type=radio])'))return;
  const txt=el.getAttribute('aria-label')||el.title||el.textContent||(el.querySelector('img')&&el.querySelector('img').alt)||el.id||el.className;
  if(el.tagName==='A'&&el.href&&!el.href.startsWith(location.origin)&&/^https?:/.test(el.href)){let v=el.href;try{const U=new URL(v);v=U.hostname==='tp.media'?(U.searchParams.get('u')||v):v;v=v.split('?')[0];}catch(x){}push('out',txt,v.slice(0,120));flush();return;}
  push('click',txt);},true);
 setInterval(flush,15000);addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});addEventListener('pagehide',flush);}
const SYNK=['vp_saved','vp_maybe','vp_no','vp_eat','vp_taste','vp_hsel','vp_conf','vp_hd','vp_steps','vp_route','vp_profile','vp_wallet','vp_go'];

const sySave=()=>{try{if(SY)localStorage.setItem('vp_sync',JSON.stringify(SY));else localStorage.removeItem('vp_sync');}catch(e){}};
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const fmtCode=c=>c?c.slice(0,3)+'-'+c.slice(3):'';
let syT=null,syBusy=false,syLast=0,syErr=false,SYAPPLY=false;
// מסמנים זמן שינוי לכל מפתח שהשתנה מאז הסנכרון האחרון
function syMark(){if(!SY)return;const now=Date.now();SY.h=SY.h||{};SYNK.forEach(k=>{const v=lsGet(k);const h=v==null?'':String(v.length)+':'+v.slice(0,40)+v.slice(-40);if(SY.h[k]!==h){SY.h[k]=h;SY.ts[k]=now;}});sySave();}
function sySnap(){const o={};SYNK.forEach(k=>{const v=lsGet(k);if(v!=null||SY.ts[k])o[k]={v,t:SY.ts[k]||0};});return o;}
// ממזגים מהשרת: מפתח שהשתנה שם אחרי השינוי כאן מחליף את המקומי
function syApply(R){let ch=0;Object.entries(R||{}).forEach(([k,x])=>{if(!SYNK.includes(k)||!x)return;if((x.t||0)>(SY.ts[k]||0)){SYAPPLY=true;try{if(x.v==null)localStorage.removeItem(k);else localStorage.setItem(k,x.v);}catch(e){}SYAPPLY=false;SY.ts[k]=x.t;const v=lsGet(k);SY.h[k]=v==null?'':String(v.length)+':'+v.slice(0,40)+v.slice(-40);ch++;}});sySave();return ch;}
const syReq=async(m,p,b)=>{const r=await fetch(SYNC_URL+p,{method:m,headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined,cache:'no-store'});let j={};try{j=await r.json()}catch(e){}return [r.status,j];};
function syReload(){toastMsg('הטיול עודכן ממכשיר אחר');setTimeout(()=>location.reload(),900);}
async function syncPush(now){if(!SY||SYAPPLY)return;syMark();clearTimeout(syT);if(!now){syT=setTimeout(()=>syncPush(true),1500);return;}
 if(syBusy){syT=setTimeout(()=>syncPush(true),1200);return;}syBusy=true;
 try{for(let k=0;k<3;k++){const [s,j]=await syReq('PUT','/t/'+SY.code,{data:sySnap(),base:SY.ver});
   if(s===200){SY.ver=j.ver;syLast=Date.now();syErr=false;sySave();break;}
   if(s===409){SY.ver=j.ver;const ch=syApply(j.data);sySave();if(ch){syReload();break;}continue;}
   if(s===404){SY=null;sySave();toastMsg('קוד הטיול לא נמצא. הסנכרון במכשיר הזה הופסק.');break;}
   syErr=true;break;}}catch(e){syErr=true;}finally{syBusy=false;syUi();}}
async function syncPull(){if(!SY||syBusy||document.hidden)return;syMark();syBusy=true;
 try{const [s,j]=await syReq('GET','/t/'+SY.code);if(s===200){syErr=false;syLast=Date.now();if(j.ver!==SY.ver){SY.ver=j.ver;const ch=syApply(j.data);sySave();if(ch){syReload();return;}}}else if(s===404){SY=null;sySave();}else syErr=true;}
 catch(e){syErr=true;}finally{syBusy=false;syUi();}}
// כל כתיבה של בחירה בטיול מפעילה סנכרון (עם השהיה קצרה, כדי לאחד כמה לחיצות)
(function(){try{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){o.call(this,k,v);if(this===localStorage&&SYNK.includes(k)&&!SYAPPLY)syncPush();};
 const r=Storage.prototype.removeItem;Storage.prototype.removeItem=function(k){r.call(this,k);if(this===localStorage&&SYNK.includes(k)&&!SYAPPLY)syncPush();};}catch(e){}})();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPull();});addEventListener('focus',syncPull);setInterval(syncPull,45000);
async function syCreate(){const now=Date.now();SY={code:'',ver:0,ts:{},h:{}};syMark();SYNK.forEach(k=>{if(lsGet(k)!=null)SY.ts[k]=now;});
 const [s,j]=await syReq('POST','/t',{data:sySnap()});if(s!==200||!j.code){SY=null;sySave();throw new Error('create');}SY.code=j.code;SY.ver=j.ver;syLast=Date.now();sySave();}
async function syJoin(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==6)throw new Error('len');
 const [s,j]=await syReq('GET','/t/'+code);if(s===404)throw new Error('notfound');if(s!==200)throw new Error('net');
 // מצטרפים: הטיול מהשרת קובע. מה שנבחר כאן ולא קיים שם נשמר ונשלח לשם
 SY={code,ver:j.ver,ts:{},h:{}};const mine={};SYNK.forEach(k=>{const v=lsGet(k);if(v!=null&&!(j.data||{})[k])mine[k]=v;});
 SYNK.forEach(k=>{if((j.data||{})[k])SY.ts[k]=0;});const ch=syApply(j.data);Object.keys(mine).forEach(k=>{SY.ts[k]=Date.now();});SY.h={};syMark();sySave();
 await syncPush(true);return ch;}
const syAgo=()=>{if(!syLast)return '';const m=Math.round((Date.now()-syLast)/6e4);return m<1?'עכשיו':m===1?'לפני דקה':m<60?`לפני ${m} דקות`:'לפני יותר משעה';};
function syUi(){const b=document.querySelectorAll('[data-sync]');b.forEach(x=>{x.classList.toggle('on',!!SY);x.classList.toggle('err',!!(SY&&syErr));const s=x.querySelector('small');if(s)s.textContent=SY?(syErr?'אין חיבור, ננסה שוב':'מסונכרן'):'נייד ומחשב';});
 const m=document.getElementById('sym');if(m){const st=m.querySelector('.systat');if(st)st.textContent=SY?(syErr?'אין חיבור כרגע. השינויים נשמרים כאן ויישלחו כשיחזור החיבור.':`✓ מסונכרן${syLast?' · עודכן '+syAgo():''}`):'';}}
const syLink=()=>location.origin+location.pathname+'#s='+SY.code;
async function syQr(el){try{await ldJs('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js');const q=window.qrcode(0,'M');q.addData(syLink());q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true});const s=el.querySelector('svg');if(s){s.setAttribute('role','img');s.setAttribute('aria-label','ברקוד לפתיחת הטיול בנייד');}}catch(e){el.innerHTML='';}}
function syncModal(join){const back=document.activeElement;const M=document.createElement('div');M.className='qsm sym';M.id='sym';M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label','להמשיך במכשיר אחר');document.body.appendChild(M);document.body.classList.add('qs-open');
 const close=()=>{M.remove();document.body.classList.remove('qs-open');removeEventListener('keydown',kd);if(back&&back.isConnected)back.focus();};
 const kd=e=>{if(e.key==='Escape')close();};addEventListener('keydown',kd);
 const draw=(msg)=>{
  M.innerHTML=`<div class="syc"><button type="button" class="qsx" data-y="x" aria-label="סגירה">✕</button><h2>להמשיך במכשיר אחר</h2>
  ${SY?`<p class="syl">קוד הטיול שלכם:</p><div class="sycode" dir="ltr">${fmtCode(SY.code)}</div><p class="systat" aria-live="polite"></p>
   <div class="syqr" aria-hidden="false"></div>
   <ol class="syst"><li><b>במכשיר השני</b> פותחים את LinoTrip ← "הטיול שלי" ← "להמשיך במכשיר אחר".</li><li>מקלידים את הקוד, <b>או</b> סורקים את הברקוד בטלפון, <b>או</b> פותחים את הקישור ששלחתם לעצמכם.</li></ol>
   <div class="syact"><button type="button" class="cta" data-y="share">שליחת קישור לעצמי</button><button type="button" class="ghost" data-y="copy">העתקת הקוד</button></div>
   <p class="synote">מי שיש לו את הקוד יכול לראות ולשנות את הטיול, וזה מאפשר גם לתכנן יחד. שתפו רק עם מי שמטייל איתכם. לא נשמרים שם, מייל או טלפון.</p>
   <button type="button" class="linkbtn" data-y="stop">הפסקת הסנכרון במכשיר הזה</button> <button type="button" class="linkbtn" data-y="wipe">מחיקת הטיול מהשרת</button>`
  :`<p class="syl">הטיול נשמר בענן ומתעדכן לבד בנייד ובמחשב, בשני הכיוונים. בלי הרשמה ובלי סיסמה.</p>
   <button type="button" class="cta wide" data-y="new">יצירת קוד טיול</button>
   <div class="syor"><span>או</span></div>
   <form class="syjoin" data-y="joinf"><label for="syin">יש לכם כבר קוד ממכשיר אחר?</label><div><input id="syin" dir="ltr" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="7" placeholder="ABC-123" value="${esc(join||'')}"><button type="submit" class="ghost">התחברות</button></div></form>
   <p class="synote">מי שיש לו את הקוד יכול לראות ולשנות את הטיול. לא נשמרים שם, מייל או טלפון, רק הבחירות שלכם.</p>`}
  ${msg?`<p class="symsg" role="alert">${esc(msg)}</p>`:''}</div>`;
  const on=(y,f)=>{const b=M.querySelector(`[data-y="${y}"]`);if(b)b.onclick=f;};
  on('x',close);
  on('new',async e=>{e.target.disabled=true;e.target.textContent='יוצרים קוד...';try{await syCreate();draw();}catch(x){draw('לא הצלחנו להתחבר לשרת. בדקו את החיבור ונסו שוב.');}});
  const f=M.querySelector('[data-y="joinf"]');if(f)f.onsubmit=async e=>{e.preventDefault();const v=f.querySelector('input').value;const b=f.querySelector('button');b.disabled=true;b.textContent='מתחברים...';
   try{const ch=await syJoin(v);draw();if(ch){toastMsg('הטיול נטען מהמכשיר השני');setTimeout(()=>location.reload(),1200);}}catch(x){draw(x.message==='notfound'?'לא מצאנו טיול עם הקוד הזה. בדקו שהוא הוקלד נכון.':x.message==='len'?'הקוד בנוי מ-6 תווים, למשל ABC-123.':'לא הצלחנו להתחבר לשרת. נסו שוב.');}};
  on('share',()=>{const u=syLink();if(navigator.share)navigator.share({title:'הטיול שלי ב-LinoTrip',text:'קוד הטיול: '+fmtCode(SY.code),url:u}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(u);toastMsg('הקישור הועתק. שלחו אותו לעצמכם בוואטסאפ או במייל.');}});
  on('copy',()=>{navigator.clipboard&&navigator.clipboard.writeText(fmtCode(SY.code));toastMsg('הקוד הועתק');});
  on('stop',()=>{SY=null;sySave();draw();syUi();toastMsg('הסנכרון הופסק במכשיר הזה. הטיול נשאר כאן.');});
  on('wipe',async e=>{const b=e.target;if(!b.dataset.arm){b.dataset.arm='1';b.textContent='בטוחים? העותק בשרת יימחק וכל המכשירים יתנתקו מהקוד. הטיול יישאר בכל מכשיר. לחצו שוב לאישור';return;}b.disabled=true;try{const [s]=await syReq('DELETE','/t/'+SY.code);if(s!==200)throw 0;SY=null;sySave();draw();syUi();toastMsg('הטיול נמחק מהשרת. הוא נשאר כאן במכשיר.');}catch(x){draw('לא הצלחנו למחוק. בדקו את החיבור ונסו שוב.');}});
  const q=M.querySelector('.syqr');if(q)syQr(q);syUi();
  const first=M.querySelector('#syin')||M.querySelector('[data-y="new"]')||M.querySelector('[data-y="share"]');if(first)first.focus({preventScroll:true});};
 draw();if(SY)syncPull();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sync]');if(b){e.preventDefault();syncModal();}});
// קישור עם קוד (#s=CODE) פותח את חלון ההתחברות עם הקוד כבר בפנים
function syHash(){const m=location.hash.match(/^#s=([A-Za-z0-9-]{6,7})$/);if(!m)return false;const c=m[1].toUpperCase().replace(/-/g,'');try{history.replaceState(null,'',location.pathname+'#/plan/6');}catch(e){}
 if(SY&&SY.code===c){toastMsg('המכשיר הזה כבר מסונכרן עם הטיול');return true;}setTimeout(()=>syncModal(fmtCode(c)),600);return true;}
addEventListener('hashchange',syHash);setTimeout(()=>{syHash();if(SY)syncPull();},300);

}




/* גובה סרגל הלשוניות למטה נמדד בפועל, כדי שגם עם טקסט מוגדל בהגדרות הטלפון שום דבר לא יעלה עליו */
{const t=document.querySelector('.tabs');if(t&&'ResizeObserver' in window){const set=()=>{if(getComputedStyle(t).position!=='fixed'){document.documentElement.style.removeProperty('--bnav');return;}const h=Math.ceil(t.getBoundingClientRect().height);if(h>30)document.documentElement.style.setProperty('--bnav',h+'px');};new ResizeObserver(set).observe(t);addEventListener('resize',set);set();}}

/* כותרת הדף מתעדכנת לפי המסך (נגישות: קוראי מסך מכריזים איפה אנחנו) */
(()=>{const T0='מתכנן טיול לווייטנאם בעברית - מסלול אישי בחינם | LinoTrip';const PL={1:'אתם והטיול',2:'המסלול',3:'ההחלטות ביעדים',4:'לינה',5:'הכנות לנסיעה',6:'הטיול שלי'};
 const set=()=>{const h=location.hash;let t='';const m=h.match(/^#\/d\/([\w-]+)/);
  if(m){const d=(window.VP_DEST||[]).find(x=>x.id===m[1]);if(d)t=d.he;}else if(/^#\/plan\/(\d)/.test(h))t='תכנון: '+(PL[h.match(/^#\/plan\/(\d)/)[1]]||'');else if(/^#\/trip/.test(h))t='הטיול שלי';else if(/^#\/tips/.test(h))t='המדריך: טיפים וויזה';
  document.title=t?t+' | LinoTrip':T0;};
 addEventListener('hashchange',set);set();})();

/* קרוסלת הסיורים במחשב: חיצים לגלילה, כי לרוב העכברים אין גלילה לצדדים */
(()=>{const upd=w=>{const c=w.querySelector('.tcs');if(!c)return;const max=c.scrollWidth-c.clientWidth,x=Math.abs(c.scrollLeft);w.querySelector(".tcnav.prev").hidden=x<4;w.querySelector(".tcnav.next").hidden=x>max-4||max<4;};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-tcs]');if(!b)return;const c=b.parentElement.querySelector('.tcs');c.scrollBy({left:(+b.dataset.tcs)*-(c.clientWidth*.85),behavior:'smooth'});});
 document.addEventListener('scroll',e=>{const w=e.target&&e.target.closest&&e.target.closest('.tcw');if(w)upd(w);},true);
 document.addEventListener('mouseover',e=>{const w=e.target.closest&&e.target.closest('.tcw');if(w)upd(w);});
 new MutationObserver(()=>document.querySelectorAll('.tcw').forEach(upd)).observe(document.body,{childList:true,subtree:true});})();
