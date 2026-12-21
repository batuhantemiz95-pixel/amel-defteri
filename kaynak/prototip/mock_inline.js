/* Prototip: gerçek veritabanı yerine bu tarayıcıda çalışan sahte veritabanı */
{const KEY='ad_proto_store',SEED=__SEED__;let store;
try{store=new Map(Object.entries(JSON.parse(localStorage.getItem(KEY)||'null')||SEED))}catch(e){store=new Map(Object.entries(SEED))}
if(window.__GO){store=new Map(Object.entries(JSON.parse(JSON.stringify(SEED))));const pr=window.__PRESET||{};
 if(pr.linked){const p=store.get('trips/t1/people/p1');store.set('trips/t1/people/p1',{...p,uid:'uBT',phone:'905321112233',iban:'TR330006100519786457841326'})}
 if(pr.whoami){const p=store.get('trips/t1/people/p1');store.set('trips/t1/people/p1',{...p,name:'Batu'})}
 if(pr.t9){store.set('trips/t9',{name:'Kaş 2026',code:'208914',currencies:['TRY'],createdAt:Date.now()});store.set('codes/208914',{tripId:'t9'});store.set('trips/t9/people/q1',{name:'Batuhan Temiz',uid:'uBT',phone:'905321112233',createdAt:1})}}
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

/* Prototip: sahte hesap sistemi (e-posta + şifre + doğrulama). Hesaplar bu tarayıcıda "sunucu" gibi durur; oturum tk_auth'ta. Deneme hesabı: demo@amel.app / amel1234 */
{const AK='ad_proto_auth',SK='tk_auth';let U={};try{U=JSON.parse(localStorage.getItem(AK)||'null')||{}}catch(e){}
 U['demo@amel.app']=U['demo@amel.app']||{uid:'uBT',pw:'amel1234',v:true};const saveU=()=>{try{localStorage.setItem(AK,JSON.stringify(U))}catch(e){}};saveU();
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
