"""Uygulamayı kaynaklardan derler.
  python3 kaynak/build.py           -> kaynak/dist/index.html (deneme; canlıya dokunmaz)
  python3 kaynak/build.py --canli   -> index.html (depo kökü = canlı uygulama)
"""
import re,json,sys,os
K=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(K)
rd=lambda p:open(os.path.join(K,p),encoding='utf-8').read()
wa=rd('assets/whatsapp.svg').strip().replace('width="20" height="20"','width="18" height="18"')
app=rd('src/app.js')
app=re.sub(r"wa:'<svg viewBox=\"0 0 720 720\".*?</svg>'\}",lambda m:"wa:'"+wa+"'}",app,count=1,flags=re.S)
assert wa in app
def inner(f):
    s=re.sub(r'^<svg[^>]*>|</svg>$','',rd('assets/'+f).strip())
    return re.sub(r'<rect width="256" height="256"( rx="56")? fill="#16151d"/>','',s,count=1)
wm=json.loads(rd('assets/wordmark.json'));wh=json.loads(rd('assets/wm-halo.json'))
hel=re.search(r'<ellipse[^>]*/>',rd('assets/wm-halo.svg')).group(0)
SV={'logo':inner('A2.svg'),'m1':inner('P1.svg'),'m2':inner('P2.svg'),'m3':inner('P3.svg'),'wmD':wm['d'],'wmHaloD':wh['d'],'wmHalo':hel}
app=app.replace('__SVG__',json.dumps(SV,ensure_ascii=False))
W='M86 112 C70 98 46 82 22 78 Q24 98 42 104 Q30 118 50 126 Q42 142 62 146 Q60 160 86 164 Z'
splash=(f'<svg viewBox="0 0 256 256" width="132" height="132"><g class="sw sw-l"><path d="{W}" fill="#f4f2f8"/></g><g class="sw sw-r"><path d="{W}" fill="#f4f2f8" transform="translate(256 0) scale(-1 1)"/></g>'
 '<g class="sbk"><rect x="80" y="86" width="96" height="122" rx="16" fill="#f4f2f8" stroke="#16151d" stroke-width="6"/><rect x="99" y="86" width="7" height="122" fill="#16151d"/></g>'
 '<g class="sh"><ellipse cx="128" cy="58" rx="34" ry="10" fill="none" stroke="#ffd166" stroke-width="9" transform="rotate(-6 128 58)"/></g></svg>'
 f'<svg class="wm" height="34" viewBox="0 -80 600 86" style="width:auto;display:block"><path d="{SV["wmHaloD"]}" fill="#f4f2f8"/>{SV["wmHalo"]}</svg><p class="sl">Söz uçar, amel kalır.</p>')
head=rd('src/head.html').replace('__SPLASH__',splash).replace('__LOGO96__',f'<svg viewBox="0 0 256 256" width="96" height="96" aria-label="Amel Defteri">{SV["logo"]}</svg>')
out=os.path.join(R,'index.html') if '--canli' in sys.argv else os.path.join(K,'dist','index.html')
os.makedirs(os.path.dirname(out),exist_ok=True)
open(out,'w',encoding='utf-8').write(head+'<script>\n'+app+'\n</script>\n'+rd('src/module.html'))
print('yazıldı:',os.path.relpath(out,R))
