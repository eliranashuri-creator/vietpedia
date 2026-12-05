/* LinoTrip 2 - גרסת צד. מסלול שלם ממשפט אחד: יום אחרי יום, מעברים, לינה, תקציב ומוכנות להזמנה.
   כל הנתונים מגיעים מאותם קבצים של האתר הראשי (data2.js). שום דבר כאן לא נוגע באפליקציה הקיימת. */
'use strict';
(()=>{
const W=window,D=W.VP_DEST||[];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=id=>D.find(d=>d.id===id);
const UP='../';
const MON=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const DOW=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
const LIKES=[['nature','טבע ונופים','leaf'],['food','אוכל','bowl'],['culture','תרבות והיסטוריה','temple'],['beach','חופים','sun'],['adventure','הרפתקאות','bolt'],['relax','מנוחה','moon'],['nightlife','חיי לילה','spark']];
const WHO={couple:'זוג',solo:'לבד',friends:'חברים',family:'משפחה',seniors:'זוג בגיל הזהב'};
const TIER={low:'משתלם',mid:'נוח ומעוצב',high:'יוקרה'};
const PACE={slow:'רגוע',mid:'מאוזן',fast:'אינטנסיבי'};
const REG3=d=>d.region==='צפון'?'N':d.region==='מרכז'?'C':'S';
const ORD=['hanoi','hagiang','caobang','sapa','halong','ninhbinh','phongnha','hue','danang','hoian','quynhon','nhatrang','dalat','muine','hcmc','mekong','condao','phuquoc'];
const MOUNT={hagiang:1,caobang:1,sapa:1,dalat:1,phongnha:1};
const ISLAND={phuquoc:1,condao:1};
const BLOC={halong:2.2,phuquoc:1.25,condao:1.3,hanoi:1.1,hcmc:1.1,danang:1.05,hoian:1.05,hagiang:.75,caobang:.7,phongnha:.85,mekong:.8,ninhbinh:.9,muine:.95};
// שדות תעופה: [קוד, שם, שעות מהיעד לשדה]
const APT={hanoi:['HAN','נוי באי',.75],halong:['HAN','נוי באי',3],ninhbinh:['HAN','נוי באי',2.5],sapa:['HAN','נוי באי',5.5],hagiang:['HAN','נוי באי',6.5],caobang:['HAN','נוי באי',6.5],phongnha:['VDH','דונג הוי',1],hue:['HUI','פו באי',.5],danang:['DAD','דה נאנג',.3],hoian:['DAD','דה נאנג',.9],quynhon:['UIH','פו קאט',.8],nhatrang:['CXR','קאם ראן',.8],dalat:['DLI','ליין קואנג',.6],muine:['SGN','טאן סון נהאט',4],hcmc:['SGN','טאן סון נהאט',.6],mekong:['VCA','קאן טו',.4],phuquoc:['PQC','פו קוק',.3],condao:['VCS','קון דאו',.3]};
const APLL={HAN:[105.80,21.22],SGN:[106.66,10.82],DAD:[108.20,16.05],HUI:[107.70,16.40],VDH:[106.59,17.52],UIH:[109.04,13.95],CXR:[109.22,11.99],DLI:[108.37,11.75],VCA:[105.71,10.09],PQC:[103.99,10.17],VCS:[106.63,8.73]};
const APN={HAN:'האנוי',SGN:'הו צ׳י מין',DAD:'דה נאנג',HUI:'הואה',VDH:'דונג הוי',UIH:'קווי נון',CXR:'נה טראנג',DLI:'דה לאט',VCA:'קאן טו',PQC:'פו קוק',VCS:'קון דאו'};
// קווים ישירים (מאומתים באתר הראשי, נובמבר 2026)
const FRT=new Set(['HAN-SGN','DAD-HAN','DAD-SGN','HAN-HUI','HUI-SGN','HAN-VDH','SGN-VDH','CXR-VDH','HAN-UIH','SGN-UIH','CXR-HAN','CXR-SGN','CXR-DAD','CXR-PQC','DLI-HAN','DLI-SGN','DAD-DLI','DLI-VCA','HAN-VCA','DAD-VCA','PQC-VCA','VCA-VCS','HAN-PQC','PQC-SGN','DAD-PQC','SGN-VCS']);
const INTL=['HAN','SGN','DAD','PQC','CXR'];
const G12={hanoi:'hanoi',halong:'halong-bay',ninhbinh:'ninh-binh',sapa:'sapa',hagiang:'ha-giang',caobang:'cao-bang',phongnha:'phong-nha',hue:'hue',danang:'da-nang',hoian:'hoi-an',quynhon:'quy-nhon',nhatrang:'nha-trang',dalat:'da-lat',muine:'mui-ne',hcmc:'ho-chi-minh-city',mekong:'can-tho',phuquoc:'phu-quoc',condao:'con-dao'};
const KLH={hanoi:'34|Hanoi',halong:'486|Ha Long',ninhbinh:'30135|Ninh Binh',sapa:'290|Sapa',hagiang:'22489|Ha Giang',caobang:'27008|Cao Bang',phongnha:'8304|Phong Nha Cave|place|50056104|17.5813312,106.2834643',hue:'35|Hue',danang:'74|Da Nang',hoian:'75|Hoi An',quynhon:'402|Quy Nhon',nhatrang:'208|Nha Trang',dalat:'207|Da Lat',muine:'556|Phan Thiet',hcmc:'33|Ho Chi Minh',mekong:'5661|Can Tho',phuquoc:'130|Phu Quoc',condao:'27791|Con Dao'};
const TPM={k:[137,4110],av:[100,4114],kt:[1,647],ys:[224,5998]};
const tp=(k,u)=>{const c=TPM[k];return `https://tp.media/r?campaign_id=${c[0]}&marker=815182&p=${c[1]}&trs=611489&u=${encodeURIComponent(u)}`;};
const FAIR='מזמינים מראש במחיר ידוע וסגור, בלי להתמקח במקום, והאישור מגיע לנייד.';

/* ---------- אייקונים (קו דק, אחיד) ---------- */
const IC={
 leaf:'<path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14zM5 19l7-7"/>',bowl:'<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',temple:'<path d="M3 21h18M5 21V11M19 21V11M9 21v-6h6v6M2 11l10-7 10 7z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',moon:'<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
 plane:'<path d="M2 16l20-8-8 13-3-6zM11 15l3-4"/>',bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".8"/><circle cx="16" cy="14.5" r=".8"/>',boat:'<path d="M3 17l2 4h14l2-4zM12 3v11M12 4l6 9H12"/>',
 bed:'<path d="M3 18V7M3 13h18v5M21 18v-3a3 3 0 0 0-3-3h-7v1"/><circle cx="7" cy="10.5" r="1.5"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 check:'<path d="M5 12l5 5 9-10"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',share:'<path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
 chev:'<path d="M15 6l-6 6 6 6"/>',sim:'<path d="M7 3h7l4 4v14H7z"/><rect x="9.5" y="11" width="6" height="6" rx="1"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',doc:'<path d="M7 3h7l4 4v14H7zM14 3v4h4M9 12h6M9 16h6"/>',car:'<path d="M3 13l2-6h14l2 6v5H3zM3 13h18"/><circle cx="7" cy="16" r="1"/><circle cx="17" cy="16" r="1"/>',
 food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 4-3 7h3v11"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',wallet:'<path d="M3 7h16v12H3zM3 7l12-4v4M15 13h2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 swap:'<path d="M7 7h11l-3-3M17 17H6l3 3"/>',map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',ring:'<circle cx="12" cy="12" r="9"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',people:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M18 20a6 6 0 0 0-3-5"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',note:'<path d="M5 4h14v12l-4 4H5zM15 20v-4h4M8 9h8M8 13h5"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="M9 21l2-7 3 3v5M8 12l3-5 4 1 3 4"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;

/* ---------- זמן ותאריכים ---------- */
const iso=z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0');
const dOf=s=>new Date(s+'T12:00');
const addD=(s,k)=>{const z=dOf(s);z.setDate(z.getDate()+k);return iso(z);};
const fmtD=s=>{const z=dOf(s);return `${DOW[z.getDay()]} ${z.getDate()}.${z.getMonth()+1}`;};
const fmtL=s=>dOf(s).toLocaleDateString('he-IL',{day:'numeric',month:'long'});
const today=()=>{const z=new Date();z.setHours(12,0,0,0);return iso(z);};
const daysTo=s=>Math.round((dOf(s)-dOf(today()))/864e5);

/* ---------- מצב ---------- */
const KEY='lt2_trip';
const P0={who:'couple',ad:2,kids:[],days:14,month:0,likes:['nature','food'],tier:'mid',pace:'mid',start:''};
let T=null;// {p, stops:[{id,n}], excl:{id:[i]}, done:{}, auto:true}
let VIEW='plan',DRAFT=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(T));}catch(e){}};
function load(){
 const h=location.hash.match(/#t=([\w-]+)/);
 if(h){try{const j=JSON.parse(decodeURIComponent(escape(atob(h[1].replace(/-/g,'+').replace(/_/g,'/')))));if(valid(j)){T=j;T.done=T.done||{};save();history.replaceState(null,'',location.pathname);return;}}catch(e){}}
 try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(valid(j))T=j;}catch(e){}}
const valid=j=>j&&j.p&&Array.isArray(j.stops)&&j.stops.every(s=>byId(s.id)&&s.n>0&&s.n<30);
const shareUrl=()=>{const j=JSON.stringify({p:T.p,stops:T.stops,excl:T.excl||{},sel:T.sel||{},lock:T.lock||{},notes:T.notes||{}});return location.origin+location.pathname+'#t='+btoa(unescape(encodeURIComponent(j))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};

/* ---------- פרופיל ---------- */
const youngest=p=>p.kids&&p.kids.length?Math.min(...p.kids):null;
const pax=p=>p.ad+p.kids.length;
const paxPay=p=>p.ad+p.kids.filter(a=>a>=2).length;
function startOf(p){if(p.start&&daysTo(p.start)>=0)return p.start;const t=dOf(today());
 if(p.month){let z=new Date(t.getFullYear(),p.month-1,10,12);if((z-t)/864e5<21)z=new Date(t.getFullYear()+1,p.month-1,10,12);return iso(z);}
 return addD(today(),45);}
const monthOf=p=>p.month||(dOf(startOf(p)).getMonth()+1);

/* ---------- נתונים ליעד ---------- */
function atts(d){const C=(W.VP_CONTENT||{})[d.id]||{do:[]};const A=(W.VP_ATTR||{})[d.id]||[];const L=(W.VP_LURE||{})[d.id]||[];const VI=((W.VP_VI||{}).att||{})[d.id]||[];
 const out=C.do.map((x,i)=>({...(A[i]||{}),n:x[0],t:L[i]||x[1],i}));A.slice(C.do.length).forEach((a,j)=>out.push({...a,t:L[C.do.length+j]||a.t,i:C.do.length+j}));
 const cost=(W.VP_COST||{})[d.id]||[];out.forEach(x=>{x.vi=VI[x.i]||'';if(x.c==null&&cost[x.i])x.c=cost[x.i];});return out.filter(x=>x.n);}
const CR=W.VP_CREDITS||{};
function photos(d){const loc=k=>{const c=CR[k]||{};return{u:UP+'img/dest/'+k+'.webp',s:UP+'img/dest/s/'+k+'-m.webp',by:c.by,lic:c.lic,src:c.src};};
 const ln=(W.VP_LOCAL||{})[d.id]||[];const ex=(W.VP_EXTRA||{})[d.id]||[];const ai=(W.VP_AIPLACES||{})[d.id]||[];
 return [{...loc(d.id+'-hero'),a:null},...ln.map(([n,a])=>({...loc(d.id+'-'+n),a})),...ex.map(e=>({u:e.u,s:e.s,by:e.by,lic:e.lic,src:e.src,a:e.a})),
  ...ai.map(a=>{const x=W.VP_AIPIMG?W.VP_AIPIMG(d.id,a):null;return x?{u:UP+x.u,s:UP+(x.m||x.s),ai:1,a}:null;}).filter(Boolean)];}
const hero=d=>photos(d)[0];
const photoOf=(d,i)=>photos(d).find(p=>p.a===i);
const cleanBy=b=>String(b||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim().slice(0,60);
const credit=p=>!p?'':p.ai?'<span class="ai">הדמיית AI</span>':p.by?`<span class="cr">צילום: ${esc(cleanBy(p.by))} · ${esc(p.lic||'')}</span>`:'';
const seasonG=(d,m)=>{const S=(W.VP_SEASON||{})[d.id];return S&&m?(S.m[m-1]||'G'):'G';};
const seasonT=(d,m)=>{const S=(W.VP_SEASON||{})[d.id];return S&&S.t&&S.t[m]||'';};
const SGL={G:'עונה מצוינת',O:'עונה סבירה',B:'פחות מומלץ בחודש הזה'};

/* ---------- סיורים להזמנה ---------- */
function tours(d,p){const y=youngest(p);return ((W.VP_TOURS||{})[d.id]||[]).filter(t=>!(y!=null&&t.ma&&y<t.ma))
 .map(t=>({...t,sc:t.tg.filter(g=>p.likes.includes(g)).length*2+(p.who==='family'&&t.fam?1.5:0)+t.r/2})).sort((a,b)=>b.sc-a.sc);}
const tourUrl=t=>tp('k','https://www.klook.com/en-US/activity/'+String(t.k).split('-')[0]+'/');

/* ---------- האלגוריתם: אילו יעדים ---------- */
const SF={G:1,O:.72,B:.38};
function fitD(d,p){const m=monthOf(p);let s=(d.tier==='core'?1.25:1)*(1+.42*p.likes.filter(t=>d.tags.includes(t)).length)*SF[seasonG(d,m)];
 const y=youngest(p);
 if(y!=null&&y<12&&d.id==='hagiang')s*=.05;if(y!=null&&y<8&&d.id==='caobang')s*=.4;
 if(p.who==='family'&&['phuquoc','danang','hoian','halong','nhatrang'].includes(d.id))s*=1.2;
 if(p.who==='seniors'&&MOUNT[d.id])s*=.55;
 if(p.who==='friends'&&['hagiang','phongnha','hcmc','hanoi'].includes(d.id))s*=1.15;
 if((p.who==='couple')&&['hoian','halong','dalat','phuquoc','ninhbinh'].includes(d.id))s*=1.12;
 if(p.who==='solo'&&['hanoi','hoian','hagiang','dalat'].includes(d.id))s*=1.1;
 if(d.id==='condao')s*=.55;if(d.id==='quynhon'||d.id==='caobang')s*=.85;
 return s;}
function recN(d,p){let n=d.days[1];if(p.pace==='slow')n=Math.min(d.days[2],n+1);if(p.pace==='fast')n=d.days[0];
 if(p.likes.filter(t=>d.tags.includes(t)).length>=2&&p.pace!=='fast')n=Math.min(d.days[2],n+1);return n;}
const ordIx=id=>ORD.indexOf(id);
function fill(regs,nights,p){
 const C=D.filter(d=>regs.includes(REG3(d))).map(d=>({d,s:fitD(d,p)})).filter(o=>o.s>=.45).sort((a,b)=>b.s-a.s);
 let left=nights;const out=[];const has=id=>out.some(x=>x.id===id);
 const put=o=>{out.push({id:o.d.id,n:o.d.days[0],s:o.s,d:o.d});left-=o.d.days[0];};
 for(const r of regs){const o=C.find(x=>REG3(x.d)===r&&x.d.days[0]<=left&&!has(x.d.id));if(o)put(o);}
 const sumRec=()=>out.reduce((a,x)=>a+recN(x.d,p),0);
 const cap=Math.max(regs.length,Math.round(nights/(p.pace==='fast'?2.2:p.pace==='slow'?3:2.4)));
 for(const o of C){if(has(o.d.id)||o.d.days[0]>left)continue;if(sumRec()>=nights||out.length>=cap)break;if(out.length>=2&&o.s<.9)continue;put(o);}
 // לילות שנשארו: קודם עד ההמלצה, אחר כך עד המקסימום, לפי ההתאמה
 let g=60;while(left>0&&g--){const c=out.filter(x=>x.n<recN(x.d,p)).sort((a,b)=>b.s-a.s)[0]||out.filter(x=>x.n<x.d.days[2]).sort((a,b)=>b.s-a.s)[0]||out.filter(x=>x.n<x.d.days[2]+2).sort((a,b)=>b.s-a.s)[0];if(!c)break;c.n++;left--;}
 let v=out.reduce((a,x)=>a+x.s*Math.pow(x.n,.55),0)-out.length*.6-left*1.5;
 if(!regs.every(r=>out.some(x=>REG3(x.d)===r)))v-=4;
 if(regs.length>1&&nights<12)v-=(regs.length-1)*1.4;if(regs.includes('N')&&regs.includes('S')&&!regs.includes('C'))v-=.8;
 const stops=out.map(x=>({id:x.id,n:x.n})).sort((a,b)=>ordIx(a.id)-ordIx(b.id));
 return {stops,v};}
function autoRoute(p){const nights=Math.max(2,p.days-1);
 const combos=[['N'],['C'],['S'],['N','C'],['C','S'],['N','S'],['N','C','S']];
 const ok=c=>c.length===1?nights<=11:c.length===2?nights>=7&&nights<=22:nights>=14;
 let best=null;for(const c of combos){if(!ok(c))continue;const r=fill(c,nights,p);if(r.stops.length&&(!best||r.v>best.v))best=r;}
 return best?best.stops:[{id:'hanoi',n:nights}];}

/* ---------- מעברים ---------- */
const kmLL=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b[1]-a[1])*r,dn=(b[0]-a[0])*r;const x=Math.sin(dl/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x));};
const RJ=(a,b)=>{const J=W.VP_RJ||{};return J[a+'>'+b]||J[b+'>'+a]||null;};
function flyPath(A,B){if(A===B)return null;if((A==='HUI'&&B==='DAD')||(A==='DAD'&&B==='HUI'))return null;const k=(x,y)=>[x,y].sort().join('-');
 if(FRT.has(k(A,B)))return [A,B];for(const H of ['HAN','SGN','DAD'])if(H!==A&&H!==B&&FRT.has(k(A,H))&&FRT.has(k(H,B)))return [A,H,B];return null;}
function leg(a,b,p){
 const pp=paxPay(p);const r=RJ(a.id,b.id);const roadKm=r?r[0]:kmLL(a.ll,b.ll)*1.35;const roadH=r?r[1]*1.2+.4:roadKm/48+(MOUNT[a.id]||MOUNT[b.id]?1:.3);
 const A=APT[a.id],B=APT[b.id];const fp=A&&B?flyPath(A[0],B[0]):null;
 let flyH=null;if(fp){flyH=A[2]+1.6+.4+B[2];for(let i=1;i<fp.length;i++)flyH+=kmLL(APLL[fp[i-1]],APLL[fp[i]])/700+.45;if(fp.length>2)flyH+=2.2;}
 const island=ISLAND[a.id]||ISLAND[b.id];
 if(fp&&(island||(roadH>7.5&&flyH<roadH-1.5))){const lo=Math.round((fp.length>2?70:40)+A[2]*4+B[2]*4),hi=Math.round((fp.length>2?150:95)+A[2]*8+B[2]*8);
  return {k:'fly',ic:'plane',mode:fp.length>2?`טיסה עם החלפה ב${APN[fp[1]]}`:'טיסה ישירה',h:flyH,lo,hi,
   det:`${A[2]>=1?`נסיעה לשדה ${APN[A[0]]}, `:''}טיסה ל${APN[B[0]]}${B[2]>=1?`, ומשם כ-${Math.round(B[2])} שעות ל${b.he}`:''}`,from:A[0],to:B[0]};}
 const bh=roadH*1.15;
 if(a.id==='hanoi'&&b.id==='halong'||a.id==='halong'&&b.id==='hanoi')return {k:'bus',ic:'bus',mode:'הסעה של חברת השייט',h:bh,lo:0,hi:15,det:'ברוב השייטים ההסעה מהאנוי כלולה או בתוספת קטנה. אם לא, מיניבוס VIP מהרובע העתיק.'};
 const night=bh>=8.5;const lo=Math.max(5,Math.round(roadKm*.035)),hi=Math.max(9,Math.round(roadKm*.065));
 return {k:'bus',ic:'bus',mode:night?'אוטובוס שינה (בלילה)':pp<=2?'מיניבוס VIP או אוטובוס':'מיניבוס, או רכב פרטי לקבוצה',h:bh,lo,hi,night,
  det:night?'נוסעים בלילה ומגיעים בבוקר, וחוסכים יום':pp>=4?'מ-4 נוסעים רכב פרטי עם נהג משתלם כמעט כמו מושבים, ועוצר איפה שרוצים':'איסוף מהמלון ברוב החברות. מזמינים יום-יומיים לפני'};}
const hTxt=h=>h<1?'פחות משעה':h<1.5?'כשעה':`כ-${Math.round(h)} שעות`;

/* ---------- הלוח: יום אחרי יום ---------- */
const durW=x=>{const t=x.dur||'';if(/חצי יום/.test(t))return 2;if(/לילה|יום/.test(t))return 3;if(/[3-9]\s*שעות|שעתיים-שלוש/.test(t))return 2;return 1;};
/* מתי ביום מתאים לעשות כל דבר: לפי משך, שם ותיאור */
const SL=['m','n','a','e'];const SLN={m:'בוקר',n:'צהריים',a:'אחר הצהריים',e:'ערב'};
function slotFit(x){const t=(x.n||'')+' '+(x.t||'')+' '+(x.dur||'');
 if(/לילה/.test(x.dur||''))return ['m'];
 if(/שוק לילה|בערב|ערב|לילה|שקיעה|מופע|תיאטרון|בר |ברים|רופטופ|פנסים|מוארים|חיי לילה|מסיבה/.test(t))return /שקיעה/.test(t)?['a','e']:['e'];
 if(/זריחה|בוקר מוקדם|טרק|טיפוס|הליכה ארוכה|מצודה|מקדש|פגודה|קבר|מוזיאון|מאוזוליאום|שוק(?! לילה)/.test(t))return ['m','n'];
 if(/חוף|בריכה|ספא|מסאז'|ים /.test(t))return ['a','n'];
 if(durW(x)>=2)return ['m','n'];
 return ['n','a','m'];}
/* כל יום מחולק לשעות. לכל שעה: פעילות אחת (או זמן רגוע). מה שנבחר בשעה אחת לא מוצע באף שעה אחרת */
function daySlots(kind,lg){if(kind==='full')return ['m','n','a','e'];if(kind==='arrive')return ['e'];if(!lg)return ['e'];return lg.h<=2.5?['n','a','e']:lg.h<=5?['a','e']:['e'];}
let POOL={};
/* כמה זמן כל פעילות לוקחת (בשעות), לפי הטקסט שלה */
function durH(x){const t=x.dur||'';if(/לילה/.test(t))return 12;if(/חצי יום/.test(t))return 4;if(/יום/.test(t))return 7;
 const m=t.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*שעות/);if(m)return (+m[1]+ +m[2])/2;const m2=t.match(/(\d+(?:\.\d+)?)\s*שעות/);if(m2)return +m2[1];
 if(/שעתיים-שלוש/.test(t))return 2.5;if(/שעה-שעתיים/.test(t))return 1.5;if(/שעתיים/.test(t))return 2;if(/כשעה|שעה/.test(t))return 1;if(/כמה שעות/.test(t))return 3;if(/דקות/.test(t))return .75;return 1.5;}
const CAP={m:4,n:2.5,a:3.5,e:4};
const fmtH=h=>h===Math.round(h)?String(h):h.toFixed(1).replace('.0','');
/* כל שעה ביום מחזיקה כמה פעילויות, כל עוד יש זמן. מה שלא נגמר בשעה שלו ממשיך לשעה הבאה */
function buildPlan(){POOL={};const p=T.p;const S=T.stops;const st0=startOf(p);let dayNo=1;let date=st0;const days=[];const legs=[];
 const entry=entryAp(),exit=exitAp();T.sel=T.sel||{};T.lock=T.lock||{};const lim=p.pace==='fast'?3:p.pace==='slow'?1:2;
 Object.keys(T.sel).forEach(k=>{const v=T.sel[k];if(v==='free')T.sel[k]=[];else if(typeof v==='number')T.sel[k]=[v];});
 S.forEach((s,k)=>{const d=byId(s.id);const lg=k?leg(byId(S[k-1].id),d,p):null;if(lg)legs.push({a:S[k-1].id,b:s.id,date,...lg});
  const y=youngest(p);const all0=atts(d).filter(x=>!(y!=null&&x.m&&y<x.m));const boats=all0.filter(x=>x.boat).map(x=>x.n);
  const TR=tours(d,p);const all=all0.filter(x=>!x.boat).map(x=>({...x,tour:TR.find(t=>t.a.includes(x.i))||null,incl:/לילה/.test(x.dur||'')?boats:null,fit:slotFit(x),h:durH(x)}));
  const pre=s.id+':';const chosen=new Map();Object.entries(T.sel).forEach(([kk,v])=>{if(kk.startsWith(pre)&&Array.isArray(v)){const n=+kk.split(':')[1];if(n<s.n)v.forEach(i=>chosen.set(i,kk));}});
  const used=new Set();
  for(let j=0;j<s.n;j++){
   const kind=j===0?(k===0?'arrive':'move'):'full';const SL0=daySlots(kind,j===0?lg:null);let acts=0,carry=0,carryX=null;const slots=[],items=[];
   SL0.forEach((sl,ix)=>{const key=`${s.id}:${j}:${sl}`;const cap=CAP[sl];let usedH=0;const cont=[];const nx=SL0[ix+1];
    if(carry>0&&sl!=='e'){const c=Math.min(carry,cap);usedH+=c;carry-=c;cont.push({x:carryX,h:c});}else if(sl==='e'){carry=0;}
    const ex=T.sel[key];const list=[];
    if(Array.isArray(ex)){ex.forEach(i=>{const x=all.find(z=>z.i===i);if(x&&!used.has(x.i))list.push(x);});}
    else{const free=x=>!used.has(x.i)&&!chosen.has(x.i);const cands=all.filter(x=>x.fit.includes(sl)&&free(x)).sort((a,b)=>a.fit.indexOf(sl)-b.fit.indexOf(sl));
     const ok=sl==='n'&&lim<3?(SL0[0]==='n'&&acts<1):acts<lim;
     if(usedH<cap*.6){if(sl==='e'){const x=cands.find(x=>x.fit[0]==='e');if(x)list.push(x);}else if(ok&&cands[0])list.push(cands[0]);}}
    list.forEach(x=>{used.add(x.i);if(sl!=='e')acts++;items.push({...x,s:sl});const room=Math.max(0,cap-usedH);if(x.h>room&&nx&&nx!=='e'&&!list.slice(list.indexOf(x)+1).length){usedH=cap;carry+=x.h-room;carryX=x;}else usedH+=x.h;});
    slots.push({s:sl,key,list,cont,usedH,cap});});
   days.push({no:dayNo,date,id:s.id,kind,leg:j===0?lg:null,slots,items,stopIx:k,nightIx:j,food:foodFor(d,j)});
   if(j===s.n-1)POOL[s.id]=all.filter(x=>!used.has(x.i));
   dayNo++;date=addD(date,1);}
 });
 days.push({no:dayNo,date,id:S[S.length-1].id,kind:'home',items:[],slots:[],food:null});
 return {days,legs,entry,exit,start:st0,end:date};}
function foodFor(d,j){const F=(W.VP_FOOD||{})[d.id];if(F){const L=['loc','bib','fam','green','star'].flatMap(k=>(F[k]||[]).map(x=>({n:x[0],t:x[1],k})));if(L.length)return L[j%L.length];}
 if(j===0){const dish=(W.VP_DISH||{})[d.id];if(dish)return {n:'מה לטעום כאן',t:dish,k:'dish'};}return null;}
const FK={loc:'המקומיים ממליצים',bib:'ביב גורמן של מישלן',fam:'מוסד מפורסם',green:'כוכב ירוק של מישלן',star:'כוכב מישלן',dish:'מנות מקומיות'};
function nearIntl(id){const A=APT[id];if(A&&INTL.includes(A[0]))return A[0];const d=byId(id);return REG3(d)==='N'?'HAN':REG3(d)==='C'?'DAD':'SGN';}
const entryAp=()=>nearIntl(T.stops[0].id);
const exitAp=()=>nearIntl(T.stops[T.stops.length-1].id);

/* ---------- תקציב (אומדן) ---------- */
function budget(){const B=W.VP_BUDGET||{low:[15,10,5,8],mid:[45,22,10,18],high:[130,50,25,40]};const p=T.p;const c=B[p.tier]||B.mid;
 const kids=p.kids.filter(a=>a>=2);const ppl=p.ad+kids.length;
 let u;if(p.ad===1)u=.85;else{const pr=Math.floor(p.ad/2),odd=p.ad%2;u=(pr-odd)+odd*1.3;}u+=kids.length*.25;const lf=u*2/Math.max(1,ppl);
 const kf=(p.ad+kids.reduce((t,a)=>t+(a<12?.6:1),0))/Math.max(1,ppl);
 const nights=T.stops.reduce((a,s)=>a+s.n,0);
 const lodge=T.stops.reduce((a,s)=>a+s.n*c[0]*lf*(BLOC[s.id]||1),0);const food=nights*c[1]*kf,local=nights*c[2]*kf,act=nights*c[3]*kf;
 const L=PLAN.legs;const tl=L.reduce((a,l)=>a+l.lo,0),th=L.reduce((a,l)=>a+l.hi,0);const extra=40;
 const base=lodge+food+local+act+extra;const lo=Math.round((base*.88+tl)/10)*10,hi=Math.round((base*1.15+th)/10)*10;
 return {lo,hi,ppl,nights,parts:[['לינה',lodge,'bed'],['אוכל',food,'food'],['תחבורה מקומית',local,'car'],['אטרקציות וסיורים',act,'star'],['מעברים בין יעדים',(tl+th)/2,'bus'],['ויזה ו-eSIM',extra,'doc']]};}


/* ---------- לוח היעד: ימים × שעות, ורשימת פעילויות לגרירה ---------- */
let PLACING=null,NOCLICK=false;// {id,i}
const SLS={m:'בוקר',n:'צהריים',a:'אחה״צ',e:'ערב'};
function boardHTML(d,s){const DD=PLAN.days.filter(x=>x.id===d.id&&x.kind!=='home');T.lock=T.lock||{};T.notes=T.notes||{};
 const pl=PLACING&&PLACING.id===d.id?atts(d).find(x=>x.i===PLACING.i):null;const plFit=pl?slotFit(pl):[];
 const cell=(dy,sl)=>{const L=!!T.lock[sl.key];const fitC=pl?(plFit.includes(sl.s)?' fit':' unfit'):'';const over=sl.usedH>sl.cap+.75;
  const cont=sl.cont.map(c=>`<div class="cc">${ic('clock')} ממשיכים: ${esc(c.x.n)}</div>`).join('');
  const its=sl.list.map(x=>{const ph=photoOf(d,x.i);return `<div class="cpi"><div class="cp${L?'':' drag'}" data-hl="${d.id}:${x.i}" ${L?'':`data-drag="${d.id}:${x.i}" data-from="${sl.key}"`}><i class="no">${x.i+1}</i>${ph?`<img src="${esc(ph.s)}" alt="" loading="lazy">`:''}<span><b>${esc(x.n)}</b><small>${esc(x.dur||'')}${x.fit.includes(sl.s)?'':` · לרוב ב${SLS[x.fit[0]]}`}</small></span>${L?'':`<button type="button" class="cbtn sm" data-clr="${sl.key}|${x.i}" aria-label="להוציא את ${esc(x.n)}">${ic('x')}</button>`}</div>${x.tour?`<a class="cbk" href="${esc(tourUrl(x.tour))}" target="_blank" rel="sponsored noopener" aria-label="להזמין: ${esc(x.tour.t)}, מ-${x.tour.p} דולר (קישור שותף)">הזמינו · $${x.tour.p} ↗</a>`:''}</div>`;}).join('');
  const empty=!sl.list.length&&!sl.cont.length?`<div class="cf">${ic('moon')} זמן רגוע</div>`:'';
  const pct=Math.min(100,Math.round(sl.usedH/sl.cap*100));const left=Math.max(0,sl.cap-sl.usedH);
  const bar=sl.usedH>0?`<div class="cbar${over?' over':''}" title="${fmtH(Math.min(sl.usedH,99))} מתוך ${fmtH(sl.cap)} שעות"><i style="width:${pct}%"></i></div><small class="cleft">${over?'עמוס מדי':left>=1?`נשארו כ-${fmtH(Math.round(left*2)/2)} שעות`:'מלא'}</small>`:'';
  const acts=`<span class="ca"><button type="button" class="cbtn${L?' on':''}" data-lock="${sl.key}" aria-pressed="${L}" aria-label="${L?'לבטל נעילה':'לנעול'}: ${SLN[sl.s]}, יום ${dy.no}">${ic(L?'lock':'unlock')}</button></span>`;
  const fitsTime=pl?(Math.max(0,sl.cap-sl.usedH)>=Math.min(durH(pl),sl.cap)-.01):true;
  const place=pl&&!L?`<button type="button" class="cput${fitsTime?'':' tight'}" data-put="${sl.key}">${!plFit.includes(sl.s)?'לשים כאן (פחות מתאים)':fitsTime?'לשים כאן':'לשים כאן (צפוף)'}</button>`:'';
  return `<div class="cell${L?' locked':''}${fitC}${over?' busy':''}" data-slot="${sl.key}" data-s="${sl.s}"><div class="ch"><span>${SLS[sl.s]}</span>${L?`<i class="lk">${ic('lock')} נעול</i>`:''}${acts}</div>${cont}${its}${empty}${bar}${place}</div>`;};
 const days=DD.map(dy=>{const tag=dy.kind==='arrive'?'נוחתים':dy.kind==='move'?'יום מעבר':'';const nk=`day:${d.id}:${dy.nightIx}`;
  const pre=dy.kind==='arrive'?`<p class="bnote">${ic('plane')} נוחתים בשדה ${esc(APN[PLAN.entry])}, ומשם ${PLAN.entry===APT[d.id][0]?hTxt(APT[d.id][2])+' למלון':'ל'+esc(d.he)}. <a href="${esc(tp('kt','https://kiwitaxi.com/'))}" target="_blank" rel="sponsored noopener">הסעה מראש ↗</a></p>`:dy.kind==='move'&&dy.leg?`<p class="bnote">${ic(dy.leg.ic)} ${esc(dy.leg.mode)} · ${hTxt(dy.leg.h)}${dy.slots.length?'':'. היום הולך על הדרך'}</p>`:'';
  return `<div class="bday" id="d-${dy.no}"><div class="bdh"><b>יום ${dy.no}</b><span>${fmtD(dy.date)}</span>${tag?`<span class="dtag">${tag}</span>`:''}</div>${pre}
  <div class="bslots">${dy.slots.map(sl=>cell(dy,sl)).join('')}</div>
  ${dy.food?`<p class="bfood">${ic('food')} <b>${esc(dy.food.n)}</b> <span>${esc(FK[dy.food.k]||'')}</span></p>`:''}
  <details class="dnote"${T.notes[nk]?' open':''}><summary>${ic('note')} ${T.notes[nk]?'הערה ליום':'להוסיף הערה ליום'}</summary><textarea data-note="${nk}" rows="2" placeholder="למשל: להזמין שולחן, לקום מוקדם, לקנות מתנה" aria-label="הערה ליום ${dy.no}">${esc(T.notes[nk]||'')}</textarea></details></div>`;}).join('');
 const P0=(POOL[d.id]||[]);
 const pool=`<div class="pool" data-pool="${d.id}"><div class="ph"><b>פעילויות ב${esc(d.he)}</b><small>${P0.length?'גוררים לשעה ביום, או לוחצים ובוחרים לאן. הצבע אומר מתי מתאים':'כל הפעילויות כבר בלוח'}</small></div>
 <ul>${P0.map(x=>{const ph=photoOf(d,x.i);const on=!!(PLACING&&PLACING.id===d.id&&PLACING.i===x.i);return `<li><button type="button" class="pc${on?' on':''}" data-hl="${d.id}:${x.i}" data-drag="${d.id}:${x.i}" data-pick2="${d.id}:${x.i}" aria-pressed="${on}"><i class="no">${x.i+1}</i>${ph?`<img src="${esc(ph.s)}" alt="" loading="lazy">`:`<span class="pci">${ic('star')}</span>`}<span class="pcb"><b>${esc(x.n)}</b><small>${esc(x.dur||'')}${x.tour?` · סיור מ-$${x.tour.p}`:''}</small><span class="fits" aria-label="מתאים ל: ${x.fit.map(z=>SLN[z]).join(', ')}">${['m','n','a','e'].map(z=>`<i class="${x.fit.includes(z)?'y':''}">${SLS[z]}</i>`).join('')}</span></span><span class="grip" aria-hidden="true">${ic('grip')}</span></button></li>`;}).join('')}</ul></div>`;
 const nk=`dest:${d.id}`;
 const note=`<label class="dnotes">${ic('note')} ההערות שלי ל${esc(d.he)}<textarea data-note="${nk}" rows="3" placeholder="מה חשוב לזכור כאן: המלצות של חברים, מסעדה שרוצים, מה כבר סגרנו">${esc(T.notes[nk]||'')}</textarea></label>`;
 const pins=atts(d).filter(x=>x.ll&&!x.boat);const placed=new Set(PLAN.days.filter(x=>x.id===d.id).flatMap(x=>x.items.map(i=>i.i)));
 const dm=`<div class="dmap" data-dmap="${d.id}"><div class="dmi" role="img" aria-label="מפת ${esc(d.he)} עם מיקום הפעילויות">${dmapInner(d,pins,placed)}</div><small class="dmc">© OpenFreeMap © OpenStreetMap · מספר על המפה = מספר הפעילות</small></div>`;
 return {dm,days,pool,note,count:P0.length};}
const DM={};
function dmapInner(d,pins,placed){const c=DM[d.id];if(!c||!c.url)return '<div class="dml">טוענים מפה…</div>';
 return `<img src="${c.url}" alt="">${pins.map(x=>{const q=c.pt[x.i];if(!q)return '';return `<span class="dpin${placed.has(x.i)?' on':''}" data-p="${d.id}:${x.i}" style="left:${q[0]}%;top:${q[1]}%"><i>${x.i+1}</i><em>${esc(x.n)}</em></span>`;}).join('')}<span class="dpin home" style="left:${c.pt.c[0]}%;top:${c.pt.c[1]}%" aria-hidden="true"></span>`;}
/* מפה סטטית ליעד: מציירים פעם אחת במפה אמיתית, שומרים כתמונה ומשחררים את המפה */
let DMQ=[],DMBUSY=false;
function dmapQueue(id){if(DM[id]||DMQ.includes(id))return;DMQ.push(id);dmapNext();}
function dmapNext(){if(DMBUSY||!DMQ.length)return;const id=DMQ.shift();const d=byId(id);DMBUSY=true;
 loadML().then(()=>{const ml=W.maplibregl;const A=atts(d).filter(x=>x.ll&&!x.boat);const b=new ml.LngLatBounds();A.forEach(x=>b.extend(x.ll));b.extend(d.ll);
  const box=document.createElement('div');box.style.cssText='position:fixed;left:-9999px;top:0;width:720px;height:400px';document.body.appendChild(box);
  const m=new ml.Map({container:box,style:mapStyle(),bounds:b,fitBoundsOptions:{padding:48,maxZoom:15},interactive:false,attributionControl:false,preserveDrawingBuffer:true,fadeDuration:0});
  let done=false;const fin=()=>{if(done)return;done=true;try{const url=m.getCanvas().toDataURL('image/webp',.86);const pt={};const cv=m.getCanvas();const W0=cv.clientWidth,H0=cv.clientHeight;
   A.forEach(x=>{const q=m.project(x.ll);pt[x.i]=[(q.x/W0*100).toFixed(2),(q.y/H0*100).toFixed(2)];});const q=m.project(d.ll);pt.c=[(q.x/W0*100).toFixed(2),(q.y/H0*100).toFixed(2)];DM[id]={url,pt};}catch(e){DM[id]={url:'',pt:{}};}
   m.remove();box.remove();DMBUSY=false;refreshDmap(id);dmapNext();};
  m.once('idle',fin);setTimeout(fin,9000);}).catch(()=>{DMBUSY=false;});}
function refreshDmap(id){const el=$(`[data-dmap="${id}"] .dmi`);if(!el)return;const d=byId(id);const placed=new Set(PLAN.days.filter(x=>x.id===id).flatMap(x=>x.items.map(i=>i.i)));el.innerHTML=dmapInner(d,atts(d).filter(x=>x.ll&&!x.boat),placed);}
function setupDmaps(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){dmapQueue(e.target.dataset.dmap);io.unobserve(e.target);}}),{rootMargin:'400px'});$$('[data-dmap]').forEach(el=>{if(!DM[el.dataset.dmap])io.observe(el);});}
/* מצביעים על פעילות ברשימה או בלוח, והנקודה שלה נדלקת במפה */
function hotPin(key,on){$$('.dpin.hot').forEach(p=>p.classList.remove('hot'));if(on&&key){const p=$(`.dpin[data-p="${key}"]`);if(p)p.classList.add('hot');}}
function curList(key){const v=T.sel[key];if(Array.isArray(v))return [...v];const sl=PLAN.days.flatMap(x=>x.slots).find(z=>z.key===key);return sl?sl.list.map(x=>x.i):[];}
function freeze(id){PLAN.days.filter(x=>x.id===id).flatMap(x=>x.slots).forEach(z=>{if(!Array.isArray(T.sel[z.key]))T.sel[z.key]=z.list.map(x=>x.i);});}
function place(key,i){if(T.lock[key]){toast('השעה הזאת נעולה. מבטלים נעילה כדי לשנות');return;}
 const id=key.split(':')[0];freeze(id);PLAN.days.filter(x=>x.id===id).flatMap(x=>x.slots).forEach(z=>{if(z.key!==key&&!T.lock[z.key]&&z.list.some(x=>x.i===i)){T.sel[z.key]=curList(z.key).filter(n=>n!==i);}});
 const L=curList(key).filter(n=>n!==i);L.push(i);T.sel[key]=L;PLACING=null;save();render();
 const c=$(`[data-slot="${key}"]`);if(c){c.classList.add('flash');c.scrollIntoView({block:'nearest',behavior:'smooth'});}}
function unplace(key,i){if(T.lock[key])return;freeze(key.split(':')[0]);T.sel[key]=curList(key).filter(n=>n!==i);save();render();}
/* גרירה: עובדת בעכבר ובמגע (Pointer Events), עם גלילה אוטומטית ליד הקצוות */
function setupDrag(){let G=null;
 const end=()=>{if(!G)return;if(G.ghost)G.ghost.remove();$$('.cell.over').forEach(c=>c.classList.remove('over'));document.body.classList.remove('dragging');cancelAnimationFrame(G.raf);G=null;};
 root().addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;const h=e.target.closest('[data-drag]');if(!h||e.button>0||e.target.closest('a,.cbtn'))return;
  G={h,x0:e.clientX,y0:e.clientY,on:false,id:h.dataset.drag,from:h.dataset.from||null,pid:e.pointerId};});
 addEventListener('pointermove',e=>{if(!G||e.pointerId!==G.pid)return;
  if(!G.on){if(Math.hypot(e.clientX-G.x0,e.clientY-G.y0)<8)return;G.on=true;document.body.classList.add('dragging');const r=G.h.getBoundingClientRect();
   G.ghost=G.h.cloneNode(true);G.ghost.className='ghostdrag';G.ghost.style.width=Math.min(r.width,260)+'px';document.body.appendChild(G.ghost);
   const [id,i]=G.id.split(':');const x=atts(byId(id)).find(z=>z.i===+i);G.fit=slotFit(x);
   $$(`[data-slot^="${id}:"]`).forEach(c=>{c.classList.add(G.fit.includes(c.dataset.s)?'fit':'unfit');});
   const loop=()=>{if(!G)return;const y=G.y;const sc=$('.dboard');const R=sc&&getComputedStyle(sc).overflowY==='auto'?sc.getBoundingClientRect():null;if(R&&G.x>R.left&&G.x<R.right){if(y<R.top+60)sc.scrollBy(0,-14);else if(y>R.bottom-60)sc.scrollBy(0,14);}else{if(y<70)scrollBy(0,-14);else if(y>innerHeight-70)scrollBy(0,14);}G.raf=requestAnimationFrame(loop);};G.raf=requestAnimationFrame(loop);}
  e.preventDefault();G.y=e.clientY;G.x=e.clientX;G.ghost.style.transform=`translate(${e.clientX+8}px,${e.clientY+8}px)`;
  const el=document.elementFromPoint(e.clientX,e.clientY);const c=el&&el.closest('.cell');$$('.cell.over').forEach(z=>z!==c&&z.classList.remove('over'));if(c&&c.dataset.slot.startsWith(G.id.split(':')[0]+':'))c.classList.add('over');},{passive:false});
 addEventListener('pointerup',e=>{if(!G)return;if(!G.on){G=null;return;}const el=document.elementFromPoint(e.clientX,e.clientY);const c=el&&el.closest('.cell');const pool=el&&el.closest('[data-pool]');const [id,i]=G.id.split(':');const from=G.from;
  $$('.cell.fit,.cell.unfit').forEach(z=>z.classList.remove('fit','unfit'));end();G=null;NOCLICK=true;setTimeout(()=>NOCLICK=false,60);
  if(c&&c.dataset.slot.startsWith(id+':')){place(c.dataset.slot,+i);}
  else if(pool&&from){unplace(from,+i);toast('חזר לרשימת הפעילויות');}});
 addEventListener('pointercancel',()=>{$$('.cell.fit,.cell.unfit').forEach(z=>z.classList.remove('fit','unfit'));end();});
 // לחיצה רגילה (בלי גרירה) על פעילות: מצב "לאן לשים"
 root().addEventListener('click',e=>{if(NOCLICK){e.stopPropagation();e.preventDefault();NOCLICK=false;}},true);}
/* ---------- הזמנות ומוכנות ---------- */
function bookings(){const p=T.p,P=PLAN,L=[];const n=pax(p),pp=paxPay(p);const st=P.start;
 const hi=[12,1,2,3,4,7,8].includes(dOf(st).getMonth()+1);
 const ddm=s=>{const z=dOf(s);return String(z.getDate()).padStart(2,'0')+String(z.getMonth()+1).padStart(2,'0');};
 const kidsQ=p.kids.filter(a=>a>=2).length,inf=p.kids.filter(a=>a<2).length;const pq=p.ad+(kidsQ||inf?''+kidsQ+inf:'');
 const fl=P.entry===P.exit?tp('av',`https://www.aviasales.com/search/TLV${ddm(addD(st,-1))}${P.entry}${ddm(P.end)}${pq}`):tp('av',`https://www.aviasales.com/search/TLV${ddm(addD(st,-1))}${P.entry}${pq}`);
 L.push({k:'fly',w:22,ic:'plane',t:'טיסה לווייטנאם',s:P.entry===P.exit?`תל אביב ↔ ${APN[P.entry]} · ${fmtL(addD(st,-1))} עד ${fmtL(P.end)}`:`הלוך לתוך ${APN[P.entry]}, חזרה מ${APN[P.exit]} (בלי לחזור על הדרך)`,
  u:fl,cta:P.entry===P.exit?'חיפוש טיסות':`הלוך ל${APN[P.entry]}`,alt:P.entry===P.exit?null:[tp('av',`https://www.aviasales.com/search/${P.exit}${ddm(P.end)}TLV${pq}`),`חזור מ${APN[P.exit]}`],due:addD(st,-75),why:'המחירים עולים ככל שמתקרבים, וזה קובע את כל השאר',aff:1});
 T.stops.forEach((s,k)=>{const d=byId(s.id);const ci=P.days.find(x=>x.id===s.id&&x.nightIx===0).date;const z=KLH[s.id];
  const cruise=s.id==='halong'&&P.days.some(x=>x.id==='halong'&&x.items.some(i=>/לילה/.test(i.dur||'')));
  if(cruise){const t=tours(d,p).find(t=>/ימים/.test(t.d));if(t){L.push({k:'h:'+s.id,w:10,ic:'boat',t:`שייט עם לינה במפרץ האלונג`,s:`${esc(t.t)} · ★ ${t.r} (${esc(t.n)}) · מ-$${t.p} לאדם`,u:tourUrl(t),cta:'להזמנה',due:addD(ci,-30),why:'הסירות הטובות מתמלאות שבועות מראש',aff:1});return;}}
  let u=null;if(z){const [cid,ti,stp,sv,ll]=z.split('|');u=tp('k',`https://www.klook.com/en-US/hotels/searchresult/?room_num=${Math.max(1,Math.ceil(p.ad/2))}&adult_num=${p.ad}&child_num=${p.kids.length}&age=${p.kids.join(',')}&stype=${stp||'city'}&svalue=${sv||cid}&city_id=${cid}&title=${encodeURIComponent(ti)}${ll?'&latlng='+ll:''}&check_in=${ci}&check_out=${addD(ci,s.n)}`);}
  const H=((W.VP_HOTELS||{})[s.id]||{}).list||[];const tierK=p.tier==='high'?['high','spec']:p.tier==='low'?['low']:['mid'];const picks=H.filter(h=>tierK.includes(h[0])).slice(0,2).map(h=>h[1]);
  L.push({k:'h:'+s.id,w:22/T.stops.length,ic:'bed',t:`לינה ב${d.he}`,s:`${s.n} ${s.n===1?'לילה':'לילות'} מ-${fmtL(ci)}${picks.length?` · מומלצים: ${picks.map(esc).join(', ')}`:''}`,u,cta:'מלונות פנויים',due:addD(ci,hi?-45:-21),why:hi?'עונה עמוסה: המלונות הטובים נגמרים ראשונים':'יותר בחירה ומחירים טובים יותר',aff:1});});
 P.legs.forEach(l=>{const a=byId(l.a),b=byId(l.b);let u,cta,aff=0;
  if(l.k==='fly'){u=tp('av',`https://www.aviasales.com/search/${l.from}${ddm(l.date)}${l.to}${pq}`);cta='חיפוש טיסה';aff=1;}
  else{u=`https://12go.asia/he/travel/${G12[a.id]}/${G12[b.id]}?date=${l.date}&people=${n}`;cta='כרטיסים ב-12Go';}
  L.push({k:'l:'+l.a+'>'+l.b,w:l.k==='fly'?6:2,ic:l.ic,t:`${a.he} ← ${b.he}`,s:`${fmtL(l.date)} · ${l.mode} · ${hTxt(l.h)}`,u,cta,due:addD(l.date,l.k==='fly'?-30:-3),why:l.k==='fly'?'טיסות פנים מתייקרות קרוב למועד':'אפשר גם יום-יומיים לפני',aff});});
 const seen=new Set();P.days.forEach(dy=>dy.items.forEach(x=>{if(!x.tour||seen.has(x.tour.k))return;seen.add(x.tour.k);const t=x.tour;
  L.push({k:'t:'+t.k.split('-')[0],w:3,ic:'star',t:t.t,s:`${byId(dy.id).he} · יום ${dy.no} · ★ ${t.r} (${esc(t.n)}) · מ-$${t.p} לאדם`,u:tourUrl(t),cta:'להזמנה',due:addD(dy.date,-7),why:/קבוצה קטנה|קבוצות קטנות/.test(t.t+t.s)?'קבוצות קטנות, מספר המקומות מוגבל':'מחיר סגור מראש ומקום מובטח',aff:1});}));
 L.push({k:'visa',w:8,ic:'doc',t:'ויזה אלקטרונית לווייטנאם',s:'באתר הרשמי של ממשלת וייטנאם בלבד. לוקח כמה ימי עסקים',u:'https://evisa.gov.vn/',cta:'לאתר הרשמי',due:addD(st,-14),why:'בלי ויזה לא עולים למטוס'});
 L.push({k:'esim',w:4,ic:'sim',t:'eSIM לגלישה',s:'מתקינים בבית, ויש אינטרנט כבר בנחיתה',u:tp('ys','https://yesim.tech/country/vietnam/'),cta:'eSIM לווייטנאם',due:addD(st,-3),why:'Grab, מפות ותרגום עובדים מהרגע הראשון',aff:1});
 L.push({k:'tr',w:3,ic:'car',t:`הסעה משדה ${APN[P.entry]} למלון`,s:'נהג מחכה עם שלט, במחיר סגור',u:tp('kt','https://kiwitaxi.com/'),cta:'הזמנת הסעה',due:addD(st,-3),why:'נוחתים עייפים, בלי להתווכח על מחיר',aff:1});
 L.push({k:'ins',w:6,ic:'shield',t:'ביטוח נסיעות',s:'כולל כיסוי רפואי, ולרוכבים: כיסוי לאופנוע ולספורט',u:UP+'vietnam/guide/health/',cta:'מה לבדוק בפוליסה',due:addD(st,-7),why:'בלי ביטוח, אשפוז בחו"ל עולה הון'});
 return L.sort((a,b)=>a.due<b.due?-1:1);}
const ready=L=>{const tot=L.reduce((a,x)=>a+x.w,0),ok=L.filter(x=>T.done[x.k]).reduce((a,x)=>a+x.w,0);return Math.round(ok/tot*100);};

/* ---------- מפה (SVG, בלי ספריות) ---------- */
const M=W.VP_VNMAP;
const px=([l,a])=>[M.tx+M.k*l*Math.PI/180,M.ty-M.k*Math.log(Math.tan(Math.PI/4+a*Math.PI/360))];
function decPoly(s){let i=0,la=0,lo=0;const o=[];while(i<s.length){let b,sh=0,r=0;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);la+=r&1?~(r>>1):r>>1;sh=0;r=0;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);lo+=r&1?~(r>>1):r>>1;o.push([lo/1e3,la/1e3]);}return o;}
function mapSVG(compact){if(!M)return '';const S=T.stops.map(s=>byId(s.id));const P=S.map(d=>px(d.ll));
 const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const pad=compact?46:70;let x0=Math.min(...xs)-pad,x1=Math.max(...xs)+pad,y0=Math.min(...ys)-pad,y1=Math.max(...ys)+pad;
 const minW=compact?240:300,minH=compact?200:420;if(x1-x0<minW){const c=(x0+x1)/2;x0=c-minW/2;x1=c+minW/2;}if(y1-y0<minH){const c=(y0+y1)/2;y0=c-minH/2;y1=c+minH/2;}
 const segs=PLAN.legs.map((l,i)=>{const a=byId(l.a),b=byId(l.b);const r=RJ(a.id,b.id);
  if(l.k!=='fly'&&r&&r[2]){let pts=decPoly(r[2]);const pa=px(pts[0]),pb=px(a.ll);if(Math.hypot(pa[0]-pb[0],pa[1]-pb[1])>Math.hypot(px(pts[pts.length-1])[0]-pb[0],px(pts[pts.length-1])[1]-pb[1]))pts=pts.reverse();
   return `<path class="rt road" style="--i:${i}" d="M${[a.ll,...pts,b.ll].map(q=>px(q).map(v=>v.toFixed(1)).join(',')).join('L')}"/>`;}
  const A=px(a.ll),B=px(b.ll),mx=(A[0]+B[0])/2+(B[1]-A[1])*.18,my=(A[1]+B[1])/2-(B[0]-A[0])*.18;
  return `<path class="rt ${l.k==='fly'?'air':'road'}" style="--i:${i}" d="M${A[0].toFixed(1)},${A[1].toFixed(1)}Q${mx.toFixed(1)},${my.toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)}"/>`;}).join('');
 const sc=(x1-x0)/420;const fs=Math.max(11,14*sc),r0=Math.max(9,11*sc);
 const pins=S.map((d,i)=>{const [x,y]=P[i];const left=x>(x0+x1)/2;return `<g class="pin" data-go="${d.id}" tabindex="-1"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r0.toFixed(1)}"/><text x="${x.toFixed(1)}" y="${(y+fs*.36).toFixed(1)}" class="pn" style="font-size:${(fs*.92).toFixed(1)}px">${i+1}</text><text x="${(x+(left?-1:1)*(r0+5)).toFixed(1)}" y="${(y+fs*.36).toFixed(1)}" class="pl" text-anchor="${left?'end':'start'}" style="font-size:${fs.toFixed(1)}px">${esc(d.he.replace('לולאת ',''))}</text></g>`;}).join('');
 return `<svg class="map" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1-x0).toFixed(0)} ${(y1-y0).toFixed(0)}" role="img" aria-label="מפת המסלול: ${S.map(d=>d.he).join(', ')}"><path class="nb" d="${M.nb}"/><path class="vn" d="${M.vn}"/>${segs}${pins}</svg>`;}


/* ---------- מפה אמיתית (MapLibre + OpenFreeMap, חינם ובלי מפתח) ---------- */
let MAP=null,MAPEL=null,MAPKEY='',MKS=[],MLFAIL=false;
function loadML(){if(W.maplibregl)return Promise.resolve();if(loadML.p)return loadML.p;
 loadML.p=new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';l.integrity='sha384-MinO0mNliZ3vwppuPOUnGa+iq619pfMhLVUXfC4LHwSCvF9H+6P/KO4Q7qBOYV5V';l.crossOrigin='anonymous';document.head.appendChild(l);
  const sc=document.createElement('script');sc.src='https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';sc.integrity='sha384-SYKAG6cglRMN0RVvhNeBY0r3FYKNOJtznwA0v7B5Vp9tr31xAHsZC0DqkQ/pZDmj';sc.crossOrigin='anonymous';sc.onload=()=>ok();sc.onerror=()=>no();document.head.appendChild(sc);});
 return loadML.p;}
function mapStyle(){const dark=matchMedia('(prefers-color-scheme: dark)').matches;
 const C=dark?{bg:'#17231F',water:'#0F2E33',wood:'#1B3A2C',road:'#3A4A43',bd:'#56675F',hs:'#000000',hl:'#33473F'}:{bg:'#F3ECDF',water:'#BFDCDD',wood:'#D7E3C4',road:'#DCCDB4',bd:'#A9998A',hs:'#8C7A63',hl:'#FFFFFF'};
 return {version:8,sources:{omt:{type:'vector',url:'https://tiles.openfreemap.org/planet'},
  dem:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],tileSize:256,encoding:'terrarium',maxzoom:11,attribution:'<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain: Mapzen/AWS</a>'}},
  layers:[{id:'bg',type:'background',paint:{'background-color':C.bg}},
   {id:'wood',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','wood','forest'],paint:{'fill-color':C.wood,'fill-opacity':.55}},
   {id:'hill',type:'hillshade',source:'dem',paint:{'hillshade-shadow-color':C.hs,'hillshade-highlight-color':C.hl,'hillshade-accent-color':C.hs,'hillshade-exaggeration':dark?.25:.32}},
   {id:'water',type:'fill',source:'omt','source-layer':'water',paint:{'fill-color':C.water}},
   {id:'river',type:'line',source:'omt','source-layer':'waterway',filter:['in','class','river'],paint:{'line-color':C.water,'line-width':1.2}},
   {id:'roads',type:'line',source:'omt','source-layer':'transportation',filter:['in','class','motorway','trunk','primary'],paint:{'line-color':C.road,'line-width':['interpolate',['linear'],['zoom'],5,.5,9,1.6]}},
   {id:'border',type:'line',source:'omt','source-layer':'boundary',filter:['all',['==','admin_level',2],['!=','maritime',1]],paint:{'line-color':C.bd,'line-width':1.1,'line-dasharray':[3,2]}}]};}
function routeGeo(){const F=[];PLAN.legs.forEach(l=>{const a=byId(l.a),b=byId(l.b);const r=RJ(a.id,b.id);
  if(l.k!=='fly'&&r&&r[2]){let pts=decPoly(r[2]);const da=kmLL(pts[0],a.ll),db=kmLL(pts[pts.length-1],a.ll);if(da>db)pts=pts.reverse();F.push({type:'Feature',properties:{k:'road'},geometry:{type:'LineString',coordinates:[a.ll,...pts,b.ll]}});return;}
  const A=a.ll,B=b.ll,mx=(A[0]+B[0])/2+(B[1]-A[1])*.22,my=(A[1]+B[1])/2-(B[0]-A[0])*.22;const c=[];for(let t=0;t<=1.0001;t+=1/28){c.push([(1-t)*(1-t)*A[0]+2*(1-t)*t*mx+t*t*B[0],(1-t)*(1-t)*A[1]+2*(1-t)*t*my+t*t*B[1]]);}
  F.push({type:'Feature',properties:{k:l.k==='fly'?'air':'road'},geometry:{type:'LineString',coordinates:c}});});
 return {type:'FeatureCollection',features:F};}
function mountMap(){const slot=$$('.mapslot').find(e=>e.offsetParent);if(!slot)return;
 if(MLFAIL){slot.innerHTML=mapSVG(false);return;}
 if(!MAPEL){MAPEL=document.createElement('div');MAPEL.className='lmap';MAPEL.setAttribute('role','region');MAPEL.setAttribute('aria-label','מפת המסלול');}
 slot.appendChild(MAPEL);
 loadML().then(()=>{const ml=W.maplibregl;
  if(!MAP){MAP=new ml.Map({container:MAPEL,style:mapStyle(),bounds:[[102,8.4],[109.5,23.4]],fitBoundsOptions:{padding:30},attributionControl:false,cooperativeGestures:true,dragRotate:false,pitchWithRotate:false,
   customAttribution:'',locale:{'NavigationControl.ZoomIn':'הגדלה','NavigationControl.ZoomOut':'הקטנה','AttributionControl.ToggleAttribution':'קרדיטים של המפה','Map.Title':'מפת המסלול','Marker.Title':'נקודה במפה','CooperativeGesturesHandler.WindowsHelpText':'כדי להגדיל, מחזיקים Ctrl וגוללים','CooperativeGesturesHandler.MacHelpText':'כדי להגדיל, מחזיקים ⌘ וגוללים','CooperativeGesturesHandler.MobileHelpText':'מזיזים את המפה בשתי אצבעות'}});
   MAP.addControl(new ml.AttributionControl({compact:true,customAttribution:'© <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}),'bottom-left');
   MAP.addControl(new ml.NavigationControl({showCompass:false}),'top-left');MAPKEY='';updMap();
   MAP.on('load',()=>{const at=MAPEL.querySelector('.maplibregl-ctrl-attrib');if(at)at.classList.remove('maplibregl-compact-show');MAP.addSource('route',{type:'geojson',data:routeGeo()});
    MAP.addLayer({id:'rcase',type:'line',source:'route',filter:['==','k','road'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':7,'line-opacity':.85}});
    MAP.addLayer({id:'rroad',type:'line',source:'route',filter:['==','k','road'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#C23B1F','line-width':3.6}});
    MAP.addLayer({id:'rair',type:'line',source:'route',filter:['==','k','air'],layout:{'line-cap':'round'},paint:{'line-color':'#0F6B57','line-width':2.6,'line-dasharray':[2,2]}});
    MAPKEY='';updMap();});}
  else{MAP.resize();updMap();}}).catch(()=>{MLFAIL=true;slot.innerHTML=mapSVG(false);});}
function updMap(){if(!MAP)return;const src=MAP.getSource('route');if(src)src.setData(routeGeo());const key=T.stops.map(s=>s.id).join(',')+'|'+PLAN.legs.map(l=>l.k).join('');
 if(key===MAPKEY){MAP.resize();return;}MAPKEY=key;MKS.forEach(m=>m.remove());MKS=[];
 const S=T.stops.map(s=>byId(s.id));const ml=W.maplibregl;
 S.forEach((d,i)=>{const el=document.createElement('button');el.type='button';el.className='mk';el.setAttribute('aria-label',`${i+1} ${d.he.replace('לולאת ','')}`);el.innerHTML=`<i>${i+1}</i> <span>${esc(d.he.replace('לולאת ',''))}</span>`;
  el.addEventListener('click',e=>{e.stopPropagation();go(d.id);});MKS.push(new ml.Marker({element:el,anchor:'right'}).setLngLat(d.ll).addTo(MAP));el.setAttribute('aria-label',`${i+1} ${d.he.replace('לולאת ','')}`);});
 const b=new ml.LngLatBounds();S.forEach(d=>b.extend(d.ll));MAP.fitBounds(b,{padding:{top:40,bottom:40,left:30,right:110},maxZoom:7.2,duration:0});}
function go(id){if(DEST)return openDest(id);if(VIEW!=='plan'){VIEW='plan';render();}const s=$('#s-'+id);if(s){s.scrollIntoView({behavior:'smooth',block:'start'});const h=$('h2',s);if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}}}
/* ---------- הסבר: למה המסלול הזה ---------- */
function whyLines(){const p=T.p,m=monthOf(p);const L=[];const S=T.stops.map(s=>byId(s.id));
 const regs=[...new Set(S.map(REG3))];const RN={N:'בצפון',C:'במרכז',S:'בדרום'};
 const good=S.filter(d=>seasonG(d,m)==='G').length;
 L.push(`ב${MON[m-1]} ${good===S.length?'כל היעדים במסלול בעונה מצוינת':good>=S.length/2?`${good} מתוך ${S.length} יעדים בעונה מצוינת`:'בחרנו את היעדים שהכי נעימים בחודש הזה'}.`);
 const hit=p.likes.map(l=>[l,S.filter(d=>d.tags.includes(l)).length]).filter(x=>x[1]);if(hit.length)L.push(`מה שאהבתם: ${hit.map(([l,c])=>`${LIKES.find(x=>x[0]===l)[1]} (${c} יעדים)`).join(', ')}.`);
 if(PLAN.entry!==PLAN.exit)L.push(`נוחתים ב${APN[PLAN.entry]} וחוזרים מ${APN[PLAN.exit]}: טיסה פתוחה חוסכת יום שלם של חזרה על הדרך.`);
 const fl=PLAN.legs.filter(l=>l.k==='fly').length;if(fl)L.push(`${fl===1?'טיסה פנימית אחת':fl+' טיסות פנימיות'} במקום ${fl===1?'נסיעה ארוכה':'נסיעות ארוכות'} בכביש.`);
 const y=youngest(p);if(y!=null&&y<12&&!S.some(d=>d.id==='hagiang'))L.push('לולאת הא ג׳יאנג נשארה בחוץ: רכיבה ארוכה על אופנוע לא מתאימה לילדים.');
 if(regs.length<3&&p.days>=12)L.push(`התרכזנו ${regs.map(r=>RN[r]).join(' ו')}, כדי שיהיה זמן ליהנות ולא רק לנסוע.`);
 return L;}

/* ---------- רנדר ---------- */
let PLAN=null;
const root=()=>$('#app');
function regen(keepStops){if(!keepStops)T.stops=autoRoute(T.p);PLAN=buildPlan();save();}
function setView(v){VIEW=v;render();const t=$('.tabs');if(t){const y=t.getBoundingClientRect().top+scrollY-70;if(scrollY>y)window.scrollTo(0,y);}}
function render(){if(!T){root().innerHTML=startHTML();bindStart();return;}PLAN=buildPlan();const L=bookings();const rd=ready(L);const b=budget();
 if(DEST&&T.stops.some(x=>x.id===DEST)){root().innerHTML=destHTML(byId(DEST));document.body.classList.add('dscr');bindTrip();bindDest();setupDmaps();initOnce();return;}document.body.classList.remove('dscr');DEST=null;
 root().innerHTML=`${topbar(rd)}<main id="main" class="trip">${tripHead(b,rd,L)}
 <div class="grid"><div class="col-main">${tabs(L)}<div id="pane">${VIEW==='plan'?planHTML():VIEW==='book'?bookHTML(L,rd):VIEW==='budget'?budgetHTML(b):prepHTML()}</div></div>
 <aside class="col-side" aria-label="מפה וסיכום">${sideHTML(b,rd)}</aside></div></main>${foot()}`;
 bindTrip();mountMap();setupCars();initOnce();
 if(PLACING)hotPin(PLACING.id+':'+PLACING.i,true);}
const topbar=rd=>`<header class="top"><a class="brand" href="./"><img src="${UP}img/brand/linotrip-mark.svg" alt="" width="34" height="34"><span>LinoTrip</span><em>2</em></a>
 <div class="topa">${T?`<button type="button" class="tbtn" data-act="share" aria-label="שיתוף הטיול">${ic('share')}<span>שיתוף</span></button><button type="button" class="tbtn" data-act="new" aria-label="טיול חדש">${ic('plus')}<span>טיול חדש</span></button>`:''}</div></header>`;
function tripHead(b,rd,L){const p=T.p,P=PLAN;const S=T.stops.map(s=>byId(s.id));const nights=T.stops.reduce((a,s)=>a+s.n,0);
 const ttl=`${nights+1} ימים בווייטנאם`;const sub=S.length>1?`מ${S[0].he} עד ${S[S.length-1].he}`:S[0].he;
 return `<section class="hero"><div class="hero-in"><p class="kick">הטיול שלכם${p.who?` · ${esc(WHO[p.who])}`:''}</p><h1>${esc(ttl)}<span>${esc(sub)}</span></h1>
 <div class="facts"><button type="button" class="fact" data-act="dates">${ic('cal')}<span><b>${fmtL(P.start)} - ${fmtL(P.end)}</b><small>${p.start?'תאריך שבחרתם':'לחצו לקבוע תאריך'}</small></span></button>
 <button type="button" class="fact" data-act="who">${ic('people')}<span><b>${pax(p)} ${pax(p)===1?'מטייל':'מטיילים'}</b><small>${esc(WHO[p.who])}${p.kids.length?` · ילדים בני ${p.kids.join(', ')}`:''}</small></span></button>
 <button type="button" class="fact" data-act="tier">${ic('wallet')}<span><b dir="ltr">$${b.lo.toLocaleString()}-${b.hi.toLocaleString()}</b><small>לאדם, הערכה · ${esc(TIER[p.tier])}</small></span></button></div>
 <details class="why"${innerWidth>760?' open':''}><summary>${ic('spark')} למה דווקא המסלול הזה</summary><ul>${whyLines().map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details></div></section>`;}
const tabs=L=>{const left=L.filter(x=>!T.done[x.k]).length;const T4=[['plan','המסלול'],['book','להזמין',left],['budget','תקציב'],['prep','הכנות']];
 return `<nav class="tabs" aria-label="חלקי הטיול">${T4.map(([k,t,c])=>`<button type="button" class="tab${VIEW===k?' on':''}" data-view="${k}" aria-current="${VIEW===k?'page':'false'}">${t}${c?`<i>${c}</i>`:''}</button>`).join('')}</nav>`;};
function sideHTML(b,rd){return `<div class="side-in"><div class="card mapc"><div class="mapslot"></div><div class="stoprow">${T.stops.map((s,i)=>`<button type="button" class="sch" data-go="${s.id}"><i>${i+1}</i>${esc(byId(s.id).he)}<small>${s.n}</small></button>`).join('')}</div><button type="button" class="ghost wide" data-act="stops">${ic('edit')} להוסיף או להוריד יעדים</button></div>
 <div class="card readyc">${ringSVG(rd)}<div><b>מוכנות לטיול</b><p>${rd>=100?'הכל סגור. נשאר רק לארוז.':rd?`${rd}% סגור. ממשיכים מהדבר הבא ברשימה.`:'עוד לא סגרנו כלום. מתחילים מהטיסה.'}</p><button type="button" class="link" data-view="book">לרשימת ההזמנות ←</button></div></div></div>`;}
const ringSVG=v=>{const r=26,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${v}% מוכן"><circle cx="32" cy="32" r="${r}" class="rb"/><circle cx="32" cy="32" r="${r}" class="rf" style="stroke-dasharray:${c.toFixed(1)};stroke-dashoffset:${(c*(1-v/100)).toFixed(1)}"/><text x="32" y="37" text-anchor="middle">${v}%</text></svg>`;};

function planHTML(){const P=PLAN,p=T.p;const m=monthOf(p);let h=`<div class="mmap card"><div class="mapslot"></div><button type="button" class="ghost wide" data-act="stops">${ic('edit')} להוסיף או להוריד יעדים</button></div>`;
 T.stops.forEach((s,k)=>{const d=byId(s.id);const ph=hero(d);const g=seasonG(d,m);const lg=k?P.legs[k-1]:null;if(lg)h+=legCard(lg);
  const DD=P.days.filter(x=>x.id===d.id&&x.kind!=='home');const locks=Object.keys(T.lock||{}).filter(x=>x.startsWith(d.id+':')).length;const left=(POOL[d.id]||[]).length;
  h+=`<section class="dcard" id="s-${d.id}" aria-labelledby="h-${d.id}"><div class="dci"><img src="${esc(ph.s)}" alt="" loading="${k<2?'eager':'lazy'}" decoding="async">${credit(ph)}<span class="cnum">${k+1}</span></div>
  <div class="dcb"><div class="dct"><div><h2 id="h-${d.id}">${esc(d.he)}</h2><p>ימים ${DD[0].no}-${DD[DD.length-1].no+1} · ${fmtD(DD[0].date)} עד ${fmtD(addD(DD[DD.length-1].date,1))}</p></div><span class="chip s${g}">${ic('sun')} ${SGL[g]}</span></div>
  <div class="nctl" role="group" aria-label="לילות ב${esc(d.he)}"><button type="button" class="nb" data-n="-1" data-id="${d.id}" aria-label="פחות לילות" ${s.n<=1?'disabled':''}>${ic('minus')}</button><b>${s.n} ${s.n===1?'לילה':'לילות'}</b><button type="button" class="nb" data-n="1" data-id="${d.id}" aria-label="עוד לילה">${ic('plus')}</button><span class="nrec">מומלץ ${d.days[0]}-${d.days[2]}</span>${T.stops.length>1?`<button type="button" class="nrm" data-rm="${d.id}">${ic('trash')} להוריד</button>`:''}</div>
  <ol class="dsum">${DD.map(dy=>`<li><b>יום ${dy.no}</b><span>${dy.items.length?dy.items.map(x=>esc(x.n)).join(' · '):dy.kind==='move'?'יום מעבר':'זמן רגוע'}</span></li>`).join('')}</ol>
  <div class="dcf"><button type="button" class="btn" data-open="${d.id}">${ic('cal')} לתכנן את ${esc(d.he)}</button><small>${left?`${left} פעילויות נוספות לבחירה`:'כל הפעילויות בלוח'}${locks?` · ${locks} החלטות נעולות`:''}</small></div></div></section>`;});
 const last=P.days[P.days.length-1];
 h+=`<section class="chap home"><div class="cbody"><ol class="days">${homeCard(last)}</ol></div></section>`;
 return h;}
/* ---------- מסך יעד: הכל במסך אחד ---------- */
let DEST=null,DTAB='days',PTAB='acts';
function destHTML(d){const s=T.stops.find(x=>x.id===d.id);const k=T.stops.indexOf(s);const B=boardHTML(d,s);const DD=PLAN.days.filter(x=>x.id===d.id&&x.kind!=='home');
 const prev=T.stops[k-1],next=T.stops[k+1];const K=bookings().find(x=>x.k==='h:'+d.id);
 const stay=K?`<div class="dstay"><b>${ic(K.ic)} ${esc(K.t)}</b><span>${K.s}</span><small>${esc(K.why)} · עד ${fmtL(K.due)}</small>${K.u?`<a class="btn sm aff" href="${esc(K.u)}" target="_blank" rel="sponsored noopener">${esc(K.cta)} ↗</a>`:''}</div>`:'';
 return `${topbar(0)}<main id="main" class="dscreen">
 <header class="dhead"><button type="button" class="tbtn" data-back aria-label="חזרה לכל הטיול">${ic('chev','flip')}<span>כל הטיול</span></button>
  <div class="dht"><h1>${esc(d.he)}</h1><p><span class="dhx">יעד ${k+1} מתוך ${T.stops.length} · </span>ימים ${DD[0].no}-${DD[DD.length-1].no+1} · ${fmtD(DD[0].date)}-${fmtD(addD(DD[DD.length-1].date,1))}</p></div>
  <div class="nctl sm" role="group" aria-label="לילות ב${esc(d.he)}"><button type="button" class="nb" data-n="-1" data-id="${d.id}" aria-label="פחות לילות" ${s.n<=1?'disabled':''}>${ic('minus')}</button><b>${s.n} ${s.n===1?'לילה':'לילות'}</b><button type="button" class="nb" data-n="1" data-id="${d.id}" aria-label="עוד לילה">${ic('plus')}</button></div>
  <nav class="dnav" aria-label="יעדים">${prev?`<button type="button" class="tbtn" data-open="${prev.id}" aria-label="היעד הקודם: ${esc(byId(prev.id).he)}">${ic('chev','flip')}<span>${esc(byId(prev.id).he)}</span></button>`:''}${next?`<button type="button" class="tbtn" data-open="${next.id}" aria-label="היעד הבא: ${esc(byId(next.id).he)}"><span>${esc(byId(next.id).he)}</span>${ic('chev')}</button>`:''}</nav></header>
 <div class="dmob" role="tablist" aria-label="תצוגה"><button type="button" role="tab" aria-selected="${DTAB==='days'}" class="${DTAB==='days'?'on':''}" data-dtab="days">הימים</button><button type="button" role="tab" aria-selected="${DTAB==='acts'}" class="${DTAB==='acts'?'on':''}" data-dtab="acts">פעילויות <i>${B.count}</i></button><button type="button" role="tab" aria-selected="${DTAB==='more'}" class="${DTAB==='more'?'on':''}" data-dtab="more">הערות ולינה</button></div>
 <div class="dgrid t-${DTAB}">
  <section class="dboard" aria-label="הימים ב${esc(d.he)}"><div class="board">${B.days}</div></section>
  <aside class="dside">${B.dm}
   <div class="ptabs" role="tablist"><button type="button" role="tab" aria-selected="${PTAB==='acts'}" class="${PTAB==='acts'?'on':''}" data-ptab="acts">פעילויות <i>${B.count}</i></button><button type="button" role="tab" aria-selected="${PTAB==='more'}" class="${PTAB==='more'?'on':''}" data-ptab="more">הערות ולינה</button></div>
   <div class="dpanel p-${PTAB}"><div class="pa">${B.pool}</div><div class="pm">${B.note}${stay}</div></div></aside></div>
 ${PLACING?`<div class="placebar" role="status">${ic('pin')}<span>לאן לשים את <b>${esc((atts(d).find(x=>x.i===PLACING.i)||{}).n||'')}</b>?</span><button type="button" class="tbtn" data-cancelpl>ביטול</button></div>`:''}
 </main>`;}
function openDest(id){DEST=id;PLACING=null;DTAB='days';if(location.hash!=='#d='+id)history.pushState({d:id},'','#d='+id);render();window.scrollTo(0,0);const h=$('.dht h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}}
function closeDest(){const id=DEST;DEST=null;PLACING=null;if(location.hash.startsWith('#d='))history.pushState({},'',location.pathname);VIEW='plan';render();const c=$('#s-'+id);if(c)c.scrollIntoView({block:'center'});}
function bindDest(){}
let ONCE=false;
function initOnce(){if(PLACING)hotPin(PLACING.id+':'+PLACING.i,true);if(ONCE)return;ONCE=true;setupDrag();
 const hl=e=>{const t=e.target.closest&&e.target.closest('[data-hl]');hotPin(t&&t.dataset.hl,!!t);};document.addEventListener('mouseover',hl);document.addEventListener('focusin',hl);document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')hl(e);});
 addEventListener('popstate',()=>{const m=location.hash.match(/^#d=([\w-]+)/);DEST=m?m[1]:null;PLACING=null;render();});}
function legCard(l){const a=byId(l.a),b=byId(l.b);const K=bookings().find(x=>x.k==='l:'+l.a+'>'+l.b);
 return `<div class="leg"><span class="lic">${ic(l.ic)}</span><div class="lb"><b>${esc(a.he)} ← ${esc(b.he)}</b><span>${esc(l.mode)} · ${hTxt(l.h)} · כ-$${l.lo}-${l.hi} לאדם</span><small>${esc(l.det)}</small></div>${K&&K.u?`<a class="btn sm ${K.aff?'aff':''}" href="${esc(K.u)}" target="_blank" rel="${K.aff?'sponsored ':''}noopener">${esc(K.cta)} ↗</a>`:''}</div>`;}
const SLOT=['בוקר','צהריים','אחר הצהריים','בערב'];
const FREE={m:'בוקר איטי: קפה וייטנאמי ושיטוט בלי תוכנית',n:'ארוחה טובה ומנוחה במלון',a:'בריכה, ספא או הליכה חופשית',e:'ארוחת ערב טובה וטיול ערב רגוע'};
function dayCard(dy){const d=byId(dy.id);const tag=dy.kind==='arrive'?'נוחתים':dy.kind==='move'?'יום מעבר':'';
 const arrive=dy.kind==='arrive'?`<div class="it note"><span class="slot">נחיתה</span><div class="ib"><b>נוחתים בשדה ${esc(APN[PLAN.entry])}</b><small>${esc(PLAN.entry===APT[d.id][0]?`משם ${hTxt(APT[d.id][2])} למלון`:`ומשם ל${d.he}`)}. כדאי להזמין הסעה מראש.</small></div><a class="btn sm aff" href="${esc(tp('kt','https://kiwitaxi.com/'))}" target="_blank" rel="sponsored noopener">הסעה ↗</a></div>`:'';
 const move=dy.kind==='move'&&dy.leg?`<p class="mvn">${ic(dy.leg.ic)} ${esc(dy.leg.mode)} · ${hTxt(dy.leg.h)}${dy.slots.length?`. אחרי ההגעה:`:'. היום הולך על הדרך, ובערב מתמקמים.'}</p>`:'';
 const food=dy.food?`<div class="it eat"><span class="slot">${ic('food')} ארוחת ערב</span><div class="ib"><b>${esc(dy.food.n)}</b><small>${esc(FK[dy.food.k]||'')} · ${esc(dy.food.t)}</small></div>${dy.food.k!=='dish'?`<a class="mini" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dy.food.n+', '+d.en+', Vietnam')}" target="_blank" rel="noopener" aria-label="${esc(dy.food.n)} במפות">${ic('pin')}</a>`:''}</div>`:'';
 return `<li class="day" id="d-${dy.no}"><div class="dh"><span class="dn">יום ${dy.no}</span><span class="dd">${fmtD(dy.date)}</span>${tag?`<span class="dtag">${tag}</span>`:''}</div>${arrive}${move}<div class="slots">${dy.slots.map(sl=>slotHTML(d,sl)).join('')}</div>${food}</li>`;}
function slotHTML(d,sl){const N=SLN[sl.s];
 if(sl.cont)return `<div class="sl cont"><span class="slh">${N}</span><p>${ic('clock')} ממשיכים: ${esc(sl.cont.n)}</p></div>`;
 const pk=sl.pick;const sel=pk==='free'?null:pk;
 const card=(x,on)=>{const ph=photoOf(d,x.i)||hero(d);return `<li><button type="button" class="sc${on?' on':''}" data-sp="${sl.key}|${x.i}" aria-pressed="${on}"><span class="sci"><img src="${esc(ph.s)}" alt="" loading="lazy" decoding="async">${on?`<i class="scok">${ic('check')} נבחר</i>`:''}${ph.ai?'<i class="ait">AI</i>':''}</span><span class="scb"><b>${esc(x.n)}</b><small>${esc(x.dur||'')}${x.tour?` · סיור מ-$${x.tour.p}`:''}</small></span></button></li>`;};
 const freeC=`<li><button type="button" class="sc free${pk==='free'?' on':''}" data-sp="${sl.key}|free" aria-pressed="${pk==='free'}"><span class="sci">${ic('moon')}${pk==='free'?`<i class="scok">${ic('check')} נבחר</i>`:''}</span><span class="scb"><b>זמן רגוע</b><small>${FREE[sl.s]}</small></span></button></li>`;
 const list=(sel?card(sel,true):'')+(pk==='free'?freeC:'')+(pk!=='free'?freeC:'')+sl.cands.map(x=>card(x,false)).join('');
 const t=sel&&sel.tour;
 const det=sel?`<div class="sld"><p>${esc(sel.t)}</p>${sel.incl&&sel.incl.length?`<small class="incl">כולל בדרך כלל: ${sel.incl.map(esc).join(', ')}</small>`:''}${t?`<div class="tour"><div><b>${esc(t.t)}</b><span><i>★ ${t.r}</i> (${esc(t.n)} ביקורות) · ${esc(t.d)}</span></div><a class="btn sm aff" href="${esc(tourUrl(t))}" target="_blank" rel="sponsored noopener">הזמינו · מ-$${t.p} ↗</a><small class="affl">קישור שותף · מחיר לפי Klook, נכון לדצמבר 2026</small></div>`:''}</div>`:'';
 return `<div class="sl"><div class="slt"><span class="slh">${N}</span><span class="slc">${sl.cands.length?`${sl.cands.length} אפשרויות נוספות`:'אין עוד אפשרויות לשעה הזאת'}</span></div><div class="scw"><button type="button" class="scn prev" data-cs="-1" aria-label="אפשרויות קודמות" tabindex="-1">${ic('chev')}</button><ul class="scar" aria-label="${N} ביום הזה: לבחור פעילות">${list}</ul><button type="button" class="scn next" data-cs="1" aria-label="אפשרויות נוספות" tabindex="-1">${ic('chev')}</button></div>${det}</div>`;}
function homeCard(dy){return `<li class="day"><div class="dh"><span class="dn">יום ${dy.no}</span><span class="dd">${fmtD(dy.date)}</span><span class="dtag">טסים הביתה</span></div><ul class="its"><li class="it note"><span class="slot">${ic('plane')}</span><div class="ib"><b>טיסה הביתה משדה ${esc(APN[PLAN.exit])}</b><small>${byId(dy.id).he===APN[PLAN.exit]?'':`מגיעים לשדה מ${esc(byId(dy.id).he)}. `}מגיעים 3 שעות לפני טיסה בינלאומית.</small></div></li></ul></li>`;}
function stayCard(d,s){const K=bookings().find(x=>x.k==='h:'+d.id);if(!K)return '';
 return `<div class="stay"><span class="lic">${ic(K.ic)}</span><div class="lb"><b>${esc(K.t)}</b><span>${K.s}</span><small>${esc(K.why)} · עד ${fmtL(K.due)}</small></div>${K.u?`<a class="btn sm aff" href="${esc(K.u)}" target="_blank" rel="sponsored noopener">${esc(K.cta)} ↗</a>`:''}</div>`;}

function bookHTML(L,rd){const now=today();const grp=[['עכשיו',x=>daysTo(x.due)<=7],['בחודש הקרוב',x=>daysTo(x.due)>7&&daysTo(x.due)<=31],['בהמשך',x=>daysTo(x.due)>31]];
 const row=x=>{const ok=!!T.done[x.k];const late=!ok&&x.due<now;return `<li class="bk${ok?' ok':''}"><label class="bchk"><input type="checkbox" data-done="${esc(x.k)}" ${ok?'checked':''}><span class="box">${ic('check')}</span><span class="sr">הזמנתי: ${esc(x.t)}</span></label><span class="lic">${ic(x.ic)}</span>
  <div class="lb"><b>${esc(x.t)}</b><span>${x.s}</span><small class="${late?'late':''}">${ok?'סגור':late?`היה כדאי עד ${fmtL(x.due)}. עדיין אפשר`:`עד ${fmtL(x.due)}`} · ${esc(x.why)}</small></div>
  <div class="bka">${x.u&&!ok?`<a class="btn sm${x.aff?' aff':''}" href="${esc(x.u)}" target="_blank" rel="${x.aff?'sponsored ':''}noopener">${esc(x.cta)} ↗</a>`:''}${x.alt&&!ok?`<a class="btn sm ghost${x.aff?' aff':''}" href="${esc(x.alt[0])}" target="_blank" rel="sponsored noopener">${esc(x.alt[1])} ↗</a>`:''}</div></li>`;};
 return `<div class="card bkhead">${ringSVG(rd)}<div><h2>מה להזמין, ומתי</h2><p>הרשימה מסודרת לפי מה שנגמר קודם. מסמנים V אחרי שהזמנתם, והמוכנות עולה.</p><p class="fair">${esc(FAIR)}</p></div></div>
 ${grp.map(([t,f])=>{const I=L.filter(f);return I.length?`<section class="bkg"><h3>${t}</h3><ul class="bkl">${I.map(row).join('')}</ul></section>`:'';}).join('')}
 <p class="disc">חלק מהקישורים הם קישורי שותפים: אם תזמינו דרכם, LinoTrip עשוי לקבל עמלה מהספק, בלי תוספת למחיר שלכם. ההזמנה נעשית אצל הספק ולפי התנאים שלו. <a href="${UP}disclosure.html" target="_blank">גילוי נאות</a></p>`;}
function budgetHTML(b){const mx=Math.max(...b.parts.map(x=>x[1]));const p=T.p;
 return `<div class="card bud"><p class="kick">הערכה לאדם</p><p class="big" dir="ltr">$${b.lo.toLocaleString()}-${b.hi.toLocaleString()}</p>${b.ppl>1?`<p class="sub">לכל ${b.ppl} המטיילים: <b dir="ltr">$${(b.lo*b.ppl).toLocaleString()}-${(b.hi*b.ppl).toLocaleString()}</b></p>`:''}
 <div class="seg" role="radiogroup" aria-label="סגנון">${Object.entries(TIER).map(([k,t])=>`<button type="button" role="radio" aria-checked="${p.tier===k}" class="${p.tier===k?'on':''}" data-tier="${k}">${t}</button>`).join('')}</div>
 <ul class="bars">${b.parts.map(([t,v,i])=>`<li><span>${ic(i)} ${t}</span><span class="bar"><i style="width:${Math.round(v/mx*100)}%"></i></span><b dir="ltr">$${Math.round(v).toLocaleString()}</b></li>`).join('')}</ul>
 <p class="disc">הערכה לתכנון בלבד, לפי מחירים ממוצעים ב${esc(TIER[p.tier])}, ${b.nights} לילות ושערי מטבע משוערים. לא כולל את הטיסה לווייטנאם. המחיר בפועל נקבע אצל הספקים, ויכול להיות שונה.</p></div>`;}
function prepHTML(){const G=[['passport','דרכון בתוקף לפחות 6 חודשים מיום הכניסה','בודקים עכשיו, חידוש לוקח זמן'],['visa','ויזה אלקטרונית באתר הרשמי evisa.gov.vn','רק באתר הממשלתי. אתרים אחרים גובים יותר'],['clinic','מרפאת מטיילים 4-6 שבועות לפני','חיסונים והמלצות לפי המסלול'],['ins','ביטוח נסיעות עם כיסוי רפואי','לרוכבים: לוודא כיסוי לאופנוע'],['card','כרטיס אשראי בלי עמלת מט"ח, וקצת דולרים','בשווקים ובאוכל רחוב משלמים במזומן'],['apps','Grab, Google Maps (להוריד מפה), מתרגם','Grab במקום מוניות רחוב'],['plug','מתאם חשמל לא נדרש לרוב','שקעים כמו בישראל ברוב המקומות'],['pack','בגדים לכתפיים וברכיים מכוסות למקדשים','ומעיל דק לצפון בחורף']];
 return `<div class="card"><h2>לפני הטיסה</h2><ul class="prep">${G.map(([k,t,s])=>`<li><label class="bchk"><input type="checkbox" data-done="p:${k}" ${T.done['p:'+k]?'checked':''}><span class="box">${ic('check')}</span><span class="sr">${esc(t)}</span></label><div><b>${esc(t)}</b><small>${esc(s)}</small></div></li>`).join('')}</ul>
 <p class="more">מדריכים מלאים: <a href="${UP}vietnam/guide/money/">כסף</a> · <a href="${UP}vietnam/guide/arrival/">נחיתה</a> · <a href="${UP}vietnam/guide/health/">בריאות</a> · <a href="${UP}vietnam/guide/scams/">עקיצות</a> · <a href="${UP}vietnam/guide/tips/">טיפים</a> · <a href="${UP}vietnam/guide/phrases/">משפטים בווייטנאמית</a></p></div>`;}
const foot=()=>`<footer class="foot"><p>LinoTrip 2 · גרסה ניסיונית. המידע נבדק בקפידה, אבל מחירים, שעות ותנאים משתנים: בודקים לפני שמזמינים. תמונות: Wikimedia Commons לפי הרישיון של כל אחת, והדמיות AI מסומנות.</p><p><a href="${UP}">האתר הראשי</a> · <a href="${UP}terms.html">תנאי שימוש</a> · <a href="${UP}privacy.html">פרטיות</a> · <a href="${UP}disclosure.html">גילוי נאות</a> · <a href="${UP}accessibility.html">נגישות</a></p></footer>`;

/* ---------- פתיחה: משפט אחד ---------- */
function startHTML(){const p=DRAFT||(DRAFT={...P0,kids:[],likes:[...P0.likes]});const m=p.month||(dOf(addD(today(),45)).getMonth()+1);if(!p.month)p.month=m;
 const w=k=>`<button type="button" class="word" data-pick="${k}">`;
 const likes=p.likes.length?p.likes.map(l=>LIKES.find(x=>x[0]===l)[1]).join(' ו'):'הכל';
 const PR=W.VP_PRESETS||[];
 return `${topbar(0)}<main id="main" class="start"><div class="st-in">
 <div class="st-art" aria-hidden="true"><img src="${UP}img/lino/plan-1.webp" alt="" width="220" height="220"></div>
 <p class="kick">LinoTrip 2 · מתכנן הטיולים לווייטנאם</p>
 <h1 class="st-h">משפט אחד, <span>וכל הטיול מוכן.</span></h1>
 <p class="st-sub">לחצו על המילים הצבעוניות כדי לשנות. אנחנו נבחר יעדים, נחלק לילות, נבנה יום אחרי יום, נחשב מעברים ותקציב, ונסדר לכם מה להזמין ומתי.</p>
 <div class="madlib" role="group" aria-label="פרטי הטיול"><p>אנחנו ${w('who')}${esc(WHO[p.who])}${p.kids.length?` עם ${p.kids.length===1?'ילד':p.kids.length+' ילדים'}`:p.who==='friends'?` (${p.ad})`:''}</button>, טסים ל-${w('days')}${p.days} ימים</button> ב${w('month')}${MON[p.month-1]}</button>, ואוהבים ${w('likes')}${esc(likes)}</button>. סגנון ${w('tier')}${esc(TIER[p.tier])}</button>, בקצב ${w('pace')}${esc(PACE[p.pace])}</button>.</p></div>
 <button type="button" class="cta" data-act="build">לבנות לי טיול ${ic('chev')}</button>
 ${PR.length?`<div class="presets"><p>או להתחיל ממסלול מוכן:</p><div>${PR.map((r,i)=>`<button type="button" class="pre" data-pre="${i}"><b>${esc(r[0])}</b><small>${r[2].reduce((a,x)=>a+x[1],0)+1} ימים</small></button>`).join('')}</div></div>`:''}
 <ul class="promise"><li>${ic('map')}<b>מסלול שמתאים לעונה</b><span>בודקים את מזג האוויר בכל יעד בחודש שלכם</span></li><li>${ic('cal')}<b>יום אחרי יום</b><span>מה עושים בבוקר, איפה אוכלים בערב</span></li><li>${ic('check')}<b>מה להזמין ומתי</b><span>רשימה אחת לפי סדר דחיפות, עם מוכנות באחוזים</span></li></ul>
 </div></main>${foot()}<div id="build" hidden></div>`;}
function bindStart(){root().onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.pick)return pickSheet(b.dataset.pick);
 if(b.dataset.act==='build')return buildTrip(DRAFT);
 if(b.dataset.pre!=null){const r=(W.VP_PRESETS||[])[+b.dataset.pre];const p={...DRAFT,days:r[2].reduce((a,x)=>a+x[1],0)+1};T={p,stops:r[2].map(([id,n])=>({id,n})),excl:{},done:{}};save();animateBuild(()=>{VIEW='plan';render();});}};}

/* ---------- גיליונות בחירה ---------- */
function sheet(title,body,onMount,onClose){const back=document.activeElement;const el=document.createElement('div');el.className='sheet';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',title);
 el.innerHTML=`<div class="sh-in"><div class="sh-h"><h2>${esc(title)}</h2><button type="button" class="mini" data-close aria-label="סגירה">${ic('x')}</button></div><div class="sh-b">${body}</div></div>`;document.body.appendChild(el);document.body.classList.add('lock');
 const close=()=>{el.remove();document.body.classList.remove('lock');removeEventListener('keydown',kd);if(onClose)onClose();if(back&&back.isConnected)back.focus();};
 const kd=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const f=$$('button:not([disabled]),input,a[href],select',el);const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}};
 addEventListener('keydown',kd);el.addEventListener('click',e=>{if(e.target===el||e.target.closest('[data-close]'))close();});
 requestAnimationFrame(()=>{el.classList.add('in');const f=$('.sh-b button,.sh-b input',el);if(f)f.focus();});if(onMount)onMount(el,close);return close;}
function pickSheet(k,p,after){p=p||DRAFT;const done=()=>{if(after)after();else render();};
 if(k==='who'){const opt=Object.entries(WHO);
  sheet('מי נוסע?',`<div class="opts">${opt.map(([v,t])=>`<button type="button" class="opt${p.who===v?' on':''}" data-v="${v}">${esc(t)}</button>`).join('')}</div>
  <div class="steps"><div class="stp"><span>מבוגרים</span><button type="button" class="nb" data-ad="-1" aria-label="פחות מבוגרים">${ic('minus')}</button><b id="adn">${p.ad}</b><button type="button" class="nb" data-ad="1" aria-label="עוד מבוגר">${ic('plus')}</button></div>
  <div class="stp"><span>ילדים</span><button type="button" class="nb" data-kd="-1" aria-label="פחות ילדים">${ic('minus')}</button><b id="kdn">${p.kids.length}</b><button type="button" class="nb" data-kd="1" aria-label="עוד ילד">${ic('plus')}</button></div>
  <div id="ages" class="ages"></div></div><button type="button" class="cta sm" data-close>אישור</button>`,(el)=>{
   const ages=()=>{$('#ages',el).innerHTML=p.kids.map((a,i)=>`<label>גיל ילד ${i+1} <select data-age="${i}">${Array.from({length:18},(_,j)=>`<option value="${j}" ${a===j?'selected':''}>${j===0?'פחות משנה':j}</option>`).join('')}</select></label>`).join('');};ages();
   el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.v){p.who=b.dataset.v;$$('.opt',el).forEach(x=>x.classList.toggle('on',x===b));if(p.who==='solo'){p.ad=1;p.kids=[];}if(['couple','seniors'].includes(p.who)){p.ad=2;p.kids=[];}if(p.who==='family'&&!p.kids.length)p.kids=[8,5];if(p.who==='friends'&&p.ad<3)p.ad=3;}
    if(b.dataset.ad){p.ad=Math.max(1,Math.min(12,p.ad+ +b.dataset.ad));}
    if(b.dataset.kd){if(+b.dataset.kd>0&&p.kids.length<8)p.kids.push(7);else if(+b.dataset.kd<0)p.kids.pop();if(p.kids.length&&p.who!=='family')p.who='family';if(!p.kids.length&&p.who==='family')p.who='couple';$$('.opt',el).forEach(x=>x.classList.toggle('on',x.dataset.v===p.who));}
    $('#adn',el).textContent=p.ad;$('#kdn',el).textContent=p.kids.length;if(b.dataset.kd||b.dataset.v)ages();});
   el.addEventListener('change',e=>{const s=e.target.closest('[data-age]');if(s)p.kids[+s.dataset.age]=+s.value;});},done);}
 if(k==='days'){sheet('כמה ימים?',`<div class="opts grid4">${[7,10,12,14,16,18,21,25].map(v=>`<button type="button" class="opt${p.days===v?' on':''}" data-v="${v}">${v} ימים</button>`).join('')}</div><div class="steps"><div class="stp"><span>מספר אחר</span><button type="button" class="nb" data-d="-1" aria-label="פחות">${ic('minus')}</button><b id="dn">${p.days}</b><button type="button" class="nb" data-d="1" aria-label="יותר">${ic('plus')}</button></div></div><button type="button" class="cta sm" data-close>אישור</button>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v){p.days=+b.dataset.v;$$('.opt',el).forEach(x=>x.classList.toggle('on',x===b));}if(b.dataset.d)p.days=Math.max(4,Math.min(40,p.days+ +b.dataset.d));$('#dn',el).textContent=p.days;});},done);}
 if(k==='month'){sheet('באיזה חודש?',`<div class="opts grid4">${MON.map((t,i)=>`<button type="button" class="opt${p.month===i+1?' on':''}" data-v="${i+1}">${t}</button>`).join('')}</div><p class="hint">החודש קובע את היעדים: בווייטנאם הצפון, המרכז והדרום בעונות שונות.</p>`,(el,close)=>{
  el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){p.month=+b.dataset.v;p.start='';close();}});},done);}
 if(k==='likes'){sheet('מה אתם אוהבים?',`<div class="opts">${LIKES.map(([v,t,i])=>`<button type="button" class="opt${p.likes.includes(v)?' on':''}" data-v="${v}" aria-pressed="${p.likes.includes(v)}">${ic(i)} ${t}</button>`).join('')}</div><p class="hint">אפשר לבחור כמה. שניים-שלושה נותנים את המסלול הכי ממוקד.</p><button type="button" class="cta sm" data-close>אישור</button>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;p.likes=p.likes.includes(v)?p.likes.filter(x=>x!==v):[...p.likes,v];b.classList.toggle('on');b.setAttribute('aria-pressed',p.likes.includes(v));});},done);}
 if(k==='tier'||k==='pace'){const O=k==='tier'?[['low','משתלם','הוסטלים טובים ומלונות פשוטים'],['mid','נוח ומעוצב','מלונות בוטיק במיקום טוב'],['high','יוקרה','5 כוכבים וריזורטים']]:[['slow','רגוע','פחות יעדים, יותר זמן בכל אחד'],['mid','מאוזן','הכי נפוץ'],['fast','אינטנסיבי','לראות כמה שיותר']];
  sheet(k==='tier'?'איזה סגנון?':'באיזה קצב?',`<div class="opts col">${O.map(([v,t,s])=>`<button type="button" class="opt${p[k]===v?' on':''}" data-v="${v}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>`,(el,close)=>{
   el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){p[k]=b.dataset.v;close();}});},done);}}

/* ---------- בנייה עם אנימציה ---------- */
function buildTrip(p){T={p:{...p,kids:[...p.kids],likes:[...p.likes]},stops:[],excl:{},done:{}};regen();animateBuild(()=>{VIEW='plan';render();say('המסלול מוכן');});}
function animateBuild(cb){const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;PLAN=buildPlan();
 const el=document.createElement('div');el.className='builder';el.setAttribute('role','status');const S=T.stops.map(s=>byId(s.id));
 el.innerHTML=`<div class="bd-in"><div class="bd-map">${mapSVG(false)}</div><p class="bd-t" id="bdt">בודקים 18 יעדים</p><div class="bd-bar"><i></i></div></div>`;document.body.appendChild(el);
 const msgs=[`בודקים 18 יעדים מול ${MON[monthOf(T.p)-1]}`,`בוחרים ${S.length} יעדים שהכי מתאימים לכם`,`מחשבים ${PLAN.legs.length} מעברים ובוחרים טיסה או כביש`,`בונים ${PLAN.days.length} ימים, מהבוקר ועד ארוחת הערב`,'מסדרים מה להזמין ומתי'];
 if(reduce){el.remove();cb();return;}
 let i=0;const t=setInterval(()=>{i++;if(i<msgs.length)$('#bdt',el).textContent=msgs[i];},520);requestAnimationFrame(()=>el.classList.add('go'));
 setTimeout(()=>{clearInterval(t);el.classList.add('out');setTimeout(()=>{el.remove();cb();},350);},2700);}
const say=t=>{const s=$('#sr');if(s){s.textContent='';setTimeout(()=>s.textContent=t,50);}};
function toast(t){const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=t;document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('in'));setTimeout(()=>{el.classList.remove('in');setTimeout(()=>el.remove(),300);},2600);}

/* ---------- אירועים במסלול ---------- */
/* קרוסלות גם למחשב: חיצים שמופיעים רק כשיש עוד מה לראות, וגם מקשי חצים במקלדת */
function setupCars(){$$('.scw').forEach(w=>{const c=$('.scar',w),pv=$('.prev',w),nx=$('.next',w);
 const upd=()=>{const max=c.scrollWidth-c.clientWidth;const x=Math.abs(c.scrollLeft);pv.hidden=x<4;nx.hidden=x>max-4||max<4;};
 upd();c.addEventListener('scroll',upd,{passive:true});
 c.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;const B=$$('.sc',c);const i=B.indexOf(document.activeElement);if(i<0)return;e.preventDefault();
  const n=B[Math.max(0,Math.min(B.length-1,i+(e.key==='ArrowLeft'?1:-1)))];n.focus();n.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'});});});}
function bindTrip(){const r=root();if(!bindTrip.k){bindTrip.k=1;addEventListener('keydown',e=>{if(e.key==='Escape'&&PLACING&&!$('.sheet')){PLACING=null;render();}});}
 r.onclick=e=>{const b=e.target.closest('button,[data-go]');if(!b)return;
  if(b.dataset.view)return setView(b.dataset.view);
  if(b.dataset.go)return go(b.dataset.go);
  if(b.dataset.n){const s=T.stops.find(x=>x.id===b.dataset.id);s.n=Math.max(1,Math.min(20,s.n+ +b.dataset.n));T.p.days=T.stops.reduce((a,x)=>a+x.n,0)+1;save();render();say(`${byId(s.id).he}: ${s.n} לילות. הטיול ${T.p.days} ימים`);return;}
  if(b.dataset.rm){T.stops=T.stops.filter(x=>x.id!==b.dataset.rm);T.p.days=T.stops.reduce((a,x)=>a+x.n,0)+1;save();render();toast(`${byId(b.dataset.rm).he} ירד מהמסלול`);return;}
  if(b.dataset.out){const [id,i]=b.dataset.out.split(':');delete T.pl[b.dataset.out];const e=(T.excl[id]=T.excl[id]||[]);if(!e.includes(+i))e.push(+i);save();render();toast('הוצא מהיום, ונמצא עכשיו בעוד אפשרויות');return;}
  if(b.dataset.mv||b.dataset.add)return placeSheet(b.dataset.mv||b.dataset.add,!!b.dataset.add);
  if(b.dataset.pick2){const [id,i]=b.dataset.pick2.split(':');PLACING=PLACING&&PLACING.id===id&&PLACING.i===+i?null:{id,i:+i};if(PLACING)DTAB='days';render();if(PLACING){const f=$(`[data-put^="${id}:"]`);if(f){f.scrollIntoView({block:'center',behavior:'smooth'});f.focus({preventScroll:true});}say('בחרו שעה ביום ולחצו "לשים כאן"');}return;}
  if(b.dataset.put){place(b.dataset.put,PLACING.i);return;}
  if(b.dataset.lock){const k=b.dataset.lock;if(T.lock[k])delete T.lock[k];else{T.sel[k]=curList(k);T.lock[k]=1;}save();render();toast(T.lock[k]?'ננעל: ההחלטה הזאת לא תשתנה':'הנעילה בוטלה');return;}
  if(b.dataset.clr){const [k,i]=b.dataset.clr.split('|');unplace(k,+i);return;}
  if(b.dataset.open)return openDest(b.dataset.open);
  if(b.hasAttribute('data-back'))return closeDest();
  if(b.dataset.dtab){DTAB=b.dataset.dtab;render();return;}
  if(b.dataset.ptab){PTAB=b.dataset.ptab;render();return;}
  if(b.hasAttribute('data-cancelpl')){PLACING=null;render();return;}
  if(b.dataset.cs){const c=b.parentElement.querySelector('.scar');c.scrollBy({left:(+b.dataset.cs)*-(c.clientWidth*.85),behavior:'smooth'});return;}
  if(b.dataset.sp){const [key,v]=b.dataset.sp.split('|');T.sel[key]=v==='free'?'free':+v;save();const y=b.closest('.sl');const top=y?y.getBoundingClientRect().top:0;render();const n=$(`[data-sp="${CSS.escape(b.dataset.sp)}"]`);if(n){const y2=n.closest('.sl');if(y2)window.scrollBy(0,y2.getBoundingClientRect().top-top);n.focus({preventScroll:true});}say(v==='free'?'נבחר זמן רגוע':'נבחר');return;}
  if(b.dataset.scr){const c=b.closest('.alts').querySelector('.acar');c.scrollBy({left:(+b.dataset.scr)*-c.clientWidth*.8,behavior:'smooth'});return;}
  if(b.dataset.tier){T.p.tier=b.dataset.tier;save();render();return;}
  const a=b.dataset.act;
  if(a==='share')return shareTrip();
  if(a==='new'){DRAFT={...T.p,kids:[...T.p.kids],likes:[...T.p.likes]};T=null;try{localStorage.removeItem(KEY);}catch(e){}render();window.scrollTo(0,0);return;}
  if(a==='stops')return stopsSheet();
  if(a==='dates')return datesSheet();
  if(a==='who'||a==='tier'){const p=T.p;pickSheet(a,p,()=>{if(a==='who'){regen();toast('המסלול הותאם למי שנוסע');}save();render();});return;}};
 r.oninput=e=>{const t=e.target.closest('[data-note]');if(!t)return;T.notes=T.notes||{};const v=t.value.slice(0,1000);if(v.trim())T.notes[t.dataset.note]=v;else delete T.notes[t.dataset.note];clearTimeout(r._nt);r._nt=setTimeout(save,400);};
 r.onchange=e=>{const c=e.target.closest('[data-done]');if(c){if(c.checked)T.done[c.dataset.done]=1;else delete T.done[c.dataset.done];save();const L=bookings();const rd=ready(L);render();if(c.checked)say(`סומן. מוכנות ${rd}%`);}};}

function placeSheet(key,isAdd){const [id,ii]=key.split(':');const i=+ii;const d=byId(id);const x=atts(d).find(a=>a.i===i);if(!x)return;const fit=slotFit(x);
 const DD=PLAN.days.filter(z=>z.id===id&&z.kind!=='home');const cur=DD.find(z=>z.items.some(t=>t.i===i));
 let selD=cur?cur.nightIx:(DD.find(z=>z.items.length<3)||DD[0]).nightIx;let selS=cur?cur.items.find(t=>t.i===i).s:fit[0];
 sheet(isAdd?`להוסיף: ${x.n}`:`להעביר: ${x.n}`,`<p class="hint">${esc(x.dur?`משך: ${x.dur}. `:'')}הכי מתאים ${fit.map(z=>SLN[z]==='ערב'?'בערב':SLN[z]==='בוקר'?'בבוקר':'ב'+SLN[z]).join(' או ')}.</p>
  <h3 class="shh">באיזה יום?</h3><div class="opts grid4 dpick">${DD.map(z=>`<button type="button" class="opt${z.nightIx===selD?' on':''}" data-dn="${z.nightIx}"><b>יום ${z.no}</b><small>${fmtD(z.date)}${z.kind==='move'?' · מעבר':''}</small></button>`).join('')}</div>
  <h3 class="shh">באיזו שעה?</h3><div class="opts grid2 spick">${SL.map(z=>`<button type="button" class="opt${z===selS?' on':''}" data-sl="${z}"><b>${SLN[z]}</b><small>${fit.includes(z)?'מתאים':'פחות מתאים'}</small></button>`).join('')}</div>
  <button type="button" class="cta sm" data-ok>${isAdd?'להוסיף':'להעביר'}</button>`,(el,close)=>{
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.dn){selD=+b.dataset.dn;$$('.dpick .opt',el).forEach(o=>o.classList.toggle('on',o===b));}
   if(b.dataset.sl){selS=b.dataset.sl;$$('.spick .opt',el).forEach(o=>o.classList.toggle('on',o===b));}
   if(b.dataset.ok!=null){T.pl[key]={n:selD,s:selS};if(T.excl[id])T.excl[id]=T.excl[id].filter(z=>z!==i);save();close();render();
    const dy=PLAN.days.find(z=>z.id===id&&z.nightIx===selD);const el2=dy&&$('#d-'+dy.no);if(el2)el2.scrollIntoView({behavior:'smooth',block:'center'});toast(`${x.n}: יום ${dy?dy.no:''}, ${SLN[selS]}`);}});});}
function stopsSheet(){const p=T.p;const m=monthOf(p);const L=[...D].sort((a,b)=>fitD(b,p)-fitD(a,p));const mx=fitD(L[0],p);
 sheet('היעדים במסלול',`<p class="hint">מסודר לפי ההתאמה אליכם ב${MON[m-1]}. מוסיפים או מורידים, והמסלול מסתדר לבד לפי הסדר הגאוגרפי.</p><ul class="dl">${L.map(d=>{const on=T.stops.some(s=>s.id===d.id);const f=Math.round(fitD(d,p)/mx*100);const g=seasonG(d,m);
  return `<li><img src="${esc(hero(d).s)}" alt="" loading="lazy"><div><b>${esc(d.he)}</b><small>${esc(d.blurb)}</small><span class="fit"><i style="width:${f}%"></i></span><span class="chip s${g}">${SGL[g]}</span></div><button type="button" class="tg${on?' on':''}" data-t="${d.id}" aria-pressed="${on}">${on?ic('check')+' במסלול':ic('plus')+' להוסיף'}</button></li>`;}).join('')}</ul>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const id=b.dataset.t;const d=byId(id);
   if(T.stops.some(s=>s.id===id)){if(T.stops.length<=1)return;T.stops=T.stops.filter(s=>s.id!==id);}else{T.stops.push({id,n:recN(d,p)});T.stops.sort((a,b)=>ordIx(a.id)-ordIx(b.id));}
   T.p.days=T.stops.reduce((a,x)=>a+x.n,0)+1;save();const on=T.stops.some(s=>s.id===id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.innerHTML=on?ic('check')+' במסלול':ic('plus')+' להוסיף';});},()=>render());}
function datesSheet(){const p=T.p;const v=startOf(p);
 sheet('מתי יוצאים?',`<label class="dlab">תאריך הנחיתה בווייטנאם<input type="date" id="dstart" value="${v}" min="${today()}"></label><p class="hint">כל הימים, המלונות והקישורים יתעדכנו לפי התאריך. הטיול ${p.days} ימים, עד ${fmtL(addD(v,p.days-1))}.</p><button type="button" class="cta sm" data-close>אישור</button>`,el=>{
  $('#dstart',el).addEventListener('change',e=>{if(/^\d{4}-\d\d-\d\d$/.test(e.target.value)){p.start=e.target.value;p.month=dOf(p.start).getMonth()+1;save();}});},()=>render());}
async function shareTrip(){const u=shareUrl();try{if(navigator.share){await navigator.share({title:'הטיול שלנו לווייטנאם',url:u});return;}}catch(e){}
 try{await navigator.clipboard.writeText(u);toast('הקישור הועתק. מי שיפתח אותו יראה את אותו מסלול');}catch(e){sheet('קישור לשיתוף',`<p class="hint">מעתיקים ושולחים למי שמטייל איתכם:</p><input class="shin" readonly value="${esc(u)}" aria-label="קישור לשיתוף">`,el=>{const i=$('.shin',el);i.focus();i.select();});}}

W.LT2={autoRoute,fitD,recN};let DRAGON=false;
let RZ=0;addEventListener('resize',()=>{clearTimeout(RZ);RZ=setTimeout(()=>{if(T&&PLAN)mountMap();},200);});
/* ---------- התחלה ---------- */
function init(){if(!D.length){root().innerHTML='<p style="padding:24px">הנתונים לא נטענו. נסו לרענן.</p>';return;}load();const m=location.hash.match(/^#d=([\w-]+)/);if(m)DEST=m[1];render();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
