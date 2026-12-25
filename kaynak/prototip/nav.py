"""Telefon çerçevesindeki adım menüsünü journeys.json'dan üretir: İlk kez / Düzenli / Uç durumlar sekmeleri."""
import json,re,os
K=os.path.dirname(os.path.abspath(__file__))
GR=json.load(open(os.path.join(K,'journeys.json'),encoding='utf-8'))
F=os.path.join(K,'index.html');W=open(F,encoding='utf-8').read()
def tabs(cls):return f'<div class="gtabs {cls}" role="tablist">'+''.join(f'<button role="tab" data-g="{g["g"]}" aria-selected="{str(i==0).lower()}">{g["t"]}</button>' for i,g in enumerate(GR))+'</div>'
nav=tabs('d')+''.join(f'<div class="grp" data-grp="{g["g"]}" {"" if i==0 else "hidden"}><p class="gd">{g["d"]}</p>'+''.join(f'<div class="jr"><b>{j["j"]}</b>'+''.join(f'<button data-go="{x["id"]}"><i>{k+1}</i>{x["t"]}</button>' for k,x in enumerate(j['steps']))+'</div>' for j in g['journeys'])+'</div>' for i,g in enumerate(GR))
opt='<option value="">Bir adımdan başla…</option>'+''.join(f'<optgroup label="{g["t"]} · {j["j"]}" data-g="{g["g"]}">'+''.join(f'<option value="{x["id"]}">{k+1}. {x["t"]}</option>' for k,x in enumerate(j['steps']))+'</optgroup>' for g in GR for j in g['journeys'])
W=re.sub(r'(<p>Bir adıma dokun, prototip o ekrandan başlasın\.</p>).*?(</nav>)',lambda m:m.group(1)+nav+m.group(2),W,count=1,flags=re.S)
W=re.sub(r'(?:<div class="gtabs m".*?</div>)?(<select class="pick" id="pick"[^>]*>).*?(</select>)',lambda m:tabs('m')+m.group(1)+opt+m.group(2),W,count=1,flags=re.S)
CSS='''.gtabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:#1b1a23;border:1.5px solid #2a2834}
.gtabs button{all:unset;cursor:pointer;flex:1;text-align:center;min-height:36px;display:grid;place-items:center;border-radius:9px;font-size:12px;font-weight:800;color:#a7a2b8;padding:0 4px;white-space:nowrap}
.gtabs button[aria-selected=true]{background:#f4f2f8;color:#16151d}
.gtabs button:focus-visible{outline:2px solid #f4f2f8}
.gtabs.m{display:none;max-width:395px;width:100%;box-sizing:border-box}
.grp{display:flex;flex-direction:column;gap:14px}.grp[hidden]{display:none}.gd{margin:0;color:#8a85a0;font-size:13px}
'''
if '.gtabs{' not in W:
  W=W.replace('.pick{',CSS+'.pick{',1)
  W=W.replace('@media(max-width:900px){.side{display:none}.pick{display:block}','@media(max-width:900px){.side{display:none}.pick{display:block}.gtabs.m{display:flex}',1)
JS='''function setG(g){document.querySelectorAll('.gtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.g===g));document.querySelectorAll('[data-grp]').forEach(d=>d.hidden=d.dataset.grp!==g);
  document.querySelectorAll('#pick optgroup').forEach(o=>{o.hidden=o.dataset.g!==g;o.disabled=o.dataset.g!==g})}
document.querySelectorAll('.gtabs button').forEach(b=>b.addEventListener('click',()=>setG(b.dataset.g)));setG('ftu');
function go(id){const gb=document.querySelector('[data-grp] [data-go="'+id+'"]');if(gb)setG(gb.closest('[data-grp]').dataset.grp);'''
if 'function setG(' not in W:W=W.replace("function go(id){",JS,1)
open(F,'w',encoding='utf-8').write(W)

# Hesaplaşma senaryoları tablosu (sağ sütun): prototip/scenarios.json
SC=json.load(open(os.path.join(K,'scenarios.json'),encoding='utf-8'))
rows=''.join(f'<tr data-sc="{x["id"]}" tabindex="0" role="button" aria-pressed="false"><td class="n">{i+1}</td><td><span class="sg">{x["g"]}</span><b>{x["t"]}</b></td><td class="me">{x["me"]}</td></tr>' for i,x in enumerate(SC))
aside=f'<aside class="scn" aria-label="Hesaplaşma senaryoları"><h1>Hesaplaşma senaryoları</h1><p>Bir satır seç, defter o durumla açılsın. Sen: Batuhan.</p><table><thead><tr><th>#</th><th>Senaryo</th><th>Benim satırlarım</th></tr></thead><tbody>{rows}</tbody></table></aside>'
if '<aside class="scn"' in W:W=re.sub(r'<aside class="scn".*?</aside>',lambda m:aside,W,count=1,flags=re.S)
else:W=W.replace('</div>\n<script>',aside+'\n</div>\n<script>',1)
SCSS=""".scn{width:340px;flex:none;max-height:calc(100vh - 40px);overflow:auto;display:flex;flex-direction:column;gap:12px}
.scn h1{font-size:18px;margin:0}.scn p{margin:0;color:#8a85a0;font-size:13px}
.scn table{border-collapse:separate;border-spacing:0 4px;width:100%}
.scn th{font-size:11px;font-weight:800;color:#8a85a0;text-align:left;padding:0 8px}
.scn td{padding:8px;font-size:13px;vertical-align:top;background:#16151d;border-top:1.5px solid #24222d;border-bottom:1.5px solid #24222d}
.scn td:first-child{border-left:1.5px solid #24222d;border-radius:10px 0 0 10px}.scn td:last-child{border-right:1.5px solid #24222d;border-radius:0 10px 10px 0}
.scn td.n{color:#8a85a0;font-weight:800;width:20px}.scn td b{display:block;font-weight:700;color:#f4f2f8}.scn .sg{display:block;font-size:11px;font-weight:800;color:#ffd166}
.scn td.me{color:#a7a2b8;font-size:12px;width:110px}
.scn tr{cursor:pointer}.scn tr:hover td{background:#1d1c26}.scn tr:focus-visible{outline:2px solid #f4f2f8}
.scn tr[aria-pressed=true] td{background:#f4f2f8;border-color:#f4f2f8}.scn tr[aria-pressed=true] td,.scn tr[aria-pressed=true] td b{color:#16151d}.scn tr[aria-pressed=true] .sg{color:#7a5a00}
@media(max-width:1280px){.scn{display:none}}
"""
if '.scn{' not in W:W=W.replace('.pick{',SCSS+'.pick{',1)
SJS="""document.querySelectorAll('[data-sc]').forEach(r=>{const f=()=>{document.querySelectorAll('[data-sc]').forEach(x=>x.setAttribute('aria-pressed',x===r));go('sc-'+r.dataset.sc)};r.addEventListener('click',f);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
"""
if "querySelectorAll('[data-sc]')" not in W:W=W.replace("document.getElementById('replay')",SJS+"document.getElementById('replay')",1)
W=W.replace("o.hidden=o.dataset.g!==g;o.disabled=o.dataset.g!==g","const h=o.dataset.g!=='sc'&&o.dataset.g!==g;o.hidden=h;o.disabled=h")
W=W.replace("const sideW=innerWidth>900?310:0;","const sideW=innerWidth>1280?690:innerWidth>900?310:0;")
# mobil seçici: senaryolar da
opt2='<optgroup label="Hesaplaşma senaryoları" data-g="sc">'+''.join(f'<option value="sc-{x["id"]}">{i+1}. {x["t"]}</option>' for i,x in enumerate(SC))+'</optgroup>'
W=re.sub(r'(<optgroup label="Hesaplaşma senaryoları".*?</optgroup>)?(</select>)',lambda m:opt2+m.group(2),W,count=1,flags=re.S)
open(F,'w',encoding='utf-8').write(W)
