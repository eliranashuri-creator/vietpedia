#!/usr/bin/env python3
# ויאטפדיה - איחוד כל קבצי ה-JS לקובץ אחד (bundle.js) ועדכון הגרסה ב-index.html
import re,hashlib
ORDER=['data.js','credits.js','content.js','hotels.js','attr.js','getto.js','rides.js','food.js','foodx.js','food2.js','roads.js','routes.js','tips.js','guide.js','phrase.js','extra.js','more.js','season.js','cruise.js','shop.js','foodll.js','night.js','vnmap.js','clim.js','wx.js','dishes.js','deep_n.js','deep_c.js','deep_s.js','hist.js','lure.js','effort.js','aiimg.js','vi.js','tours.js','app.js']
src='\n;\n'.join(f'/* {f} */\n'+open(f,encoding='utf-8').read() for f in ORDER)
open('bundle.js','w',encoding='utf-8').write(src)
import subprocess,os
ESB='/tmp/claude-0/-home-claude/f398b004-080e-5527-a29b-d36abc022ffe/scratchpad/esb/node_modules/.bin/esbuild'
if os.path.exists(ESB):
    subprocess.run([ESB,'bundle.js','--minify','--target=es2019','--charset=utf8','--allow-overwrite','--outfile=bundle.js'],check=True,capture_output=True)
    import mobfont,tempfile
    tmp=os.path.join(tempfile.gettempdir(),'vp_full.css');open(tmp,'w',encoding='utf-8').write(open('app.css',encoding='utf-8').read()+'\n'+mobfont.gen(open('app.css',encoding='utf-8').read()))
    subprocess.run([ESB,tmp,'--minify','--charset=utf8','--outfile=app.min.css','--allow-overwrite'],check=True,capture_output=True)
    src=open('bundle.js',encoding='utf-8').read()
v=hashlib.md5((src+open('app.css',encoding='utf-8').read()).encode()).hexdigest()[:8]
h0=open('index.html',encoding='utf-8').read()
h=open('index.html',encoding='utf-8').read()
h=re.sub(r'bundle\.js\?v=\w+','bundle.js?v='+v,h)
h=re.sub(r'app(\.min)?\.css\?v=\w+','app.min.css?v='+v,h)
# SEO: תוכן סטטי לסורקים ונתונים מובנים, מתוך הנתונים
import json,subprocess as sp
seo=sp.run(['node','-e',r'''global.window={};for(const f of ['data','content'])require('./'+f+'.js');const W=window;
console.log(JSON.stringify(W.VP_DEST.map(d=>({id:d.id,he:d.he,en:d.en,blurb:d.blurb,region:d.region,ll:d.ll,do:((W.VP_CONTENT[d.id]||{}).do||[]).map(x=>x[0])}))))'''],capture_output=True,text=True,check=True).stdout
D=json.loads(seo);U='https://linotrip.com/'
esc=lambda t:str(t or '').replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')
ld={'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':U+'#site','name':'LinoTrip','url':U,'inLanguage':'he','description':'מתכנן טיולים ומדריך לווייטנאם בעברית למטייל הישראלי: מסלול אישי, מפה, מלונות לפי תקציב, כשרות, ויזה וטיפים.','publisher':{'@id':U+'#org'}},{'@type':'Organization','@id':U+'#org','name':'LinoTrip','url':U,'logo':U+'img/brand/icon-64.png','email':'hello@linotrip.com'},{'@type':'WebApplication','name':'LinoTrip - בונה מסלול לווייטנאם','url':U,'applicationCategory':'TravelApplication','operatingSystem':'Web','inLanguage':'he','isAccessibleForFree':True,'offers':{'@type':'Offer','price':'0','priceCurrency':'ILS'},'publisher':{'@id':U+'#org'}},
 {'@type':'ItemList','name':'יעדים בווייטנאם','itemListElement':[{'@type':'ListItem','position':i+1,'item':{'@type':'TouristDestination','name':d['he'],'alternateName':d['en'],'description':d['blurb'],'geo':{'@type':'GeoCoordinates','latitude':d['ll'][1],'longitude':d['ll'][0]}}} for i,d in enumerate(D)]}]}
blk='<!--SEO-->\n<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>\n<noscript><section class="seo"><p><a href="vietnam/">טיול לווייטנאם: המדריך המלא</a> · <a href="vietnam/routes/">מסלולים מוכנים לווייטנאם</a> · <a href="vietnam/when-to-go/">מתי לטוס לווייטנאם</a> · <a href="vietnam/visa/">ויזה לווייטנאם</a> · <a href="vietnam/kosher/">כשר בווייטנאם</a> · <a href="vietnam/kids/">וייטנאם עם ילדים</a> · <a href="vietnam/guide/">מדריכים: כסף, נחיתה, בריאות, טיפים ושאלות נפוצות</a></p><h2>היעדים בווייטנאם</h2>'+''.join(f'<article><h3><a href="vietnam/{d["id"]}/">{esc(d["he"])} ({esc(d["en"])})</a></h3><p>{esc(d["blurb"])}</p><p>מה עושים: {esc(", ".join(d["do"]))}</p></article>' for d in D)+'</section></noscript>\n<!--/SEO-->'
if '<!--SEO-->' in h: h=re.sub(r'<!--SEO-->.*?<!--/SEO-->',lambda m:blk,h,flags=re.S)
else: h=h.replace('</body>',blk+'\n</body>')
open('index.html','w',encoding='utf-8').write(h)
# Service worker: גרסה וקבצים קריטיים
sw=open('sw.js',encoding='utf-8').read()
sw=re.sub(r"const V='[^']*';","const V='vp-"+v+"';",sw)
sw=re.sub(r"const CORE=\[[^\]]*\];","const CORE=['./','index.html','manifest.json','bundle.js?v="+v+"','app.min.css?v="+v+"','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'];",sw)
open('sw.js','w',encoding='utf-8').write(sw)
sp.run(['node','seo.js'],check=True)
print('bundle',len(src)//1024,'KB, v',v)
