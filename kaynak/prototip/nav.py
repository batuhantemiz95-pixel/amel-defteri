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
