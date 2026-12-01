// ויאטפדיה - שלב 1: שאלון, מפה תלת-ממדית, פאנל יעד
{
const $=s=>document.querySelector(s);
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
 house:'<path d="M3 11l9-7 9 7v10H3z"/><path d="M9 21v-5h6v5M10 9v2M14 9v2"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- פרופיל ---------- */
const KEY='vp_profile';
let prof=null; try{prof=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(prof))}catch(e){}};

const STEPS=[
 {k:'who',t:'מי יוצא לטיול?',s:'נתאים את ההמלצות להרכב שלכם',multi:false,o:[
  ['solo','יחיד/ה','solo'],['backpackers','תרמילאים','backpack'],['romantic','זוג - רומנטי','heart'],['couple','זוג - חופשה','couple'],['family','משפחה עם ילדים','family'],['friends','חברים','friends'],['seniors','גיל הזהב','senior']]},
 {k:'party',t:'כמה אתם?',s:'כדי שהחיפוש במלונות יתאים בדיוק'},
 {k:'ages',t:'מה טווח הגילאים?',s:'מהצעיר ביותר עד המבוגר ביותר בקבוצה'},
 {k:'likes',t:'מה מושך אתכם?',s:'אפשר לבחור כמה',multi:true,o:[
  ['nature','טבע והרים','leaf'],['beach','חופים','sun'],['culture','תרבות והיסטוריה','temple'],['food','אוכל','food'],['adventure','הרפתקאות','bike'],['nightlife','חיי לילה','moon'],['relax','מנוחה','beach']]},
 {k:'pace',t:'באיזה קצב?',s:'זה קובע כמה ימים נמליץ בכל יעד',multi:false,o:[
  ['slow','רגוע','snail','פחות יעדים, יותר זמן'],['balanced','מאוזן','bike','קצב נוח'],['fast','אינטנסיבי','bolt','לראות כמה שיותר']]},
 {k:'budget',t:'תקציב ללילה, לכל ההרכב',s:'נציג מלונות ברמה שמתאימה לכם',multi:false,o:[
  ['low','חסכוני','coin','עד 40 דולר ללילה'],['mid','בינוני','case','40-120 דולר ללילה'],['high','מפנק','gem','מעל 120 דולר ללילה']]},
 {k:'kosher',t:'כשרות',s:'נדגיש בכל יעד בתי חב"ד ומסעדות שמתאימים לכם',multi:false,o:[
  ['none','לא רלוונטי','road2'],['veg','מספיק צמחוני','veg'],['nopork','בלי חזיר ופירות ים','fish'],['cert','רק עם תעודת כשרות','seal'],['chabad','קרוב לבית חב"ד','house']]}
];
let st=0, draft={};
const QIMG={who:'who',likes:'like',pace:'pace',budget:'budget',kosher:'kosher'};
const QMAP={veg:'vegetarian',cert:'certified',romantic:'romantic'};
const CR=window.VP_CREDITS||{};
const credit=k=>{const c=CR[k];return c?`צילום: ${esc(c.by)} · <a href="${esc(c.src)}" target="_blank" rel="noopener">${esc(c.lic)}</a>`:'';};

function renderTrack(){
 $('#qtrack').innerHTML=STEPS.map((_,i)=>(i?`<i class="${i<=st?'done':''}"></i>`:'')+`<b class="${i<st?'done':i===st?'cur':''}"></b>`).join('');
}
function renderStep(){
 const S=STEPS[st]; renderTrack();
 $('#qback').style.visibility=st?'visible':'hidden';
 $('#qnext').textContent=st===STEPS.length-1?'לבנות לי את המפה':'המשך';

 if(S.k==='party'){
  const fam=draft.who==='family';
  if(!draft.party||draft.partyFor!==draft.who)draft.party=fam?{ad:2,ch:2,inf:0}:{ad:draft.who==='seniors'?2:4,ch:0,inf:0};
  draft.partyFor=draft.who;const P=draft.party;
  const rows=fam?[['ad','מבוגרים','מגיל 12',1,6],['ch','ילדים','גילאי 2-11',0,6],['inf','תינוקות','עד גיל 2',0,3]]:[['ad','מטיילים','כולל אתכם',2,12]];
  $('#qbody').innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="party">${rows.map(r=>`<div class="prow"><div><b>${r[1]}</b><small>${r[2]}</small></div><div class="pctl"><button data-k="${r[0]}" data-d="-1" aria-label="פחות">−</button><span id="pv-${r[0]}">${P[r[0]]}</span><button data-k="${r[0]}" data-d="1" aria-label="עוד">+</button></div></div>`).join('')}</div>${fam?'<p class="agehint">ההגדרות לפי המקובל במלונות ובטיסות בווייטנאם. בהזמנה עצמה בודקים את תנאי המלון.</p>':''}`;
  $('#qbody').querySelectorAll('.pctl button').forEach(b=>b.onclick=()=>{const r=rows.find(x=>x[0]===b.dataset.k);P[r[0]]=Math.max(r[3],Math.min(r[4],P[r[0]]+ +b.dataset.d));$('#pv-'+r[0]).textContent=P[r[0]];});
  return;
 }
 if(S.k==='ages'){
  const single=['solo','romantic','couple'].includes(draft.who);
  // טווח וברירת מחדל לפי ההרכב
  const R={solo:[16,85,[28,28]],backpackers:[18,60,[22,30]],romantic:[18,85,[30,34]],couple:[18,85,[32,36]],family:[0,85,[5,42]],friends:[16,85,[25,32]],seniors:[50,90,[62,70]]}[draft.who]||[0,85,[25,35]];
  const [mn,mx]=R;
  let a=(draft.ages&&draft.agesFor===draft.who)?draft.ages:R[2];
  a=[Math.max(mn,Math.min(mx,a[0])),Math.max(mn,Math.min(mx,a[1]))];
  draft.ages=a;draft.agesFor=draft.who;
  const pct=v=>(v-mn)/(mx-mn)*100;
  $('#qbody').innerHTML=`<h2>${single?(draft.who==='solo'?'בן/בת כמה את/ה?':'בני כמה אתם?'):S.t}</h2><p class="sub">${single?'גיל אחד מספיק, או טווח אם יש פער':S.s}</p>
  <div class="ages"><div class="agebig" id="agebig"></div>
  <div class="dual"><div class="rail"></div><div class="fill" id="afill"></div>
  <input type="range" id="a1" min="${mn}" max="${mx}" value="${a[0]}" aria-label="הגיל הצעיר"><input type="range" id="a2" min="${mn}" max="${mx}" value="${a[1]}" aria-label="הגיל המבוגר"></div>
  <p class="agehint" id="agehint"></p></div>`;
  const up=()=>{let x=+$('#a1').value,y=+$('#a2').value;if(x>y)[x,y]=[y,x];draft.ages=[x,y];
   $('#agebig').textContent=x===y?`${x}`:`${x} - ${y}`;
   $('#afill').style.left=pct(x)+'%';$('#afill').style.width=(pct(y)-pct(x))+'%';
   $('#agehint').textContent=x<6?'עם פעוטות: נסמן יעדים ומסלולים נוחים במיוחד':x<12?'עם ילדים: נסמן יעדים שפחות מתאימים לגילאים צעירים':y>=65?'נעדיף מעברים נוחים ופחות טרקים מאתגרים':'';};
  $('#a1').oninput=up;$('#a2').oninput=up;up();return;
 }
 const cur=draft[S.k];
 $('#qbody').innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="opts">${S.o.map((o,i)=>{
  const on=S.multi?(cur||[]).includes(o[0]):cur===o[0];
  return `<button class="opt${on?' on':''}" data-v="${o[0]}" style="animation-delay:${i*45}ms"><img src="img/quiz/${QIMG[S.k]}-${QMAP[o[0]]||o[0]}.webp" alt="" loading="lazy"><span>${o[1]}</span>${o[3]?`<small>${o[3]}</small>`:''}</button>`}).join('')}</div>`;
 $('#qbody').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  const v=b.dataset.v;
  if(S.multi){const a=new Set(draft[S.k]||[]);a.has(v)?a.delete(v):a.add(v);draft[S.k]=[...a];b.classList.toggle('on');}
  else{draft[S.k]=v;$('#qbody').querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b));setTimeout(next,260);}
 });
}
const skipStep=k=>k==='party'&&['solo','romantic','couple'].includes(draft.who);
function next(){
 const S=STEPS[st];
 if(S.k!=='ages'&&S.k!=='party'&&!S.multi&&!draft[S.k]){$('#qnext').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260});return;}
 if(st<STEPS.length-1){st++;if(skipStep(STEPS[st].k))st++;renderStep();}else finish();
}
function finish(){prof={...draft,likes:draft.likes||[]};save();closeQuiz();applyProfile();}
function openQuiz(){draft=prof?{...prof}:{};st=0;$('#quiz').hidden=false;renderStep();}
function closeQuiz(){$('#quiz').hidden=true;}
$('#qnext').onclick=next;
$('#qback').onclick=()=>{if(st){st--;if(skipStep(STEPS[st].k))st--;renderStep();}};
$('#qskip').onclick=()=>{closeQuiz();if(!prof){prof={skipped:true,likes:[]};save();}applyProfile();};
$('#meBtn').onclick=openQuiz;

const WHO={solo:'יחיד/ה',backpackers:'תרמילאים',romantic:'זוג רומנטי',couple:'זוג',family:'משפחה',friends:'חברים',seniors:'גיל הזהב'};
function applyProfile(){
 const set=prof&&!prof.skipped;
 $('#meBtn').classList.toggle('set',!!set);
 $('#meLabel').textContent=set?`${WHO[prof.who]||'הפרופיל שלי'} · עריכה`:'מי אתם?';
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
function body(d){
 const C=(window.VP_CONTENT||{})[d.id];if(!C)return '';
 const kpref=prof&&prof.kosher&&prof.kosher!=='none';
 const kskip=prof&&prof.kosher==='none';
 const k=C.kosher||{level:'none',note:''};
 const kbox=`<section class="kbox lv-${k.level}${kpref?' pref':''}"><div class="khead"><b>כשרות</b><span class="klv">${KL[k.level][0]}</span></div>
  ${k.name?`<p class="kname">${esc(k.name)}</p><p class="kaddr">${esc(k.addr)}</p><div class="nav"><a href="${esc(gmaps(k.q||k.addr))}" target="_blank" rel="noopener">גוגל מפות</a><a href="${esc(waze(k.q||k.addr))}" target="_blank" rel="noopener">Waze</a></div>`:''}
  <p>${esc(k.note)}</p>${k.src?`<a href="${esc(k.src[1])}" target="_blank" rel="noopener">${esc(k.src[0])} ↗</a>`:''}
  <small>נבדק ב${esc(window.VP_CHECKED||'')}. כדאי לאמת מול הבית לפני ההגעה.</small></section>`;
 const kids=C.kids&&prof&&prof.who==='family'?`<p class="kids"><b>עם ילדים:</b> ${esc(C.kids)}</p>`:'';
 const src=[...(C.sources||[]),...(k.src?[]:[])];
 return `${kpref&&!kskip?kbox:''}
 <h3>מה עושים</h3><ol class="todo">${C.do.map((x,i)=>{const im=photos(d).find(e=>e.a===i);return `<li${im?' class="wimg"':''}><b>${esc(x[0])}</b><span>${esc(x[1])}</span>${im?`<button class="tthumb" data-g="${esc(im.u)}"><img src="${esc(im.s)}" alt="${esc(x[0])}" loading="lazy"></button>`:''}</li>`}).join('')}</ol>
 ${kids}
 <div class="facts"><div><h4>מתי לבוא</h4><p>${esc(C.season)}</p></div><div><h4>איך מגיעים</h4><p>${esc(C.getting)}</p></div></div>
 ${kpref||kskip?'':kbox}
 <h3>תמונות <small class="gcount">${photos(d).length}</small></h3><div class="gal">${photos(d).slice(1).map(e=>`<figure><img src="${esc(e.s)}" data-g="${esc(e.u)}" alt="${esc(e.cap)}" loading="lazy"><figcaption><b>${esc(e.cap)}</b> · צילום: ${esc(e.by||'')} · <a href="${esc(e.src||'#')}" target="_blank" rel="noopener">${esc(e.lic||'')}</a></figcaption></figure>`).join('')}</div>
 ${src.length?`<p class="srcs">מקורות: ${src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}
 ${hotels(d)}`;
}



/* ---------- תמונות והגדלה ---------- */
const EX=d=>(window.VP_EXTRA||{})[d.id]||[];
function photos(d){const C=(window.VP_CONTENT||{})[d.id];const ln=(window.VP_LOCAL||{})[d.id]||[];
 const loc=k=>{const c=CR[k]||{};return{u:'img/dest/'+k+'.webp',s:'img/dest/'+k+'.webp',by:c.by,lic:c.lic,src:c.src};};
 const cap=a=>a!=null&&C&&C.do[a]?C.do[a][0]:d.he;
 return [{...loc(d.id+'-hero'),cap:d.he,a:null},...ln.map(([n,a])=>({...loc(d.id+'-'+n),cap:cap(a),a})),...EX(d).map(e=>({u:e.u,s:e.s,cap:cap(e.a),a:e.a,by:e.by,lic:e.lic,src:e.src}))];}
function lightbox(list,start){
 let lb=document.getElementById('lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');document.body.appendChild(lb);}
 lb.innerHTML=`<button class="lbx" aria-label="סגירה">✕</button><div class="lbs">${list.map(p=>`<figure><img src="${esc(p.u)}" alt="${esc(p.cap)}" loading="lazy"><figcaption><b>${esc(p.cap)}</b>${p.by?` · צילום: ${esc(p.by)} · <a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(p.lic)}</a>`:''}</figcaption></figure>`).join('')}</div><button class="lbp" aria-label="הקודמת">›</button><button class="lbn" aria-label="הבאה">‹</button><div class="lbc"></div>`;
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
 document.querySelectorAll('#pdest .hero img,#pdest .gal img,#pdest .tthumb').forEach(el=>{el.style.cursor='zoom-in';el.onclick=()=>{const u=el.dataset.g||el.getAttribute('src');let i=list.findIndex(p=>p.u===u);lightbox(list,i<0?0:i);};});
}

/* ---------- מלונות ---------- */
const AFF={bookingAid:''};
const TIER={low:['חסכוני','עד 40 דולר'],mid:['בינוני','40-120 דולר'],high:['מפנק','מעל 120 דולר']};
const PRICE={low:'0-40',mid:'40-120',high:'120-2000'};
function party(){const w=prof&&prof.who;const P=prof&&prof.party;
 if(w==='solo')return{ad:1,ch:[]};if(['romantic','couple'].includes(w)||!w)return{ad:2,ch:[]};
 if(P)return{ad:P.ad,ch:[...Array(P.ch||0).fill(7),...Array(P.inf||0).fill(1)]};
 return w==='family'?{ad:2,ch:[7,7]}:{ad:2,ch:[]};}
function bk(q,tier){const p=party();let u='https://www.booking.com/searchresults.he.html?ss='+encodeURIComponent(q)+'&group_adults='+p.ad+'&no_rooms=1&group_children='+p.ch.length+p.ch.map(a=>'&age='+a).join('');
 if(tier)u+='&nflt='+encodeURIComponent('price=USD-'+PRICE[tier]+'-1');if(AFF.bookingAid)u+='&aid='+encodeURIComponent(AFF.bookingAid);return u;}
let htier=null;
function hotels(d){
 const H=(window.VP_HOTELS||{})[d.id];if(!H)return '';
 const t=htier||(prof&&prof.budget)||'mid';
 const list=H.list.filter(h=>h[0]===t);
 const p=party();
 return `<section class="hotels" id="hotels"><h3>איפה לישון</h3>
 <div class="htabs">${Object.keys(TIER).map(k=>`<button class="htab${k===t?' on':''}" data-t="${k}">${TIER[k][0]}<small>${TIER[k][1]}</small></button>`).join('')}</div>
 ${list.length?list.map(h=>`<div class="hcard"><div><b>${esc(h[1])}</b><p>${esc(h[2])}</p></div><a class="hbtn" href="${esc(bk(h[1]+', '+H.city))}" target="_blank" rel="sponsored noopener">מחירים בבוקינג</a></div>`).join(''):`<p class="hnone">עוד לא בחרנו מלון ברמה הזו ביעד. החיפוש למטה מציג את כל האפשרויות.</p>`}
 <a class="hall" href="${esc(bk(H.city,t))}" target="_blank" rel="sponsored noopener">כל המלונות ב${esc(d.he)} ברמת ${TIER[t][0]} ←</a>
 <p class="hnote">החיפוש נפתח ל-${p.ad} מבוגרים${p.ch.length?' ו-'+p.ch.length+' ילדים ותינוקות':''}. את התאריכים והמספר המדויק משנים בבוקינג. המחירים, הזמינות והתנאים נקבעים שם. זה קישור שותפים: ההזמנה לא עולה לכם יותר.</p></section>`;
}
function bindHotels(d){document.querySelectorAll('.htab').forEach(b=>b.onclick=()=>{htier=b.dataset.t;const s=document.getElementById('hotels');s.outerHTML=hotels(d);bindHotels(d);});}

/* ---------- פאנל יעד ---------- */
let curDest=null;
function showDest(d,fly=true){
 curDest=d;const r=recDays(d);$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;
 el.innerHTML=`<button class="back" id="pback">→ כל היעדים</button>
 <figure class="hero"><img src="img/dest/${d.id}-hero.webp" alt="${esc(d.he)}"><figcaption>${credit(d.id+'-hero')}</figcaption></figure>
 <div class="reg">${esc(d.region)}</div>
 <h2>${esc(d.he)}${d.tier==='niche'?'<span class="badge">פחות מתוייר</span>':''}</h2>
 <p class="en">${esc(d.en)}</p>
 <p>${esc(d.blurb)}</p>
 <div class="days"><b>${r.n}</b><span>${r.n===1?'יום':'ימים'} מומלצים<small>${r.why.length?esc(r.why.join(' · ')):'בקצב מאוזן · '+d.days[0]+'-'+d.days[2]+' ימים'}</small></span></div>
 <div class="tagrow">${d.tags.map(t=>`<span class="${prof&&(prof.likes||[]).includes(t)?'hit':''}">${TAGS[t]}</span>`).join('')}</div>
 ${body(d)}`;
 bindHotels(d);bindPhotos(d);
 $('#pback').onclick=()=>{$('#panel').classList.remove('sheet');document.body.classList.remove('sheet-open');curDest=null;el.hidden=true;$('#pintro').hidden=false;refreshPins();map&&map.flyTo({padding:{top:0,bottom:0,left:0,right:0},center:[106.1,16.1],zoom:startZoom(),pitch:42,bearing:-6,duration:1600});};
 refreshPins();
 if(fly&&map)map.flyTo({padding:innerWidth<980?{bottom:innerHeight*.55,top:0,left:0,right:0}:{top:0,bottom:0,left:0,right:0},center:d.ll,zoom:d.id==='halong'||d.id==='phuquoc'?9:9.6,pitch:62,bearing:-20,duration:2200,essential:true});
 $('#panel').scrollTop=0;
}

/* ---------- סינון ---------- */
let filt=null;
function renderFilters(){
 const keys=Object.keys(TAGS);
 $('#filters').innerHTML=`<button class="chip${!filt?' on':''}" data-t="">הכל</button>`+keys.map(k=>`<button class="chip${filt===k?' on':''}" data-t="${k}">${TAGS[k]}</button>`).join('');
 $('#filters').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{filt=c.dataset.t||null;renderFilters();refreshPins();});
}

/* ---------- מפה ---------- */
const startZoom=()=>innerWidth<640?4.55:5.2;
const STYLE={version:8,
 sources:{
  omt:{type:'vector',url:'https://tiles.openfreemap.org/planet'},
  sat:{type:'raster',tiles:['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg'],tileSize:256,maxzoom:8,attribution:'Imagery: NASA Blue Marble (GIBS)'},
  dem:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],tileSize:256,encoding:'terrarium',maxzoom:13,attribution:'Terrain: Mapzen/AWS'}
 },
 layers:[
  {id:'bg',type:'background',paint:{'background-color':'#0b3f6b'}},
  {id:'sat',type:'raster',source:'sat',paint:{'raster-saturation':.25,'raster-contrast':.12,'raster-brightness-min':.04,'raster-opacity':['interpolate',['linear'],['zoom'],7.5,1,10,.55]}},
  {id:'wood',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','wood','forest'],paint:{'fill-color':'#1d5a33','fill-opacity':['interpolate',['linear'],['zoom'],7,0,9,.45]}},
  {id:'farm',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','farmland','grass'],paint:{'fill-color':'#4d7a3a','fill-opacity':['interpolate',['linear'],['zoom'],7,0,9,.35]}},
  {id:'urban',type:'fill',source:'omt','source-layer':'landuse',filter:['in','class','residential','commercial','industrial'],paint:{'fill-color':'#c9b48a','fill-opacity':['interpolate',['linear'],['zoom'],7,0,10,.35]}},
  {id:'hill',type:'hillshade',source:'dem',paint:{'hillshade-shadow-color':'#021612','hillshade-highlight-color':'#f5c46a','hillshade-accent-color':'#06302a','hillshade-exaggeration':.35}},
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
  el.classList.toggle('match',score(d)>=2);}
}
function initMap(){
 if(!window.maplibregl){$('#map').innerHTML='<p style="padding:24px">המפה לא נטענה. נסו לרענן.</p>';return;}
 map=new maplibregl.Map({container:'map',style:STYLE,center:[106.1,16.1],zoom:startZoom(),pitch:42,bearing:-6,maxPitch:75,minZoom:3.5,maxZoom:14,
  maxBounds:[[96,4],[116,27]],attributionControl:{compact:true,customAttribution:'© OpenFreeMap © OpenMapTiles © OpenStreetMap'}});
 const far=()=>$('#map').classList.toggle('far',map.getZoom()<6.3);
 map.on('zoom',far);
 map.on('load',()=>{far();
  map.setTerrain({source:'dem',exaggeration:1.6});
  for(const d of D){
   const el=document.createElement('button');el.className='pin '+d.tier;el.type='button';el.setAttribute('aria-label',d.he);
   el.innerHTML=`<span class="peek"><img src="img/dest/${d.id}-hero.webp" alt="" loading="lazy"></span><span class="ic">${svg(d.icon)}</span><span class="nm">${esc(d.he)}</span>`;
   el.onclick=e=>{e.stopPropagation();showDest(d);};
   pins[d.id]=el;new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat(d.ll).addTo(map);
  }
  refreshPins();
 });
 // הטיה עדינה עם העכבר
 const card=$('#mapcard');
 $('#mapwrap').addEventListener('mousemove',e=>{if(innerWidth<640)return;const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateX(${6-y*3}deg) rotateY(${x*3}deg) translateY(-4px)`;});
 $('#mapwrap').addEventListener('mouseleave',()=>card.style.transform='');
}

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
function leg(a,b){
 const k=km(a,b);
 if(ISLAND[a.id]||ISLAND[b.id]||k>450)return{mode:'טיסה',h:'כחצי יום כולל העברות',cost:.5,fly:true};
 const sp=(MOUNT[a.id]||MOUNT[b.id])?40:55;const h=Math.max(1,Math.round(k*1.3/sp));
 return{mode:h>=6?'אוטובוס לילה או רכב':'רכב או אוטובוס',h:'כ-'+h+' שעות',cost:h>=5?.5:0,fly:false};
}
let R={days:14,land:'',must:[],stops:[]};
try{const s=JSON.parse(localStorage.getItem('vp_route')||'null');if(s&&s.stops)R=s;}catch(e){}
const saveR=()=>{try{localStorage.setItem('vp_route',JSON.stringify(R))}catch(e){}};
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
 let v=(VAL[d.id]||4)*fitMul(d);
 const same=chosen.filter(id=>KIND[id]&&KIND[id]===KIND[d.id]).length;
 const k=R.days>=18?[.8,.6]:[.5,.3];
 if(same)v*=same===1?k[0]:k[1];
 if(R.must.includes(d.id))v+=1000;
 return v;
}
function why(d,chosen){
 const r=[];const likes=(prof&&prof.likes)||[];const hit=likes.filter(t=>d.tags.includes(t));
 if(R.must.includes(d.id))r.push('סימנתם כיעד חובה');
 else if((VAL[d.id]||0)>=8)r.push('מהיעדים שאסור לפספס בביקור ראשון');
 if(hit.length)r.push('מתאים ל'+hit.map(t=>TAGS[t]).join(' ול'));
 if(R.land===d.id)r.push('כאן נוחתים');
 if(kidsYoung()&&['phuquoc','danang','hoian','halong'].includes(d.id))r.push('נוח מאוד עם ילדים');
 return r.join(' · ')||'משלים את המסלול באזור';
}
function orderStops(ids){
 const idx=id=>SPINE.indexOf(id);let s=[...ids].sort((a,b)=>idx(a)-idx(b));
 const L=R.land&&ids.includes(R.land)?R.land:'';
 if(!L){ // בלי נחיתה: מתחילים מהקצה שיש בו שער כניסה
  if(!s.some(id=>GATE[id]))return s;
  if(!GATE[s[0]]){const g=s.findIndex(id=>GATE[id]);if(REG[s[g]]!==REG[s[0]]&&GATE[s[s.length-1]])s.reverse();else{const x=s.splice(g,1)[0];s.unshift(x);}}
  return s;}
 if(REG[L]==='S'&&s.some(id=>REG[id]!=='S'))s.reverse();
 else if(REG[L]==='C'){const c=s.filter(id=>REG[id]==='C'),n=s.filter(id=>REG[id]==='N'),so=s.filter(id=>REG[id]==='S');
  // ממרכז: הולכים לאזור הגדול יותר אחרון
  const cc=[...c].sort((a,b)=>Math.abs(idx(a)-idx(L))-Math.abs(idx(b)-idx(L)));
  s=n.length>=so.length?[...so.reverse(),...c.reverse(),...n.reverse()]:[...n,...c,...so];
  s=[L,...s.filter(x=>x!==L)];return s;}
 const li=s.indexOf(L);if(li>0){s.splice(li,1);s.unshift(L);}
 return s;
}
function travelCost(stops){let c=0;for(let i=1;i<stops.length;i++)c+=leg(byId(stops[i-1].id),byId(stops[i].id)).cost;return c;}
const total=stops=>stops.reduce((a,s)=>a+s.n,0)+travelCost(stops);
const planDays=d=>prof&&prof.pace==='fast'?d.days[0]:prof&&prof.pace==='slow'?Math.min(d.days[2],d.days[1]+1):d.days[1];
const mkStops=ids=>orderStops(ids).map(id=>({id,n:planDays(byId(id))}));
function plan(regions){ // בונה מסלול בתוך אזורים נתונים, לפי ערך ליום
 const pool=D.filter(d=>regions.includes(REG[d.id])||R.must.includes(d.id)||R.land===d.id).map(d=>d.id);
 let ids=[...new Set([...R.must,...(R.land?[R.land]:[])])].filter(id=>byId(id));
 for(;;){
  let best=null,bv=0;
  for(const id of pool){if(ids.includes(id))continue;const d=byId(id);
   const st=mkStops([...ids,id]);const extra=total(st)-total(mkStops(ids));
   const minT=st.reduce((a,s)=>a+byId(s.id).days[0],0)+travelCost(st);const slack=prof&&prof.pace==='slow'?1:prof&&prof.pace==='fast'?1.25:1.12;
   if(minT>R.days||total(st)>R.days*slack)continue;
   const v=value(d,ids)/Math.max(1,extra);if(v>bv){bv=v;best=id;}}
  if(!best)break;ids.push(best);
 }
 const st=mkStops(ids);const val=ids.reduce((a,id,i)=>a+value(byId(id),ids.slice(0,i)),0);
 return{st,val};
}
window.__vp={plan:o=>plan(o),value:(id,ch)=>value(byId(id),ch),total:ids=>total(mkStops(ids)),order:ids=>orderStops(ids),R:()=>R};
function autoRoute(){
 const L=R.land?REG[R.land]:null;
 let opts=[['N'],['C'],['S'],['N','C'],['C','S'],['N','S'],['N','C','S']];
 if(L)opts=opts.filter(o=>o.includes(L));
 // מסלולים קצרים: מעדיפים פחות אזורים
 let best=null;
 for(const o of opts){const p=plan(o);const score=p.val-(o.length-1)*(R.days<10?9:R.days<16?6:R.days<22?2.5:.5)*(prof&&prof.pace==='slow'?1.5:1);if(!best||score>best.score)best={...p,score,o};}
 R.stops=best.st;R.regions=best.o;fit();saveR();
}
function fit(){ // מתאים ימים לסך הכל, לא נוגע בימים שהמשתמש קבע
 let guard=0;const free=s=>!s.lock;
 while(total(R.stops)>R.days&&guard++<200){const s=R.stops.filter(s=>free(s)&&s.n>byId(s.id).days[0]).sort((a,b)=>b.n-a.n)[0];if(!s)break;s.n--;}
 while(R.days-total(R.stops)>=1&&guard++<400){const s=R.stops.filter(s=>free(s)&&s.n<byId(s.id).days[2]).sort((a,b)=>value(byId(b.id),[])-value(byId(a.id),[])||a.n-b.n)[0];if(!s)break;s.n++;}
}
function load(){
 const used=total(R.stops),minNeed=R.stops.reduce((a,s)=>a+(s.lock?s.n:byId(s.id).days[0]),0)+travelCost(R.stops);
 const per=R.stops.length?R.stops.reduce((a,s)=>a+s.n,0)/R.stops.length:0;
 const fl=R.stops.filter((s,i)=>i&&leg(byId(R.stops[i-1].id),byId(s.id)).fly).length;
 if(minNeed>R.days+.01)return['over','יומרני מדי','גם במינימום של כל יעד צריך '+Math.ceil(minNeed)+' ימים, ויש לכם '+R.days+'.'];
 if(used>R.days+.01)return['over','יומרני מדי','המסלול דורש '+Math.ceil(used)+' ימים מתוך '+R.days+'.'];
 if(per<2||(fl>=3&&R.days<16))return['busy','צפוף',per<2?'בממוצע פחות משני לילות ביעד. הרבה אריזות ומעברים.':fl+' טיסות פנים במסלול קצר. אפשר לוותר על אזור אחד.'];
 if(R.days-used>=2)return['free','רגוע','נשארו '+Math.floor(R.days-used)+' ימים פנויים. אפשר להוסיף יעד או לנוח.'];
 return['ok','מאוזן','קצב טוב: מספיק זמן בכל מקום, בלי לבזבז ימים.'];
}
function suggestCut(){return R.stops.filter(s=>!R.must.includes(s.id)&&s.id!==R.land).map(s=>({s,v:value(byId(s.id),R.stops.filter(x=>x!==s).map(x=>x.id))})).sort((a,b)=>a.v-b.v)[0]?.s;}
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
 if(!st.length)return false;R={days:Math.max(3,Math.min(45,+m[1])),land:LAND[m[2]]?m[2]:'',must:[],stops:st};saveR();return true;}
let ui={add:false,swap:-1};
function showRoute(){
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 const L=load();const cut=L[0]==='over'?suggestCut():null;
 const regs=[...new Set(R.stops.map(s=>REG[s.id]))];
 const first=R.stops[0],last=R.stops[R.stops.length-1];
 const exitGate=last?(GATE[last.id]?last.id:[...R.stops].reverse().find(s=>GATE[s.id])?.id):null;
 const ids=R.stops.map(s=>s.id);
 el.innerHTML=`<button class="back" id="rback">→ חזרה למפה</button>
 <h2>בונה מסלול</h2>
 <div class="rform">
  <label class="rlab" for="rdays">כמה ימים בווייטנאם? <b id="rdv">${R.days}</b></label>
  <input type="range" id="rdays" min="5" max="35" value="${R.days}">
  <span class="rlab">איפה נוחתים? <small>(לא חובה)</small></span>
  <div class="rland">${[['','לא משנה'],...Object.entries(LAND)].map(([k,v])=>`<button class="chip${R.land===k?' on':''}" data-l="${k}">${esc(v)}</button>`).join('')}</div>
  <details class="rmust"${R.must.length?' open':''}><summary>יעדי חובה ${R.must.length?'('+R.must.length+')':''}</summary><div class="rland">${SPINE.map(id=>`<button class="chip${R.must.includes(id)?' on':''}" data-m="${id}">${esc(byId(id).he)}</button>`).join('')}</div></details>
  <button class="cta" id="rgo">${R.stops.length?'בנו לי מסלול מחדש':'תמליצו לי מסלול'}</button>
 </div>
 ${R.stops.length?`<p class="rsum">${R.stops.length} יעדים ${regs.map(r=>RIN[r]).join(' ו')}${first&&GATE[first.id]?` · נחיתה ב${esc(byId(first.id).he)}`:''}${exitGate&&exitGate!==first.id?` · טיסה הביתה מ${esc(byId(exitGate).he)}`:''}</p>
 <div class="meter m-${L[0]}"><div class="mbar"><i style="width:${Math.min(100,total(R.stops)/R.days*100)}%"></i></div><b>${L[1]}</b><p>${esc(L[2])}${cut?` כדאי לשקול לוותר על <a href="#" id="rcut">${esc(byId(cut.id).he)}</a>.`:''}</p></div>
 <ol class="rlist">${R.stops.map((s,i)=>{const d=byId(s.id);const lg=i?leg(byId(R.stops[i-1].id),d):null;
  const alts=(SIMILAR[s.id]||[]).filter(a=>!ids.includes(a));
  return `${lg?`<li class="rleg">${lg.fly?'✈':'⇣'} ${lg.mode} · ${lg.h}</li>`:''}<li class="rstop"><span class="rn">${i+1}</span><div><b>${esc(d.he)}${R.must.includes(s.id)?' <em class="rpin">חובה</em>':''}</b><small>${esc(why(d,ids.filter(x=>x!==s.id)))}</small></div>
  <div class="rctl"><button data-a="-" data-i="${i}" aria-label="פחות יום">−</button><span>${s.n} ${s.n===1?'יום':'ימים'}${s.lock?' ✎':''}</span><button data-a="+" data-i="${i}" aria-label="עוד יום">+</button></div>
  <div class="rmv">${alts.length?`<button class="rtxt" data-a="sw" data-i="${i}">החלפה</button>`:''}<button data-a="up" data-i="${i}" aria-label="הזזה למעלה">▲</button><button data-a="dn" data-i="${i}" aria-label="הזזה למטה">▼</button><button data-a="x" data-i="${i}" aria-label="הסרה">✕</button></div>
  ${ui.swap===i?`<div class="rswap"><span>במקום ${esc(d.he)}:</span>${alts.map(a=>`<button class="chip" data-sw="${a}" data-i="${i}">${esc(byId(a).he)}</button>`).join('')}</div>`:''}</li>`}).join('')}</ol>
 <p class="rtot">סה"כ ${R.stops.reduce((a,s)=>a+s.n,0)} ימים ביעדים + כ-${travelCost(R.stops)} ימי מעבר, מתוך ${R.days}. ✎ = ימים שקבעתם בעצמכם, ההמלצה לא תשנה אותם.</p>
 <button class="ghost radd" id="radd">${ui.add?'סגירה':'+ הוספת יעד'}</button>
 ${ui.add?`<div class="raddl">${addCandidates().slice(0,10).map(c=>`<button class="addc" data-add="${c.d.id}"><b>${esc(c.d.he)}</b><small>${c.near?'באזור שכבר במסלול':RNAME[REG[c.d.id]]} · מוסיף כ-${c.extra} ימים</small></button>`).join('')}</div>`:''}
 <div class="rshare"><a class="cta" id="rwa" href="https://wa.me/?text=${encodeURIComponent('המסלול שלי בווייטנאם: '+R.stops.map(s=>byId(s.id).he+' '+s.n).join(' ← ')+'\n'+shareUrl())}" target="_blank" rel="noopener">שליחה בוואטסאפ</a><button class="ghost" id="rcopy">העתקת קישור</button></div>`:`<p class="rhint">בחרו מספר ימים ונבנה מסלול לפי הפרופיל שלכם. המערכת בוחרת אזורים לפי משך הטיול: בשבוע מתמקדים באזור אחד, ובשלושה שבועות אפשר את כל המדינה.</p>`}`;
 $('#rdays').oninput=e=>{$('#rdv').textContent=e.target.value};
 $('#rdays').onchange=e=>{R.days=+e.target.value;if(R.stops.length)fit();saveR();showRoute();};
 el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{R.land=b.dataset.l;if(R.stops.length){if(R.land&&!R.stops.find(s=>s.id===R.land))insertStop(R.land);else{R.stops=orderStops(R.stops.map(s=>s.id)).map(id=>R.stops.find(s=>s.id===id));fit();}}saveR();showRoute();});
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const id=b.dataset.m;R.must=R.must.includes(id)?R.must.filter(x=>x!==id):[...R.must,id];if(R.stops.length&&R.must.includes(id)&&!R.stops.find(s=>s.id===id))insertStop(id);saveR();showRoute();});
 $('#rgo').onclick=()=>{R.stops.forEach(s=>delete s.lock);autoRoute();ui={add:false,swap:-1};showRoute();};
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,a=b.dataset.a,s=R.stops[i];
  if(a==='+'){s.n=Math.min(9,s.n+1);s.lock=true;}if(a==='-'){s.n=Math.max(1,s.n-1);s.lock=true;}
  if(a==='x'){R.must=R.must.filter(x=>x!==s.id);R.stops.splice(i,1);fit();}
  if(a==='up'&&i)[R.stops[i-1],R.stops[i]]=[R.stops[i],R.stops[i-1]];if(a==='dn'&&i<R.stops.length-1)[R.stops[i+1],R.stops[i]]=[R.stops[i],R.stops[i+1]];
  if(a==='sw'){ui.swap=ui.swap===i?-1:i;showRoute();return;}
  saveR();showRoute();});
 el.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,id=b.dataset.sw;R.must=R.must.filter(x=>x!==R.stops[i].id);R.stops[i]={id,n:planDays(byId(id))};R.stops=orderStops(R.stops.map(s=>s.id)).map(x=>R.stops.find(s=>s.id===x));fit();ui.swap=-1;saveR();showRoute();});
 if($('#radd'))$('#radd').onclick=()=>{ui.add=!ui.add;showRoute();};
 el.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{insertStop(b.dataset.add);ui.add=false;showRoute();});
 if($('#rcut'))$('#rcut').onclick=e=>{e.preventDefault();R.stops=R.stops.filter(s=>s!==cut);fit();saveR();showRoute();};
 if($('#rcopy'))$('#rcopy').onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl());$('#rcopy').textContent='הקישור הועתק';}catch(e){prompt('העתיקו את הקישור:',shareUrl());}};
 $('#rback').onclick=()=>document.querySelector('.tab[data-view=map]').click();
 drawRoute();
}
function drawRoute(){
 if(!map||!map.isStyleLoaded||!map.isStyleLoaded()){setTimeout(drawRoute,400);return;}
 const coords=R.stops.map(s=>byId(s.id).ll);
 const data={type:'FeatureCollection',features:coords.length>1?[{type:'Feature',geometry:{type:'LineString',coordinates:coords}}]:[]};
 if(map.getSource('route'))map.getSource('route').setData(data);
 else{map.addSource('route',{type:'geojson',data});map.addLayer({id:'route-glow',type:'line',source:'route',paint:{'line-color':'#f5a524','line-width':10,'line-opacity':.18,'line-blur':4}});map.addLayer({id:'route',type:'line',source:'route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#f5a524','line-width':3,'line-dasharray':[2,1.5]}});}
 for(const d of D){const el=pins[d.id];if(!el)continue;const i=R.stops.findIndex(s=>s.id===d.id);el.classList.toggle('inroute',i>=0);el.dataset.n=i>=0?i+1:'';el.classList.toggle('dim',R.stops.length>0&&i<0);}
}
function clearRoute(){if(map&&map.getSource&&map.getSource('route'))map.getSource('route').setData({type:'FeatureCollection',features:[]});for(const d of D){const el=pins[d.id];if(el){el.classList.remove('inroute');el.dataset.n='';}}refreshPins();}


/* ---------- טיפים וויזה ---------- */
const AIR={HAN:'האנוי',SGN:'הו צ\'י מין',DAD:'דה נאנג',PQC:'פו קוק'};
function avUrl(to,d1,d2){const p=party();const kids=p.ch.filter(a=>a>=2).length,inf=p.ch.filter(a=>a<2).length;
 const dm=s=>{const[y,m,d]=s.split('-');return d+m;};
 return 'https://www.aviasales.com/search/TLV'+dm(d1)+to+(d2?dm(d2):'')+p.ad+(kids||inf?''+kids+inf:'');}
function showTips(){
 const T=window.VP_TIPS;if(!T)return;
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 let done={};try{done=JSON.parse(localStorage.getItem('vp_check')||'{}')}catch(e){}
 const today=new Date(Date.now()+30*864e5).toISOString().slice(0,10),back=new Date(Date.now()+44*864e5).toISOString().slice(0,10);
 const kos=prof&&prof.kosher&&prof.kosher!=='none';
 const sec=(id,t,body,open)=>`<details class="tsec"${open?' open':''} id="t-${id}"><summary>${t}</summary><div class="tbody">${body}</div></details>`;
 el.innerHTML=`<button class="back" id="tback">→ חזרה למפה</button><h2>טיפים וויזה</h2><p>כל מה שצריך לסגור לפני הנסיעה. המידע נבדק ב${esc(T.checked)}.</p>
 ${sec('visa','ויזה',`<ul class="tl">${T.visa.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul><a class="cta tcta" href="https://evisa.gov.vn" target="_blank" rel="noopener">לפורטל הוויזה הרשמי</a><p class="srcs">מקורות: ${T.visaSrc.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`,true)}
 ${sec('fly','טיסות מישראל',`<h4>טיסות ישירות</h4><ul class="tl">${T.flights.direct.map(f=>`<li><b>${esc(f[0])} · ${esc(f[1])}</b>${esc(f[2])}</li>`).join('')}</ul><p class="tnote">${esc(T.flights.directNote)}</p>
  <h4>עם עצירה</h4><ul class="tl">${T.flights.connect.map(f=>`<li><b>דרך ${esc(f[0])}</b><small>${esc(f[1])}</small>${esc(f[2])}</li>`).join('')}</ul><p>${esc(T.flights.inside)}</p>
  <div class="fsearch"><h4>חיפוש טיסה</h4><label>לאן<select id="fto">${Object.entries(AIR).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
  <label>הלוך<input type="date" id="fd1" value="${today}"></label><label>חזור<input type="date" id="fd2" value="${back}"></label>
  <a class="cta tcta" id="fgo" href="#" target="_blank" rel="noopener">חיפוש טיסות</a><small>החיפוש נפתח באתר השוואת הטיסות Aviasales, ל-${party().ad} מבוגרים${party().ch.length?' ו-'+party().ch.length+' ילדים ותינוקות':''}.</small></div>`)}
 ${sec('move','איך מתניידים',`<ul class="tl">${T.transport.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul>`)}
 ${sec('apps','אפליקציות שכדאי להתקין',`<ul class="tl">${T.apps.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul>`)}
 ${sec('check','צ\'ק ליסט לנסיעה',T.checklist.map((g,gi)=>`<h4>${esc(g[0])}</h4>${g[1].map((x,xi)=>{const k=gi+'-'+xi;return `<label class="chk"><input type="checkbox" data-c="${k}"${done[k]?' checked':''}><span>${esc(x)}</span></label>`}).join('')}`).join('')+'<small>הסימונים נשמרים בדפדפן שלכם.</small>')}
 ${sec('pack','מה לארוז',`<h4>בכל עונה</h4><ul class="dots">${T.packing.base.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${T.packing.season.map(v=>`<h4>${esc(v[0])}</h4><p>${esc(v[1])}</p>`).join('')}`)}
 ${sec('tet','חג טט',`<p>${esc(T.tet)}</p>`)}
 ${kos?sec('kosher','כשרות בווייטנאם',`<p>בתי חב"ד עם אוכל כשר יש בהאנוי, בסאפה, בהוי אן ובהו צ'י מין, בהשגחת Kosher Vietnam. לשאר היעדים אפשר להזמין משלוח מ-Kosher Saigon. הפרטים המלאים מופיעים בדף כל יעד.</p><a href="https://www.jewishvietnam.com/5158433" target="_blank" rel="noopener">חב"ד וייטנאם ↗</a>`):''}
 ${sec('sos','חירום',`<div class="sos">${T.emergency.map(e=>`<div><b>${esc(e[1])}</b><span>${esc(e[0])}</span></div>`).join('')}</div><p><a href="${esc(T.embassy[1])}" target="_blank" rel="noopener">${esc(T.embassy[0])} ↗</a></p>`)}`;
 const upd=()=>{$('#fgo').href=avUrl($('#fto').value,$('#fd1').value,$('#fd2').value);};
 ['fto','fd1','fd2'].forEach(i=>$('#'+i).onchange=upd);upd();
 el.querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{done[c.dataset.c]=c.checked;try{localStorage.setItem('vp_check',JSON.stringify(done))}catch(e){}});
 $('#tback').onclick=()=>document.querySelector('.tab[data-view=map]').click();
 $('#panel').scrollTop=0;
}

/* ---------- ניווט ---------- */
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));
 if(t.dataset.view==='route'){curDest=null;showRoute();}
 else if(t.dataset.view==='tips'){clearRoute();curDest=null;showTips();}
 else{clearRoute();$('#panel').classList.remove('sheet');document.body.classList.remove('sheet-open');$('#pdest').hidden=true;$('#pintro').hidden=false;}
});
$('#recBtn').onclick=()=>{document.querySelector('.tab[data-view=route]').click();if(!R.stops.length){autoRoute();showRoute();}};

renderFilters();initMap();applyProfile();
if(readHash()){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.view==='route'));showRoute();}
if(!prof&&!location.hash.startsWith('#r='))openQuiz();
}
