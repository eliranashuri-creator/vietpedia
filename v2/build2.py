#!/usr/bin/env python3
# LinoTrip 2 - גרסת צד. בונה data2.js (רק הנתונים, בלי האפליקציה הישנה), ממזער את app2.js ו-app2.css ומעדכן גרסה
import os,re,hashlib,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
DATA=['data.js','credits.js','content.js','hotels.js','attr.js','food.js','foodx.js','season.js','vnmap.js','extra.js','lure.js','aiimg.js','vi.js','tours.js','guide.js','routes.js']
src='\n;\n'.join(open('../'+f,encoding='utf-8').read() for f in DATA)
open('data2.js','w',encoding='utf-8').write(src)
ESB='/tmp/claude-0/-home-claude/f398b004-080e-5527-a29b-d36abc022ffe/scratchpad/esb/node_modules/.bin/esbuild'
for a,b in [('data2.js','data2.js'),('app2.js','app2.min.js'),('app2.css','app2.min.css')]:
    subprocess.run([ESB,a,'--minify','--target=es2019','--charset=utf8','--allow-overwrite','--outfile='+b],check=True,capture_output=True)
v=hashlib.md5((open('app2.min.js',encoding='utf-8').read()+open('app2.min.css',encoding='utf-8').read()+open('data2.js',encoding='utf-8').read()).encode()).hexdigest()[:8]
h=open('index.html',encoding='utf-8').read()
h=re.sub(r'(data2\.js|app2\.min\.js|app2\.min\.css)\?v=\w+',lambda m:m.group(1)+'?v='+v,h)
open('index.html','w',encoding='utf-8').write(h)
print('v2',v,os.path.getsize('data2.js')//1024,'KB data,',os.path.getsize('app2.min.js')//1024,'KB app')
