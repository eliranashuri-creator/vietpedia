// LinoTrip - שיפורי מהירות טעינה לכל דפי ה-HTML הסטטיים. רץ בסוף seo.js (ואפשר גם ידנית: node perf.js).
// בטוח להרצה חוזרת: כל שינוי נבדק לפני שהוא מתבצע.
// 1. תמונות ראשיות: srcset בכמה גדלים, כדי שבנייד תרד תמונה קטנה במקום הגרסה המלאה.
// 2. תמונות מוויקימדיה: במקום הקובץ המקורי (עד 1MB) - גרסה מוקטנת בגודל המתאים.
// 3. גופנים: טעינה מוקדמת גם לגופן הלטיני (רווחים, ספרות וסימנים), כדי שהטקסט לא יקפוץ כשהגופן מגיע.
// 4. חיבור מוקדם לשרת התמונות של ויקימדיה בדפים שהתמונה הראשית שלהם משם.
const fs=require('fs'),path=require('path');
// רוחב המקור של תמונות ויקימדיה בשימוש (מ-API של Wikimedia Commons). תמונה שלא ברשימה נשארת כמו שהיא.
const WMW={'Hoan_kiem_lake_huc_bridge_hanoi_2007_01.jpg':1728,'Datanla_Waterfall_1.jpg':1600,'Ky-Co-Beach,-Quy-Nhon,-Vietnam-1300px.jpg':1300,
 'Cai_Rang_Floating_Market_1.jpg':4032,'Hội_An,_Chùa_Cầu,_2020-01_CN-02.jpg':4287,'Huế_(2024)_-_Meridian_Gate_-_Ngọ_Môn_(Hoàng_thành_Huế)_-_img_07.jpg':3783};
const STEPS=[330,500,960,1280,1920];// הגדלים הסטנדרטיים שוויקימדיה מגישה מהמטמון
const HERO_SIZES='(max-width:860px) 100vw, 828px',CARD_SIZES='(max-width:600px) 50vw, 220px';
const dec=s=>{try{return decodeURIComponent(s)}catch(e){return s}};
function wmParse(u){const m=/^https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?([0-9a-f])\/([0-9a-f]{2})\/([^/\s"]+)/.exec(u);if(!m)return null;const w=WMW[dec(m[3])];return w?{a:m[1],b:m[2],f:m[3],w}:null;}
const wmUrl=(p,w)=>w>=p.w?`https://upload.wikimedia.org/wikipedia/commons/${p.a}/${p.b}/${p.f}`:`https://upload.wikimedia.org/wikipedia/commons/thumb/${p.a}/${p.b}/${p.f}/${w}px-${p.f}`;
function wmSet(p,ws){const L=ws.filter(w=>w<p.w).map(w=>[wmUrl(p,w),w]);if(p.w<=Math.max(...ws))L.push([wmUrl(p,p.w),p.w]);return L.map(([u,w])=>u+' '+w+'w').join(', ');}
const attr=(tag,n)=>{const m=new RegExp('\\s'+n+'="([^"]*)"').exec(tag);return m?m[1]:null;};
const setAttr=(tag,n,v)=>new RegExp('\\s'+n+'="[^"]*"').test(tag)?tag.replace(new RegExp('\\s'+n+'="[^"]*"'),` ${n}="${v}"`):tag.replace(/^<img/,`<img ${n}="${v}"`);
function img(tag,dir){
 const src=attr(tag,'src');if(!src)return tag;const w=attr(tag,'width');
 const p=wmParse(src);
 if(p&&w==='1600'){tag=setAttr(tag,'src',wmUrl(p,960));tag=setAttr(tag,'srcset',wmSet(p,[500,960,1280,1920]));return setAttr(tag,'sizes',HERO_SIZES);}
 if(p&&w==='360'){tag=setAttr(tag,'src',wmUrl(p,330));tag=setAttr(tag,'srcset',wmSet(p,[330,500]));return setAttr(tag,'sizes',CARD_SIZES);}
 if(w==='1600'&&!attr(tag,'srcset')){
  let m=/^(.*img\/dest\/)([a-z0-9]+)-hero\.webp$/.exec(src);
  if(m&&fs.existsSync(path.join(dir,m[1],'s',m[2]+'-hero-m.webp')))return setAttr(setAttr(tag,'srcset',`${m[1]}s/${m[2]}-hero-m.webp 900w, ${src} 1600w`),'sizes',HERO_SIZES);
  m=/^(.*img\/dest\/w\/)([a-z0-9]+)\.webp$/.exec(src);
  if(m&&fs.existsSync(path.join(dir,m[1],m[2]+'-m.webp'))){let W=1600;try{W=JSON.parse(fs.readFileSync(path.join(dir,m[1],'widths.json'),'utf8'))[m[2]]||1600}catch(e){}return setAttr(setAttr(tag,'srcset',`${m[1]}${m[2]}-m.webp 900w, ${src} ${W}w`),'sizes',HERO_SIZES);}
  m=/^(.*img\/ai\/)([a-z0-9_-]+\.webp)$/.exec(src);
  if(m&&fs.existsSync(path.join(dir,m[1],'s',m[2])))return setAttr(setAttr(tag,'srcset',`${m[1]}s/${m[2]} 500w, ${src} 1280w`),'sizes',HERO_SIZES);
 }
 return tag;
}
const FONTS=['rubik-latin-wght-normal.woff2','assistant-latin-wght-normal.woff2'];
function page(f){
 let h=fs.readFileSync(f,'utf8');const o=h;const dir=path.dirname(f);
 h=h.replace(/<img\b[^>]*>/g,t=>img(t,dir));
 // גופן לטיני: רק בדפים שכבר טוענים מראש את הגופן העברי ומגדירים את הלטיני
 const heb='<link rel="preload" href="/fonts/assistant-hebrew-wght-normal.woff2" as="font" type="font/woff2" crossorigin>';
 // באפליקציה הראשית (bundle.js) לא מוסיפים: שם זה האט את הצגת הכותרת בנייד
 if(h.includes(heb)&&!/bundle\.js\?v=/.test(h)){const add=FONTS.filter(x=>h.includes('/fonts/'+x+')')&&!h.includes(`href="/fonts/${x}" as="font"`)).map(x=>`<link rel="preload" href="/fonts/${x}" as="font" type="font/woff2" crossorigin>`).join('');if(add)h=h.replace(heb,heb+add);}
 // חיבור מוקדם לוויקימדיה כשהתמונה הראשית משם
 const hero=/<img\b[^>]*fetchpriority="high"[^>]*>/.exec(h);
 if(hero&&/upload\.wikimedia\.org/.test(hero[0])&&!h.includes('rel="preconnect" href="https://upload.wikimedia.org"'))h=h.replace(/<link rel="icon"/,'<link rel="preconnect" href="https://upload.wikimedia.org"><link rel="icon"');
 if(h!==o){fs.writeFileSync(f,h);return 1;}return 0;
}
function walk(d,out){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(/^(\.git|node_modules|_blog|sync|fonts|img|audio)$/.test(e.name))continue;const p=path.join(d,e.name);if(e.isDirectory())walk(p,out);else if(e.name.endsWith('.html'))out.push(p);}return out;}
const root=__dirname;let n=0;for(const f of walk(root,[]))n+=page(f);
console.log('perf: עודכנו',n,'דפים');
