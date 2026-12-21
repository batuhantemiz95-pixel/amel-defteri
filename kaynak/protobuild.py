"""Prototipi kaynak/dist/index.html üzerinden üretir -> kaynak/prototip/app.html (sahte veri, bildirim yok).
Önce build.py çalışmalı. Telefon çerçeveli görünüm: kaynak/prototip/index.html"""
import re,json,os
K=os.path.dirname(os.path.abspath(__file__))
P=lambda *a:os.path.join(K,*a)
s=open(P('dist','index.html'),encoding='utf-8').read()
T=1765600000000
seed={'trips/t1':{'name':'Batum','code':'653617','currencies':['TRY','GEL','USD'],'rates':{'GEL':16.1,'USD':43.5},'createdAt':T},
 'codes/653617':{'tripId':'t1'},
 'trips/t1/people/p1':{'name':'Batuhan Temiz','createdAt':1},
 'trips/t1/people/p2':{'name':'Ufuk','uid':'uUF','phone':'905324445566','iban':'TR330006100519786457841326','createdAt':2},
 'trips/t1/people/p3':{'name':'Tunç','uid':'uTN','phone':'905332221100','createdAt':3},
 'trips/t1/people/p4':{'name':'Hasar','createdAt':4},
 'trips/t1/expenses/e1':{'cur':'GEL','amount':450,'title':'Akşam yemeği','cat':'yemek','payer':'p2','parts':['p1','p2','p3','p4'],'date':'2026-11-25','createdAt':T,'by':'p2'},
 'trips/t1/expenses/e2':{'cur':'TRY','amount':3860,'title':'Otobüs','cat':'ulasim','payer':'p1','parts':['p1','p2','p3','p4'],'date':'2026-11-25','createdAt':T+1,'by':'p1'},
 'users/uBT':{'email':'demo@amel.app','me':{'id':'uBT','name':'Batuhan Temiz','phone':'905321112233','iban':'TR330006100519786457841326','ibans':[{'name':'Garanti BBVA','v':'TR330006100519786457841326'}]},'joined':['t1']},
 'trips/t1/expenses/e3':{'cur':'USD','amount':260,'title':'Otel','cat':'konaklama','payer':'p3','parts':['p1','p2','p3'],'date':'2026-11-26','createdAt':T+2,'by':'p3','editedBy':'p2'}}
mock=open(P('prototip','mock_inline.js'),encoding='utf-8').read().replace('__SEED__',json.dumps(seed,ensure_ascii=False))
s=s[:s.index('<script type="module">')]+'<script>\n'+mock+'\n</script>\n</body>\n</html>\n'
s=s.replace("const PUSH_URL='https://amel-bildirim.batuhantemiz95.workers.dev/';","const PUSH_URL='';")
s=s.replace("if('serviceWorker' in navigator&&location.protocol==='https:'){","if(false){")
note='''const installHint=()=>`<div class="note" style="border-color:rgba(255,209,102,.4)"><span><b style="color:var(--gold)">Prototip.</b> Veriler sadece bu tarayıcıda durur, gerçek uygulamayı etkilemez. Deneme defter kodu: <b style="color:var(--ink)">653 617</b>. Deneme hesabı: <b style="color:var(--ink)">demo@amel.app</b> / <b style="color:var(--ink)">amel1234</b></span><button class="ob" onclick="__protoReset()">Baştan başla</button></div>`;'''
s,n=re.subn(r"const installHint=\(\)=>standalone\?'':`.*?`;",lambda m:note,s,count=1,flags=re.S);assert n==1
s=re.sub(r'<link rel="(manifest|icon|apple-touch-icon|apple-touch-startup-image)"[^>]*>\n?','',s)
s=re.sub(r'<meta (property|name)="(og:[a-z:]+|twitter:card)"[^>]*>\n?','',s)
s=s.replace('<title>Amel Defteri</title>','<title>Amel Defteri uygulama</title>')
s=s.replace('</style>\n</head>','/* 375×812 cihaz çerçevesi */\n#app{padding-top:64px;padding-bottom:140px}.toast{top:52px}.fab{bottom:34px}.sheet{padding-bottom:44px;max-height:calc(100vh - 54px)}\n::-webkit-scrollbar{display:none}html{scrollbar-width:none}\n</style>\n</head>',1)
# prototipte açılış her yüklemede oynasın
k="try{seen=sessionStorage.getItem('ad_sp')==='1';sessionStorage.setItem('ad_sp','1')}catch(e){}"
assert k in s;s=s.replace(k,'')
# yolculuk adımları
early=open(P('prototip','proto_early.js'),encoding='utf-8').read();late=open(P('prototip','proto_late.js'),encoding='utf-8').read()
s=s.replace('<style>','<script>\n'+early+'\n</script>\n<style>',1)
k="render();init();\n";assert k in s;s=s.replace(k,"window.__P={S,AUTH,openTrip,openForm,gateProfile,addPay,render,renderSheet};render();init();\n",1)
s=s.replace('</body>\n</html>','<script>\n'+late+'\n</script>\n</body>\n</html>')
open(P('prototip','app.html'),'w',encoding='utf-8').write(s)
# telefon çerçevesindeki adım menüsünü journeys.json'dan yeniden üret
J=json.load(open(P('prototip','journeys.json'),encoding='utf-8'));W=open(P('prototip','index.html'),encoding='utf-8').read()
nav=''.join(f'<div class="jr"><b>{j["j"]}</b>'+''.join(f'<button data-go="{x["id"]}"><i>{i+1}</i>{x["t"]}</button>' for i,x in enumerate(j['steps']))+'</div>' for j in J)
opt='<option value="">Bir adımdan başla…</option>'+''.join(f'<optgroup label="{j["j"]}">'+''.join(f'<option value="{x["id"]}">{i+1}. {x["t"]}</option>' for i,x in enumerate(j['steps']))+'</optgroup>' for j in J)
W=re.sub(r'(<p>Bir adıma dokun, prototip o ekrandan başlasın\.</p>).*?(</nav>)',lambda m:m.group(1)+nav+m.group(2),W,count=1,flags=re.S)
W=re.sub(r'(<select class="pick" id="pick"[^>]*>).*?(</select>)',lambda m:m.group(1)+opt+m.group(2),W,count=1,flags=re.S)
open(P('prototip','index.html'),'w',encoding='utf-8').write(W)
