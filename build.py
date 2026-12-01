#!/usr/bin/env python3
# ויאטפדיה - איחוד כל קבצי ה-JS לקובץ אחד (bundle.js) ועדכון הגרסה ב-index.html
import re,hashlib
ORDER=['data.js','credits.js','content.js','hotels.js','attr.js','getto.js','food.js','roads.js','tips.js','guide.js','phrase.js','extra.js','more.js','season.js','cruise.js','shop.js','clim.js','dishes.js','deep_n.js','deep_c.js','deep_s.js','hist.js','lure.js','aiimg.js','app.js']
src='\n;\n'.join(f'/* {f} */\n'+open(f,encoding='utf-8').read() for f in ORDER)
open('bundle.js','w',encoding='utf-8').write(src)
import subprocess,os
ESB='/tmp/claude-0/-home-claude/f398b004-080e-5527-a29b-d36abc022ffe/scratchpad/esb/node_modules/.bin/esbuild'
if os.path.exists(ESB):
    subprocess.run([ESB,'bundle.js','--minify','--target=es2019','--charset=utf8','--allow-overwrite','--outfile=bundle.js'],check=True,capture_output=True)
    subprocess.run([ESB,'app.css','--minify','--charset=utf8','--outfile=app.min.css'],check=True,capture_output=True)
    src=open('bundle.js',encoding='utf-8').read()
v=hashlib.md5((src+open('app.css',encoding='utf-8').read()).encode()).hexdigest()[:8]
h0=open('index.html',encoding='utf-8').read()
h=open('index.html',encoding='utf-8').read()
h=re.sub(r'bundle\.js\?v=\w+','bundle.js?v='+v,h)
h=re.sub(r'app(\.min)?\.css\?v=\w+','app.min.css?v='+v,h)
open('index.html','w',encoding='utf-8').write(h)
print('bundle',len(src)//1024,'KB, v',v)
