/* Prototip: gerçek veritabanı yerine bu tarayıcıda çalışan sahte veritabanı */
{const KEY='ad_proto_store',SEED=__SEED__;let store;
try{const sig=String(JSON.stringify(SEED).length)+':'+JSON.stringify((SEED['trips/t1']||{}).rates||{});if(localStorage.getItem('ad_proto_seed')!==sig){localStorage.removeItem(KEY);localStorage.setItem('ad_proto_seed',sig)}}catch(e){}
try{store=new Map(Object.entries(JSON.parse(localStorage.getItem(KEY)||'null')||SEED))}catch(e){store=new Map(Object.entries(SEED))}
if(window.__GO){store=new Map(Object.entries(JSON.parse(JSON.stringify(SEED))));const pr=window.__PRESET||{};
 if(pr.linked){const p=store.get('trips/t1/people/p1');store.set('trips/t1/people/p1',{...p,uid:'uBT',phone:'905321112233',iban:'TR330006100519786457841326'})}
 if(pr.whoami){const p=store.get('trips/t1/people/p1');store.set('trips/t1/people/p1',{...p,name:'Batu'})}
 if(pr.telmatch){const p=store.get('trips/t1/people/p1');store.set('trips/t1/people/p1',{...p,name:'Batuş (rehber)',phone:'905321112233',src:'rehber'})}
 if(pr.t9){store.set('trips/t9',{name:'Kaş 2026',code:'208914',currencies:['TRY'],createdAt:Date.now()});store.set('codes/208914',{tripId:'t9'});store.set('trips/t9/people/q1',{name:'Batuhan Temiz',uid:'uBT',phone:'905321112233',createdAt:1})}
 if(pr.t9join){store.set('trips/t9/people/q1',{name:'Selin Ak',uid:'uSL',phone:'905551112233',createdAt:1});store.set('trips/t9/people/q2',{name:'Batu (rehber)',phone:'905321112233',src:'rehber',createdAt:2});store.set('trips/t9/expenses/k1',{cur:'TRY',amount:2400,title:'Pansiyon',cat:'konaklama',payer:'q1',parts:['q1','q2'],date:'2026-12-20',createdAt:Date.now(),by:'q1'})}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(store)))}catch(e){}};
const lis=new Set(),notify=()=>{save();setTimeout(()=>lis.forEach(f=>f()),0)};
const kids=p=>[...store.keys()].filter(k=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));
const nid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const snap=k=>({id:k.split('/').pop(),exists:store.has(k),data:()=>store.get(k),metadata:{fromCache:false}});
const D=path=>({id:path.split('/').pop(),set:d=>{store.set(path,{...d});notify();return Promise.resolve()},
 setWait:(d,m)=>{store.set(path,m?{...(store.get(path)||{}),...d}:{...d});notify();return Promise.resolve()},
 get:async()=>snap(path),update:d=>{const o=store.get(path)||{},r={...o};for(const k in d)r[k]=(d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])&&o[k]&&typeof o[k]==='object')?{...o[k],...d[k]}:d[k];store.set(path,r);notify();return Promise.resolve()},
 delete:()=>{store.delete(path);notify();return Promise.resolve()},
 onSnapshot:f=>{const g=()=>f(snap(path));lis.add(g);g();return()=>lis.delete(g)}});
const C=(path,o)=>({orderBy:f=>C(path,f),onSnapshot:f=>{const g=()=>{let ks=kids(path);if(o)ks.sort((a,b)=>(store.get(a)[o]||0)-(store.get(b)[o]||0));f({docs:ks.map(snap),metadata:{fromCache:false}})};lis.add(g);g();return()=>lis.delete(g)},
 get:async()=>({docs:kids(path).map(snap)}),doc:id=>D(path+'/'+(id||nid())),add:async d=>{const p=path+'/'+nid();store.set(p,{...d});notify();return D(p)}});
window.__protoReset=()=>{try{for(const k of Object.keys(localStorage))if(k.startsWith('tk_')||k===KEY||k==='ad_proto_auth')localStorage.removeItem(k)}catch(e){}location.replace(location.pathname)};
const go=()=>window.__setDb?window.__setDb({doc:D,collection:C}):setTimeout(go,20);go()}

/* Prototip: sahte hesap sistemi (e-posta + şifre + doğrulama). Hesaplar bu tarayıcıda "sunucu" gibi durur; oturum tk_auth'ta. Deneme hesabı: demo@amel.app / 482915 */
{const AK='ad_proto_auth',SK='tk_auth';let U={};try{U=JSON.parse(localStorage.getItem(AK)||'null')||{}}catch(e){}
 U['demo@amel.app']=U['demo@amel.app']||{uid:'uBT',pw:'482915',v:true};const saveU=()=>{try{localStorage.setItem(AK,JSON.stringify(U))}catch(e){}};saveU();
 let cur=null;try{cur=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}
 const who=e=>({uid:U[e].uid,email:e,verified:!!U[e].v});if(cur&&U[cur.email])cur=who(cur.email);
 const L=new Set(),emit=()=>L.forEach(f=>f(cur)),setCur=c=>{cur=c;try{c?localStorage.setItem(SK,JSON.stringify(c)):localStorage.removeItem(SK)}catch(e){}emit()};
 const err=c=>Object.assign(new Error(c),{code:'auth/'+c}),wait=()=>new Promise(r=>setTimeout(r,450));
 window.__PROTO=true;window.__protoVerify=()=>{if(cur&&U[cur.email]){U[cur.email].v=true;saveU()}};
 const api={onChange:f=>{L.add(f);setTimeout(()=>f(cur),0);return()=>L.delete(f)},
  async signUp(e,p){await wait();if(U[e])throw err('email-already-in-use');if(p.length<6)throw err('weak-password');U[e]={uid:'a'+Date.now().toString(36),pw:p,v:false};saveU();setCur(who(e))},
  async signIn(e,p){await wait();if(!U[e]||U[e].pw!==p)throw err('invalid-credential');setCur(who(e))},
  async reset(e){await wait()},async signOut(){setCur(null)},
  async sendVerification(){},
  async reload(){if(!cur||!U[cur.email])return null;cur=who(cur.email);try{localStorage.setItem(SK,JSON.stringify(cur))}catch(e){}return cur},
  async applyCode(c){await wait();if(c==='gecersiz')throw err('invalid-action-code');if(cur&&U[cur.email]){U[cur.email].v=true;saveU();cur=who(cur.email)}},
  async verifyReset(c){await wait();if(c==='gecersiz')throw err('invalid-action-code');return 'demo@amel.app'},
  async confirmReset(c,p){await wait();U['demo@amel.app'].pw=p;saveU()},
  async deleteMe(){if(cur){delete U[cur.email];saveU()}setCur(null)}};
 const ga=()=>window.__setAuth?window.__setAuth(api):setTimeout(ga,20);ga()}

/* Prototip: Android rehber seçicisinin taklidi (gerçek telefonda sistemin kendi rehber ekranı açılır) */
{const FAKE=[['Ufuk Yılmaz','0532 444 55 66'],['Zeynep Kaya','0532 987 65 43'],['Mert İş','+90 555 444 33 22'],['Kuzen Ali',''],['Nino (Batum)','+995 555 12 34 56']];
 if(!window.__IOS)navigator.contacts={select:()=>new Promise(res=>{const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;font-family:Roboto,Arial,sans-serif';
  ov.innerHTML='<div style="background:#fff;color:#1f1f1f;width:100%;border-radius:16px 16px 0 0;padding:16px 0 24px;max-height:80%;overflow:auto"><div style="padding:0 20px 8px;font-size:18px;font-weight:600">Kişi seçin</div><div style="padding:0 20px 8px;font-size:12px;color:#666">Prototip: telefonun rehber ekranı</div>'+FAKE.map((c,i)=>'<label style="display:flex;gap:16px;align-items:center;padding:12px 20px;font-size:16px"><input type="checkbox" data-i="'+i+'" style="width:20px;height:20px"><span style="display:flex;flex-direction:column"><span>'+c[0]+'</span><span style="font-size:13px;color:#666">'+(c[1]||'Numara yok')+'</span></span></label>').join('')+'<div style="display:flex;justify-content:flex-end;gap:8px;padding:8px 20px 0"><button data-x style="padding:10px 16px;border:0;background:none;color:#0b57d0;font-size:15px;font-weight:600">İptal</button><button data-ok style="padding:10px 20px;border:0;border-radius:20px;background:#0b57d0;color:#fff;font-size:15px;font-weight:600">Seç</button></div></div>';
  document.body.appendChild(ov);const done=v=>{ov.remove();res(v)};
  ov.querySelector('[data-x]').onclick=()=>done([]);ov.querySelector('[data-ok]').onclick=()=>done([...ov.querySelectorAll('input:checked')].map(x=>{const c=FAKE[+x.dataset.i];return{name:[c[0]],tel:c[1]?[c[1]]:[]}}))})}}

/* Prototip: Face ID taklidi (gerçek telefonda sistemin Face ID / parmak izi penceresi açılır) */
{const anim=ok=>new Promise(res=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:rgba(0,0,0,.35)';
 o.innerHTML='<div style="width:150px;height:150px;border-radius:32px;background:rgba(40,40,46,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font:600 15px -apple-system,Manrope,sans-serif"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9.5v1M15 9.5v1M12 9v4h-1M9.5 15.5a3.5 3.5 0 0 0 5 0"/></svg><span>Face ID</span></div>';
 document.body.appendChild(o);setTimeout(()=>{o.querySelector('svg').outerHTML=ok?'<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#5fd3a5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>':'<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ff8f80" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>';setTimeout(()=>{o.remove();res(ok)},450)},800)});
 window.__bio={available:async()=>true,create:async()=>{await anim(true);return 'proto'},get:async()=>anim(!window.__bioFail)}}
