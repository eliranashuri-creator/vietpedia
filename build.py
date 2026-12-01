#!/usr/bin/env python3
# ויאטפדיה - איחוד כל קבצי ה-JS לקובץ אחד (bundle.js) ועדכון הגרסה ב-index.html
import re,hashlib
ORDER=['data.js','credits.js','content.js','hotels.js','attr.js','getto.js','food.js','roads.js','tips.js','guide.js','extra.js','more.js','season.js','cruise.js','shop.js','clim.js','dishes.js','app.js']
src='\n;\n'.join(f'/* {f} */\n'+open(f,encoding='utf-8').read() for f in ORDER)
open('bundle.js','w',encoding='utf-8').write(src)
v=hashlib.md5((src+open('app.css',encoding='utf-8').read()).encode()).hexdigest()[:8]
h=open('index.html',encoding='utf-8').read()
h=re.sub(r'bundle\.js\?v=\w+','bundle.js?v='+v,h)
h=re.sub(r'app\.css\?v=\w+','app.css?v='+v,h)
open('index.html','w',encoding='utf-8').write(h)
print('bundle',len(src)//1024,'KB, v',v)
