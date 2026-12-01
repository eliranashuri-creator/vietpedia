# מובייל: הגדלה עדינה של הכתב הקטן. נוצר אוטומטית מתוך app.css בזמן הבנייה.
import re
MAP={10:11.5,10.5:12,11:12.5,11.5:13,12:13,12.5:13.5,13:14,13.5:14.5}
RMAP={.75:.82,.82:.88,.85:.9,.86:.9}
SKIP=re.compile(r'\.bp\b|#bview|#bprint|\.cover|\.chap|\.tline|\.bbud|\.batt|\.pin|\.cm\b|\.mk|maplibre|\.clim|booking')
def gen(css):
    out=[];i=0;stack=[];n=len(css);sel_start=0
    # סורק כללים עם עומק סוגריים
    buf='';ctx=[]
    pos=0
    for m in re.finditer(r'[{}]',css):
        ch=m.group();seg=css[pos:m.start()];pos=m.end()
        if ch=='{':
            head=seg.strip().split(';')[-1].strip()
            if head.startswith('@'):ctx.append(head);continue
            ctx.append(('R',head))
        else:
            top=ctx.pop() if ctx else None
            if isinstance(top,tuple):
                sel=top[1]
                if any(isinstance(c,str) and 'print' in c for c in ctx):continue
                if any(isinstance(c,str) and 'min-width' in c for c in ctx):continue
                if SKIP.search(sel) or sel.startswith('@'):continue
                fs=re.findall(r'font-size:\s*([\d.]+)(px|rem)',seg)
                if not fs:continue
                v,u=fs[-1];v=float(v)
                nv=MAP.get(v) if u=='px' else RMAP.get(v)
                if nv:out.append(f'{sel}{{font-size:{nv}{u}}}')
    return '@media(max-width:640px){'+''.join(out)+'}' if out else ''
if __name__=='__main__':
    print(gen(open('app.css',encoding='utf-8').read())[:600])
