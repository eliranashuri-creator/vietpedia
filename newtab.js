// כל קישור לאתר אחר נפתח בלשונית חדשה, והאתר שלנו נשאר פתוח. רץ בסוף seo.js, ואפשר גם לבד: node newtab.js
const fs=require('fs'),path=require('path');
const D='linotrip\\.com';
const JS="<script id=\"ntj\">document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&/^https?:/.test(a.href)&&a.host!=location.host&&!/(^|\\.)"+D+"$/.test(a.host)){a.target='_blank';if(!/noopener/.test(a.rel))a.rel=(a.rel+' noopener').trim()}},true)</script>";
const A=new RegExp('<a\\s[^>]*?href="https?://(?!(?:[\\w-]+\\.)?'+D+')[^"]*"[^>]*>','g');
const fix=t=>{if(/\starget=/.test(t))return t;const r=/\srel="([^"]*)"/.exec(t);
 if(!r)t=t.slice(0,-1)+' rel="noopener">';else if(!r[1].includes('noopener'))t=t.replace(r[0],()=>` rel="${(r[1]+' noopener').trim()}"`);
 return t.slice(0,-1)+' target="_blank"'+(t.includes('aria-describedby')?'':' aria-describedby="ntx"')+'>';};
let n=0;
const walk=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);
 if(f.isDirectory()){if(!/^(\.|node_modules|_blog|sync)/.test(f.name))walk(p);continue;}
 if(!f.name.endsWith('.html'))continue;
 let s=fs.readFileSync(p,'utf8');if(s.includes('id="ntj"')||!s.includes('</body>'))continue;
 // סימון העמוד בקישורי Travelpayouts (SubID), כמו ב-KohSher: lt_<נתיב>. קישור בלי סימון = הגיע מהאפליקציה
 const sub='lt_'+(path.relative(__dirname,d).split(path.sep).join('_').replace(/-/g,'__').replace(/^vietnam_?/,'')||'home');
 s=s.replace(/(tp\.media\/r\?[^"]*?[&;]marker=815182)(?=&)/g,(m,x)=>x+'.'+sub);
 s=s.split(/(<script[\s\S]*?<\/script>)/).map(x=>x.startsWith('<script')?x:x.replace(A,fix)).join('');
 const i=s.lastIndexOf('</body>');s=s.slice(0,i)+'<p id="ntx" hidden>נפתח בלשונית חדשה</p>'+JS+s.slice(i);fs.writeFileSync(p,s);n++;}};
walk(__dirname);console.log('newtab',n);
