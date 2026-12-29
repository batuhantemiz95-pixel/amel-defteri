{
const VERSION='2.3.2';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SVG=__SVG__;// logo, maskot ve yazı çizimleri (marka kılavuzundan)
const svgBox=(k,w,label)=>`<svg viewBox="0 0 256 256" width="${w}" height="${w}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${SVG[k]}</svg>`;
const logo=(w,glint)=>`<span class="${glint?'halo-glint':''}" style="display:inline-flex">${svgBox('logo',w)}</span>`;
const wordmark=(h,halo)=>`<svg role="img" aria-label="Amel Defteri" height="${h}" viewBox="0 -80 600 86" style="display:block;width:auto"><path d="${halo?SVG.wmHaloD:SVG.wmD}" fill="#f4f2f8"/>${halo?SVG.wmHalo:''}</svg>`;
const I={
  back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  plus:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  join:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M4 12h11M11 8l4 4-4 4"/></svg>',
  people:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 19a6 6 0 0 1 12 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a6 6 0 0 1 3 5.5"/></svg>',
  paste:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><path d="M12 10v7"/><path d="m9 14 3 3 3-3"/></svg>',
  copy:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
  up:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  down:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"/></svg>',
  check:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  arrow:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a7a2b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chev:'<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  pen:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  cam:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  err:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>',
  wa:'<svg viewBox="0 0 720 720" width="18" height="18" aria-hidden="true"><path fill="#fff" d="M360,0C161.18,0,0,161.18,0,360c0,65.41,17.45,126.75,47.94,179.61L0,720l187.02-44.21c51.34,28.18,110.28,44.21,172.98,44.21,198.820,0,360-161.18,360-360S558.82,0,360,0ZM360,655.52c-60.17,0-116.13-17.98-162.82-48.87l-110.49,28.14,30.99-105.61c-33.53-47.930-53.2-106.26-53.2-169.19,0-163.21,132.31-295.52,295.52-295.52s295.52,132.31,295.52,295.52-132.31,295.52-295.52,295.52Z"/><path fill="#fff" d="M444.35,407.52l87.1,41.06c4,1.88,6.56,5.94,6.2,10.34-.94,11.46-5.54,34.43-26.13,55.02-58.12,58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74,20.59-20.59,43.56-25.19,55.02-26.13,4.41-.36,8.46,2.2,10.34,6.2l41.07,87.1c1.94,4.12,1.09,9.020-2.13,12.24l-30.61,30.61c-6.62,6.62-8.56,16.93-4,25.11,11.17,20.03,26.19,39.32,43.59,57.07,17.75,17.4,37.04,32.43,57.07,43.59,8.18,4.56,18.48,2.62,25.11-4l30.61-30.61c3.22-3.22,8.12-4.080,12.24-2.13Z"/></svg>'};// resmi WhatsApp simgesi, değiştirilmeden
const CURS=[['TRY','₺','TL'],['EUR','€','Euro'],['USD','$','Dolar'],['GBP','£','Sterlin'],['CHF','CHF','İsviçre frangı'],['GEL','₾','Lari'],['AZN','₼','Manat'],['AMD','֏','Dram'],
  ['RON','lei','Ley'],['HUF','Ft','Forint'],['CZK','Kč','Çek korunası'],['PLN','zł','Zloti'],['RSD','дин','Sırp dinarı'],['MKD','ден','Makedon dinarı'],['ALL','L','Lek'],['BAM','KM','Bosna markı'],
  ['DKK','kr','Danimarka kronu'],['SEK','kr','İsveç kronu'],['NOK','kr','Norveç kronu'],['AED','د.إ','Dirhem']];
const CUR=Object.fromEntries(CURS.map(c=>[c[0],c[1]]));const CURNAME=Object.fromEntries(CURS.map(c=>[c[0],c[2]]));
const LEGACY_CURS=['TRY','GEL','USD','EUR'];
const tripCurs=t=>{t=t||trip();const c=t&&Array.isArray(t.currencies)?t.currencies.filter(k=>CUR[k]):null;return c&&c.length?c:LEGACY_CURS};
const curSym=k=>{const v=CUR[k];return v==='kr'||v===k?k:v};
const MAIN_CURS=['TRY','USD','EUR'];
const CURKEYS={TRY:'türkiye lira',EUR:'avrupa almanya fransa italya ispanya yunanistan hollanda',USD:'amerika abd',GBP:'pound ingiltere birleşik krallık',CHF:'frank isviçre swiss',GEL:'gürcistan',AZN:'azerbaycan',AMD:'ermenistan',RON:'romanya leu',HUF:'macaristan',CZK:'çekya çek cumhuriyeti kron',PLN:'polonya',RSD:'sırbistan',MKD:'kuzey makedonya',ALL:'arnavutluk',BAM:'bosna hersek',DKK:'danimarka kron',SEK:'isveç kron',NOK:'norveç kron',AED:'bae birleşik arap emirlikleri dubai'};
const FLAG={TRY:'TR',EUR:'EU',USD:'US',GBP:'GB',CHF:'CH',GEL:'GE',AZN:'AZ',AMD:'AM',RON:'RO',HUF:'HU',CZK:'CZ',PLN:'PL',RSD:'RS',MKD:'MK',ALL:'AL',BAM:'BA',DKK:'DK',SEK:'SE',NOK:'NO',AED:'AE'};
const flag=k=>FLAG[k]?`<span class="flag" aria-hidden="true">${String.fromCodePoint(...[...FLAG[k]].map(c=>0x1F1E6+c.charCodeAt(0)-65))}</span>`:'';
// para birimi etiketi: bayrak + kısa sembol + ad
const curCode=k=>`${flag(k)}<span>${esc(k)}</span>`;
const curLabel=k=>`${flag(k)}<span>${esc(curSym(k))} ${esc(CURNAME[k])}</span>`;
const curChip=(k,sel,act)=>{const n=CURNAME[k];return `<button type="button" class="chip ${sel.includes(k)?'on':''}" data-act="${act}" data-id="${k}" aria-pressed="${sel.includes(k)}" data-s="${esc((k+' '+n+' '+(CURKEYS[k]||'')).toLocaleLowerCase('tr-TR'))}">${curLabel(k)}</button>`};
// seçili para birimleri + şekilli "+" butonu; ekleme alt panelden (bottom sheet)
function curPick(sel,act){// defter ayarlarında sadece defterde seçili olanlar; yeni defterde TL/Dolar/Euro da hazır durur
  const top=act==='tripcur'?[...sel]:[...MAIN_CURS,...sel.filter(k=>!MAIN_CURS.includes(k))];
  return `<div class="chips cp" id="${act}">${top.map(k=>curChip(k,sel,act)).join('')}<button type="button" class="addc" data-act="cursheet" data-id="${act}" aria-label="Para birimi ekle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button></div>`}
function toggleTripCur(id,ek){const t=trip();if(!t||!S.canWrite)return;const c=tripCurs();let next;
  if(c.includes(id)){if(c.length===1){setFE(ek,'En az bir para birimi seçili olmalı.');return}
    if(S.expenses.some(e=>eCur(e)===id)){setFE(ek,`${CURNAME[id]} ile girilmiş harcama var, kaldırılamaz.`);return}next=c.filter(x=>x!==id)}
  else next=[...c,id];clearFE(ek);
  const upd={currencies:next};if(!c.includes(id)&&id!=='TRY'&&!(t.rates&&+t.rates[id]>0))upd.rates={[id]:DEF[id]};
  w(()=>S.db.doc(`trips/${S.tripId}`).update(upd))}
// Kaydırma gerektirebilecek seçimler bottom sheet değil, tam ekran sayfa olarak açılır
const pageHead=(title,back,right)=>`<div class="top" style="margin:0"><button type="button" class="rb" data-act="${back}" aria-label="Geri">${I.back}</button><div class="ttl"><b>${esc(title)}</b></div>${right||''}</div>`;
function curSheetHtml(){const act=S.curSheet,sel=act==='tcur'?S.newCurs:tripCurs(),q=(S.curSheetQ||'').trim().toLocaleLowerCase('tr-TR');
  const all=[...MAIN_CURS,...CURS.map(c=>c[0]).filter(k=>!MAIN_CURS.includes(k))];
  const keyS=k=>(k+' '+CURNAME[k]+' '+(CURKEYS[k]||'')).toLocaleLowerCase('tr-TR');
  return `<div class="ov full"><div class="sheet page anim" role="dialog" aria-modal="true" aria-label="Para birimi ekle">${pageHead('Para birimi ekle','cursheetclose2',`<span class="mini" style="margin-left:auto">${sel.length} seçili</span>`)}
  <input class="inp" id="csq" placeholder="Ara: ülke, para birimi ya da kod" value="${esc(S.curSheetQ||'')}" autocomplete="off" aria-label="Para birimi ara">
  <div class="clist" id="cslist">${all.map(k=>{const on=sel.includes(k);return `<button type="button" class="crow" data-act="curtoggle" data-id="${k}" aria-pressed="${on}" data-s="${esc(keyS(k))}" ${q&&!keyS(k).includes(q)?'hidden':''}>${flag(k)}<span class="grow" style="display:flex;flex-direction:column;align-items:flex-start"><b style="font-size:15px">${esc(CURNAME[k])}</b><span class="mini">${esc(curSym(k))} · ${k}</span></span><span class="ck">${on?I.check:''}</span></button>`}).join('')}</div>
  ${feHtml('cslist')}<p class="mini cnone" ${all.some(k=>!q||keyS(k).includes(q))?'hidden':''}>Eşleşen para birimi yok.</p>
  <div class="pfoot"><button class="btn w" data-act="cursheetclose2">Tamam</button></div></div></div>`}
function curChips(sel,act){const open=!!S.curOpen[act],q=S.curQ[act]||'';
  const top=[...MAIN_CURS,...sel.filter(k=>!MAIN_CURS.includes(k))];const rest=CURS.map(c=>c[0]).filter(k=>!top.includes(k));
  const hidden=k=>q&&!(k+' '+CURNAME[k]+' '+(CURKEYS[k]||'')).toLocaleLowerCase('tr-TR').includes(q.trim().toLocaleLowerCase('tr-TR'));
  return `<div class="chips" id="${act}">${top.map(k=>curChip(k,sel,act)).join('')}</div>${feHtml(act)}
  <button type="button" class="curmore" data-act="curmore" data-id="${act}" aria-expanded="${open}">Diğer para birimleri (${rest.length}) <span class="caret">▾</span></button>
  <div class="curpanel ${open?'open':''}" data-panel="${act}"><div class="curinner">
    <input class="inp cursearch" id="cq-${act}" data-q="${act}" placeholder="Ara: örn. frank, HUF, kron" value="${esc(q)}" autocomplete="off" aria-label="Para birimi ara">
    <div class="chips">${rest.map(k=>curChip(k,sel,act).replace('<button ',`<button ${hidden(k)?'hidden ':''}`)).join('')}</div>
    <p class="mini curnone" ${rest.some(k=>!hidden(k))?'hidden':''}>Eşleşen para birimi yok.</p></div></div>`}
const TITLE_MAX=20;
const CATS=[['yemek','Yemek','YM'],['ulasim','Ulaşım','UL'],['konaklama','Konaklama','KO'],['market','Market','MA'],['eglence','Eğlence','EĞ'],['diger','Diğer','DG']];
const COLORS=['#7c74ff','#5fd3a5','#ffb86b','#ff8f80','#7cc4ff','#f28bd2','#c3e88d','#b9a4ff','#7fe0d0','#ffa3a3'];
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const OLDHASH=/^#(?:kod-?)?\d{6}$/.test(location.hash);
const S={curOpen:{},curQ:{},newCurs:[],pushToken:null,pendingCode:null,me:loadMe(),asked:{},synced:{},db:null,canWrite:true,loading:true,slow:false,err:null,trips:[],tripId:null,people:[],expenses:[],view:'trips',fe:{},unsubs:[],form:null,confirm:null,dirty:false,first:true,tl:ls.get('tk_tl')==='1',perr:{},pf:null,dcur:ls.get('tk_dcur')||''};
const trip=()=>S.trips.find(t=>t.id===S.tripId);
const DEF={TRY:1,EUR:54.8,USD:47.7,GBP:63.5,CHF:59,GEL:18.1,AZN:28,AMD:0.124,RON:10.8,HUF:0.143,CZK:2.2,PLN:12.9,RSD:0.468,MKD:0.89,ALL:0.565,BAM:28,DKK:7.35,SEK:5,NOK:4.7,AED:13};// yaklaşık başlangıç kurları
const eCur=e=>CUR[e.cur]?e.cur:(CUR[trip()?.currency]?trip().currency:'TRY');
const rates=()=>{const r={...DEF},t=trip()?.rates||{};for(const k in DEF)if(+t[k]>0)r[k]=+t[k];r.TRY=1;return r};
const money=(n,c)=>{try{return new Intl.NumberFormat('tr-TR',{style:'currency',currency:CUR[c]?c:'TRY',currencyDisplay:'narrowSymbol',minimumFractionDigits:Math.abs((n||0)%1)>0.004?2:0,maximumFractionDigits:2}).format(n||0)}catch(e){return (n||0).toFixed(2)}};
const pById=id=>S.people.find(p=>p.id===id);
const pName=id=>pById(id)?.name||'?';
const first=n=>String(n||'').trim().split(/\s+/)[0]||'';
const pFirst=id=>first(pName(id));
const pColor=id=>{const i=S.people.findIndex(p=>p.id===id);return COLORS[(i<0?0:i)%COLORS.length]};
const inits=n=>{const w=String(n||'?').trim().split(/\s+/);return esc(((w[0]||'?')[0]+(w.length>1?w[w.length-1][0]:'')).toLocaleUpperCase('tr-TR'))};
const avatar=(name,color,photo,cls)=>photo?`<span class="av ${cls||''}" style="background-image:url('${esc(photo)}')" role="img" aria-label="${esc(name)}"></span>`:`<span class="av ${cls||''}" style="background:${color}">${inits(name)}</span>`;
const pAv=(id,cls)=>{const p=pById(id);return avatar(p?p.name:'?',pColor(id),p&&p.photo,cls)};
// Türkçe ekler: Batuhan'a, Mert'e, Ece'ye · Ufuk'la, Ece'yle
const lastV=w=>{const m=String(w).toLocaleLowerCase('tr-TR').match(/[aeıioöuü](?=[^aeıioöuü]*$)/);return m?m[0]:'e'};
const back=v=>'aıou'.includes(v);
const endsV=w=>/[aeıioöuü]$/i.test(String(w).toLocaleLowerCase('tr-TR'));
const ea=w=>w+"'"+(endsV(w)?'y':'')+(back(lastV(w))?'a':'e');
const dan=w=>w+"'"+(/[fstkçşhp]$/i.test(w)?'t':'d')+(back(lastV(w))?'an':'en');
const ela=w=>w+"'"+(endsV(w)?'y':'')+'l'+(back(lastV(w))?'a':'e');
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const dateLong=d=>{const x=new Date((d||today())+'T12:00');const y=new Date(Date.now()-864e5).toISOString().slice(0,10);const l=x.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:d&&d.slice(0,4)!==today().slice(0,4)?'numeric':undefined});return d===today()||!d?`Bugün · ${l}`:d===y?`Dün · ${l}`:`${l}, ${x.toLocaleDateString('tr-TR',{weekday:'long'})}`};
const fmtDate=d=>{if(!d)return'';const x=new Date(d+'T12:00');return isNaN(x)?'':x.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})};
const fmtTs=ts=>{if(!ts)return'';const x=new Date(+ts);return x.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' '+x.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})};
function parseAmt(s){s=String(s||'').replace(/\s|₺|€|\$|₾/g,'');if(s.includes('.')&&s.includes(','))s=s.replace(/\./g,'').replace(',','.');else s=s.replace(',','.');const n=Number(s);return isFinite(n)&&n>0?Math.round(n*100)/100:0}
/* alan hataları: her zaman ilgili alanın altında, yazarken canlı güncellenir */
const fe=id=>S.fe&&S.fe[id];
const feHtml=id=>fe(id)?`<span class="err" id="${id}-err" role="alert">${I.err}${esc(fe(id))}</span>`:'';
const feWrap=el=>el&&(el.closest('[data-fe-wrap]')||el.closest('.box,.cnt-wrap,.amt,.pastewrap')||el);
function setFE(id,msg){S.fe=S.fe||{};S.fe[id]=msg;const el=document.getElementById(id);if(!el)return;const w=feWrap(el);w.classList.add('bad');if(el.classList.contains('inp'))el.classList.add('bad');if(el.matches('input'))el.setAttribute('aria-invalid','true');
  let n=document.getElementById(id+'-err');if(!n){n=document.createElement('span');n.className='err';n.id=id+'-err';n.setAttribute('role','alert');w.insertAdjacentElement('afterend',n)}n.innerHTML=I.err+esc(msg);el.setAttribute('aria-describedby',id+'-err')}
function clearFE(id){if(!S.fe||!S.fe[id])return;delete S.fe[id];const el=document.getElementById(id);document.getElementById(id+'-err')?.remove();if(el){feWrap(el).classList.remove('bad');el.classList.remove('bad');el.removeAttribute('aria-invalid')}}
let tt,undoFn=null;function toast(m,undo){const t=$('#toast');undoFn=undo||null;t.innerHTML=`<div class="toast">${esc(m)}${undo?' <button class="undo" data-act="undo">Geri al</button>':''}</div>`;clearTimeout(tt);tt=setTimeout(()=>{t.innerHTML='';undoFn=null},undo?5000:2600)}
async function w(fn){if(!S.db)return toast('İnternet yok. Yazdıkların bağlanınca gönderilecek.');try{await fn()}catch(e){if(e&&e.code==='invalid_argument'){S.canWrite=false;render();toast('Düzenleme yetkin yok')}else if(e&&e.code==='quota_exceeded')toast('Kayıt sınırı doldu');else toast('Kaydedemedik. Bir daha dener misin?')}}


/* ---------- bölüşme yöntemleri: Eşit · Tutar · Oran (pay ya da yüzde) · Düzelt (eşit ± fark) · Kalem; birden fazla ödeyen ---------- */
const CAMIC='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const SPLITS=[['eq','Kişi başı'],['rat','Yüzde'],['shr','Pay'],['items','Kalem']];
const SPLIT_LBL={amt:'tutarla',rat:'oranla',shr:'payla',adj:'düzeltmeli',items:'kalem kalem'};
const sgnAmt=v=>{v=String(v??'').trim();if(!v)return 0;const neg=/^[-−]/.test(v);const x=parseAmt(v.replace(/^[-−+]/,''));return x?(neg?-x:x):0};
function sharesOf(e){const a=+e.amount||0,o={};const sp=e.split||'eq';
  if(sp==='amt'){for(const[k,v]of Object.entries(e.w||{}))if(+v)o[k]=+v;return o}
  if(sp==='rat'){const t=Object.values(e.w||{}).reduce((x,v)=>x+(+v||0),0);if(t>0)for(const[k,v]of Object.entries(e.w))if(+v)o[k]=a*(+v)/t;return o}
  if(sp==='adj'){const ps=e.parts||[];if(!ps.length)return o;const adj=e.adj||{};const sum=ps.reduce((x,k)=>x+(+adj[k]||0),0);const base=(a-sum)/ps.length;ps.forEach(k=>o[k]=base+(+adj[k]||0));return o}
  if(sp==='items'){const its=e.items||[];const sub=its.reduce((x,i)=>x+(+i.amt||0),0);const f=sub>0?a/sub:1;
    for(const i of its){const ps=i.ps||[];if(!ps.length||!(+i.amt))continue;const each=(+i.amt)*f/ps.length;ps.forEach(k=>o[k]=(o[k]||0)+each)}return o}
  const ps=e.parts||[];ps.forEach(k=>o[k]=a/ps.length);return o}
function paysOf(e){if(e.pays&&Object.keys(e.pays).length){const o={};for(const[k,v]of Object.entries(e.pays))if(+v)o[k]=+v;return o}return e.payer?{[e.payer]:+e.amount||0}:{}}
const involved=e=>new Set([...Object.keys(paysOf(e)),...Object.keys(sharesOf(e)),...(e.parts||[])]);
const payerText=e=>{const k=Object.keys(paysOf(e));return k.length>1?k.map(pFirst).join(' + '):pFirst(e.payer)};

const ORDER=Object.keys(CUR);
const mix=(o)=>ORDER.filter(c=>Math.abs(o[c]||0)>0.009).map(c=>money(o[c],c));
// tl=true: her harcama günün kuruyla TL'ye çevrilip tek para biriminde hesaplanır
function stats(tl){const tc=tl===true?'TRY':(tl||null);const C={},r=rates();const blank=()=>Object.fromEntries(S.people.map(p=>[p.id,{paid:0,share:0,out:0,in:0}]));
  for(const e of S.expenses){const c0=eCur(e),c=tc||c0,a=(+e.amount||0)*(tc?r[c0]/r[tc]:1);const g=C[c]||(C[c]={total:0,m:blank()}),m=g.m;
    if(e.type==='pay'){if(e.pend)continue;if(m[e.payer])m[e.payer].out+=a;const to=(e.parts||[])[0];if(m[to])m[to].in+=a;continue}
    g.total+=a;const fx=tc?r[c0]/r[tc]:1;
    for(const[k,v]of Object.entries(paysOf(e)))if(m[k])m[k].paid+=v*fx;
    for(const[k,v]of Object.entries(sharesOf(e)))if(m[k])m[k].share+=v*fx}
  return C}
const bal=v=>v.paid-v.share+v.out-v.in;
function settle(m,cur){const cr=[],db=[];for(const[id,v]of Object.entries(m)){const b=Math.round(bal(v)*100)/100;if(b>0.009)cr.push({id,b});else if(b<-0.009)db.push({id,b:-b})}
  cr.sort((a,b)=>b.b-a.b);db.sort((a,b)=>b.b-a.b);const out=[];let i=0,j=0;
  while(i<db.length&&j<cr.length){const x=Math.min(db[i].b,cr[j].b);out.push({from:db[i].id,to:cr[j].id,amt:Math.round(x*100)/100,cur});db[i].b-=x;cr[j].b-=x;if(db[i].b<0.01)i++;if(cr[j].b<0.01)j++}
  return out}

/* ---------- ekranlar ---------- */
const standalone=(()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}})();
/* iPhone ana ekran uygulamasında görünür alan ekrandan kısa ölçülürse sabit alttaki öğeler yukarıda kalıyor: farkı --vgap ile telafi et */
/* Geri hareketi (Android geri / kaydırma, tarayıcı geri): uygulamadan çıkmak yerine bir önceki ekrana döner.
   Kökte değilken history'de tek bir işaret girdisi tutulur; geri gelince ekrandaki en üstteki "Geri"/kapat eylemi tıklanır. */
function backTarget(){try{
  const rv=document.getElementById('rcv');if(rv){return rv.querySelector('[data-act="rcclose"]')||{click:()=>rv.remove()}}
  const ovs=[...document.querySelectorAll('#sheet .ov')];const ov=ovs[ovs.length-1];
  if(ov){return ov.querySelector('[aria-label="Geri"]')||ov.querySelector('[aria-label="Kapat"]')||(ov.dataset.act?ov:null)||ov.querySelector('[data-act$="close"],[data-act$="close2"],[data-act="cancel"]')}
  const g=document.querySelector('#app .top [aria-label="Geri"]');if(g)return g;
  if(typeof showTabs==='function'&&showTabs()&&curTab()!=='trips')return{click:()=>{S.view='trips';render()}};
}catch(e){}return null}
function histSync(){try{if(backTarget()&&!(history.state&&history.state.amel))history.pushState({amel:1},'')}catch(e){}}
addEventListener('popstate',()=>{const t=backTarget();if(t){try{t.click()}catch(e){}setTimeout(histSync,0)}});
function fixVGap(){try{const r=document.documentElement;if(!standalone||innerWidth>innerHeight){r.style.setProperty('--vgap','0px');r.classList.remove('shortvp');return}const g=Math.max(0,Math.round(screen.height-innerHeight));r.style.setProperty('--vgap',(g>120?0:g)+'px');r.classList.toggle('shortvp',g>20&&g<=120)}catch(e){}}
fixVGap();[100,500,1500,3000,6000].forEach(t=>setTimeout(fixVGap,t));addEventListener('resize',fixVGap);addEventListener('orientationchange',()=>setTimeout(fixVGap,300));addEventListener('pageshow',fixVGap);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(fixVGap,200)});try{visualViewport&&visualViewport.addEventListener('resize',fixVGap)}catch(e){}
const ST_ICO=(()=>{const w=d=>`<svg class="sti" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;return{
  pay:w('<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>'),
  ask:w('<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>'),
  wait:w('<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>'),
  due:w('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  ok:w('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>')}})();
const stIco=st=>{st=String(st||'');return /^Tamamland/.test(st)?ST_ICO.ok:/bildirdi/.test(st)?ST_ICO.ask:/onay bekleniyor/i.test(st)?ST_ICO.wait:/^Ödemen/.test(st)?ST_ICO.pay:ST_ICO.due};
const topBar=(title,sub,right,backAct)=>`<div class="top"><button class="rb" aria-label="Geri" data-act="${backAct||'home'}">${I.back}</button><div class="ttl"><b>${esc(title)}</b>${sub?`<span>${sub}</span>`:''}</div>${right||''}</div>`;
const meBtn=()=>S.me?`<button class="rb" style="overflow:hidden;padding:0;border-width:1.5px" aria-label="Profil" data-act="profile">${avatar(S.me.name,COLORS[0],S.me.photo,'m')}</button>`:'';
const fmtCode=c=>c?String(c).replace(/^(\d{3})(\d{3})$/,'$1 $2'):'';
const verLine=()=>'';
const installHint=()=>standalone?'':`<div class="note"><span>Uygulama gibi kullanmak için: <b style="color:var(--ink)">iPhone</b>'da Safari'de Paylaş → Ana Ekrana Ekle. <b style="color:var(--ink)">Android</b>'de Chrome'da ⋮ → Ana ekrana ekle.</span></div>`;

function vTrips(){
  const list=S.trips.map(t=>`<button class="trip" data-act="open" data-id="${esc(t.id)}"><span class="av" style="background:${COLORS[(t.name||'').length%COLORS.length]}">${inits(t.name)}</span>
    <span class="grow" style="display:flex;flex-direction:column;gap:4px;min-width:0"><b style="font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.name)}</b><span class="mini">${t.createdAt?esc(new Date(+t.createdAt).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})):''}${t.code?' · Kod '+esc(fmtCode(t.code)):''}</span></span>${I.chev}</button>`).join('');
  const hello=S.me?`Hoş geldin ${esc(first(S.me.name))}`:'Hoş geldin';
  const body=S.trips.length?`<div class="col" style="gap:8px"><h2 style="font-size:18px">Defterlerim</h2><div class="card tcard tlist" style="padding:0;gap:0">${list}</div></div>`
    :S.loading?`<div class="card empty"><span class="mut">${S.slow?'Sunucuya bağlanmakta zorlanıyoruz…':'Yükleniyor…'}</span></div>`
    :S.me||AUTH.u?`<div class="card empty noTrips" style="align-items:center;text-align:center;gap:12px;padding:24px 16px">${svgBox('m1',112)}<b style="font-size:18px">Henüz defterin yok</b><span class="small">Bir defter aç ya da arkadaşının koduyla katıl.</span></div>`
    :introCarousel();
  const how='';const howOld=0?`<div class="card" style="gap:16px"><h2>Nasıl çalışır?</h2>${[['Seyahati aç ya da kodla katıl','Arkadaşın açtıysa 6 haneli kodunu gir.'],['Harcamayı deftere yaz','Kim ödediyse seç, kimler arasında bölüneceğini işaretle.'],['Hesap kendiliğinden çıkar','Kim kime ne borçlu, tek ekranda. Ödeyince "Ödendi"ye bas.']].map((x,i)=>`<div class="row" style="gap:12px;align-items:flex-start"><span class="av m" style="background:var(--card2);color:var(--ink)">${i+1}</span><div style="display:flex;flex-direction:column;gap:4px"><b style="font-size:15px">${x[0]}</b><span class="mini">${x[1]}</span></div></div>`).join('')}<span class="mini">Bakmak için kayıt gerekmez. Adını sadece bir seyahate katılırken ya da seyahat açarken soracağız.</span></div>`:'';
  return `<div class="top"><div class="brand">${logo(40)}<b>Amel Defteri</b></div>${S.me?`<button type="button" class="rb bellb" style="margin-left:auto" data-act="tab" data-id="activity" aria-label="Bildirimler${feedUnread()?', yeni hareket var':''}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>${feedUnread()?'<i class="tdot"></i>':''}</button>`:''}</div>
  <div class="col" style="gap:8px"><h1 style="font-size:28px">${hello}</h1>${S.me?'':'<p class="small" style="margin:0">'+'Ortak harcamaları arkadaşlarınla tek defterde tut, kim kime ne borçlu kendiliğinden çıksın.</p>'}</div>
  ${S.me&&AUTH.ready&&!AUTH.u&&AUTH.api?`<div class="infob" role="note" style="gap:12px;padding:16px;border-radius:var(--r);font-size:14px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/></svg><div class="col grow" style="gap:8px"><b style="color:var(--ink);font-size:15px">Defterlerini güvenceye al</b><span class="small">Hesap oluşturursan telefonun değişse ya da uygulamayı silsen de defterlerin kaybolmaz.</span><button type="button" class="lnk" style="align-self:flex-start;min-height:44px" data-act="acctlink">Hesap oluştur →</button></div></div>`:''}
  ${body}
  ${!S.me&&!AUTH.u?`<div class="row ctarow" style="gap:12px"><button class="btn" data-act="acctlink">Hesap oluştur</button><button class="btn ghost" data-act="login">Giriş yap</button></div>`
  :`<div class="col" style="gap:12px"><button class="btn w" data-act="joinsheet">${I.join}Deftere katıl</button>${S.canWrite?`<button class="btn dashed w" data-act="newtrip">${I.plus}Defter aç</button>`:''}</div>`}
  ${how}${installHint()}${verLine()}`}

/* ---------- karşılama (onboarding): her adım görsel + yazı ---------- */
const ONB=[
 {t:'Ortak bir defter aç',d:'Tatil, ev, doğum günü; neyi paylaşıyorsanız. Sen aç ya da arkadaşının paylaştığı 6 haneli kodla katıl.',
  art:()=>`<div class="oa"><div class="ocard" style="gap:8px;align-items:center"><span class="mini">Katılım kodu</span><div class="digits" style="gap:4px">${'653617'.split('').map((x,i)=>`<span style="width:30px;height:40px;font-size:19px">${x}</span>${i===2?'<i></i>':''}`).join('')}</div></div><div class="omas" style="top:66px">${svgBox('m1',118)}</div></div>`},
 {t:'Harcamayı deftere yaz',d:'Kim ödediyse onu seç, kimler arasında bölüneceğini işaretle. TL, Euro, Dolar; hangisiyle ödediysen.',
  art:()=>`<div class="oa"><div class="ocard"><div class="row" style="gap:12px"><span class="cat">YM</span><div class="grow" style="display:flex;flex-direction:column"><b style="font-size:14px">Akşam yemeği</b><span class="mini">Ufuk ödedi · herkes</span></div><b style="font-size:15px">₺450</b></div><div class="row" style="gap:8px;margin-top:4px">${['UF','BT','TN','HS'].map((x,i)=>`<span class="av s" style="background:${COLORS[(i+1)%4]}">${x}</span>`).join('')}</div></div><div class="omas" style="top:80px">${svgBox('m2',118)}</div></div>`},
 {t:'Hesap kendiliğinden çıkar',d:'Kim kime ne borçlu tek ekranda. İstersen hepsini TL\'ye çevir, ödeyince "Ödedim"e bas.',
  art:()=>{const av=(t,c)=>`<span class="av s" style="background:${c}">${t}</span>`;const row=(a,b,n1,n2,amt,st,hot)=>`<div class="col" style="gap:8px"><div class="row" style="gap:12px"><span class="avp">${av(...a)}${av(...b)}</span><span class="stn grow" style="font-size:13px">${n1} <span class="mut">→</span> ${n2}</span><b class="sta" style="font-size:15px">${amt}</b></div><span class="spill ${hot?'act':''}" style="font-size:12px;min-height:0">${stIco(st)}${st}</span></div>`;
   return `<div class="oa"><div class="ocard" style="gap:12px">${row(['TN','#ffb86b'],['BT','#7c74ff'],'Tunç','Sen','₺1.674','Tunç ödediğini bildirdi',true)}<div style="height:1px;background:var(--line)"></div>${row(['HS','#ff8f80'],['UF','#5fd3a5'],'Hasar','Ufuk','₺1.320','Ödeme bekleniyor',false)}</div><div class="omas" style="top:110px">${svgBox('m3',118)}</div></div>`}}];
// karşılama ekranındaki 3 adımlı tanıtım: "Deftere katıl" butonunun üstünde
function introCarousel(){
  return `<div class="intro"><div class="otrack" id="otrack" aria-label="Nasıl çalışır">${ONB.map((o,i)=>`<section class="oslide" aria-roledescription="adım" aria-label="${i+1} / ${ONB.length}">${o.art()}<div class="col" style="gap:8px;text-align:center"><h2 style="font-size:21px">${o.t}</h2><p class="small" style="margin:0">${o.d}</p></div></section>`).join('')}</div>
  <div class="odots" role="tablist">${ONB.map((o,i)=>`<button class="odot" role="tab" aria-label="${i+1}. adım" aria-selected="${i===0}" data-act="onbgo" data-id="${i}"></button>`).join('')}</div></div>`}
function vOnb(){
  return `<div class="onb"><div class="row" style="justify-content:space-between"><div class="brand">${logo(34)}<div style="display:flex;flex-direction:column;line-height:1.2"><b>Amel Defteri</b><span class="mini">Söz uçar, amel kalır.</span></div></div><button class="lnk mut" data-act="onbdone">Atla</button></div>
  <div class="otrack" id="otrack">${ONB.map((o,i)=>`<section class="oslide" aria-roledescription="adım" aria-label="${i+1} / ${ONB.length}">${o.art()}<div class="col" style="gap:8px;text-align:center"><h1 style="font-size:26px">${o.t}</h1><p class="small" style="margin:0;font-size:15px">${o.d}</p></div></section>`).join('')}</div>
  <div class="odots" role="tablist">${ONB.map((o,i)=>`<button class="odot" role="tab" aria-label="${i+1}. adım" aria-selected="${i===0}" data-act="onbgo" data-id="${i}"></button>`).join('')}</div>
  <button class="btn w" id="onbnext" data-act="onbnext">İleri</button></div>`}
function onbIndex(){const t=$('#otrack');return t?Math.round(t.scrollLeft/t.clientWidth):0}
function onbSync(){const i=onbIndex();document.querySelectorAll('.odot').forEach((d,k)=>d.setAttribute('aria-selected',k===i));const b=$('#onbnext');if(b)b.textContent=i===ONB.length-1?(S.trips.length?'Tamam':'İlk defterimi aç'):'İleri'}
function onbGo(i){const t=$('#otrack');if(!t)return;const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;t.scrollTo({left:i*t.clientWidth,behavior:rm?'auto':'smooth'})}
document.addEventListener('scroll',e=>{if(e.target&&e.target.id==='otrack')onbSync()},true);
document.addEventListener('keydown',e=>{if(!$('#otrack')||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;if(e.key==='ArrowRight')onbGo(Math.min(ONB.length-1,onbIndex()+1));if(e.key==='ArrowLeft')onbGo(Math.max(0,onbIndex()-1))});

const NAME_MAX=30;// defter adı karakter sınırı
function vNewTrip(){const er=S.terr;
  return `${topBar('Yeni defter','Sonra hepsini değiştirebilirsin',null,'home')}
  <form id="ftrip" class="col" style="gap:24px">
    <div class="fld"><label for="tname" class="srx">Defter adı</label><div class="cnt-wrap"><input class="inp ${er?'bad':''}" id="tname" placeholder="Örn. Kaş 2026" maxlength="${NAME_MAX}" autocomplete="off" value="${esc(S.newName||'')}" aria-describedby="tname-cnt${er?' tname-err':''}" ${er?'aria-invalid="true"':''}><span class="cnt ${NAME_MAX-(S.newName||'').length<=5?'low':''}" id="tname-cnt" aria-live="polite">${(S.newName||'').length}/${NAME_MAX}</span></div>${er?`<span class="err" id="tname-err" role="alert">${I.err}${esc(er)}</span>`:''}</div>
    <button class="fab" type="submit">Oluştur</button></form>`}

const inviteText=t=>`${t.name} için amel defterini açtım 😇 Harcamaları buraya yazıyoruz, kim kime ne borçlu kendiliğinden çıkıyor.\n\n1. Uygulamayı aç: ${appUrl()}\n2. Adını yaz\n3. "Deftere katıl"a bu kodu gir: ${fmtCode(t.code)}`;
function codeCard(t,title){if(!t)return'';
  if(!t.code)return `<div class="card"><span class="mut">Katılım kodu hazırlanıyor…</span></div>`;
  const d=String(t.code).split('');
  return `<div class="card"><div class="hd"><h2>${title||'Katılım kodu'}</h2></div>
  <div class="digits" aria-label="Kod ${esc(fmtCode(t.code))}">${d.map((x,i)=>`<span>${x}</span>${i===2?'<i></i>':''}`).join('')}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><button class="btn ghost sm" data-act="copycode">${I.copy}Kopyala</button><a class="btn ghost sm" target="_blank" rel="noopener" href="${esc(waLink('',inviteText(t)))}">${I.wa}WhatsApp</a></div></div>`}
function vCreated(){const t=trip();
  return `<div class="col" style="align-items:center;text-align:center;gap:12px;padding-top:24px">${logo(84,true)}<h1 style="font-size:26px">Defterin hazır</h1><span style="color:var(--mut);font-size:17px;font-weight:600;margin-top:-4px">${esc(t?.name||'')}</span></div>
  ${codeCard(t,'Kod')}
  <button class="btn w" data-act="main">Deftere git</button>`}

function vProfile(){const m=S.me||{};const edit=!!S.me;const e={name:fe('pf-name'),phone:fe('pf-phone'),iban:fe('pf-iban')};const pf=S.pf||{};
  const photo=pf.photo!==undefined?pf.photo:m.photo;const nm=pf.name!==undefined?pf.name:(m.name||'');
  const dial=pf.dial||(m.phone?dialOf(m.phone):'90');S.pf=S.pf||{};S.pf.dial=dial;const di=dialInfo(dial);
  const ph=pf.phone!==undefined?pf.phone:(m.phone?fmtPhone(m.phone).replace(/^\+\d+ /,''):'');
  const er=k=>feHtml('pf-'+k);
  const head=edit?`${S.pending?topBar('Profil','',null,'profcancel'):'<div class="top"><div class="ttl" style="padding-left:0"><b style="font-size:22px">Profil</b></div></div>'}
    <div class="col" style="align-items:center;gap:8px"><label class="ph-av" for="pf-photo" aria-label="Profil fotoğrafı">${avatar(nm||'?',COLORS[0],photo)}<span class="cam">${I.cam}</span></label>
    <b style="font-size:18px">${esc(nm)}</b><span class="mini">${S.joined?S.joined.length:0} seyahat${photo?' · <button type="button" class="lnk mut" style="min-height:32px" data-act="rmphoto">Fotoğrafı kaldır</button>':''}</span></div>`
    :`${topBar('Seni tanıyalım',S.pending&&S.pending.type==='join'?esc(S.pending.name+' defterine katılıyorsun'):S.pending&&S.pending.type==='new'?esc(S.pending.name+' defterini açıyorsun'):'',null,'profcancel')}`;
  return `${head}<input type="file" id="pf-photo" class="hide" accept="image/*">
  <form id="fprofile" class="col" style="gap:24px">
    ${!edit?`<div class="row" style="gap:12px"><label class="ph-av" for="pf-photo" style="width:56px;height:56px;align-self:auto" aria-label="Profil fotoğrafı ekle">${photo?avatar(nm,COLORS[0],photo):`<span class="av" style="width:56px;height:56px;background:var(--card2);color:var(--mut)">${I.cam}</span>`}</label><span class="small">${photo?'Fotoğraf eklendi':'Fotoğraf ekle <span class="soft">(isteğe bağlı)</span>'}</span></div>`:''}
    <div class="fld"><label for="pf-name">Ad soyad</label><div class="box ${e.name?'bad':''}"><input id="pf-name" value="${esc(nm)}" maxlength="40" autocomplete="name" placeholder="Örn. Batuhan Temiz" ${e.name?'aria-invalid="true"':''}></div>${er('name')}</div>
    <div class="fld"><label for="pf-phone">Telefon</label><div class="box ${e.phone?'bad':''}"><button type="button" class="pre prebtn" data-act="dialsheet" aria-label="Ülke kodu: ${esc(di[1])} +${dial}. Değiştir"><span class="flag" aria-hidden="true">${isoFlag(di[0])}</span>+${dial}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><input id="pf-phone" value="${esc(ph)}" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="${dial==='90'?'5xx xxx xx xx':lenTxt(dial)+', ülke kodu olmadan'}" ${e.phone?'aria-invalid="true"':''}></div>${er('phone')}</div>
    <div class="fld"><span class="lbl" id="acctlbl">IBAN <span class="soft" style="font-weight:600">(isteğe bağlı)</span></span>
      <div class="col" style="gap:12px" role="group" aria-labelledby="acctlbl">${pfAccts().map((a,i)=>`<div class="acctc"><div class="row" style="gap:8px"><input class="inp" id="acct-n-${i}" value="${esc(a.name)}" maxlength="30" autocomplete="off" placeholder="Hesap adı (örn. Garanti Dolar)" aria-label="${i+1}. hesabın adı">${pfAccts().length>1?`<button type="button" class="rb" style="border-radius:12px;background:transparent" data-act="acctdel" data-id="${i}" aria-label="${i+1}. hesabı sil">×</button>`:''}</div>
        <div class="pastewrap"><input class="inp ${fe('acct-v-'+i)?'bad':''}" id="acct-v-${i}" value="${esc(a.v)}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" placeholder="IBAN" aria-label="${i+1}. hesabın IBAN'ı"><button type="button" class="pastepop" data-act="paste" data-id="${i}" tabindex="-1" aria-label="Yapıştır" hidden>${I.copy}</button></div>${feHtml('acct-v-'+i)}</div>`).join('')}</div>
      ${pfAccts().length<ACCT_MAX?`<button type="button" class="lnk" style="align-self:flex-start" data-act="acctadd">+ IBAN ekle</button>`:''}
</div>
    ${edit?'':`<div class="infob" role="note"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/></svg><span>Telefon ve IBAN sadece defterdekilere görünür.</span></div>`}
    <button class="fab" type="submit">${edit?'Kaydet':S.pending&&S.pending.type==='join'?'Kaydet ve katıl':S.pending&&S.pending.type==='new'?'Kaydet ve oluştur':'Devam et'}</button>
    ${edit?'<p class="mini" style="text-align:center;margin:0">Telefon ve IBAN sadece defterdekilere görünür.</p>':''}</form>${edit?acctCard():''}${verLine()}`}

function loadMe(){try{const m=JSON.parse(ls.get('tk_profile')||'null');if(m&&m.id&&m.name)return m}catch(e){}return null}
const normPhone=v=>{let d=String(v||'').replace(/[^\d+]/g,'');const plus=d.startsWith('+');d=d.replace(/\D/g,'');
  if(!plus){if(d.length===11&&d[0]==='0')d='90'+d.slice(1);else if(d.length===10&&d[0]==='5')d='90'+d}return d};
const DIALS=[['TR','Türkiye','90',10,10],['GE','Gürcistan','995',9,9],['AZ','Azerbaycan','994',9,9],['AM','Ermenistan','374',8,8],['GR','Yunanistan','30',10,10],['BG','Bulgaristan','359',9,9],['CY','Kıbrıs','357',8,8],
 ['DE','Almanya','49',10,11],['NL','Hollanda','31',9,9],['FR','Fransa','33',9,9],['IT','İtalya','39',9,10],['ES','İspanya','34',9,9],['PT','Portekiz','351',9,9],['GB','Birleşik Krallık','44',10,10],['IE','İrlanda','353',9,9],['BE','Belçika','32',9,9],['CH','İsviçre','41',9,9],['AT','Avusturya','43',10,13],
 ['DK','Danimarka','45',8,8],['SE','İsveç','46',9,9],['NO','Norveç','47',8,8],['FI','Finlandiya','358',9,10],['PL','Polonya','48',9,9],['CZ','Çekya','420',9,9],['HU','Macaristan','36',9,9],['RO','Romanya','40',9,9],['RS','Sırbistan','381',8,9],['MK','Kuzey Makedonya','389',8,8],['AL','Arnavutluk','355',9,9],['BA','Bosna Hersek','387',8,9],['HR','Hırvatistan','385',8,9],['ME','Karadağ','382',8,8],
 ['UA','Ukrayna','380',9,9],['RU','Rusya','7',10,10],['US','ABD / Kanada','1',10,10],['AE','Birleşik Arap Emirlikleri','971',9,9],['SA','Suudi Arabistan','966',9,9],['QA','Katar','974',8,8],['EG','Mısır','20',10,10],['IL','İsrail','972',9,9]];
const isoFlag=iso=>String.fromCodePoint(...[...iso].map(c=>0x1F1E6+c.charCodeAt(0)-65));
const dialInfo=code=>DIALS.find(d=>d[2]===code)||DIALS[0];
const dialOf=digits=>{digits=String(digits||'');let best=null;for(const d of DIALS)if(digits.startsWith(d[2])&&(!best||d[2].length>best[2].length))best=d;return best?best[2]:'90'};
// telefon: ülke kodu + ulusal numara (baştaki 0 atılır)
const buildPhone=(dial,v)=>{let n=String(v||'').replace(/\D/g,'');if(n.startsWith('00'+dial))n=n.slice(2+dial.length);else if(dial==='90'&&n.length===12&&n.startsWith('90'))n=n.slice(2);n=n.replace(/^0+/,'');return dial+n};
// Ülkeye göre cep numarası uzunluğu (ülke kodu ve baştaki 0 hariç): DIALS[i][3..4]
const phoneLen=dial=>{const d=dialInfo(dial);return[d[3]||6,d[4]||12]};
const lenTxt=dial=>{const[a,b]=phoneLen(dial);return a===b?`${a} haneli`:`${a}–${b} haneli`};
const phoneErr=(dial,v)=>{const n=buildPhone(dial,v).slice(dial.length);const[a,b]=phoneLen(dial);if(n.length>=a&&n.length<=b)return null;const ex=dial==='90'?': 5xx xxx xx xx':' (ülke kodu olmadan)';return n.length<a?`Numara eksik. ${dialInfo(dial)[1]} için ${lenTxt(dial)} olmalı${ex}`:`Numara fazla uzun. ${dialInfo(dial)[1]} için ${lenTxt(dial)} olmalı${ex}`};
// Yazarken üst sınırı aş(tır)ma: +/00 ile yapıştırılan ülke kodunu ve baştaki 0'ı sayma
const limitPhone=(dial,v)=>{v=String(v||'');let d=v.replace(/\D/g,'');const[,b]=phoneLen(dial);if(/^\s*(\+|00)/.test(v)){d=d.replace(/^00/,'');if(d.startsWith(dial))d=d.slice(dial.length)}else if(d.startsWith(dial)&&d.length>b)d=d.slice(dial.length);const lead=d.startsWith('0')?'0':'';d=d.replace(/^0+/,'').slice(0,b);return lead+d};
function dialSheetHtml(){const q=(S.dialQ||'').trim().toLocaleLowerCase('tr-TR');const cur=S.dialCtx==='addp'&&S.addP?S.addP.dial:(S.pf&&S.pf.dial)||'90';const key=d=>(d[1]+' '+d[0]+' +'+d[2]).toLocaleLowerCase('tr-TR');
  return `<div class="ov full"><div class="sheet page anim" role="dialog" aria-modal="true" aria-label="Ülke kodu seç">${pageHead('Ülke kodu','dialclose2')}
  <input class="inp" id="dq" placeholder="Ara: ülke ya da kod (örn. 995)" value="${esc(S.dialQ||'')}" autocomplete="off" aria-label="Ülke ara">
  <div class="clist" id="dlist">${DIALS.map(d=>`<button type="button" class="crow" data-act="dialpick" data-id="${d[2]}" data-s="${esc(key(d))}" aria-pressed="${d[2]===cur}" ${q&&!key(d).includes(q.replace(/^\+/,''))&&!key(d).includes(q)?'hidden':''}><span class="flag" aria-hidden="true">${isoFlag(d[0])}</span><span class="grow" style="display:flex;flex-direction:column;align-items:flex-start"><b style="font-size:15px">${esc(d[1])}</b></span><span class="mut" style="font-weight:700">+${d[2]}</span><span class="ck">${d[2]===cur?I.check:''}</span></button>`).join('')}</div>
  <p class="mini dnone" ${DIALS.some(d=>!q||key(d).includes(q))?'hidden':''}>Eşleşen ülke yok.</p></div></div>`}
const fmtPhone=d=>{d=String(d||'');if(d.startsWith('90')&&d.length===12)return `+90 ${d.slice(2,5)} ${d.slice(5,8)} ${d.slice(8,10)} ${d.slice(10)}`;if(!d)return'';const c=dialOf(d);return `+${c} ${d.slice(c.length).replace(/(\d{3})(?=\d)/g,'$1 ')}`};
const normIban=v=>String(v||'').replace(/\s/g,'').toUpperCase();
const fmtIban=v=>normIban(v).replace(/(.{4})/g,'$1 ').trim();
function ibanOk(v){v=normIban(v);if(!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(v))return false;if(v.startsWith('TR')&&v.length!==26)return false;
  const r=(v.slice(4)+v.slice(0,4)).replace(/[A-Z]/g,c=>c.charCodeAt(0)-55);let m=0;for(const ch of r)m=(m*10+ +ch)%97;return m===1}
/* hesaplar: birden fazla IBAN / hesap numarası, her biri bir para birimiyle */
const ACCT_MAX=5;
const accountsOf=p=>p?(Array.isArray(p.ibans)&&p.ibans.length?p.ibans.filter(a=>a&&a.v).map(a=>({name:a.name||'',v:a.v})):(p.iban?[{name:'',v:p.iban}]:[])):[];
// IBAN para birimini taşımaz; hesap adındaki kelimeye göre eşleştir (örn. "Garanti Dolar"), yoksa ilk hesap
const CUR_WORDS={TRY:/\b(tl|try|lira|türk lirası)\b|₺/i,USD:/\b(dolar|usd|dollar)\b|\$/i,EUR:/\b(euro|eur|avro)\b|€/i,GBP:/\b(sterlin|gbp|pound)\b|£/i,GEL:/\b(lari|gel)\b|₾/i,CHF:/\b(frank|chf)\b/i,AZN:/\b(manat|azn)\b/i};
const acctFor=(p,cur)=>{const l=accountsOf(p);const re=CUR_WORDS[cur];return(re&&l.find(a=>re.test(a.name)))||l[0]||null};
// TR IBAN'ında 5–9. haneler banka kodu: hesap adını önermek için
const TR_BANKS={'00010':'Ziraat Bankası','00012':'Halkbank','00015':'VakıfBank','00032':'TEB','00046':'Akbank','00059':'Şekerbank','00062':'Garanti BBVA','00064':'İş Bankası','00067':'Yapı Kredi','00099':'ING','00111':'QNB','00123':'HSBC','00134':'DenizBank','00146':'Odeabank','00203':'Albaraka Türk','00205':'Kuveyt Türk','00206':'Türkiye Finans','00209':'Ziraat Katılım','00210':'Vakıf Katılım'};
const bankOf=v=>{v=normIban(v);return /^TR\d{2}/.test(v)?TR_BANKS[v.slice(4,9)]||'':''};
const acctErr=v=>{v=normIban(v);if(!v)return null;if(!/^[A-Z]{2}/.test(v))return 'IBAN iki harfli ülke koduyla başlar, örn. TR33 0006…';if(!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(v))return 'IBAN eksik görünüyor. Bankandan kopyalayıp yapıştırabilirsin.';return ibanOk(v)?null:'Bu IBAN tutmuyor, bir harf ya da rakam eksik veya yanlış olabilir.'};
const fmtAcct=v=>{v=normIban(v);return /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(v)?fmtIban(v):v};
function pfAccts(){S.pf=S.pf||{};if(!S.pf.accts){const l=accountsOf(S.me);S.pf.accts=l.length?l.map(a=>({name:a.name||'',v:fmtAcct(a.v)})):[{name:'',v:''}]}return S.pf.accts}
function syncAcctInputs(){const a=S.pf&&S.pf.accts;if(!a)return;a.forEach((x,i)=>{const v=$('#acct-v-'+i),n=$('#acct-n-'+i);if(v)x.v=v.value;if(n)x.name=n.value})}
function savePfInputs(){S.pf=S.pf||{};for(const k of['name','phone']){const n=$('#pf-'+k);if(n)S.pf[k]=n.value}syncAcctInputs()}
async function readPhoto(file){// kare kırp, 160 px, ~10 KB JPEG
  const url=URL.createObjectURL(file);try{const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
    const s=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');
    x.drawImage(img,(img.naturalWidth-s)/2,(img.naturalHeight-s)/2,s,s,0,0,160,160);let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>40000&&q>.3){q-=.15;d=c.toDataURL('image/jpeg',q)}return d}
  finally{URL.revokeObjectURL(url)}}

const PUSH_URL='https://amel-bildirim.batuhantemiz95.workers.dev/';
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent);
const pushState=()=>{if(!PUSH_URL)return'off';if(!('Notification' in window)||!('serviceWorker' in navigator)||!('PushManager' in window))return isIOS()&&!standalone?'ios':'unsupported';
  if(Notification.permission==='denied')return'denied';return S.pushToken&&Notification.permission==='granted'?'on':'ask'};
function vPushNote(){const st=pushState();if(st!=='ask'&&st!=='ios')return'';
  return `<div class="note pushnote"><span>${st==='ios'?'Bildirim için önce uygulamayı ana ekrana ekle: Safari\'de Paylaş → Ana Ekrana Ekle, sonra oradan aç.':'Biri deftere yazınca haber verelim mi?'}</span>${st==='ask'?'<button class="ob" data-act="pushon">Bildirimleri aç</button>':''}</div>`}
async function enablePush(){
  try{const perm=await Notification.requestPermission();if(perm!=='granted'){render();return toast('Bildirim izni verilmedi')}
    const reg=await navigator.serviceWorker.ready;const tok=await window.__pushToken(reg);if(!tok)throw{code:'token yok'};
    setToken(tok);render();toast('Bildirimler açık')}
  catch(e){toast('Bildirim açılamadı: '+((e&&(e.code||e.message))||e))}}
function setToken(tok){if(S.pushToken&&S.pushToken!==tok){S.oldTokens=[...(S.oldTokens||[]),S.pushToken];ls.set('tk_push_old',JSON.stringify(S.oldTokens.slice(-5)))}
  S.pushToken=tok;ls.set('tk_push',tok);syncToken()}
async function refreshPush(){
  if(!PUSH_URL||!('Notification' in window)||Notification.permission!=='granted'||!('serviceWorker' in navigator))return;
  for(let i=0;i<30&&!window.__pushToken;i++)await new Promise(r=>setTimeout(r,500));if(!window.__pushToken)return;
  try{const reg=await navigator.serviceWorker.ready;const tok=await window.__pushToken(reg);if(tok&&tok!==S.pushToken)setToken(tok);else if(tok&&!S.pushToken)setToken(tok)}catch(e){}}
async function pushTest(){if(!S.pushToken)return toast('Bu telefonda bildirim açık değil');toast('Test bildirimi gönderiliyor…');
  try{const r=await fetch(PUSH_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tokens:[S.pushToken],title:'Amel Defteri',body:'Melek seni duyuyor. Bildirimler çalışıyor.'})});
    const txt=await r.text();let j=null;try{j=JSON.parse(txt)}catch(e){}
    if(!r.ok)return toast('Sunucu hatası ('+r.status+'): '+txt.slice(0,80));
    if(j&&j.sent)toast('Gönderildi. Birkaç saniye içinde gelir.');
    else if(j&&j.invalid&&j.invalid.length){toast('Bu telefonun bildirim kaydı yenileniyor…');S.pushToken=null;ls.set('tk_push','');
      try{const reg=await navigator.serviceWorker.ready;const tok=await window.__pushToken(reg);if(tok){setToken(tok);toast('Kayıt yenilendi, tekrar dene')}}catch(e){render()}}
    else toast('Gönderilemedi: '+txt.slice(0,80))}catch(e){toast('Sunucuya ulaşılamadı: '+((e&&e.message)||e))}}
function syncToken(){const id=S.tripId;if(!S.pushToken||!S.me||!id)return;const mine=S.people.find(x=>x.uid===S.me.id);if(!mine)return;
  const tks=Array.isArray(mine.tokens)?mine.tokens:[];const old=S.oldTokens||[];
  if(tks.includes(S.pushToken)&&!tks.some(t=>old.includes(t)))return;
  const next=[...tks.filter(t=>t&&!old.includes(t)&&t!==S.pushToken),S.pushToken].slice(-5);
  S.db.doc(`trips/${id}/people/${mine.id}`).update({tokens:next})}
function notifyTrip(title,body){if(!PUSH_URL)return;const id=S.tripId;
  const myId=S.me&&S.me.id;const tokens=[...new Set(S.people.filter(p=>!(myId&&p.uid===myId)).flatMap(p=>Array.isArray(p.tokens)?p.tokens:[]))].filter(t=>t&&t!==S.pushToken);
  if(!tokens.length)return;
  fetch(PUSH_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tokens,title,body})}).then(r=>r.json()).then(j=>{
    if(j&&Array.isArray(j.invalid)&&j.invalid.length)for(const p of S.people){const t=Array.isArray(p.tokens)?p.tokens:[];const keep=t.filter(x=>!j.invalid.includes(x));
      if(keep.length!==t.length)S.db.doc(`trips/${id}/people/${p.id}`).update({tokens:keep})}}).catch(()=>{})}
const waLink=(phone,text)=>`https://wa.me/${phone?normPhone(phone):''}?text=${encodeURIComponent(text)}`;
const appUrl=()=>location.origin+location.pathname;

function rateCardHtml(){const t=trip(),r=rates();const fx=tripCurs().filter(k=>k!=='TRY');if(!fx.length)return '';const ra=t&&t.ratesAt&&t.ratesSrc!=='elle'?t.ratesAt:0;
  return `<div class="card"><div class="hd"><h2>Kullanılan kur</h2><span class="mini">${ra?'Piyasa kuru · '+esc(fmtTs(ra)):'Güncelleniyor…'}</span></div>
    <div class="chips">${fx.map(k=>`<span class="chip" style="cursor:default">${flag(k)||''} 1 ${esc(curSym(k))} = ${esc(String(+r[k].toFixed(2)).replace('.',','))} ₺</span>`).join('')}</div></div>`}
function vPeople(){const t=trip();const st=pushState();
  const rows=S.people.map((p,i)=>{const me=p.uid&&S.me&&p.uid===S.me.id;
    const sub=me?'<span class="pos">Sen</span>'+(p.phone?' · '+esc(fmtPhone(p.phone)):'')+(accountsOf(p).length?' · IBAN var':' · IBAN yok')
      :p.uid?esc(p.phone?fmtPhone(p.phone):'')+(accountsOf(p).length?' · IBAN var':' · IBAN yok'):(p.phone?esc(fmtPhone(p.phone))+' · ':'')+'Henüz katılmadı';
    return `<div class="row" style="gap:12px;padding:12px 0;${i?'border-top:1px solid var(--line)':''}">${pAv(p.id)}
    <div class="grow" style="display:flex;flex-direction:column;min-width:0"><input class="pname" value="${esc(p.name)}" data-pid="${esc(p.id)}" aria-label="${esc(p.name)} adını düzenle" maxlength="40" ${S.canWrite?'':'disabled'}><span class="mini" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub}</span></div>
    ${S.canWrite?`<button class="rb" style="border-radius:12px;background:transparent" aria-label="${esc(p.name)} kişisini sil" data-act="delp" data-id="${esc(p.id)}">×</button>`:''}</div>`}).join('');
  return `${topBar('Seyahat ayarları',esc(t?.name||''),null,'main')}
  ${codeCard(t)}
  <div class="card" style="gap:0"><div class="hd" style="margin-bottom:8px"><h2>Kişiler</h2><span class="mini">${S.people.length} kişi</span></div>${rows||'<span class="mut">Henüz kimse yok.</span>'}
    ${S.canWrite?`<button type="button" class="btn dashed w" style="margin-top:12px" data-act="addperson" data-id="people">${I.plus||''}${hasContacts()?'Rehberden kişi ekle':'Kişi ekle'}</button>`:''}</div>
  <div class="card"><h2>Para birimleri</h2>${curPick(tripCurs(),'tripcur')}${feHtml('tripcur')}</div>
  ${rateCardHtml()}
  ${st==='off'||st==='unsupported'?'':`<div class="card" style="gap:8px"><div class="row" style="gap:12px"><div class="grow" style="display:flex;flex-direction:column"><b>Bildirimler</b><span class="mini">${st==='denied'?'Telefon ayarlarından bu uygulamanın bildirim iznini aç.':st==='ios'?'Önce uygulamayı ana ekrana ekle, oradan aç.':'Biri deftere yazınca haber ver'}</span></div>
    ${st==='on'||st==='ask'?`<button class="sw" role="switch" aria-checked="${st==='on'}" aria-label="Bildirimler" data-act="${st==='on'?'pushoff':'pushon'}"></button>`:''}</div>
    ${st==='on'?'<button class="lnk" style="align-self:flex-start" data-act="pushtest">Test bildirimi gönder</button>':''}</div>`}
  <div class="col" style="gap:12px"><button class="btn ghost w" style="font-size:15px" data-act="leave" data-id="${esc(S.tripId)}">Seyahati listemden çıkar</button>
  ${S.canWrite?`<button class="btn danger w" style="font-size:15px" data-act="deltrip" data-id="${esc(S.tripId)}">Seyahati herkes için sil</button>`:''}</div>`}

function settleExtras(s){const to=pById(s.to),fr=pById(s.from);let h='';
  {const a=acctFor(to,s.cur);if(a)h+=`<button class="ob" data-act="copyiban" data-id="${esc(to.id)}" data-cur="${esc(s.cur)}" aria-label="${esc(to.name)} hesap bilgisini kopyala">${I.copy}${accountsOf(to).length>1&&a.name?esc(a.name):'IBAN'}</button>`}
  if(fr&&fr.phone&&!(S.me&&fr.uid===S.me.id))h+=`<a class="ob" target="_blank" rel="noopener" href="${esc(waLink(fr.phone,remindText(s)))}">${I.wa}Hatırlat</a>`;
  return h}
function remindText(s){const to=pById(s.to),fr=pById(s.from),t=trip();
  return `Selam ${fr?first(fr.name):''}, ${t?t.name+' defterine göre ':''}${to?ea(first(to.name)):''} ${money(s.amt,s.cur)} kaldı. Müsait olunca gönderirsin 🙏`+(acctFor(to,s.cur)?`\nIBAN: ${fmtAcct(acctFor(to,s.cur).v)} (${to.name}${acctFor(to,s.cur).name?', '+acctFor(to,s.cur).name:''})`:'')+`\nDefter: ${appUrl()}`}
function summaryText(st){const t=trip();let x=`${t?t.name+' ':''}defteri kapanıyor 📒`;
  for(const s of st)x+=`\n• ${pFirst(s.from)} → ${pFirst(s.to)}: ${money(s.amt,s.cur)}`;
  const ib=[...new Set(st.map(s=>s.to))].map(pById).filter(p=>accountsOf(p).length);
  if(ib.length)x+='\n\nHesaplar:'+ib.map(p=>accountsOf(p).map(a=>`\n${p.name}${a.name?' ('+a.name+')':''}: ${fmtAcct(a.v)}`).join('')).join('');
  return x+`\n\nÖdeyen "Ödedim"e bassın, amel tamam olsun.\n${appUrl()}`}
function joinList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ve '+a[a.length-1]}

function vMain(){const t=trip();const P=S.people;const r=rates();const tlLock=S.expenses.some(e=>e.type==='pay'&&e.mode==='tl');const usedC=[...new Set([...tripCurs(),...S.expenses.map(eCur)])];const multi=usedC.length>1;
  const dc=tlLock?'TRY':multi?(usedC.includes(S.dcur)?S.dcur:usedC.includes('TRY')?'TRY':usedC[0]):null;const tl=!!dc;S.tlNow=dc==='TRY';S.dcNow=dc;
  const C=stats(dc);const curs=ORDER.filter(c=>C[c]&&C[c].total>0.009).sort((a,b)=>C[b].total*r[b]-C[a].total*r[a]);
  const nExp=S.expenses.filter(e=>e.type!=='pay').length;
  const hasFx=tripCurs().some(k=>k!=='TRY')||S.expenses.some(e=>eCur(e)!=='TRY');
  const sub=`${t&&t.createdAt?'':''}${P.length} kişi${t&&t.code?' · Kod '+esc(fmtCode(t.code))+'<button class="ccp" data-act="copycode" aria-label="Kodu kopyala">'+I.copy+'</button>':''}`;
  const head=topBar(t?.name||'',sub,`<button class="rb mset" aria-label="Defter ayarları" data-act="people"><span class="gear" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></span></button>`,'home');
  if(!P.length)return head+`<div class="card empty">${svgBox('m1',120)}<b style="font-size:18px">Seyahat hazırlanıyor…</b></div>`;
  const seg=tlLock?``:hasFx?`<div class="seg" role="group" aria-label="Para birimi görünümü"><button aria-pressed="${!tl}" data-act="tl" data-id="0">${esc(tripCurs().map(curSym).join(' '))}</button><button aria-pressed="${tl}" data-act="tl" data-id="1">₺ TL'ye çevir</button></div>`:'';
  if(!nExp)return head+`<div class="col empty" style="flex:1;justify-content:center;padding:32px 12px">${svgBox('m2',150)}<b style="font-size:22px">Defter boş</b><span class="small">İlk harcamayı sen yaz. Kim ödediyse onu seç, kalanını uygulama böler.</span>${t&&t.code?`<a class="ob" style="min-height:46px;margin-top:4px" target="_blank" rel="noopener" href="${esc(waLink('',inviteText(t)))}">${I.wa}Arkadaşlarını çağır</a>`:''}</div>${vPushNote()}${S.canWrite?`<button class="fab addinl" data-act="add">${I.plus}Harcama ekle</button>`:''}`;
  // toplam
  let total;
  const byC=ORDER.map(c=>{const l=S.expenses.filter(e=>e.type!=='pay'&&eCur(e)===c);return [c,l.reduce((t,e)=>t+(+e.amount||0),0),l.length]}).filter(x=>x[1]>0.009);
  S.curBreak={rows:byC,dc,r};
  if(tl){total=`<span class="big">${esc(money(C[dc]?C[dc].total:0,dc))}</span></div><span class="small">${nExp} harcama</span>`}
  else{const c0=curs[0]||tripCurs()[0]||'TRY';total=`<span class="big">${esc(money(C[c0]?C[c0].total:0,c0))}</span></div><span class="small">${nExp} harcama</span>`}
  const totalBox=`<div class="col total" style="gap:4px"><span class="row" style="gap:4px;font-size:13px;font-weight:800;color:var(--mut)">Toplam harcama${byC.length>1?`<button type="button" class="ib" data-act="curinfo" aria-label="Para birimine göre harcama" aria-haspopup="dialog"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg></button>`:''}</span><div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">${total}</div>`;
  // hesaplaşma
  const st=ORDER.filter(c=>C[c]).flatMap(c=>settle(C[c].m,c));S.st=st;
  const mine=myPid();let meCard='';
  const myBal=mine&&dc&&C[dc]?Math.round(bal(C[dc].m[mine]||{paid:0,share:0,out:0,in:0})*100)/100:null;
  const flags=multi&&!tlLock?`<div class="mhflags" role="group" aria-label="Para birimi">${usedC.map(k=>`<button type="button" class="mhf ${k===dc?'on':''}" data-act="dcur" data-id="${k}" aria-pressed="${k===dc}" aria-label="${esc(CURNAME[k]||k)}">${flag(k)||esc(curSym(k))}</button>`).join('')}</div>`:'';
  const curSel=multi&&!tlLock?`<label class="dcsel"><span class="srx">Para birimi</span><select aria-label="Para birimi">${usedC.map(k=>`<option value="${k}" ${k===dc?'selected':''}>${esc(curSym(k))}  ${esc(CURNAME[k]||k)}</option>`).join('')}</select><span class="cdv" aria-hidden="true"><span class="cdsym">${esc(curSym(dc))}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></label>`:'';
  const myCur=dc||usedC[0];const myM=mine&&C[myCur]?C[myCur].m[mine]:null;
  const Cn=stats(null);const myByC=mine?ORDER.filter(c=>Cn[c]&&Cn[c].m[mine]).map(c=>[c,Math.round(bal(Cn[c].m[mine])*100)/100]).filter(x=>Math.abs(x[1])>0.009):[];
  S.meBreak={rows:myByC,dc,r,tot:myBal};
  const ib=(act,lbl)=>`<button type="button" class="ib" data-act="${act}" aria-label="${lbl}" aria-haspopup="dialog"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg></button>`;
  const meLbl=`<span class="mhl row" style="gap:4px">Durumun${multi&&myByC.length?ib('meinfo','Para birimine göre borç ve alacak'):''}</span>`;
  const ps=myM?`<div class="mystats"><div class="col" style="gap:4px"><span class="mini">Ödediğin</span><b style="font-size:17px">${esc(money(myM.paid,myCur))}</b></div><div class="col" style="gap:4px"><span class="mini">Payın</span><b style="font-size:17px">${esc(money(myM.share,myCur))}</b></div></div>`:'';
  if(!st.length){meCard=`<div class="card mehero pos"><div class="row tchd">${meLbl}<span class="grow"></span>${curSel}</div><span class="mhv" style="color:var(--pos)">Amel tamam</span>${ps}</div>`}
  else if(mine){const gets=st.filter(s=>s.to===mine),owes=st.filter(s=>s.from===mine);
    const sumBy=a=>{const o={};for(const s of a)o[s.cur]=(o[s.cur]||0)+s.amt;return mix(o).join(' + ')};
    const byP=(a,key)=>{const m=new Map();for(const s of a){const k=s[key];if(!m.has(k))m.set(k,[]);m.get(k).push(s)}return [...m.entries()].map(([id,l])=>({id,txt:sumBy(l)}))};
    let big,neg,sub;
    if(myBal!==null){neg=myBal<-0.009;big=Math.abs(myBal)<0.01?'Amel tamam':(neg?'−':'+')+money(Math.abs(myBal),dc)}
    else{neg=owes.length>0;big=owes.length?'−'+sumBy(owes):gets.length?'+'+sumBy(gets):'Amel tamam'}
    sub=owes.length?byP(owes,'to').map(x=>`${ea(pFirst(x.id))} ${x.txt}`).join(', ')+' ödeyeceksin':gets.length?byP(gets,'from').map(x=>`${pFirst(x.id)} ${x.txt}`).join(', ')+' ödeyecek':'Kimseyle hesabın kalmadı.';
    const zero=big==='Amel tamam';
    meCard=`<div class="card mehero ${zero?'pos':neg?'neg':'pos'}"><div class="row tchd">${meLbl}<span class="grow"></span>${curSel}</div><span class="mhv" style="color:${zero?'var(--pos)':neg?'var(--neg)':'var(--pos)'}">${esc(big)}</span>${ps}</div>`}
  else if(curSel){meCard=`<div class="card mehero"><div class="row tchd"><span class="mhl">Para birimi</span><span class="grow"></span>${curSel}</div></div>`}
  // kim ne harcadı
  const paidTL=id=>ORDER.reduce((s,c)=>s+(C[c]?C[c].m[id].paid*(tl?1:r[c]):0),0);
  const max=Math.max(1,...P.map(p=>paidTL(p.id)));
  const totPaid=P.reduce((a,p)=>a+paidTL(p.id),0),tcur=dc||tripCurs()[0];
  const pctSuf=n=>{if(n===0)return'ı';if(n===100)return'ü';const d=n%10;if(d)return['','i','si','ü','ü','i','sı','si','i','u'][d];return{10:'u',20:'si',30:'u',40:'ı',50:'si',60:'ı',70:'i',80:'i',90:'ı'}[n]};
  const pctOf=id=>totPaid>0?Math.round(paidTL(id)/totPaid*100):0;
  const stack=`<div class="wstk"><div class="row" style="align-items:baseline"><span class="mhl grow">Toplam harcama</span><b class="wtot">${esc(money(totPaid,tcur))}</b></div></div>`;
  const bars=stack+P.map(p=>{const paid={},b={};for(const c of ORDER)if(C[c]){paid[c]=C[c].m[p.id].paid;b[c]=bal(C[c].m[p.id])}
    const bl=ORDER.filter(c=>Math.abs(b[c]||0)>0.009);const tag=bl.length?bl.map(c=>`<span class="${b[c]>0?'pos':'neg'}" style="font-weight:800;font-size:13px;white-space:nowrap">${b[c]>0?'Alacak: ':'Borç: '}${esc(money(Math.abs(b[c]),c))}</span>`).join(' '):'<span class="pos" style="font-weight:800;font-size:13px">Tamam ✓</span>';
    return `<div class="p wrow"><span class="wdot" style="background:${pColor(p.id)}"></span>${pAv(p.id,'m')}<span class="grow col" style="gap:2px;min-width:0"><b style="font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name)}</b></span><span class="col" style="gap:2px;align-items:flex-end"><span style="font-weight:800;font-size:15px;white-space:nowrap">${esc(mix(paid).join(' + ')||money(0,tcur))}</span><span style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">${tag}</span></span></div>`}).join('');
  const nm=id=>id===mine?'Sen':pFirst(id);
  const stIcons=x=>{const to=pById(x.to),fr=pById(x.from);let h='';const ac=null;
    if(ac)h+=`<button type="button" class="ib2" data-act="copyiban" data-id="${esc(to.id)}" data-cur="${esc(x.cur)}" aria-label="${esc(to.name)} IBAN'ını kopyala" title="IBAN kopyala">${I.copy}</button>`;
    if(fr&&fr.phone&&!(S.me&&fr.uid===S.me.id)&&!claimOf(x))h+=`<a class="ib2" target="_blank" rel="noopener" href="${esc(waLink(fr.phone,remindText(x)))}" aria-label="${esc(fr.name)} kişisine hatırlat" title="Hatırlat">${I.wa}</a>`;return h};
  const claimOf=x=>S.expenses.find(e=>e.type==='pay'&&e.pend&&e.payer===x.from&&(e.parts||[])[0]===x.to&&eCur(e)===(x.cur||'TRY'));
  const stInfo=x=>{const c=claimOf(x),role=x.from===mine?'pay':x.to===mine?'get':'oth';
    if(role==='pay')return c?{role,c,st:`${dan(pFirst(x.to))} onay bekleniyor`,hot:false}:{role,st:'Ödemen bekleniyor',hot:true,btn:['paid','Ödediğimi bildir']};
    if(role==='get')return c?{role,c,st:`${pFirst(x.from)} ödediğini bildirdi`,hot:true,btn:['payok','Onayla']}:{role,st:'Ödeme bekleniyor',hot:false};
    return {role,c,st:c?'Onay bekleniyor':'Ödeme bekleniyor',hot:false}};
  const stHead=(x)=>`<span class="avp">${pAv(x.from,'s')}${pAv(x.to,'s')}</span><span class="grow col" style="gap:2px;min-width:0"><span class="stn">${esc(nm(x.from))} <span class="mut">→</span> ${esc(nm(x.to))}</span><b class="sta">${esc(money(x.amt,x.cur))}</b></span>`;
  const stMine=(x,i)=>{const f=stInfo(x);return `<div class="stm col"><div class="row" style="gap:12px">${stHead(x)}<span class="row" style="gap:4px;flex:none">${stIcons(x)}</span></div>
    <div class="row" style="gap:8px"><span class="spill ${f.hot?'act':''}">${stIco(f.st)}${esc(f.st)}</span><span class="grow"></span>${S.canWrite&&f.role==='pay'&&f.c?`<button type="button" class="lnk mut" style="font-size:14px;white-space:nowrap" data-act="claimundo" data-id="${esc(f.c.id)}">Geri al</button>`:''}</div>
    ${f.role==='pay'&&!f.c?ibRow(x):''}
    ${S.canWrite&&f.btn?`<button type="button" class="btn sm w paybtn2" data-act="${f.btn[0]}" data-i="${i}"${f.c?` data-id="${esc(f.c.id)}"`:''}>${f.btn[1]}</button>`:''}</div>`};
  const ibRow=x=>{const to=pById(x.to);const a=to&&acctFor(to,x.cur);if(!a)return'';const v=normIban(a.v);const mask=v.slice(0,4)+' •••• '+v.slice(-4);
    return `<button type="button" class="ibrow" data-act="copyiban" data-id="${esc(to.id)}" data-cur="${esc(x.cur)}" aria-label="${esc(pFirst(to.id))} IBAN'ını kopyala"><span class="col grow" style="gap:2px;min-width:0;text-align:left"><b>IBAN${a.name?` <span class="mut" style="font-weight:700">· ${esc(a.name)}</span>`:''}</b></span><span class="ibc">${I.copy}</span></button>`};
  const stOther=(x,i)=>{const f=stInfo(x);return `<div class="st2 oth">${stHead(x)}<span class="sts">${stIco(f.st)}${esc(f.st)}</span></div>`};
  const stRow=(x,i)=>x.from===mine||x.to===mine?stMine(x,i):stOther(x,i);
  const myRows=st.map((s,i)=>[s,i]).filter(([s])=>mine&&(s.from===mine||s.to===mine));
  const othRows=st.map((s,i)=>[s,i]).filter(([s])=>!(mine&&(s.from===mine||s.to===mine)));
  const myHot=myRows.filter(([s])=>stInfo(s).hot).length;
  const stHtml=st.length?`<div class="card stc" style="gap:0">${myRows.map(([x,i])=>stMine(x,i)).join('')}${othRows.length?`${myRows.length?'<span class="stsub">Ekipteki diğerleri</span>':''}${othRows.map(([x,i])=>stOther(x,i)).join('')}`:''}
    <div class="row stf"><a class="lnk" target="_blank" rel="noopener" href="${esc(waLink('',summaryText(st)))}">${I.wa}Hesaplaşmayı paylaş</a></div></div>`:'';
  // harcamalar
  const exps=S.expenses.filter(e=>e.type!=='pay').sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(+b.createdAt||0)-(+a.createdAt||0));
  const paidBy=e=>{const ks=Object.keys(paysOf(e));const names=ks.map(k=>nm(k)).join(' + ');return names+(ks.includes(mine)?(ks.length>1?' ödediniz':' ödedin'):' ödedi')};
  const elA=exps.map(e=>{const c0=eCur(e),a=+e.amount||0;const approx=dc&&c0!==dc?`<span>≈ ${esc(money(a*r[c0]/r[dc],dc))}</span>`:'';
    if(e.type==='pay')return `<button class="exp" data-act="undopay" data-id="${esc(e.id)}"><span class="cat" style="color:var(--pos)">ÖD</span><span class="grow col" style="min-width:0;gap:2px"><b class="ell" style="font-size:15px">${esc(nm(e.payer))} → ${esc(nm((e.parts||[])[0]))}</b><span class="mini ell">Ödeme · ${esc(fmtDate(e.date))}</span></span><b class="pos" style="flex:none">${esc(money(a,c0))}</b></button>`;
    const c=CATS.find(c=>c[0]===e.cat)||CATS[5];
    return `<button class="exp" data-act="edit" data-id="${esc(e.id)}"><span class="cat">${c[2]}</span><span class="grow col" style="min-width:0;gap:2px"><b class="ell" style="font-size:15px">${esc(e.title||c[1])}</b><span class="mini ell">${esc(paidBy(e))}${e.cat&&e.cat!=='diger'&&CATS.some(x=>x[0]===e.cat)?' · '+esc(c[1]):''} · ${esc(fmtDate(e.date))}</span></span><b style="flex:none">${esc(money(a,c0))}</b></button>`});const el=elA.join('');
  const chip=(k,l)=>`<button type="button" class="chip" data-act="msec" data-id="${k}" aria-haspopup="dialog">${l}</button>`;
  const tlChip='';
  const tabs=`<div class="chips hs msecs" role="group" aria-label="Defter bölümleri">${chip('st','Hesaplaşma'+(st.length?' · '+st.length:''))}${chip('who','Kim ne harcadı')}${chip('tot','Toplam harcama')}${tlChip}</div>`;
  const fxs=usedC.filter(k=>k!=='TRY');const tt=trip();
  const rateNote=fxs.length&&usedC.includes('TRY')?`<p class="ratenote">${fxs.map(k=>`1 ${esc(curSym(k))} = ${esc(String(+r[k].toFixed(2)).replace('.',','))} ₺`).join(' · ')}<br>${tt&&tt.ratesAt&&tt.ratesSrc!=='elle'?'Piyasa kuru · '+esc(fmtTs(tt.ratesAt)):'Piyasa kuru'}</p>`:'';
  S.curBreak.note=rateNote;if(S.meBreak)S.meBreak.note=rateNote;
  S.msecHtml={exp:['Harcamalar',`<div class="card elist" style="gap:0">${el}</div>`],
    st:['Kalan hesaplaşmalar',(stHtml?stHtml+rateNote:'')||`<div class="card tamam">${svgBox('m3',120)}<b style="font-size:20px">Amel tamam</b><span class="small">Kimsenin kimseye borcu yok.</span></div>`],
    who:['Kim ne harcadı',`<div class="card bars" style="gap:12px">${bars}</div>`],
    tot:['Toplam harcama',`${tlLock?seg:''}<div class="card">${totalBox}</div>`]};
  const bodyS=myRows.length?`<div class="col" style="gap:8px"><div class="hd"><h2 style="font-size:16px">Hesaplaşman</h2></div><div class="card" style="gap:0">${myRows.map(([s,i])=>stRow(s,i)).join('')}</div></div>`:'';
  const mt=S.mtab==='me'?'me':'gen';
  const seg2=`<div class="seg mtabs" role="tablist" aria-label="Defter"><button role="tab" aria-pressed="${mt==='gen'}" aria-selected="${mt==='gen'}" data-act="mtab" data-id="gen">Defter</button><button role="tab" aria-pressed="${mt==='me'}" aria-selected="${mt==='me'}" data-act="mtab" data-id="me">Durumum</button></div>`;
  const sec=(t,more,body)=>`<div class="col" style="gap:8px"><div class="hd"><h2 style="font-size:16px">${t}</h2>${more||''}</div>${body}</div>`;
  const c1=dc||curs[0]||tripCurs()[0]||'TRY';
  const infoT=byC.length>1?`<button type="button" class="ib" data-act="curinfo" aria-label="Para birimine göre harcama" aria-haspopup="dialog"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg></button>`:'';
  const totCard=`<div class="card totc"><div class="row tchd"><span class="mhl row" style="gap:4px">Toplam harcama${infoT}</span><span class="grow"></span>${curSel}</div><div class="row" style="align-items:center;gap:12px"><div class="col grow total" style="gap:4px;min-width:0"><span class="big">${esc(money(C[c1]?C[c1].total:0,c1))}</span><span class="small">${nExp} harcama</span></div>${S.canWrite?`<button type="button" class="addplus" data-act="add" aria-label="Harcama ekle">${I.plus}</button>`:''}</div></div>`;
  const acc=(k,t,meta,body)=>{const o=!!(S.acc&&S.acc[k]);return `<div class="card acc ${o?'open':''}" style="gap:0"><button type="button" class="acch" data-act="acc" data-id="${k}" aria-expanded="${o}" aria-controls="acc-${k}"><b style="font-size:16px">${t}</b><span class="grow"></span>${meta?`<span class="mini">${meta}</span>`:''}<span class="accv" aria-hidden="true">${I.chev}</span></button>${o?`<div class="accb" id="acc-${k}">${body}</div>`:''}</div>`};
  const recent=acc('exp','Son harcamalar',`${exps.length} kayıt`,`${elA.slice(0,5).join('')}${exps.length>5?`<button type="button" class="lnk" style="align-self:center;margin-top:4px" data-act="msec" data-id="exp">Tümü · ${exps.length}</button>`:''}`);
  const stIn=stHtml?stHtml.replace(/^<div class="card" style="gap:0">/,'<div class="col" style="gap:0">'):`<div class="col tamam" style="align-items:center;gap:8px;padding:8px 0">${svgBox('m3',80)}<b style="font-size:16px">Amel tamam</b></div>`;
  const QI={st:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h11l-3-3"/><path d="M17 17H6l3 3"/></svg>',who:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 20V10"/><path d="M12 20V4"/><path d="M19 20v-7"/></svg>',exp:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>'};
  const qa=(k,l,n,ic)=>`<button type="button" class="qa" data-act="msec" data-id="${k}" aria-haspopup="dialog"><span class="qai">${QI[ic||k]}${n?`<span class="qan">${n}</span>`:''}</span><span>${l}</span></button>`;
  {const done=S.expenses.filter(e=>e.type==='pay'&&!e.pend).sort((a,b)=>(+b.okAt||+b.createdAt||0)-(+a.okAt||+a.createdAt||0));
    const drow=e=>{const x={from:e.payer,to:(e.parts||[])[0],amt:+e.amount||0,cur:eCur(e)};return `<div class="stm col"><div class="row" style="gap:12px">${stHead(x)}</div><div class="row" style="gap:8px"><span class="spill ok">${ST_ICO.ok}Tamamlandı · ${esc(fmtDate(e.date))}</span><span class="grow"></span>${S.canWrite?`<button type="button" class="lnk mut" style="font-size:14px;white-space:nowrap" data-act="undopay" data-id="${esc(e.id)}">Geri al</button>`:''}</div></div>`};
    S.msecHtml.hist=['Hesaplaşmalar',`<div class="col" style="gap:8px"><h2 class="lbl" style="margin:0">Aktif${st.length?' · '+st.length:''}</h2>${stHtml||`<div class="card row" style="gap:12px">${svgBox('m3',48)}<b style="font-size:16px">Amel tamam</b></div>`}</div><div class="col" style="gap:8px;margin-top:16px"><h2 class="lbl" style="margin:0">Tamamlanan${done.length?' · '+done.length:''}</h2>${done.length?`<div class="card stc" style="gap:0">${done.map(drow).join('')}</div>`:`<span class="mini">Henüz tamamlanan hesaplaşma yok.</span>`}</div>`]}
  const genPane=`${totCard}${tlLock?seg:''}<div class="qas">${qa('who','Kim ne harcadı','')}${qa('exp','Harcamalar','')}${qa('hist','Hesaplaşmalar','','st')}</div><div class="col" style="gap:8px"><div class="hd"><h2 style="font-size:16px">Kalan hesaplaşmalar</h2><span class="mini">${st.length?st.length+' ödeme':''}</span></div>${stHtml||`<div class="card row" style="gap:12px">${svgBox('m3',48)}<b style="font-size:16px">Amel tamam</b></div>`}</div>`;
  const myIdx=exps.map((e,i)=>[e,i]).filter(([e])=>mine&&(paysOf(e)[mine]||sharesOf(e)[mine]));
  S.msecHtml.myst=['Hesaplaşmam',myRows.length?`<div class="card stc" style="gap:0">${myRows.map(([x,i])=>stMine(x,i)).join('')}</div>${rateNote}`:`<div class="card tamam">${svgBox('m3',96)}<b style="font-size:18px">Kimseyle hesabın kalmadı</b></div>`];
  S.msecHtml.myexp=['Harcamalarım',myIdx.length?`<div class="card elist" style="gap:0">${myIdx.map(([e,i])=>elA[i]).join('')}</div>`:`<div class="card empty">${svgBox('m1',96)}<b style="font-size:18px">Henüz harcaman yok</b></div>`];
  const mePane=`${meCard}${vPushNote()}<div class="qas q2">${qa('myst','Hesaplaşmam',myHot||'','st')}${qa('myexp','Harcamalarım','','exp')}</div>`;
  const pane=mt==='me'?mePane:genPane;
  return `${head}${seg2}${pane}
`}

function render(){fixVGap();setTimeout(histSync,0);
  const a=document.activeElement;if(a&&a.matches&&a.matches('#app .pname')){S.dirty=true;return}
  S.dirty=false;const keep=a&&a.id&&a.matches('#app input,#app select')?{id:a.id,v:a.value,s:a.selectionStart}:null;
  let h=S.locked&&S.me&&AUTH.u?vLock():S.view==='verify'?vVerify():S.view==='actdone'?vActDone():S.view==='newpw'?vNewPw():S.view==='account'?vAccount():S.view==='profile'?vProfile():S.view==='pend'?vPend():S.view==='new'?vNewTrip():S.view==='created'&&trip()?vCreated():S.view==='people'&&trip()?vPeople():S.view==='main'&&trip()?vMain():S.view==='activity'&&S.me?vActivity():vTrips();
  if(S.view!=='main')S.msheet=null;const tabs=showTabs();if(tabs)h+=tabBar();if(tabs&&!S.feed&&S.db&&S.trips.length)setTimeout(()=>loadFeed(),400);document.body.classList.toggle('hastab',tabs);
  if(!S.canWrite)h='<div class="note">Sadece görüntüleme yetkin var.</div>'+h;
  if(S.err)h=`<div class="note" style="border-color:var(--neg);color:var(--neg)">${esc(S.err)}</div>`+h;
  const app=$('#app'),y=window.scrollY;app.style.minHeight=app.offsetHeight+'px';app.innerHTML=h;if(y&&window.scrollY!==y)window.scrollTo(0,y);setTimeout(()=>{app.style.minHeight=''},80);
  if(keep){const n=document.getElementById(keep.id);if(n){n.value=keep.v;try{n.focus({preventScroll:true});if(keep.s!=null&&n.setSelectionRange)n.setSelectionRange(keep.s,keep.s)}catch(e){}}}
  {const c=document.querySelector('#app .msecs');if(c){c.scrollLeft=S.msecX||0;c.onscroll=()=>{S.msecX=c.scrollLeft}}}
  if(S.msheet&&!S.form&&!S.confirm&&document.querySelector('#msh'))renderSheet()}

/* ---------- alt gezinme çubuğu ---------- */
const TAB_IC={pend:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v4l3 2"/>',trips:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',activity:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'};
function showTabs(){return !!S.me&&!(S.locked&&AUTH.u)&&!S.pending&&['trips','pend','profile'].includes(S.view)}
function curTab(){return S.view==='pend'?'pend':S.view==='profile'?'profile':'trips'}
function tabBar(){const c=curTab(),pc=pendHot();return `<nav class="tabbar" aria-label="Ana gezinme">${[['trips','Defterler'],['pend','Bekleyenler'],['profile','Profil']].map(([k,l])=>`<button type="button" class="tab ${c===k?'on':''}" data-act="tab" data-id="${k}" ${c===k?'aria-current="page"':''}><span class="tic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TAB_IC[k]}</svg>${k==='pend'&&pc?`<i class="tbadge" aria-label="${pc} bekleyen işlem">${pc}</i>`:''}</span><span>${l}</span></button>`).join('')}</nav>`}
/* ---------- hareketler ---------- */
S.feed=null;
function feedUnread(){const F=S.feed;if(!F||!F.items)return false;const seen=+ls.get('tk_seen')||0;return F.items.some(x=>x.at>seen&&!x.mine)}
async function loadFeed(force){if(!S.db||!S.trips.length){S.feed={items:[],ready:true};return}if(S.feed&&S.feed.busy)return;if(S.feed&&S.feed.ready&&!force&&Date.now()-S.feed.at<60000)return;
  S.feed={...(S.feed||{}),busy:true};const items=[],pend=[];
  for(const t of S.trips){try{const[ps,ex]=await Promise.all([S.db.collection(`trips/${t.id}/people`).get(),S.db.collection(`trips/${t.id}/expenses`).get()]);
    const nm={};const me=new Set();ps.docs.forEach(d=>{const v=d.data()||{};nm[d.id]=v.name||'?';if(S.me&&v.uid&&v.uid===S.me.id)me.add(d.id)});
    try{pend.push(...tripPend(t,ps.docs.map(d=>({id:d.id,...(d.data()||{})})),ex.docs.map(d=>({id:d.id,...(d.data()||{})}))))}catch(x){}
    ex.docs.forEach(d=>{const e=d.data()||{};const at=+e.editedAt||+e.createdAt||0;if(!at)return;const actor=e.editedBy||e.by||e.payer;items.push({tid:t.id,tname:t.name,eid:d.id,at,actor,mine:me.has(actor),aname:nm[actor]||'?',nm,e,edited:!!e.editedAt})})}catch(x){}}
  items.sort((a,b)=>b.at-a.at);S.feed={items:items.slice(0,60),pend,ready:true,busy:false,at:Date.now()};if(S.view==='activity'){ls.set('tk_seen',String(Date.now()))}render()}
function feedText(x){const e=x.e,who=x.mine?'Sen':first(x.aname),N=k=>x.mine&&k===x.actor?'sana':first(x.nm[k]||'?');
  if(e.type==='pay'){const to=(e.parts||[])[0];return{t:`${first(x.nm[e.payer]||'?')} → ${first(x.nm[to]||'?')}`,s:'Ödeme',v:money(+e.amount||0,e.cur||'TRY')}}
  return{t:`${who} ${x.edited?(x.mine?'düzenledin':'düzenledi'):(x.mine?'ekledin':'ekledi')}: ${e.title||((CATS.find(c=>c[0]===e.cat)||[])[1])||'Harcama'}`,s:'',v:money(+e.amount||0,e.cur||'TRY')}}
function vActivity(){const F=S.feed;const head=`<div class="top"><button type="button" class="rb" data-act="tab" data-id="trips" aria-label="Geri">${I.back}</button><div class="ttl"><b style="font-size:22px">Bildirimler</b></div></div>`;
  if(!F||!F.ready)return head+`<div class="card empty"><span class="mut">Yükleniyor…</span></div>`;
  if(!F.items.length)return head+`<div class="col empty" style="align-items:center;text-align:center;gap:12px;padding:48px 16px">${svgBox('m3',112)}<b style="font-size:18px">Henüz hareket yok</b><span class="small">Defterlerine harcama yazıldıkça burada görünür.</span></div>`;
  const day=ts=>{const d=new Date(ts).toISOString().slice(0,10);return d===today()?'Bugün':d===new Date(Date.now()-864e5).toISOString().slice(0,10)?'Dün':new Date(ts).toLocaleDateString('tr-TR',{day:'numeric',month:'long'})};
  let out='',cur='';for(const x of F.items){const g=day(x.at);if(g!==cur){if(cur)out+='</div>';out+=`<h2 class="lbl" style="margin:8px 0 0">${esc(g)}</h2><div class="card tcard flist" style="padding:0;gap:0">`;cur=g}
    const ft=feedText(x);const tm=new Date(x.at).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
    out+=`<button class="trip frow" data-act="feedopen" data-id="${esc(x.tid)}"><span class="av s" style="background:${COLORS[(x.aname||'').length%COLORS.length]}">${inits(x.aname)}</span><span class="grow col" style="gap:2px;min-width:0"><b style="font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ft.t)}</b><span class="mini">${esc(x.tname||'')} · ${tm}</span></span><b class="fv">${esc(ft.v)}</b></button>`}
  return head+`<div class="col" style="gap:8px">${out}</div></div>`}

/* ---------- bekleyen işlemler (bütün defterler) ---------- */
function tripPend(t,people,expenses){const sv={p:S.people,e:S.expenses,t:S.tripId};S.people=people;S.expenses=expenses;S.tripId=t.id;
  try{const me=S.me&&people.find(p=>p.uid===S.me.id);if(!me)return[];const tlLock=expenses.some(e=>e.type==='pay'&&e.mode==='tl');const usedC=[...new Set([...tripCurs(),...expenses.map(eCur)])];
    const dc=tlLock?'TRY':usedC.length>1?(usedC.includes(S.dcur)?S.dcur:usedC.includes('TRY')?'TRY':usedC[0]):null;const C=stats(dc);
    const st=ORDER.filter(c=>C[c]).flatMap(c=>settle(C[c].m,c));const nm=id=>{const p=people.find(x=>x.id===id);return p?p.name:'?'};
    return st.filter(x=>x.from===me.id||x.to===me.id).map(x=>{const c=expenses.find(e=>e.type==='pay'&&e.pend&&e.payer===x.from&&(e.parts||[])[0]===x.to&&eCur(e)===(x.cur||'TRY'));
      const pay=x.from===me.id;const other=first(nm(pay?x.to:x.from));
      const hot=pay?!c:!!c;const st=pay?(c?`${dan(other)} onay bekleniyor`:'Ödemen bekleniyor'):(c?`${other} ödediğini bildirdi`:'Ödeme bekleniyor');
      const payee=people.find(p=>p.id===x.to),payer=people.find(p=>p.id===x.from);const a=payee&&acctFor(payee,x.cur);
      return {tid:t.id,tname:t.name,amt:x.amt,cur:x.cur||'TRY',pay,other,hot,st,fromN:pay?'Sen':other,toN:pay?other:'Sen',from:x.from,to:x.to,cid:c?c.id:null,tl:dc==='TRY',meId:me.id,acct:a?{v:normIban(a.v),name:a.name||''}:null,phone:!pay&&payer&&payer.phone||''}})}
  finally{S.people=sv.p;S.expenses=sv.e;S.tripId=sv.t}}
const pendHot=()=>((S.feed&&S.feed.pend)||[]).filter(x=>x.hot).length;
function vPend(){const F=S.feed;const head=`<div class="top"><div class="ttl" style="padding-left:0"><b style="font-size:22px">Bekleyen işlemler</b></div></div>`;
  if(!F||!F.ready)return head+`<div class="card empty"><span class="mut">Yükleniyor…</span></div>`;
  const L=F.pend||[];if(!L.length)return head+`<div class="col empty" style="align-items:center;text-align:center;gap:12px;padding:48px 16px">${svgBox('m3',112)}<b style="font-size:18px">Amel tamam</b><span class="small">Bekleyen ödeme ya da onay yok.</span></div>`;
  S.pendL=L;const row=x=>{const i=L.indexOf(x);let act='';
    if(x.pay&&!x.cid){if(x.acct)act+=`<button type="button" class="ibrow" data-act="pcopy" data-i="${i}" aria-label="${esc(x.other)} IBAN'ını kopyala"><span class="col grow" style="gap:2px;min-width:0;text-align:left"><b>IBAN${x.acct.name?` <span class="mut" style="font-weight:700">· ${esc(x.acct.name)}</span>`:''}</b></span><span class="ibc">${I.copy}</span></button>`;act+=`<button type="button" class="btn sm w" data-act="pnotify" data-i="${i}">Ödediğimi bildir</button>`}
    else if(!x.pay&&x.cid)act+=`<button type="button" class="btn sm w" data-act="pok" data-i="${i}">Onayla</button>`;
    const side=x.pay&&x.cid?`<button type="button" class="lnk mut" style="font-size:14px;white-space:nowrap" data-act="pundo" data-i="${i}">Geri al</button>`:!x.pay&&!x.cid&&x.phone?`<a class="ib2" target="_blank" rel="noopener" href="${esc(waLink(x.phone,`Selam ${x.other}, ${x.tname} defterine göre bana ${money(x.amt,x.cur)} kaldı. Müsait olunca gönderirsin 🙏\nDefter: ${appUrl()}`))}" aria-label="${esc(x.other)} kişisine WhatsApp'tan hatırlat" title="Hatırlat">${I.wa}</a>`:'';
    return `<div class="stm col" style="padding:16px"><button type="button" class="pnhead" data-act="feedopen" data-id="${esc(x.tid)}" aria-label="${esc(x.tname)} defterini aç"><span class="grow col" style="gap:4px;min-width:0;text-align:left"><span class="mini" style="font-weight:700">${esc(x.tname||'')}</span><b style="font-size:15px">${esc(x.fromN)} <span class="mut">→</span> ${esc(x.toN)} · ${esc(money(x.amt,x.cur))}</b></span>${I.chev}</button><div class="row" style="gap:8px"><span class="spill ${x.hot?'act':''}">${stIco(x.st)}${esc(x.st)}</span><span class="grow"></span>${side}</div>${act}</div>`};
  const hot=L.filter(x=>x.hot),wait=L.filter(x=>!x.hot);
  return head+`<div class="col" style="gap:24px">${hot.length?`<div class="col" style="gap:8px"><h2 class="lbl" style="margin:0">Senden bekleniyor · ${hot.length}</h2><div class="card tcard pcard" style="padding:0;gap:0">${hot.map(row).join('')}</div></div>`:''}${wait.length?`<div class="col" style="gap:8px"><h2 class="lbl" style="margin:0">Başkalarından bekleniyor · ${wait.length}</h2><div class="card tcard pcard" style="padding:0;gap:0">${wait.map(row).join('')}</div></div>`:''}</div>`}
/* ---------- alt panel ---------- */
const myPid=()=>{const p=S.me&&S.people.find(x=>x.uid===S.me.id);return p?p.id:null};
const formKey=f=>JSON.stringify([!!f.rcptDirty,f.cur,parseAmt(f.amount),f.title.trim(),f.cat,f.payer,[...f.parts].sort(),f.date,f.split,f.lock,f.plock,f.shw,f.w,f.adj,f.items,f.extra,f.multi,f.multi?f.pays:0]);
function openForm(e){const P=S.people;const lastPayer=ls.get('tk_payer');
  const str=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,String(v).replace('.',',')]));
  S.form=e?{id:e.id,cur:eCur(e),amount:String(e.amount).replace('.',','),step:'sum',title:e.title||'',cat:e.cat||'yemek',payer:e.payer,parts:[...(e.parts||[])],date:e.date||today(),
      catManual:true,split:(e.split==='adj'||e.split==='amt')?'eq':(e.split||'eq'),lock:(e.split==='adj'||e.split==='amt')?str(Object.fromEntries(Object.entries(sharesOf(e)).map(([k,v])=>[k,Math.round(v*100)/100]))):{},w:str(e.w),...(e.split==='rat'?(()=>{const W=e.w||{},t=Object.values(W).reduce((x,v)=>x+(+v||0),0);const isShr=e.unit==='shr'||(e.unit!=='pct'&&Math.abs(t-100)>0.05);return isShr?{split:'shr',shw:str(W),parts:Object.keys(W)}:{plock:str(W),parts:Object.keys(W)}})():{}),adj:str(e.adj),items:(e.items||[]).map(i=>({q:String(i.q||1),t:i.t||'',amt:String(i.amt||'').replace('.',','),ps:[...(i.ps||[])]})),extra:e.extra?String(e.extra).replace('.',','):'',multi:!!(e.pays&&Object.keys(e.pays).length>1),pays:str(e.pays)}
    :{id:null,step:'info',cur:tripCurs().includes(ls.get('tk_cur'))?ls.get('tk_cur'):tripCurs()[0],amount:'',title:'',cat:null,payer:(myPid()||(P.some(p=>p.id===lastPayer)?lastPayer:P[0]?.id)),parts:P.map(p=>p.id),date:today(),
      split:'eq',lock:{},plock:{},shw:{},w:{},adj:{},items:[],extra:'',multi:false,pays:{}};
  S.form.rcpts=[];if(e&&e.rcpt){const f0=S.form;f0.rcptLoading=true;loadRcpts(e).then(a=>{f0.rcptLoading=false;f0.rcpts=a;if(S.form===f0)renderSheet()})}
  S.formOrig=e?formKey(S.form):null;for(const k of['famt','fcat','payer','parts','rcpt'])delete S.fe[k];for(const k in HS_POS)delete HS_POS[k];renderSheet(true);stepFocus()}
// harcama adım adım: tutar → açıklama+kategori → kim ödedi → bölüşme → özet
const EXP_STEPS=['info','split'];
const SPLIT_TTL={eq:'Kim ne kadar?',amt:'Kim ne kadar?',rat:'Kim yüzde kaç?',shr:'Kim kaç pay?',adj:'Eşit + düzeltme',items:'Kalem kalem'};
const stepTtl=(st,f)=>st==='info'?'Harcama ekle':st==='amt'?'Ne kadar?':'Nasıl bölünsün?';
function stepCheck(f,st){
  if(st==='info'){const v=String(f.amount||'').trim();if(!parseAmt(v))return['famt',v?'Geçerli bir tutar yaz, örn. 125,50':'Tutarı yazmayı unuttun.']}
  if(st==='split'){if(!pSel(f).length)return['payer','Kim ödedi? En az birini seç.'];const m=splitCheck(f);if(m)return['parts',m];if(f.multi){const q=payCheck(f);if(q)return['payer',q]}}
  return null}
function stepFocus(){const f=S.form;if(!f||!S.canWrite)return;setTimeout(()=>{if(f.step!=='info')return;if(!f.title&&!f.amount)$('#ftitle')?.focus();else if(!f.amount)$('#famt')?.focus()},80)}
function stepNext(){const f=S.form;if(!f)return;f.amount=$('#famt')?.value??f.amount;f.title=$('#ftitle')?.value??f.title;const st=f.step;
  const e=stepCheck(f,st);if(e){setFE(e[0],e[1]);if(st==='split')updSplit();if(e[0]==='famt')$('#famt')?.focus();else $('#'+e[0])?.scrollIntoView({block:'center',behavior:'smooth'});return}
  const i=EXP_STEPS.indexOf(st);if(false){const ks=Object.keys(f.pays),a=parseAmt(f.amount);if(a&&ks.length&&!ks.some(k=>parseAmt(f.pays[k]))){const each=Math.floor(a/ks.length*100)/100;ks.forEach((k,n)=>f.pays[k]=String(n===0?Math.round((a-each*(ks.length-1))*100)/100:each).replace('.',','))}}f.step=f.ret||i===EXP_STEPS.length-1?'sum':EXP_STEPS[i+1];f.ret=false;if(f.step==='sum'){const bad=EXP_STEPS.find(k=>stepCheck(f,k));if(bad){f.step=bad;f.ret=true}}S.subAnim=true;renderSheet();scrollSheetTop();stepFocus()}
function stepBack(){const f=S.form;if(!f)return;if(f.ret)return stepNext();
  const i=f.step==='sum'?EXP_STEPS.length:EXP_STEPS.indexOf(f.step);if(f.step==='sum'&&f.id||i<=0){S.form=null;renderSheet();return}
  f.amount=$('#famt')?.value??f.amount;f.title=$('#ftitle')?.value??f.title;f.step=EXP_STEPS[i-1];S.subAnim=true;renderSheet();scrollSheetTop()}
const HS_POS={};function hsKeep(){for(const r of document.querySelectorAll('#sheet .chips.hs')){const k=r.id||r.getAttribute('aria-label');if(HS_POS[k]!=null)r.scrollLeft=HS_POS[k];else{const on=r.querySelector('.chip.on');if(on)r.scrollLeft=Math.max(0,on.offsetLeft-20)}r.onscroll=()=>{HS_POS[k]=r.scrollLeft}}}
document.addEventListener('click',ev=>{const t=ev.target;if(t&&t.id==='fdate'){try{t.showPicker?.()}catch(e){}}});
const amtFit=()=>{const a=$('#famt');if(!a||!a.closest('.wamt'))return;const lb=a.closest('.amt'),sp=lb.querySelector('span');
  a.style.fontSize='';a.style.width='';const base=parseFloat(getComputedStyle(a).fontSize)||56;
  const lcs=getComputedStyle(lb);const avail=lb.clientWidth-parseFloat(lcs.paddingLeft)-parseFloat(lcs.paddingRight)-(sp?sp.offsetWidth+4:0)-4;
  const meas=fs=>{a.style.fontSize=fs+'px';a.style.width='1px';return a.scrollWidth};let fs=base,w=meas(fs);
  for(let k=0;k<3&&w>avail&&fs>28;k++){fs=Math.max(28,Math.floor(fs*avail/w));w=meas(fs)}
  a.style.fontSize=fs<base?fs+'px':'';a.style.width=Math.ceil(Math.min(w,avail)+2)+'px';a.scrollLeft=0};
window.addEventListener('resize',()=>amtFit());
document.addEventListener('input',e=>{if(e.target&&e.target.id==='famt')amtFit()});
document.addEventListener('change',async e=>{const t=e.target;if(t&&(t.id==='rccam'||t.id==='rcgal')&&t.files&&t.files.length){const fs=[...t.files];t.value='';for(const x of fs)await runReceipt(x)}});
// fiş okuma: fotoğraf → {merchant, total, date, cat}. Gerçek okuyucu: window.RCPT_URL (worker) tanımlanınca POST edilir.
// Okuyucu yokken (no-ocr) fotoğraf sessizce eklenir, hata gösterilmez; alanlar elle doldurulur.
async function readReceipt(file){
  if(window.__PROTO){await new Promise(r=>setTimeout(r,1300));const M=[{merchant:'Migros',total:842.5,cat:'market',d:1,lines:[['Süt 1L','42,50'],['Peynir','310,00'],['Ekmek x2','30,00'],['Meyve','460,00']]},{merchant:'Kasap Döner',total:360,cat:'yemek',d:0,lines:[['Döner porsiyon x2','300,00'],['Ayran x2','60,00']]},{merchant:'Shell Batum',total:1250,cat:'ulasim',d:2,lines:[['Benzin 95','1.250,00']]}];const m=M[(readReceipt.i=(readReceipt.i||0)+1)%M.length];const date=new Date(Date.now()-m.d*864e5).toISOString().slice(0,10);return{merchant:m.merchant,total:m.total,cat:m.cat,date,items:m.lines.map(([t,a])=>({t,amt:parseAmt(a)})),img:fakeRcpt({...m,date})}}
  if(!window.RCPT_URL)throw new Error('no-ocr');
  const fd=new FormData();fd.append('img',file);const r=await fetch(window.RCPT_URL,{method:'POST',body:fd});if(!r.ok)throw new Error('ocr');return r.json()}
async function runReceipt(file){const f=S.form;if(!f)return;f.title=$('#ftitle')?.value??f.title;f.amount=$('#famt')?.value??f.amount;f.scanning=true;f.sub=null;delete S.fe.famt;delete S.fe.rcpt;renderSheet();
  let img=null;if(file){try{img=await shrinkImg(file)}catch(e){}}
  let tot=0,its=[];try{const r=await readReceipt(file);if(S.form!==f)return;img=img||r.img||null;tot=r.total>0?r.total:0;its=Array.isArray(r.items)?r.items.filter(i=>i&&i.t&&+i.amt>0).map(i=>({t:String(i.t).slice(0,40),amt:+i.amt})):[];
    if(r.total>0){const cur=f.rcSum&&parseAmt(f.amount)===f.rcSum?f.rcSum:0;f.rcSum=Math.round((cur+r.total)*100)/100;f.amount=String(f.rcSum).replace('.',',')}
    if(r.merchant&&!String(f.title||'').trim())f.title=String(r.merchant).slice(0,TITLE_MAX);
    const c=CATS.some(x=>x[0]===r.cat)?r.cat:guessCat(f.title||'');if(c&&!f.catManual){f.cat=c;f.catAuto=true;delete S.fe.fcat}
    if(r.date&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&r.date<=today())f.date=r.date;
    f.scanned=Date.now()}
  catch(e){if(S.form===f&&!(e&&e.message==='no-ocr'&&img))S.fe.rcpt=img?'Fiş eklendi ama okunamadı. Bilgileri elle yaz ya da fişi düz ve iyi ışıkta yeniden çek.':'Fiş okunamadı. Fişi düz ve iyi ışıkta yeniden çek.'}
  if(img){f.rcpts=[...(f.rcpts||[]),img];f.rcTot=[...(f.rcTot||[]),tot];f.rcIt=[...(f.rcIt||[]),its];f.rcptDirty=true}
  f.scanning=false;if(S.form===f){renderSheet();const n=document.querySelectorAll('#fexp .flash');n.forEach(x=>x.addEventListener('animationend',()=>x.classList.remove('flash'),{once:true}))}}
// tutar: uygulamanın kendi tuş takımı (telefon klavyesi açılmaz)
function kpPress(k){const f=S.form,a=$('#famt');if(!f||!a)return;let v=String(f.amount||'');
  if(k==='del')v=v.slice(0,-1);else if(k==='clr')v='';
  else if(k===','){if(v.includes(','))return;v=(v||'0')+','}
  else{const[ip,dp]=v.split(',');if(dp!==undefined&&dp.length>=2)return;if(dp===undefined&&ip.replace(/\D/g,'').length>=9)return;v=v==='0'?k:v+k}
  f.amount=v;a.value=v;if(fe('famt')&&parseAmt(v))clearFE('famt');amtFit();const sb=document.querySelector('.scanamt');if(sb)sb.hidden=!!v;try{navigator.vibrate?.(8)}catch(e){}}
document.addEventListener('keydown',ev=>{const f=S.form;if(!f||f.step!=='amt'||!$('#famt'))return;if(ev.target&&/INPUT|TEXTAREA/.test(ev.target.tagName)&&ev.target.id!=='famt')return;
  if(/^[0-9]$/.test(ev.key)){kpPress(ev.key);ev.preventDefault()}else if(ev.key===','||ev.key==='.'){kpPress(',');ev.preventDefault()}else if(ev.key==='Backspace'){kpPress('del');ev.preventDefault()}});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target&&ev.target.id==='ftitle'&&S.form&&S.form.step==='info'){const a=$('#famt');if(a&&!String(S.form.amount||'').trim()){ev.preventDefault();a.focus()}}});
const RC_CAM='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
function rcptRow(f){const L=f.rcpts||[];let h='';const fl=k=>f.scanned&&Date.now()-f.scanned<800&&k===L.length-1?'flash':'';
  L.forEach((src,k)=>{h+=`<div class="rtile has ${fl(k)}"><button type="button" class="rimg" data-act="rcview" data-id="${k}" aria-label="${k+1}. fişi büyüt"><img src="${src}" alt=""></button><button type="button" class="rdel" data-act="rcrm" data-id="${k}" aria-label="${k+1}. fişi sil">×</button></div>`});
  const empt=Math.max(0,2-L.length-(f.scanning?1:0));
  if(f.scanning)h+=`<div class="rtile busy" role="status" aria-label="Fiş okunuyor">${RC_CAM}</div>`;
  for(let k=0;k<empt;k++)h+=`<button type="button" class="rtile" data-act="rcadd" aria-label="Fiş ekle">${RC_CAM}</button>`;
  h+=`<button type="button" class="rtile" data-act="rcadd" aria-label="Fiş ekle"><span class="rplus">+</span></button>`;
  return `<div class="rtiles" role="group" aria-label="Fişler">${h}</div><input type="file" id="rccam" accept="image/*" capture="environment" hidden><input type="file" id="rcgal" accept="image/*" multiple hidden>${feHtml('rcpt')}`}
async function loadRcpts(e){const n=e.rcpt===true?1:(+e.rcpt||0);const ids=e.rcpt===true?[e.id]:Array.from({length:n},(_,k)=>`${e.id}-${k}`);
  const out=[];for(const id of ids){try{const g=await S.db.doc(`trips/${S.tripId}/receipts/${id}`).get();const d=g&&g.exists&&g.data();if(d&&d.img)out.push(d.img)}catch(x){}}return out}
// fotoğrafı küçült: en uzun kenar 1280 px, JPEG ~0.6 (Firestore belgesine sığsın)
async function shrinkImg(file){const url=URL.createObjectURL(file);try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
  const k=Math.min(1,1280/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);let q=.62,d=c.toDataURL('image/jpeg',q);while(d.length>700000&&q>.3){q-=.1;d=c.toDataURL('image/jpeg',q)}return d}finally{URL.revokeObjectURL(url)}}
function fakeRcpt(m){const c=document.createElement('canvas');c.width=360;c.height=560;const g=c.getContext('2d');g.fillStyle='#f4f1ea';g.fillRect(0,0,360,560);g.fillStyle='#222';g.textAlign='center';
  g.font='bold 26px monospace';g.fillText(m.merchant.toUpperCase(),180,60);g.font='15px monospace';g.fillText('Fiş No: 0'+(1000+Math.floor(Math.random()*8999)),180,92);g.fillText(new Date(m.date+'T12:00').toLocaleDateString('tr-TR'),180,114);
  g.textAlign='left';let y=160;for(const [t,a] of m.lines){g.fillText(t,28,y);g.textAlign='right';g.fillText(a,332,y);g.textAlign='left';y+=28}
  g.fillRect(28,y,304,2);y+=36;g.font='bold 22px monospace';g.fillText('TOPLAM',28,y);g.textAlign='right';g.fillText(m.total.toFixed(2).replace('.',','),332,y);return c.toDataURL('image/jpeg',.7)}
function rcView(k){const f=S.form;const L=(f&&f.rcpts)||[];if(!L.length)return;$('#rcv')?.remove();const ro=!S.canWrite||(f&&f.step==='sum'&&f.id&&false);const d=document.createElement('div');d.id='rcv';
  d.innerHTML=`<div class="ov full rcv" role="dialog" aria-modal="true" aria-label="Fişler"><div class="rcvbar"><span class="rcvn" id="rcvn">${(+k||0)+1} / ${L.length}</span>${S.canWrite&&f.step!=='sum'?`<button type="button" class="rb" data-act="rcdel" aria-label="Bu fişi kaldır"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></button>`:''}<button type="button" class="rb" data-act="rcclose" aria-label="Kapat">×</button></div><div class="rcvs" id="rcvs">${L.map((x,i)=>`<div class="rcvp"><img src="${x}" alt="${i+1}. fiş"></div>`).join('')}</div></div>`;
  document.body.append(d);const sc=$('#rcvs');sc.scrollLeft=(+k||0)*sc.clientWidth;sc.onscroll=()=>{const i=Math.round(sc.scrollLeft/sc.clientWidth);const nn=$('#rcvn');if(nn)nn.textContent=`${i+1} / ${L.length}`}}
const rcIdx=()=>{const sc=$('#rcvs');return sc?Math.round(sc.scrollLeft/sc.clientWidth):0};
const scrollSheetTop=()=>{const n=document.querySelector('#sheet .sheet');if(n)n.scrollTop=0};
const payerSum=f=>{if(f.multi){const ks=Object.keys(formExp(f).pays||{});return ks.length?ks.map(pFirst).join(' + '):'Birden fazla kişi'}return f.payer?(f.payer===myPid()?'Sen':pFirst(f.payer)):'Seç'};
const splitSum=f=>{const P=S.people,n=f.split==='eq'||f.split==='adj'?f.parts.length:Object.keys(sharesOf(formExp(f))).length;
  if(f.split==='eq')return hasLock(f)?`Kişi başı tutarla · ${n} kişi`:n===P.length?`Herkese eşit · ${n} kişi`:`Eşit · ${n} kişi`;if(f.split==='items')return `Kalem kalem · ${(f.items||[]).filter(i=>parseAmt(i.amt)).length} kalem`;
  return `${{amt:'Tutarla',rat:'Yüzdeyle',shr:'Payla',adj:'Eşit + düzeltme'}[f.split]} · ${n} kişi`};
const dateSum=d=>d===today()?'Bugün':d===new Date(Date.now()-864e5).toISOString().slice(0,10)?'Dün':fmtDate(d);
// açıklamadan kategori tahmini (kişi elle seçtiyse dokunulmaz)
const CAT_KW=[['ulasim',/taksi|uber|bitaksi|otob[uü]s|metro|marmaray|u[çc]ak|bilet|benzin|yak[ıi]t|mazot|otopark|feribot|vapur|tren|dolmu[şs]|ara[çc] kira|k[öo]pr[üu]|ott?oyol|hgs/i],
 ['konaklama',/otel|pansiyon|airbnb|hostel|konaklama|apart|villa|kamp/i],
 ['market',/market|migros|bim|a101|[şs]ok|carrefour|bakkal|manav|kasap|f[ıi]r[ıi]n|su al/i],
 ['eglence',/m[üu]ze|konser|sinema|tiyatro|tur\b|parti|e[ğg]lence|plaj|[şs]ezlong|bowling|oyun|kul[üu]p/i],
 ['yemek',/yemek|pizza|burger|kahve|cafe|kafe|restoran|lokanta|kebap|d[öo]ner|[çc]ay|bira|[şs]arap|i[çc]ki|bar\b|kahvalt|ak[şs]am|[öo][ğg]le|tatl[ıi]|dondurma|bal[ıi]k|meyhane|rak[ıi]|lahmacun|pide|sushi|tost/i]];
const guessCat=t=>{for(const[k,re]of CAT_KW)if(re.test(t||''))return k;return null};
function perHead(){const f=S.form,a=parseAmt(f.amount),n=f.parts.length;return f.split==='eq'&&n&&a?`kişi başı ${money(a/n,f.cur)}`:''}
const itemsTotal=f=>Math.round(((f.items||[]).reduce((x,i)=>x+parseAmt(i.amt),0)+parseAmt(f.extra))*100)/100;
// formu harcama nesnesine çevir (önizleme ve kayıt için)
function splitLocked(a,inc,L){L=L||{};const o={};let rem=a;const free=[];
  for(const k of inc){const v=String(L[k]??'').trim();if(v!==''){o[k]=parseAmt(v)||0;rem-=o[k]}else free.push(k)}
  rem=Math.round(rem*100)/100;if(free.length){const each=Math.max(0,Math.floor(rem/free.length*100)/100);free.forEach((k,i)=>o[k]=i===0?Math.max(0,Math.round((rem-each*(free.length-1))*100)/100):each)}
  return{o,rem,free}}
const pctShares=f=>splitLocked(100,f.parts,f.plock);
const shrOf=f=>Object.fromEntries(f.parts.map(k=>[k,Math.max(0,Math.round(+String((f.shw||{})[k]??'1').replace(',','.'))||0)]).filter(([,v])=>v));
const hasPLock=f=>f.parts.some(k=>String((f.plock||{})[k]??'').trim()!=='');
function eqShares(f){const a=parseAmt(f.amount)||0,inc=f.parts,L=f.lock||{},o={};let rem=a;const free=[];
  for(const k of inc){const v=String(L[k]??'').trim();if(v!==''){o[k]=parseAmt(v)||0;rem-=o[k]}else free.push(k)}
  rem=Math.round(rem*100)/100;if(free.length){const each=Math.max(0,Math.floor(rem/free.length*100)/100);free.forEach((k,i)=>o[k]=i===0?Math.max(0,Math.round((rem-each*(free.length-1))*100)/100):each)}
  return{o,rem,free}}
const hasLock=f=>f.split==='eq'&&f.parts.some(k=>String((f.lock||{})[k]??'').trim()!=='');
function autoItems(f){const L=(f.rcIt||[]).flat();if(f.split!=='items'||!L.length)return;if(f.items.length&&!f.itemsAuto)return;
  f.items=L.map(i=>{const m=String(i.t||'').match(/^(.*?)\s*[x×]\s*(\d{1,3})$/i);return{q:m?m[2]:String(i.q||1),t:m?m[1]:i.t,amt:String(i.amt).replace('.',','),ps:[...f.parts]}});f.itemsAuto=true}
function ratFill(f){const n=f.parts.length||S.people.length,ids=f.parts.length?f.parts:S.people.map(p=>p.id);const sum=ids.reduce((x,k)=>x+(parseAmt(f.w[k])||0),0);if(Math.abs(sum-100)<0.06)return;
  const each=Math.floor(100/n*100)/100;f.w={};ids.forEach((k,i)=>f.w[k]=String(i===0?Math.round((100-each*(n-1))*100)/100:each).replace('.',','))}
function formExp(f){const a=parseAmt(f.amount);const nums=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,parseAmt(v)]).filter(([,v])=>v));
  const e={amount:a,split:f.split,parts:[...f.parts],payer:f.payer};
  if(hasLock(f)){e.split='amt';e.w=Object.fromEntries(Object.entries(eqShares(f).o).filter(([,v])=>v))}
  if(f.split==='amt')e.w=nums(f.w);
  if(f.split==='rat'){e.w=Object.fromEntries(Object.entries(pctShares(f).o).filter(([,v])=>v));e.unit='pct'}
  if(f.split==='shr'){e.split='rat';e.w=shrOf(f);e.unit='shr'}
  if(f.split==='adj')e.adj=Object.fromEntries(Object.entries(f.adj||{}).map(([k,v])=>[k,sgnAmt(v)]).filter(([k,v])=>v&&f.parts.includes(k)));
  if(f.split==='items'){e.items=(f.items||[]).map(i=>({q:Math.max(1,parseInt(i.q,10)||1),t:(i.t||'').trim().slice(0,40),amt:parseAmt(i.amt),ps:[...i.ps]}));const sub=e.items.reduce((x,i)=>x+i.amt,0);e.extra=Math.max(0,Math.round((a-sub)*100)/100)}
  if(f.multi)e.pays=nums(f.pays);return e}
function splitCheck(f){const e=formExp(f),a=e.amount,sh=sharesOf(e);
  if(f.split==='eq'&&!f.parts.length)return'En az bir kişi seçili olmalı.';
  if(hasLock(f)){const{rem,free}=eqShares(f);if(rem<-0.009)return`Yazdığın tutarlar toplamı ${money(-rem,f.cur)} aşıyor.`;if(!free.length&&Math.abs(rem)>0.009)return`Toplam tutmuyor: ${money(rem,f.cur)} kaldı.`}
  if(f.split==='amt'){const sum=Object.values(e.w).reduce((x,v)=>x+v,0),d=Math.round((a-sum)*100)/100;if(!Object.keys(e.w).length)return'Kişilerin tutarını yaz.';if(Math.abs(d)>0.009)return d>0?`Toplam tutmuyor: ${money(d,f.cur)} kaldı.`:`Toplam tutmuyor: ${money(-d,f.cur)} fazla.`}
  if(f.split==='rat'||f.split==='shr'){if(!f.parts.length)return'En az bir kişi seçili olmalı.'}
  if(f.split==='rat'){const{rem,free}=pctShares(f),fm=x=>String(Math.round(x*100)/100).replace('.',',');if(rem<-0.005)return`Yüzdeler toplamı %100'ü %${fm(-rem)} aşıyor.`;if(!free.length&&Math.abs(rem)>0.005)return`Yüzdeler toplamı %100 olmalı: %${fm(rem)} kaldı.`}
  if(f.split==='shr'&&!Object.keys(shrOf(f)).length)return'En az bir kişiye pay ver, örn. 1.';
  if(f.split==='adj'){if(!f.parts.length)return'En az bir kişi seçili olmalı.';if(Object.values(sh).some(v=>v<-0.009))return'Düzeltmeler tutarı aşıyor, birinin payı eksiye düştü.'}
  if(f.split==='items'){const its=e.items.filter(i=>i.amt);if(!its.length)return'En az bir kalem ve tutarını yaz.';if(its.some(i=>!i.ps.length))return'Her kalemde en az bir kişi seçili olmalı.';const sub=its.reduce((x,i)=>x+i.amt,0);if(sub>(e.amount||0)+0.009)return`Kalemlerin toplamı (${money(sub,f.cur)}) tutarı (${money(e.amount||0,f.cur)}) aşıyor.`}
  return null}
function payCheck(f){if(!f.multi)return f.payer?null:'Kim ödedi? Birini seç.';const e=formExp(f),sum=Object.values(e.pays||{}).reduce((x,v)=>x+v,0),d=Math.round((e.amount-sum)*100)/100;
  if(!sum)return'Kim ne kadar ödedi, yaz.';if(Math.abs(d)>0.009)return d>0?`Ödenenler ${money(d,f.cur)} eksik.`:`Ödenenler ${money(-d,f.cur)} fazla.`;return null}
function splitStat(f){const e=formExp(f),a=e.amount,sh=sharesOf(e);
  if(f.split==='eq'){if(!f.parts.length)return['',''];if(hasLock(f)){const{rem,free}=eqShares(f);return rem<-0.009?['neg',`${money(-rem,f.cur)} fazla`]:!free.length&&rem>0.009?['',`${money(rem,f.cur)} kaldı`]:['pos','Toplam tutuyor']}return['',`${f.parts.length} kişiye eşit`]}
  if(f.split==='amt'){const sum=Object.values(e.w).reduce((x,v)=>x+v,0),d=Math.round((a-sum)*100)/100;return Math.abs(d)<0.01&&sum?['pos','Toplam tutuyor']:d>0?['',`${money(d,f.cur)} kaldı`]:['neg',`${money(-d,f.cur)} fazla`]}
  if(f.split==='rat'){if(!f.parts.length)return['',''];const{rem,free}=pctShares(f),fm=x=>String(Math.round(x*100)/100).replace('.',',');return rem<-0.005?['neg',`%${fm(-rem)} fazla`]:!free.length&&rem>0.005?['',`%${fm(rem)} kaldı`]:['pos','Toplam %100']}
  if(f.split==='shr'){const w=shrOf(f),n=Object.values(w).reduce((x,v)=>x+v,0);return n?['',`Toplam ${n} pay · 1 pay = ${money(a/n,f.cur)}`]:['','']}
  if(f.split==='adj'){const n=f.parts.length,sum=Object.values(e.adj).reduce((x,v)=>x+v,0);return n?[(a-sum)<0?'neg':'',`Düzeltmesiz kişi başı ${money((a-sum)/n,f.cur)}`]:['','']}
  if(f.split==='items'){const sub=(e.items||[]).reduce((x,i)=>x+i.amt,0);return[sub>a+0.009?'neg':'',`Kalemler ${money(sub,f.cur)} / ${money(a,f.cur)}${sub<a-0.009?` · fark ${money(a-sub,f.cur)} kalemlere oranla eklenir`:''}`]}
  return['','']}
function payStat(f){const e=formExp(f),sum=Object.values(e.pays||{}).reduce((x,v)=>x+v,0),d=Math.round((e.amount-sum)*100)/100;return Math.abs(d)<0.01&&sum?['pos','Toplam tutuyor']:d>0?['',`${money(d,f.cur)} kaldı`]:['neg',`${money(-d,f.cur)} fazla`]}
function scText(f,k,sh,tot){const v=sh[k];if((f.split==='rat'||f.split==='shr')&&v)return money(v,f.cur);return v?money(v,f.cur):''}
function updSplit(){const f=S.form;if(!f)return;if(fe('parts')&&!splitCheck(f))clearFE('parts');if(fe('payer')&&!payCheck(f))clearFE('payer');const e=formExp(f),sh=sharesOf(e),tot=e.amount||1;
  for(const el of document.querySelectorAll('#sheet [data-sc]'))el.textContent=scText(f,el.dataset.sc,sh,tot);
  if(f.split==='rat'){const q=pctShares(f).o;for(const el of document.querySelectorAll('#sheet [data-pcw]')){const k=el.dataset.pcw,lk=String((f.plock||{})[k]??'').trim()!=='';el.classList.toggle('lk',lk);if(!lk&&el!==document.activeElement)el.value=f.parts.includes(k)&&q[k]!=null?String(q[k]).replace('.',','):''}}
  if(f.split==='eq'){const q=eqShares(f).o;for(const el of document.querySelectorAll('#sheet [data-eqw]')){const k=el.dataset.eqw,lk=String((f.lock||{})[k]??'').trim()!=='';el.classList.toggle('lk',lk);if(!lk&&el!==document.activeElement)el.value=f.parts.includes(k)&&q[k]!=null?String(q[k]).replace('.',','):''}}
  const st=$('#sstat');if(st){const[c,t]=splitStat(f);st.className='mini sstat '+c;st.textContent=fe('parts')?'':t}
  const ps=$('#pstat');if(ps){const[c,t]=payStat(f);ps.className='mini sstat '+c;ps.textContent=fe('payer')?'':t}
  const ph=$('#ph');if(ph)ph.textContent=perHead();updSave()}
function splitBody(f,P,ro,noTabs){const e=formExp(f),sh=sharesOf(e),tot=e.amount||1;const dis=ro?'disabled':'';
  const chipsHtml=`<div class="chips" id="parts">${P.map(p=>`<button type="button" class="chip ${f.parts.includes(p.id)?'':'off'}" data-act="part" data-id="${esc(p.id)}" aria-pressed="${f.parts.includes(p.id)}">${pAv(p.id,'s')}${esc(first(p.name))}</button>`).join('')}${ro?'':addChip('form')}</div>`;
  const row=(p,val,ph,key)=>`<div class="srow clrskip">${pAv(p.id,'s')}<span class="grow sname">${esc(first(p.name))}</span><input class="inp sin" data-${key}="${esc(p.id)}" inputmode="${f.split==='adj'&&key==='sw'?'text':'decimal'}" placeholder="${ph}" value="${esc(val||'')}" aria-label="${esc(first(p.name))}" autocomplete="off" ${dis}><span class="sc" data-sc="${esc(p.id)}">${key==='sw'?esc(scText(f,p.id,sh,tot)):''}</span></div>`;
  let b='';
  if(f.split==='eq'){const q=eqShares(f).o;b=`<div class="srows" id="parts">${P.map(p=>{const inc=f.parts.includes(p.id),lk=String((f.lock||{})[p.id]??'').trim()!=='';const v=!inc?'':lk?f.lock[p.id]:String(q[p.id]??'').replace('.',',');
    return `<div class="srow eqrow clrskip ${inc?'':'off'}"><button type="button" class="eqp" data-act="part" data-id="${esc(p.id)}" aria-pressed="${inc}" ${dis}>${pAv(p.id,'s')}<span class="sname">${esc(p.id===myPid()?'Sen':first(p.name))}</span></button><input class="inp sin ${lk?'lk':''}" data-eqw="${esc(p.id)}" inputmode="decimal" placeholder="—" value="${esc(v)}" aria-label="${esc(first(p.name))} payı" autocomplete="off" ${inc&&!ro?'':'disabled'}></div>`}).join('')}</div>${ro?'':addChip('form')}`}
  else if(f.split==='amt')b=`<div class="srows" id="parts">${P.map(p=>row(p,f.w[p.id],'0','sw')).join('')}</div>${ro?'':addChip('form')}`;
  else if(f.split==='rat'||f.split==='shr'){const q=pctShares(f).o;b=`<div class="srows" id="parts">${P.map(p=>{const inc=f.parts.includes(p.id);const nm=`<button type="button" class="eqp" data-act="part" data-id="${esc(p.id)}" aria-pressed="${inc}" ${dis}>${pAv(p.id,'s')}<span class="sname">${esc(p.id===myPid()?'Sen':first(p.name))}</span></button>`;const sc=`<span class="sc" data-sc="${esc(p.id)}">${inc?esc(scText(f,p.id,sh,tot)):''}</span>`;
    if(f.split==='rat'){const lk=String((f.plock||{})[p.id]??'').trim()!=='';const v=!inc?'':lk?f.plock[p.id]:String(q[p.id]??'').replace('.',',');return `<div class="srow eqrow clrskip ${inc?'':'off'}">${nm}<input class="inp sin ${lk?'lk':''}" data-pcw="${esc(p.id)}" inputmode="decimal" placeholder="—" value="${esc(v)}" aria-label="${esc(first(p.name))} yüzdesi" autocomplete="off" ${inc&&!ro?'':'disabled'}><span class="pct" aria-hidden="true">%</span>${sc}</div>`}
    const n=inc?String((f.shw||{})[p.id]??'1'):'';return `<div class="srow eqrow clrskip ${inc?'':'off'}">${nm}<div class="stepr"><button type="button" class="stb" data-act="shm" data-id="${esc(p.id)}" aria-label="${esc(first(p.name))} payını azalt" ${inc&&!ro?'':'disabled'}>−</button><input class="inp shin" data-shw="${esc(p.id)}" inputmode="numeric" value="${esc(n)}" aria-label="${esc(first(p.name))} payı" autocomplete="off" ${inc&&!ro?'':'disabled'}><button type="button" class="stb" data-act="shp" data-id="${esc(p.id)}" aria-label="${esc(first(p.name))} payını artır" ${inc&&!ro?'':'disabled'}>+</button></div>${sc}</div>`}).join('')}</div>${ro?'':addChip('form')}`}
  else if(f.split==='adj')b=chipsHtml+`<div class="srows">${P.filter(p=>f.parts.includes(p.id)).map(p=>row(p,f.adj[p.id],'± 0','sw')).join('')}</div>`;
  else if(f.split==='items')b=`<div class="col" style="gap:12px" id="parts">${(f.rcpts||[]).length?`<div class="itrc" role="group" aria-label="Fişler">${f.rcpts.map((x,k)=>`<button type="button" class="itrcb" data-act="rcview" data-id="${k}" aria-label="${k+1}. fişi büyüt"><img src="${x}" alt=""></button>`).join('')}</div>`:''}${(f.items||[]).map((it,i)=>`<div class="item"><div class="row clrskip" style="gap:8px"><input class="inp qin" data-it="${i}" data-k="q" inputmode="numeric" maxlength="3" placeholder="1" value="${esc(it.q||'1')}" aria-label="${i+1}. kalemin adedi" autocomplete="off" ${dis}><input class="inp grow" data-it="${i}" data-k="t" placeholder="Kalem, örn. Pizza" value="${esc(it.t)}" maxlength="40" autocomplete="off" aria-label="${i+1}. kalem" ${dis}><input class="inp sin" data-it="${i}" data-k="amt" inputmode="decimal" placeholder="0" value="${esc(it.amt)}" aria-label="${i+1}. kalemin tutarı" autocomplete="off" ${dis}>${ro?'':`<button type="button" class="rb" style="border-radius:12px;background:transparent;flex:none" data-act="itdel" data-id="${i}" aria-label="${i+1}. kalemi sil">×</button>`}</div>
      <div class="chips">${P.map(p=>`<button type="button" class="chip sm ${it.ps.includes(p.id)?'':'off'}" data-act="itp" data-id="${i}|${esc(p.id)}" aria-pressed="${it.ps.includes(p.id)}">${esc(first(p.name))}</button>`).join('')}</div></div>`).join('')}
    ${ro?'':`<button type="button" class="lnk" style="align-self:flex-start" data-act="itadd">+ Kalem ekle</button>`}
    </div>`;
  const[sc,st]=splitStat(f);
  return `${noTabs?'':`<div class="seg seg5" role="group" aria-label="Bölüşme şekli">${SPLITS.map(([k,l])=>`<button type="button" aria-pressed="${f.split===k}" data-act="split" data-id="${k}" ${dis}>${l}</button>`).join('')}</div>`}${b}<p class="mini sstat ${sc}" id="sstat" aria-live="polite">${fe('parts')?'':esc(st)}</p>`}
const HALO=`<svg class="halo" viewBox="0 0 32 10" aria-hidden="true"><ellipse cx="16" cy="5" rx="13" ry="3.2" fill="none" stroke="var(--gold)" stroke-width="2.4"/></svg>`;
const pSel=f=>f.multi?Object.keys(f.pays||{}):(f.payer?[f.payer]:[]);
function whoPaid(f,P){const me=myPid(),sel=pSel(f);
  const t=p=>{const on=sel.includes(p.id);return `<button type="button" class="ptile ${on?'on':''}" data-act="payer" data-id="${esc(p.id)}" aria-pressed="${on}">${on?HALO:''}${pAv(p.id,'m')}<span>${p.id===me?'Sen':esc(first(p.name))}</span></button>`};
  const L=[...P].sort((a,b)=>(b.id===me)-(a.id===me));
  return `<div class="fld" style="gap:4px"><h2 class="sech" id="fpayl">Kim ödedi?</h2><div class="ptiles" id="payer" role="group" aria-labelledby="fpayl">${L.map(t).join('')}</div>${f.multi?'':feHtml('payer')}</div>`}
function payBody(f,P,ro){const dis=ro?'disabled':'';
  if(!f.multi)return `<div class="chips" id="payer">${P.map(p=>`<button type="button" class="chip ${f.payer===p.id?'on':''}" data-act="payer" data-id="${esc(p.id)}" aria-pressed="${f.payer===p.id}">${pAv(p.id,'s')}${esc(first(p.name))}</button>`).join('')}</div>`;
  const[pc,pt]=payStat(f);
  const sel=pSel(f);return `<div class="srows" id="payer">${P.filter(p=>sel.includes(p.id)).map(p=>`<div class="srow clrskip">${pAv(p.id,'s')}<span class="grow sname">${esc(p.id===myPid()?'Sen':first(p.name))}</span><input class="inp sin" data-pay="${esc(p.id)}" inputmode="decimal" placeholder="0" value="${esc(f.pays[p.id]||'')}" aria-label="${esc(first(p.name))} ne kadar ödedi" autocomplete="off" ${dis}></div>`).join('')}</div><p class="mini sstat ${pc}" id="pstat" aria-live="polite">${esc(pt)}</p>`}

const canSave=()=>S.form&&(!S.form.id||formKey(S.form)!==S.formOrig);
function updSave(){const b=$('#fsave');if(b)b.disabled=!canSave()}
function renderSheet(focus){setTimeout(histSync,0);const f=S.form,c=S.confirm;const old=document.querySelector('#sheet .sheet'),top=old?old.scrollTop:0;
  if(c){const under=S.msheet&&S.view==='main'&&S.msecHtml&&S.msecHtml[S.msheet]?(([tt,body])=>`<div class="ov full"><div class="sheet page" id="msh" aria-hidden="true">${pageHead(tt,'mshclose')}${body}</div></div>`)(S.msecHtml[S.msheet]):'';const keepT=document.querySelector('#msh')?.scrollTop||0;$('#sheet').innerHTML=under+`<div class="ov" data-act="cclose"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(c.title)}"><h3>${esc(c.title)}</h3><p class="small" style="margin:0">${esc(c.text)}</p><div class="acts"><button class="btn ghost" data-act="cno">Vazgeç</button><button class="btn ${c.danger?'danger':''}" data-act="cyes">${esc(c.ok||'Sil')}</button></div></div></div>`;{const m=document.querySelector('#msh');if(m)m.scrollTop=keepT;S.mshTop=keepT}return}
  if(S.meInfo&&S.meBreak){const B=S.meBreak,was=!!document.querySelector('#fcur');const sg=v=>(v<0?'−':'+')+'';
    $('#sheet').innerHTML=`<div class="ov" data-act="meclose"><div class="sheet ${was?'':'anim'}" id="fcur" role="dialog" aria-modal="true" aria-label="Para birimine göre durumun"><h3>Para birimine göre durumun</h3><div class="col" style="gap:0">${B.rows.map(([c,v])=>`<div class="row curline"><span class="cflag">${flag(c)||esc(curSym(c))}</span><span class="grow col" style="gap:0"><b style="font-size:15px">${esc(CURNAME[c]||c)}</b><span class="mini">${v<0?'Borcun':'Alacağın'}</span></span><span class="amtc"><b class="${v<0?'neg':'pos'}">${sg(v)}${esc(money(Math.abs(v),c))}</b>${B.dc&&c!==B.dc?`<span>≈ ${esc(money(Math.abs(v)*B.r[c]/B.r[B.dc],B.dc))}</span>`:''}</span></div>`).join('')}${B.dc&&B.tot!==null?`<div class="row curline tot"><b class="grow">Net</b><b class="${B.tot<-0.009?'neg':'pos'}">${Math.abs(B.tot)<0.01?'Amel tamam':sg(B.tot)+esc(money(Math.abs(B.tot),B.dc))}</b></div>`:''}</div>${B.note||''}<button type="button" class="btn" data-act="meclose">Tamam</button></div></div>`;return}
  if(S.curInfo&&S.curBreak){const B=S.curBreak,was=!!document.querySelector('#fcur');const D=B.dc||(B.rows[0]&&B.rows[0][0])||'TRY';const cv=(a,c)=>a*B.r[c]/B.r[D];const tot=B.rows.reduce((t,[c,a])=>t+cv(a,c),0);const rt=c=>{const v=B.r[c]/B.r[D];const[x,y,k]=v>=1?[c,D,v]:[D,c,1/v];return `1 ${esc(CURNAME[x]||x)} = ${esc(String(+k.toFixed(2)).replace('.',','))} ${esc(curSym(y))}`};
    $('#sheet').innerHTML=`<div class="ov" data-act="curclose"><div class="sheet ${was?'':'anim'}" id="fcur" role="dialog" aria-modal="true" aria-label="Para birimine göre harcama"><h3>Para birimine göre harcama</h3><div class="col csum" style="gap:0">${B.rows.map(([c,a,n],i)=>`${i?'<div class="cplus" aria-hidden="true"><span class="cpi">+</span><i></i></div>':''}<div class="row curline nb"><span class="csym" aria-hidden="true">${esc(curSym(c))}</span><span class="grow col" style="gap:4px;min-width:0"><b style="font-size:16px">${esc(money(a,c))}</b><span class="mini">${n} harcama</span></span><span class="col" style="gap:4px;align-items:flex-end;text-align:right"><b style="font-size:16px">${esc(money(cv(a,c),D))}</b>${c!==D?`<span class="mini">${rt(c)}</span>`:''}</span></div>`).join('')}<div class="cplus eq" aria-hidden="true"><span class="cpi"></span><i></i></div><div class="row curline tot"><b class="grow" style="font-size:16px">Toplam</b><b style="font-size:18px">${esc(money(tot,D))}</b></div></div><button type="button" class="btn" data-act="curclose">Tamam</button></div></div>`;return}
  if(S.delAcct){const D=S.delAcct,eP=fe('del-pw');const was=!!document.querySelector('#fdel');$('#sheet').innerHTML=`<div class="ov" data-act="delclose"><form class="sheet ${was?'':'anim'}" id="fdel" role="dialog" aria-modal="true" aria-label="Hesabını sil" novalidate><h3>Hesabını sil</h3><p class="small" style="margin:0">Hesabın, profilin ve kayıtlı IBAN'ların silinir; bu geri alınamaz. Defterlere yazdığın harcamalar ve adın, defterdeki diğer kişiler için kalır.</p>
    <div class="fld"><label for="del-pw">Şifren</label><div class="box clrskip ${eP?'bad':''}"><input id="del-pw" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="current-password" value="${esc(D.pin||'')}" placeholder="6 rakam" ${eP?'aria-invalid="true" aria-describedby="fe-del-pw"':''}></div>${feHtml('del-pw')}</div>
    <div class="acts"><button type="button" class="btn ghost" data-act="delclose">Vazgeç</button><button type="submit" class="btn danger" ${D.busy?'disabled aria-busy="true"':''}>${D.busy?'Siliniyor…':'Hesabı sil'}</button></div></form></div>`;return}
  if(!f&&S.msheet&&S.view==='main'&&S.msecHtml&&S.msecHtml[S.msheet]){const[tt,body]=S.msecHtml[S.msheet];const was=document.querySelector('#msh');const keep=was?was.scrollTop:(S.mshTop||0);const an=S.mshAnim;S.mshAnim=false;
    $('#sheet').innerHTML=`<div class="ov full"><div class="sheet page ${an?'anim':''}" id="msh" role="dialog" aria-modal="true" aria-label="${esc(tt)}">${pageHead(tt,'mshclose')}${body}</div></div>`;document.querySelector('#msh').scrollTop=keep;S.mshTop=keep;return}
  if(S.dialOpen&&S.dialCtx==='addp'){$('#sheet').innerHTML=dialSheetHtml();return}
  if(S.addP){const was=!!document.querySelector('#faddp');$('#sheet').innerHTML=addPSheet();if(was)document.querySelector('#sheet .sheet')?.classList.remove('anim');return}
  if(!f&&S.dialOpen){$('#sheet').innerHTML=dialSheetHtml();return}
  if(!f&&S.curSheet){const keep=document.querySelector('#sheet .clist')?.scrollTop||0;const wasOpen=!!document.querySelector('#sheet .clist');$('#sheet').innerHTML=curSheetHtml();const l=document.querySelector('#sheet .clist');if(l)l.scrollTop=keep;if(wasOpen)document.querySelector('#sheet .sheet')?.classList.remove('anim');return}
  if(!f&&S.joinOpen){$('#sheet').innerHTML=`<div class="ov" data-act="joinclose"><form class="sheet anim" id="fjoin" role="dialog" aria-modal="true" aria-label="Deftere katıl"><h3>Deftere katıl</h3>
    <input class="inp code-in ${fe('jcode')?'bad':''}" id="jcode" placeholder="000000" inputmode="numeric" pattern="[0-9 ]*" maxlength="7" autocomplete="one-time-code" aria-label="6 haneli kod">${feHtml('jcode')}
    <button class="btn w" type="submit">Katıl</button><button class="btn ghost w" type="button" data-act="joinclose2">Vazgeç</button></form></div>`;setTimeout(()=>$('#jcode')?.focus(),80);return}
  if(!f){$('#sheet').innerHTML='';return}
  const P=S.people;const ro=!S.canWrite;const ex=f.id&&S.expenses.find(e=>e.id===f.id);
  const info=ex?`${ex.by&&pById(ex.by)?esc(pFirst(ex.by))+' ekledi':'Eklendi'}${ex.createdAt?' · '+esc(fmtTs(ex.createdAt)):''}${ex.editedBy&&pById(ex.editedBy)?' · '+esc(pFirst(ex.editedBy))+' düzenledi':''}`:'';
  const chev='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const done=`<button type="button" class="btn w" data-act="subok">Tamam</button>`;
  const subWrap=(title,body,btn)=>`<div class="ov" data-act="subclose"><div class="sheet ${S.subAnim?'anim':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3>${body}${btn===false?'':done}</div></div>`;
  const subPage=(title,body)=>`<div class="ov full"><div class="sheet page ${S.subAnim?'anim':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">${pageHead(title,'subok')}${body}<div class="pfoot">${done}</div></div></div>`;
  let subHtml='';
  if(f.sub==='date'){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);subHtml=subWrap('Tarih',`<div class="chips"><button type="button" class="chip ${f.date===today()?'on':''}" data-act="fdate" data-id="${today()}">Bugün</button><button type="button" class="chip ${f.date===y?'on':''}" data-act="fdate" data-id="${y}">Dün</button></div><div class="fld"><label for="fdate">Başka bir gün</label><input class="inp" type="date" id="fdate" value="${esc(f.date)}" max="${today()}"></div>`)}
  if(f.sub==='rcsrc'){subHtml=subWrap('Fiş ekle',`<div class="olist"><button type="button" class="orow" data-act="rccam">${RC_CAM}Fotoğraf çek</button><button type="button" class="orow" data-act="rcgal"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>Galeriden seç</button></div>`,false)}
  if(f.sub==='cur'){subHtml=subWrap('Para birimi',`<div class="chips">${[...new Set([...tripCurs(),f.cur])].map(k=>`<button type="button" class="chip ${f.cur===k?'on':''}" data-act="fcur" data-id="${k}" aria-pressed="${f.cur===k}" aria-label="${esc(CURNAME[k]||k)}">${curCode(k)}</button>`).join('')}</div>`,false)}
  if(f.sub==='curadd'){const q=(S.curSheetQ||'').trim().toLocaleLowerCase('tr-TR');const all=[...MAIN_CURS,...CURS.map(c=>c[0]).filter(k=>!MAIN_CURS.includes(k))];const keyS=k=>(k+' '+CURNAME[k]+' '+(CURKEYS[k]||'')).toLocaleLowerCase('tr-TR');const tc=tripCurs();
    subHtml=`<div class="ov full"><div class="sheet page ${S.subAnim?'anim':''}" role="dialog" aria-modal="true" aria-label="Para birimi ekle">${pageHead('Para birimi ekle','subok')}<input class="inp" id="csq" style="flex:none;height:52px" placeholder="Ara: ülke, para birimi ya da kod" value="${esc(S.curSheetQ||'')}" autocomplete="off" aria-label="Para birimi ara"><div class="clist" style="flex:1;overflow:auto">${all.map(k=>{const on=f.cur===k;return `<button type="button" class="crow" data-act="fcuradd" data-id="${k}" aria-pressed="${on}" data-s="${esc(keyS(k))}" ${q&&!keyS(k).includes(q)?'hidden':''}>${flag(k)}<span class="grow" style="display:flex;flex-direction:column;align-items:flex-start"><b style="font-size:15px">${esc(CURNAME[k])}</b><span class="mini">${esc(curSym(k))} · ${k}${tc.includes(k)?' · defterde':''}</span></span><span class="ck">${on?I.check:''}</span></button>`}).join('')}</div><p class="mini cnone" ${all.some(k=>!q||keyS(k).includes(q))?'hidden':''}>Eşleşen para birimi yok.</p></div></div>`}
  const multiCur=[...new Set([...tripCurs(),f.cur])].length>1;
  const st=f.step||'sum';const xBtn=`<button type="button" class="rb" data-act="cancel" aria-label="Kapat">×</button>`;
  const delBtn=f.id&&!ro?`<button type="button" class="rb" style="background:transparent;color:var(--neg)" data-act="delexp" aria-label="Harcamayı sil"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></button>`:'';
  const anim=focus||S.subAnim?'anim':'';
  if(st!=='sum'&&!ro){const i=EXP_STEPS.indexOf(st);let body='';
    const prog=f.ret?'':`<div class="wprog" role="progressbar" aria-valuemin="1" aria-valuemax="${EXP_STEPS.length+1}" aria-valuenow="${i+1}" aria-label="Adım ${i+1} / ${EXP_STEPS.length+1}">${[...EXP_STEPS,'sum'].map((_,k)=>`<span class="${k<=i?'on':''}"></span>`).join('')}</div>`;
    if(st==='info'){
      body=`${rcptRow(f)}
      <div class="cnt-wrap"><input class="inp ttlin ${f.scanned&&Date.now()-f.scanned<800?'flash':''}" id="ftitle" placeholder="Açıklama, örn. Pizza" aria-label="Açıklama" aria-describedby="ftitle-cnt" value="${esc(f.title)}" maxlength="${TITLE_MAX}" autocomplete="off" enterkeyhint="next"><span class="cnt ${TITLE_MAX-(f.title||'').length<=5?'low':''}" id="ftitle-cnt" aria-live="polite">${(f.title||'').length}/${TITLE_MAX}</span></div>
      <div class="amtrow wamt ${f.scanned&&Date.now()-f.scanned<800?'flash':''}"><label class="amt ${fe('famt')?'bad':''}"><span>${esc(curSym(f.cur))}</span><input id="famt" inputmode="decimal" placeholder="0" value="${esc(f.amount)}" aria-label="Tutar" autocomplete="off" enterkeyhint="done"></label></div>${feHtml('famt')}
      <div class="chips hs ctr" role="group" aria-label="Para birimi">${[...new Set([...tripCurs(),f.cur])].map(k=>`<button type="button" class="chip ${f.cur===k?'on':''}" data-act="fcur" data-id="${k}" aria-pressed="${f.cur===k}" aria-label="${esc(CURNAME[k]||k)}">${curCode(k)}</button>`).join('')}${ro?'':`<button type="button" class="addc" data-act="sub" data-id="curadd" aria-label="Para birimi ekle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button>`}</div>
      <div class="fld"><span class="lbl hlbl xlbl" id="fcatl">Kategori</span><div class="chips hs" id="fcat" role="group" aria-labelledby="fcatl">${CATS.map(c=>`<button type="button" class="chip ${f.cat===c[0]?'on':''}" data-act="cat" data-id="${c[0]}" aria-pressed="${f.cat===c[0]}">${c[1]}</button>`).join('')}</div>${feHtml('fcat')}</div>
      <div class="fld"><span class="lbl hlbl xlbl" id="fdl">Tarih</span><label class="inp datefld ${f.scanned&&Date.now()-f.scanned<800?'flash':''}"><span class="dv" id="fdatev">${esc(dateLong(f.date))}</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><input type="date" id="fdate" value="${esc(f.date)}" max="${today()}" aria-labelledby="fdl" aria-describedby="fdatev"></label></div>
`}
    if(st==='split')body=`${whoPaid(f,P)}
      ${f.multi?`<section class="col" style="gap:12px" aria-labelledby="payh"><h2 class="sech" id="payh">Kim ne kadar ödedi?</h2>${payBody(f,P,ro)}${feHtml('payer')}</section>`:''}
      <h2 class="sech" id="splh0">Nasıl bölünsün?</h2><div class="seg seg5" role="group" aria-label="Bölüşme şekli">${SPLITS.map(([k,l])=>`<button type="button" aria-pressed="${f.split===k}" data-act="split" data-id="${k}">${l}</button>`).join('')}</div>
      <section class="col" style="gap:12px" aria-labelledby="splh"><h2 class="sech" id="splh">${SPLIT_TTL[f.split]}</h2>${splitBody(f,P,ro,true)}${feHtml('parts')}</section>
`;
    const first0=i===0&&!f.ret;
    $('#sheet').innerHTML=`<div class="ov full"><form class="sheet page ${anim} ${st!=='split'?'fit':''} st-${st}" id="fexp" role="dialog" aria-modal="true" aria-label="${esc(stepTtl(st,f))}" novalidate>${pageHead(stepTtl(st,f),first0?'cancel':'sback',first0?'':xBtn)}${prog}${body}
      <div class="pfoot"><button class="btn w" type="submit" id="fnext">${f.ret?'Tamam':'Devam'}</button></div></form></div>${subHtml}`;S.subAnim=false;hsKeep();amtFit();return}
  const ex2=formExp(f),sh=sharesOf(ex2),py=paysOf(ex2);const ids=P.map(p=>p.id).filter(id=>sh[id]||py[id]);
  const row=(k,lbl,val,act)=>`<button type="button" class="srow2" data-act="${act||'sgo'}" data-id="${k}" ${ro?'disabled':''}><span class="k">${lbl}</span><span class="v">${val}</span>${ro?'':chev}</button>`;
  const catL=(CATS.find(c=>c[0]===f.cat)||CATS[5])[1];
  $('#sheet').innerHTML=`<div class="ov full"><form class="sheet page ${anim}" id="fexp" role="dialog" aria-modal="true" aria-label="Harcama özeti" novalidate>
  ${pageHead(f.id?'Harcama':'Onayla',f.id||ro?'cancel':'sback',f.id?delBtn:xBtn)}${f.id||ro?'':`<div class="wprog" aria-hidden="true">${[...EXP_STEPS,'sum'].map(()=>'<span class="on"></span>').join('')}</div>`}
  ${info?`<p class="info" style="margin:0">${info}</p>`:''}
  <button type="button" class="sumhero" data-act="sgo" data-id="info" ${ro?'disabled':''} aria-label="Tutar ve açıklamayı düzenle"><b>${esc(money(ex2.amount||0,f.cur))}</b><span>${esc(f.title.trim()||catL)}</span></button>
  <div class="srows2">
    ${row('info','Kategori',esc(catL))}
    ${row('split','Bölüşme',esc(splitSum(f)))}
    ${row('split','Ödeyen',esc(payerSum(f)))}
    ${row('info','Tarih',esc(dateSum(f.date)))}
    ${(f.rcpts&&f.rcpts.length)||f.rcptLoading?`<button type="button" class="srow2 rcsum" data-act="rcview" data-id="0" ${f.rcpts&&f.rcpts.length?'':'disabled'}><span class="k">Fiş</span><span class="v">${f.rcpts&&f.rcpts.length?`${f.rcpts.slice(0,3).map(x=>`<img src="${x}" alt="">`).join('')}${f.rcpts.length} fiş`:'Yükleniyor…'}</span>${f.rcpts&&f.rcpts.length?chev:''}</button>`:''}
  </div>
  ${ro?'':`<div class="pfoot"><button class="btn w" type="submit" id="fsave" ${canSave()?'':'disabled'}>${f.id?'Kaydet':'Deftere yaz'}</button></div>`}
  </form></div>${subHtml}`;S.subAnim=false;
  if(!focus&&top){const n=document.querySelector('#sheet .sheet');if(n)n.scrollTop=top}}
function ask(title,text,fn,ok,danger){S.confirm={title,text,fn,ok,danger};renderSheet()}

/* ---------- veri ---------- */
function unsubAll(){S.unsubs.forEach(u=>{try{u()}catch(e){}});S.unsubs=[]}
function openTrip(id,view){unsubAll();S.peopleReady=null;S.tripId=id;S.people=[];S.expenses=[];S.view=view||'main';S.rateEdit=false;ls.set('tk_trip',id);
  const base=`trips/${id}`;
  S.unsubs.push(S.db.collection(base+'/people').orderBy('createdAt').onSnapshot(s=>{S.people=s.docs.map(d=>({id:d.id,...d.data()}));
    if(!s.metadata.fromCache){S.peopleReady=id;checkMe()}
    render();if(S.form&&!S.confirm)renderSheet()},()=>{}));
  S.unsubs.push(S.db.collection(base+'/expenses').onSnapshot(s=>{S.expenses=s.docs.map(d=>({id:d.id,...d.data()}));render()},()=>{}));
  render();scrollTo(0,0);autoRates()}
function leaveTrip(){unsubAll();S.tripId=null;S.view='trips';S.people=[];S.expenses=[];ls.set('tk_trip','');render();scrollTo(0,0)}
// günün kuru: ücretsiz kur servisi (TL bazlı); başarısız olursa kayıtlı kur kullanılır
async function fetchRates(force,quiet){const t=trip();if(!t)return;const fx=tripCurs().filter(k=>k!=='TRY');if(!fx.length)return;
  if(!force&&t.ratesSrc!=='elle'&&t.ratesAt&&Date.now()-t.ratesAt<3600e3)return;
  try{const r=await timed(fetch('https://open.er-api.com/v6/latest/TRY').then(x=>x.json()),10000);if(!r||!r.rates)throw 0;
    const upd={};for(const k of fx)if(+r.rates[k]>0)upd[k]=Math.round(1/r.rates[k]*10000)/10000;
    if(Object.keys(upd).length){S.db.doc(`trips/${t.id}`).update({rates:upd,ratesAt:Date.now(),ratesSrc:'oto'});if(force&&!quiet)toast('Kurlar güncellendi')}}
  catch(e){if(force&&!quiet)toast('Kur alınamadı, kayıtlı kur kullanılıyor')}}
function autoRates(){setTimeout(()=>fetchRates(false),600)}


/* ---------- hesap (e-posta + şifre) ----------
   Oturum cihazda kalıcıdır (her açılışta açık). Uygulama silinince oturum da silinir; giriş yapınca profil ve defterler users/{uid} belgesinden geri gelir. */
const AUTH={u:null,ready:false,api:null,flow:false};
const authReady=new Promise(r=>{window.__setAuth=r});
const EYE='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYEOFF='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
const PIN_LEN=6;
// 6 haneli rakam şifre; çok kolay olanlar (111111, 123456, 654321…) kabul edilmez
const pinErr=(v,isNew)=>{v=String(v||'');if(!v)return isNew?'6 rakamlık bir şifre belirle.':'Şifreni yaz.';if(/\D/.test(v))return 'Şifre sadece rakamlardan oluşur.';if(v.length!==PIN_LEN)return `Şifre 6 rakam olmalı. Şu an ${v.length}.`;
  if(isNew&&(/^(\d)\1{5}$/.test(v)||'0123456789'.includes(v)||'9876543210'.includes(v)))return 'Bu şifre kolay tahmin edilir. Tekrarlanan ya da sıralı olmayan 6 rakam seç.';return null};
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const AUTH_ERR=(c,mode)=>{c=String(c||'').replace(/^auth\//,'');
  if(c==='email-already-in-use')return['ac-email','Bu e-postayla zaten bir hesap var. Aşağıdan giriş yapabilirsin.'];
  if(c==='invalid-email')return['ac-email','E-posta adresi hatalı görünüyor, örn. ad@mail.com'];
  if(c==='user-not-found'&&mode==='reset')return['ac-email','Bu e-postayla bir hesap bulamadık.'];
  if(['invalid-credential','wrong-password','user-not-found','invalid-login-credentials'].includes(c))return['ac-pw','E-posta ya da şifre yanlış.'];
  if(c==='weak-password')return['ac-pw','Bu şifre kabul edilmedi. Başka 6 rakam seç.'];
  if(c==='too-many-requests')return['ac-pw','Çok fazla deneme oldu. Birkaç dakika sonra tekrar dene.'];
  if(c==='network-request-failed')return['ac-pw','İnternet bağlantısı yok gibi. Bağlanınca tekrar dene.'];
  if(c==='operation-not-allowed')return['ac-pw','E-posta ile giriş henüz açılmamış (Firebase ayarı).'];
  return['ac-pw','Olmadı, bir kez daha dener misin?']};
const userDoc=()=>AUTH.u&&S.db?S.db.doc('users/'+AUTH.u.uid):null;
function syncUser(){const d=userDoc();if(!d||!S.me)return;try{d.update({email:AUTH.u.email||'',me:S.me,joined:S.joined||[],at:Date.now()})}catch(e){}}
async function loadCloud(){const d=userDoc();if(!d)return null;try{const g=await timed(d.get());return g.exists?g.data():null}catch(e){return null}}
function applyCloud(c){if(!c||!c.me||!c.me.name)return false;S.me=c.me;ls.set('tk_profile',JSON.stringify(S.me));S.synced={};
  setJoined([...(c.joined||[]),...(S.joined||[])]);if(S.db)syncTrips();return true}
async function onAuth(u){const had=AUTH.u;AUTH.u=u;AUTH.ready=true;
  if(u&&!AUTH.flow&&u.verified!==false){if(!S.me){const c=await loadCloud();if(applyCloud(c)){S.first=true;if(S.view==='account')S.view='trips'}}else if(!had)syncUser()}
  checkLock();if(!S.dirty){render();if(S.joinOpen||S.form)renderSheet()}}
function openAcct(mode){S.acct={mode:mode||'signup',email:(S.acct&&S.acct.email)||''};for(const k of Object.keys(S.fe))if(/^ac-/.test(k))delete S.fe[k];
  S.view='account';render();scrollTo(0,0);setTimeout(()=>$('#ac-email')?.focus(),80)}
function vAccount(){const a=S.acct||(S.acct={mode:'signup'});const L=a.mode==='login';const p=S.pending;
  const sub=p&&p.type==='join'?esc(p.name+' defterine katılıyorsun'):L?'Defterlerin seni bekliyor':'Telefonun değişse de defterlerin kaybolmaz';
  const eE=fe('ac-email'),eP=fe('ac-pw');
  return `${topBar(L?'Giriş yap':'Hesap oluştur',sub,null,'acctcancel')}
  <form id="facct" class="col" style="gap:24px" novalidate>
    <div class="fld"><label for="ac-email">E-posta</label><div class="box ${eE?'bad':''}"><input id="ac-email" type="email" inputmode="email" autocomplete="${L?'username':'email'}" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(a.email||'')}" placeholder="ornek@mail.com" ${eE?'aria-invalid="true"':''}></div>${feHtml('ac-email')}${a.info&&!eE?`<p class="okmsg" role="status">${I.check||''}${esc(a.info)}</p>`:''}</div>
    <div class="fld"><label for="ac-pw">Şifre</label><div class="box clrskip ${eP?'bad':''}"><input id="ac-pw" class="pin" type="${a.show?'text':'password'}" passwordrules="required: digit; minlength: 6; maxlength: 6;" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="${L?'current-password':'new-password'}" value="${esc(a.pw||'')}" placeholder="6 rakam" ${eP?'aria-invalid="true"':''}><button type="button" class="eyebtn" data-act="pwshow" aria-label="${a.show?'Şifreyi gizle':'Şifreyi göster'}" aria-pressed="${a.show?'true':'false'}">${a.show?EYEOFF:EYE}</button></div>${feHtml('ac-pw')}
      ${L?`<button type="button" class="lnk mut" style="align-self:flex-start" data-act="pwreset">Şifremi unuttum</button>`:''}</div>
    <button type="button" class="lnk" style="align-self:center" data-act="acctswitch">${L?'Hesabın yok mu? <span class="acc">Hesap oluştur</span>':'Hesabın var mı? <span class="acc">Giriş yap</span>'}</button>
    <button class="fab" type="submit" ${a.busy?'disabled aria-busy="true"':''}>${a.busy?'Bekle…':L?'Giriş yap':'Devam et'}</button>
  </form>`}
async function submitAcct(){const a=S.acct||(S.acct={mode:'signup'});const em=($('#ac-email')?.value||'').trim().toLowerCase(),pw=$('#ac-pw')?.value||'';a.email=em;a.pw=pw;a.info='';
  const e={};if(!emailOk(em))e['ac-email']=em?'E-posta adresi eksik ya da hatalı görünüyor, örn. ad@mail.com':'E-posta adresini yaz.';
  {const pe=pinErr(pw,a.mode==='signup');if(pe)e['ac-pw']=pe}
  for(const k of['ac-email','ac-pw']){if(e[k])S.fe[k]=e[k];else delete S.fe[k]}
  if(Object.keys(e).length){render();setTimeout(()=>$('#'+Object.keys(e)[0])?.focus(),30);return}
  const api=AUTH.api||await Promise.race([authReady,new Promise(r=>setTimeout(()=>r(null),8000))]);if(!api){S.fe['ac-pw']='Bağlantı kurulamadı. İnterneti kontrol et.';render();return}
  a.busy=true;AUTH.flow=true;render();
  try{if(a.mode==='signup')await api.signUp(em,pw);else await api.signIn(em,pw);markAuth()}
  catch(err){AUTH.flow=false;a.busy=false;const m=AUTH_ERR(err&&err.code,a.mode);S.fe[m[0]]=m[1];render();setTimeout(()=>$('#'+m[0])?.focus(),30);return}
  a.busy=false;if(a.mode==='signup'){for(let i=0;i<50&&!AUTH.u;i++)await new Promise(r=>setTimeout(r,40));S.acct=null;AUTH.flow=false;startVerify(true);return}await afterAuth()}
async function afterAuth(){for(let i=0;i<50&&!AUTH.u;i++)await new Promise(r=>setTimeout(r,40));
  if(AUTH.u&&AUTH.u.verified===false){S.acct=null;AUTH.flow=false;startVerify(false);return}
  const p=S.pending;const c=await loadCloud();S.acct=null;AUTH.flow=false;
  if(applyCloud(c)){}else if(S.me){syncUser()}
  if(!S.me){gateProfile();return}
  S.pending=null;S.view=S.tripId?'main':'trips';
  if(p&&p.type==='join'){render();joinCode(p.code);return}
  if(p&&p.type==='newopen'){S.view='new';render();scrollTo(0,0);setTimeout(()=>$('#tname')?.focus(),60);return}
  if(p&&p.type==='new'){S.view='new';render();createTrip(p.name,p.curs);return}
  render();scrollTo(0,0);toast(`Hoş geldin ${first(S.me.name)}!`);setTimeout(offerBio,900)}
async function pwReset(){const a=S.acct||(S.acct={mode:'login'});const em=($('#ac-email')?.value||'').trim().toLowerCase();a.email=em;a.pw=$('#ac-pw')?.value||'';
  if(!emailOk(em)){S.fe['ac-email']=em?'E-posta adresi hatalı görünüyor, örn. ad@mail.com':'Önce e-posta adresini yaz, bağlantıyı oraya gönderelim.';render();setTimeout(()=>$('#ac-email')?.focus(),30);return}
  delete S.fe['ac-email'];const api=AUTH.api;if(!api)return;
  try{await api.reset(em);a.info='Şifre yenileme bağlantısını e-postana gönderdik. Gelen kutunu (ve gereksiz klasörünü) kontrol et.'}catch(err){const m=AUTH_ERR(err&&err.code,'reset');S.fe[m[0]]=m[1]}
  render()}
async function doLogout(){
  try{AUTH.api&&await AUTH.api.signOut()}catch(e){}AUTH.u=null;unsubAll();S.tripId=null;
  for(const k of['tk_profile','tk_joined','tk_trip','tk_tl','tk_auth_at','tk_bio','tk_bio_asked'])ls.set(k,'');S.me=null;S.locked=null;setJoined([]);syncTrips();S.trips=[];S.pending=null;S.view='trips';render();scrollTo(0,0);toast('Çıkış yapıldı')}
async function delAccount(){const D=S.delAcct;if(!D||D.busy)return;const pw=$('#del-pw')?.value||'';D.pin=pw;
  if(!/^\d{6}$/.test(pw)){S.fe['del-pw']=pw?'Şifre 6 rakam olmalı. Şu an '+pw.length+' rakam var.':'Hesabı silmek için şifreni yaz.';renderSheet();setTimeout(()=>$('#del-pw')?.focus(),30);return}
  delete S.fe['del-pw'];D.busy=true;renderSheet();
  try{await AUTH.api.signIn(AUTH.u.email,pw)}catch(e){D.busy=false;D.pin='';const m=AUTH_ERR(e&&e.code,'login');S.fe['del-pw']=m[1]==='E-posta ya da şifre yanlış.'?'Şifre yanlış.':m[1];renderSheet();setTimeout(()=>$('#del-pw')?.focus(),30);return}
  try{const d=userDoc();if(d)await d.delete()}catch(e){}
  try{await AUTH.api.deleteMe()}catch(e){D.busy=false;S.fe['del-pw']='Hesap şu an silinemedi. İnternet bağlantını kontrol edip tekrar dene.';renderSheet();return}
  S.delAcct=null;renderSheet();AUTH.u=null;unsubAll();S.tripId=null;
  for(const k of['tk_profile','tk_joined','tk_trip','tk_tl','tk_auth_at','tk_bio','tk_bio_asked','tk_seen'])ls.set(k,'');S.me=null;S.locked=null;S.feed=null;setJoined([]);syncTrips();S.trips=[];S.pending=null;S.view='trips';render();scrollTo(0,0);toast('Hesabın silindi')}
function logout(){ask('Çıkış yap','Bu telefonda oturumun kapanır. Defterlerin hesabında durur, tekrar giriş yapınca geri gelir.',doLogout,'Çıkış yap')}
const acctCard=()=>AUTH.u?`<div class="card" style="gap:16px"><div class="col" style="gap:4px"><span class="lbl">Hesap</span><span class="small" style="word-break:break-all">${esc(AUTH.u.email||'')}</span></div>${BIO_OK?`<div class="row" style="gap:12px"><b class="grow">${bioName()} ile aç</b><button type="button" class="sw" role="switch" aria-checked="${!!bioCred()}" aria-label="${bioName()} ile aç" data-act="biotoggle"></button></div>`:''}<button type="button" class="btn dashed w" data-act="logout">Çıkış yap</button><button type="button" class="lnk delacct" data-act="delacct">Hesabı sil</button></div>`
  :AUTH.ready?`<div class="card" style="gap:12px"><div class="col" style="gap:4px"><b>Hesabın yok</b><span class="small">Hesap oluşturursan telefonun değişse ya da uygulamayı silsen de defterlerin kaybolmaz.</span></div><button type="button" class="btn w" data-act="acctlink">Hesap oluştur</button></div>`:'';


/* ---------- e-posta doğrulama ve maildeki bağlantılar ----------
   Maildeki bağlantılar Firebase'in sayfasına değil uygulamaya gelir (?mode=verifyEmail|resetPassword&oobCode=…).
   Android'de kurulu uygulama bağlantıyla doğrudan açılır. iPhone'da Safari'de açılır; uygulamaya dönülünce doğrulama kendiliğinden algılanır. */
const ACT=(()=>{try{const q=new URLSearchParams(location.search);const m=q.get('mode'),c=q.get('oobCode');if(m&&c){history.replaceState(null,'',location.pathname);return{mode:m,code:c}}}catch(e){}return null})();
const MAILIC='<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="6" y="14" width="52" height="38" rx="8" fill="var(--card2)" stroke="var(--ink)" stroke-width="3"/><path d="M9 19l23 17 23-17" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="16" r="9" fill="var(--gold)"/></svg>';
let vTimer=null;
function startVerify(sendNow){S.vf={sentAt:sendNow?Date.now():(S.vf&&S.vf.sentAt)||0,err:''};S.view='verify';
  if(sendNow&&AUTH.api&&AUTH.api.sendVerification)AUTH.api.sendVerification().catch(()=>{});
  render();scrollTo(0,0);clearInterval(vTimer);vTimer=setInterval(()=>{if(S.view!=='verify'){clearInterval(vTimer);return}checkVerified(false);const r=$('#vresend');if(r)r.outerHTML=resendBtn()},4000)}
const resendLeft=()=>Math.max(0,60-Math.floor((Date.now()-((S.vf&&S.vf.sentAt)||0))/1000));
const resendBtn=()=>{const l=resendLeft();return `<button type="button" id="vresend" class="lnk" style="align-self:center" data-act="vresend" ${l?'disabled aria-disabled="true"':''}>${l?`Tekrar gönder <span class="soft">(${l} sn)</span>`:'Bağlantıyı tekrar gönder'}</button>`};
async function checkVerified(manual){if(!AUTH.api||!AUTH.u)return;let u=null;try{u=await AUTH.api.reload()}catch(e){if(manual){S.vf.err='Kontrol edemedik. İnterneti kontrol edip tekrar dene.';render()}return}
  if(u)AUTH.u=u;if(u&&u.verified){clearInterval(vTimer);S.vf=null;toast('E-postan doğrulandı');afterAuth();return}
  if(manual){S.vf.err='Henüz doğrulanmamış görünüyor. Maildeki bağlantıya bastın mı? Gelmediyse gereksiz klasörüne de bak.';render()}}
function vVerify(){const v=S.vf||{};const em=AUTH.u&&AUTH.u.email||'';
  return `${topBar('E-postanı doğrula',S.pending&&S.pending.type==='join'?esc(S.pending.name+' defterine katılıyorsun'):'Son bir adım','','vback')}
  <div class="col" style="gap:24px;align-items:center;text-align:center;padding-top:16px">
    ${MAILIC}
    <div class="col" style="gap:8px"><p style="margin:0;font-size:16px;line-height:1.5"><b>${esc(em)}</b> adresine bir doğrulama bağlantısı gönderdik.</p></div>
    ${v.err?`<p class="err" role="alert" style="margin:0;justify-content:center">${esc(v.err)}</p>`:''}
    ${window.__PROTO?`<button type="button" class="btn dashed w" style="font-size:14px;color:var(--gold);border-color:rgba(255,209,102,.5)" data-act="protoverify">Prototip: maildeki bağlantıya bas</button>`:''}
    <div class="col" style="gap:4px;align-items:center">${resendBtn()}<button type="button" class="lnk" data-act="vchange">E-postayı değiştir</button></div>
  </div>
  <button class="fab" type="button" data-act="vcheck">Doğruladım</button>`}
async function runAction(){const a=ACT;if(!a)return;S.first=false;const api=await Promise.race([authReady,new Promise(r=>setTimeout(()=>r(null),10000))]);
  if(a.mode==='verifyEmail'){S.view='actdone';S.act={kind:'verify',busy:true};render();
    try{await api.applyCode(a.code);S.act={kind:'verify',ok:true};if(AUTH.u){try{const u=await api.reload();if(u)AUTH.u=u}catch(e){}}}
    catch(e){S.act={kind:'verify',ok:false}}render()}
  else if(a.mode==='resetPassword'){S.view='newpw';S.np={code:a.code,busy:true};render();
    try{S.np.email=await api.verifyReset(a.code);S.np.busy=false}catch(e){S.np={bad:true}}render();setTimeout(()=>$('#np-pw')?.focus(),80)}}
function vActDone(){const a=S.act||{};const ok=a.ok;
  if(a.busy)return `<div class="col" style="gap:16px;align-items:center;text-align:center;padding-top:96px"><span class="mut">Doğrulanıyor…</span></div>`;
  return `<div class="col" style="gap:24px;align-items:center;text-align:center;padding-top:64px">
    ${ok?svgBox('m3',140):MAILIC}
    <div class="col" style="gap:8px"><h1 style="font-size:24px;margin:0">${ok?'E-postan doğrulandı':'Bu bağlantı artık geçerli değil'}</h1>
    ${ok?'':'<p class="small" style="margin:0">'+'Süresi dolmuş ya da daha önce kullanılmış olabilir. Uygulamada "Bağlantıyı tekrar gönder"e basıp yenisini iste.</p>'}</div></div>
  <button class="fab" type="button" data-act="actcont">${ok&&AUTH.u&&!S.me?'Devam et':'Amel Defteri\'ni aç'}</button>`}
function vNewPw(){const n=S.np||{};
  if(n.bad)return `<div class="col" style="gap:24px;align-items:center;text-align:center;padding-top:64px">${MAILIC}<div class="col" style="gap:8px"><h1 style="font-size:24px;margin:0">Bu bağlantı artık geçerli değil</h1><p class="small" style="margin:0">Süresi dolmuş ya da kullanılmış olabilir. Girişte "Şifremi unuttum"a basıp yenisini iste.</p></div></div><button class="fab" type="button" data-act="login">Giriş yap</button>`;
  const eP=fe('np-pw');
  return `<div class="top"><div class="ttl"><b>Yeni şifre belirle</b>${n.email?`<span>${esc(n.email)}</span>`:''}</div></div>
  <form id="fnewpw" class="col" style="gap:24px" novalidate>
    <div class="fld"><label for="np-pw">Yeni şifre</label><div class="box clrskip ${eP?'bad':''}"><input id="np-pw" class="pin" type="${n.show?'text':'password'}" passwordrules="required: digit; minlength: 6; maxlength: 6;" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="new-password" value="${esc(n.pw||'')}" placeholder="6 rakam" ${eP?'aria-invalid="true"':''}><button type="button" class="eyebtn" data-act="npshow" aria-label="${n.show?'Şifreyi gizle':'Şifreyi göster'}" aria-pressed="${n.show?'true':'false'}">${n.show?EYEOFF:EYE}</button></div>${feHtml('np-pw')}</div>
    <button class="fab" type="submit" ${n.busy?'disabled aria-busy="true"':''}>${n.busy?'Bekle…':'Şifreyi kaydet'}</button></form>`}
async function submitNewPw(){const n=S.np||{};const pw=$('#np-pw')?.value||'';n.pw=pw;
  {const pe=pinErr(pw,true);if(pe){S.fe['np-pw']=pe;render();setTimeout(()=>$('#np-pw')?.focus(),30);return}}
  delete S.fe['np-pw'];n.busy=true;render();
  try{await AUTH.api.confirmReset(n.code,pw)}catch(e){n.busy=false;const c=String(e&&e.code||'');S.fe['np-pw']=c.includes('weak')?'Bu şifre kabul edilmedi. Başka 6 rakam seç.':c.includes('expired')||c.includes('invalid-action')?'Bağlantının süresi dolmuş. Girişte "Şifremi unuttum"a basıp yenisini iste.':'Kaydedemedik, bir kez daha dener misin?';render();return}
  // yeni şifreyle hemen giriş yap
  try{AUTH.flow=true;await AUTH.api.signIn(n.email,pw);markAuth();S.np=null;toast('Şifren değişti');await afterAuth()}catch(e){AUTH.flow=false;S.np=null;S.acct={mode:'login',email:n.email};S.view='account';render();toast('Şifren değişti, şimdi giriş yap')}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(S.view==='verify')checkVerified(false);checkLock()});


/* ---------- kişi ekleme: Android'de rehberden, iPhone'da ad + telefon (elle sadece isim yok) ----------
   Rehberden gelen kişi rehberdeki adıyla geçici olarak eklenir. O kişi katılınca telefon numarası eşleşir ve kendi adıyla güncellenir. */
const ICO_SIGNUP='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/></svg>';
const ICO_LOGIN='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M3 12h12M11 8l4 4-4 4"/></svg>';
const CHEVD='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const hasContacts=()=>!window.__IOS&&('contacts' in navigator)&&navigator.contacts&&typeof navigator.contacts.select==='function';
const myDial=()=>S.me&&S.me.phone?dialOf(S.me.phone):'90';
const telDigits=v=>String(v||'').replace(/\D/g,'');
const samePhone=(a,b)=>{a=telDigits(a);b=telDigits(b);return !!a&&a===b};
function telFromContact(raw){const v=String(raw||'').replace(/[^\d+]/g,'');if(!v)return '';if(v.startsWith('+'))return v.slice(1);if(v.startsWith('00'))return v.slice(2);return buildPhone(myDial(),v)}
async function addPeople(list,ctx){const tid=S.tripId;const added=[],already=[];
  for(const c of list){const ex=S.people.find(p=>samePhone(p.phone,c.phone));if(ex){already.push(ex);continue}
    try{const r=await S.db.collection(`trips/${tid}/people`).add({name:c.name,phone:c.phone,src:c.src||'',addedBy:S.me?S.me.id:'',createdAt:Date.now()});added.push(r.id)}catch(e){}}
  if(ctx==='form'&&S.form){S.form.parts=[...new Set([...S.form.parts,...added,...already.map(p=>p.id)])];delete S.fe.parts}
  return{added,already}}
async function addPerson(ctx){if(!S.canWrite)return;
  if(hasContacts()){let cs=[];try{cs=await navigator.contacts.select(['name','tel'],{multiple:true})}catch(e){return}
    if(!cs||!cs.length)return;const ok=[],noTel=[];
    for(const c of cs){const name=String((c.name&&c.name[0])||'').trim().slice(0,40);const tel=telFromContact(c.tel&&c.tel[0]);if(!tel){noTel.push(name||'Bir kişi');continue}ok.push({name:name||fmtPhone(tel),phone:tel,src:'rehber'})}
    const r=await addPeople(ok,ctx);if(ctx==='form')renderSheet();else render();
    toast([r.added.length?`${r.added.length} kişi eklendi`:'',r.already.length?`${r.already.map(p=>first(p.name)).join(', ')} zaten defterde`:'',noTel.length?`${noTel.join(', ')}: rehberde numarası yok`:''].filter(Boolean).join(' · ')||'Kimse eklenmedi');return}
  S.addP={ctx,name:'',phone:'',dial:myDial()};for(const k of Object.keys(S.fe))if(/^ap-/.test(k))delete S.fe[k];renderSheet();setTimeout(()=>$('#ap-name')?.focus(),260)}
function addPSheet(){const a=S.addP;const di=dialInfo(a.dial);const eN=fe('ap-name'),eP=fe('ap-phone');
  return `<div class="ov" data-act="apclose"><form class="sheet anim" id="faddp" role="dialog" aria-modal="true" aria-label="Kişi ekle" novalidate><h3>Kişi ekle</h3>
  <div class="fld"><label for="ap-name">Ad</label><div class="box ${eN?'bad':''}"><input id="ap-name" value="${esc(a.name)}" maxlength="40" autocomplete="off" placeholder="Örn. Ufuk" ${eN?'aria-invalid="true"':''}></div>${feHtml('ap-name')}</div>
  <div class="fld"><label for="ap-phone">Telefon</label><div class="box ${eP?'bad':''}"><button type="button" class="pre prebtn" data-act="apdial" aria-label="Ülke kodu: ${esc(di[1])} +${a.dial}. Değiştir"><span class="flag" aria-hidden="true">${isoFlag(di[0])}</span>+${a.dial}${CHEVD}</button><input id="ap-phone" value="${esc(a.phone)}" type="tel" inputmode="tel" autocomplete="off" placeholder="${a.dial==='90'?'5xx xxx xx xx':lenTxt(a.dial)+', ülke kodu olmadan'}" ${eP?'aria-invalid="true"':''}></div>${feHtml('ap-phone')}</div>
  <button class="btn w" type="submit">Ekle</button><button class="btn ghost w" type="button" data-act="apclose2">Vazgeç</button></form></div>`}
async function submitAddP(){const a=S.addP;a.name=($('#ap-name')?.value||'').trim().replace(/\s+/g,' ');a.phone=$('#ap-phone')?.value||'';
  const e={};if(a.name.length<2)e['ap-name']='Adını yaz.';const pe=phoneErr(a.dial,a.phone);if(pe)e['ap-phone']=pe;
  const tel=buildPhone(a.dial,a.phone);if(!pe){const ex=S.people.find(p=>samePhone(p.phone,tel));if(ex)e['ap-phone']=`Bu numara defterde zaten var: ${ex.name}.`}
  for(const k of['ap-name','ap-phone']){if(e[k])S.fe[k]=e[k];else delete S.fe[k]}
  if(Object.keys(e).length){renderSheet();setTimeout(()=>$('#'+Object.keys(e)[0])?.focus(),30);return}
  const ctx=a.ctx;S.addP=null;await addPeople([{name:a.name,phone:tel,src:'elle'}],ctx);renderSheet();if(ctx!=='form')render();toast(`${first(a.name)} eklendi`)}
const addChip=ctx=>S.canWrite?`<button type="button" class="chip addp" data-act="addperson" data-id="${ctx}" aria-label="Kişi ekle">${I.plus||'+'}${hasContacts()?'Rehberden ekle':'Kişi ekle'}</button>`:'';


/* ---------- haftalık oturum + Face ID / parmak izi ile açma ----------
   Firebase oturumu cihazda kalır; uygulama ise son girişten 7 gün sonra kilitlenir. Kilit, cihazın Face ID / parmak izi (WebAuthn, platform doğrulayıcı) ya da 6 haneli şifreyle açılır. */
const WEEK=7*864e5;
const authAt=()=>+(ls.get('tk_auth_at')||0);
const markAuth=()=>ls.set('tk_auth_at',String(Date.now()));
const bioName=()=>window.__PROTO||/iPhone|iPad|Macintosh/.test(navigator.userAgent)?'Face ID':'Parmak izi';
const BIOIC='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9.5v1M15 9.5v1M12 9v4h-1M9.5 15.5a3.5 3.5 0 0 0 5 0"/></svg>';
let BIO_OK=null;
async function bioAvailable(){if(BIO_OK!==null)return BIO_OK;try{BIO_OK=!!(window.__bio?await window.__bio.available():(window.PublicKeyCredential&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()))}catch(e){BIO_OK=false}return BIO_OK}
const bioCred=()=>{try{const b=JSON.parse(ls.get('tk_bio')||'null');return b&&AUTH.u&&b.uid===AUTH.u.uid?b:null}catch(e){return null}};
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))),unb64=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
async function bioEnable(){if(!AUTH.u)return false;try{let id;
  if(window.__bio)id=await window.__bio.create();
  else{const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Amel Defteri'},user:{id:rnd(16),name:AUTH.u.email||'kullanici',displayName:(S.me&&S.me.name)||AUTH.u.email||'Amel Defteri'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000}});id=b64(c.rawId)}
  if(!id)return false;ls.set('tk_bio',JSON.stringify({uid:AUTH.u.uid,id}));return true}catch(e){return false}}
async function bioCheck(){const b=bioCred();if(!b)return false;try{if(window.__bio)return await window.__bio.get();
  await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:unb64(b.id)}],userVerification:'required',timeout:60000}});return true}catch(e){return false}}
async function offerBio(){if(!AUTH.u||!S.me||bioCred()||ls.get('tk_bio_asked')==='1'||S.confirm)return;if(!(await bioAvailable()))return;ls.set('tk_bio_asked','1');
  ask(`${bioName()} ile açılsın mı?`,`Oturum haftada bir yenilenir. Şifre yerine ${bioName()} kullanılır.`,async()=>{if(await bioEnable()){toast(`${bioName()} açıldı`);render()}else toast(`${bioName()} açılamadı`)},'Aç')}
function checkLock(){if(!AUTH.u||AUTH.u.verified===false||!S.me||S.locked)return;const at=authAt();if(!at){markAuth();return}
  if(Date.now()-at>WEEK){S.locked={pin:'',err:''};S.form=null;S.joinOpen=false;S.addP=null;renderSheet();render();if(bioCred())setTimeout(unlockBio,350)}}
function unlocked(){markAuth();S.locked=null;delete S.fe['lk-pw'];render();toast(`Tekrar hoş geldin ${first(S.me.name)}`)}
async function unlockBio(){if(!S.locked)return;S.locked.err='';render();if(await bioCheck())unlocked();else if(S.locked){S.locked.err=`${bioName()} doğrulanamadı. Şifrenle aç.`;render();setTimeout(()=>$('#lk-pw')?.focus(),60)}}
async function unlockPin(){const L=S.locked;if(!L)return;const pw=$('#lk-pw')?.value||'';L.pin=pw;const pe=pinErr(pw,false);if(pe){S.fe['lk-pw']=pe;render();setTimeout(()=>$('#lk-pw')?.focus(),30);return}
  delete S.fe['lk-pw'];L.busy=true;render();
  try{await AUTH.api.signIn(AUTH.u.email,pw);unlocked()}catch(e){L.busy=false;L.pin='';const m=AUTH_ERR(e&&e.code,'login');S.fe['lk-pw']=m[1]==='E-posta ya da şifre yanlış.'?'Şifre yanlış.':m[1];render();setTimeout(()=>$('#lk-pw')?.focus(),30)}}
function vLock(){const L=S.locked;const has=!!bioCred();const eP=fe('lk-pw');
  return `<div class="col" style="gap:24px;align-items:center;text-align:center;padding-top:48px">${logo(72)}<div class="col" style="gap:4px"><h1 style="font-size:24px;margin:0">Tekrar hoş geldin ${esc(first(S.me.name))}</h1><span class="small">${esc(AUTH.u.email||'')}</span></div></div>
  <form id="flock" class="col" style="gap:24px" novalidate>
    ${has?`<button type="button" class="btn w" data-act="lkbio">${BIOIC}${bioName()} ile aç</button>`:''}
    ${L.err&&!eP?`<p class="err" role="alert" style="margin:0">${esc(L.err)}</p>`:''}
    <div class="fld"><label for="lk-pw">Şifre</label><div class="box clrskip ${eP?'bad':''}"><input id="lk-pw" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="current-password" value="${esc(L.pin||'')}" placeholder="6 rakam" ${eP?'aria-invalid="true"':''}></div>${feHtml('lk-pw')}</div>
    <button type="button" class="lnk" style="align-self:center" data-act="lkother">Başka hesapla giriş yap</button>
    <button class="fab ${has?'ghost':''}" type="submit" ${L.busy?'disabled aria-busy="true"':''}>${L.busy?'Bekle…':'Şifreyle aç'}</button></form>`}

function getJoined(){try{const j=JSON.parse(ls.get('tk_joined')||'null');if(Array.isArray(j))return j.filter(x=>typeof x==='string')}catch(e){}
  const last=ls.get('tk_trip');return last?[last]:[]}
function setJoined(j){S.joined=[...new Set(j)];ls.set('tk_joined',JSON.stringify(S.joined));syncUser()}
const tripData={},tripSubs={};
function syncTrips(){
  for(const id of Object.keys(tripSubs))if(!S.joined.includes(id)){try{tripSubs[id]()}catch(e){};delete tripSubs[id];delete tripData[id]}
  for(const id of S.joined)if(!tripSubs[id]){
    tripSubs[id]=S.db.doc(`trips/${id}`).onSnapshot(s=>{
      if(s.exists){tripData[id]={id,...s.data()};ensureCode(id)}
      else if(!s.metadata||!s.metadata.fromCache){delete tripData[id];setJoined(S.joined.filter(x=>x!==id));syncTrips()}
      tripsChanged()},e=>{S.err='okuma: '+(e.code||e.message);tripsChanged()})}
  tripsChanged()}
function tripsChanged(){S.trips=S.joined.map(id=>tripData[id]).filter(Boolean).sort((a,b)=>(+b.createdAt||0)-(+a.createdAt||0));
  if(S.joined.every(id=>tripData[id]||!tripSubs[id])||S.trips.length){S.loading=false;S.slow=false}
  if(S.first&&S.trips.length&&S.me&&!S.pendingCode&&!S.fresh){S.first=false;const last=ls.get('tk_trip');if(last&&tripData[last]&&!S.tripId){openTrip(last,'main');return}}
  if(S.tripId&&!trip()&&!S.joined.includes(S.tripId)){leaveTrip();return}
  if(S.dirty)return;render();if((S.form||S.curSheet==='tripcur')&&!S.confirm)renderSheet()}
const newCode=()=>String(100000+Math.floor((crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]/4294967296:Math.random())*900000));
const timed=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j({code:'zaman aşımı'}),ms||15000))]);
async function claimCode(tripId){
  for(let i=0;i<8;i++){const c=newCode();const ref=S.db.doc(`codes/${c}`);const g=await timed(ref.get());
    if(!g.exists){await timed(ref.setWait({tripId,createdAt:Date.now()}));return c}}
  throw{code:'kod üretilemedi'}}
const coding={};
async function ensureCode(id){const t=tripData[id];if(!t||t.code||coding[id])return;coding[id]=true;
  try{const c=await claimCode(id);await timed(S.db.doc(`trips/${id}`).setWait({code:c},true))}catch(e){coding[id]=false}}
async function init(){
  S.pushToken=ls.get('tk_push')||null;try{S.oldTokens=JSON.parse(ls.get('tk_push_old')||'[]')}catch(e){S.oldTokens=[]}
  setTimeout(refreshPush,1500);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshPush()});
  if(OLDHASH){try{history.replaceState(null,'',location.pathname)}catch(e){}}
  S.db=await Promise.race([dbReady,new Promise(r=>setTimeout(()=>r(null),15000))]);
  if(!S.db){S.loading=false;S.err='Bağlantı kurulamadı. İnterneti kontrol edip uygulamayı yeniden aç.';render();return}
  setJoined(getJoined());
  if(ACT)runAction();
  bioAvailable().then(()=>{if(S.view==='profile')render()});
  Promise.race([authReady,new Promise(r=>setTimeout(()=>r(null),10000))]).then(api=>{if(!api){AUTH.api=false;AUTH.ready=true;render();return}AUTH.api=api;api.onChange(onAuth)});
  if(!S.joined.length){S.loading=false;render();return}
  setTimeout(()=>{if(S.loading){S.slow=true;render()}},8000);
  syncTrips()}

function checkMe(){const id=S.tripId;if(!S.me||!id||S.peopleReady!==id)return;const base=`trips/${id}`;
  const mine=S.people.find(x=>x.uid===S.me.id);
  if(mine){syncToken();if(!S.synced[id]&&((mine.phone||'')!==(S.me.phone||'')||(mine.iban||'')!==(S.me.iban||'')||JSON.stringify(mine.ibans||[])!==JSON.stringify(S.me.ibans||[])||(mine.photo||'')!==(S.me.photo||''))){S.synced[id]=1;S.db.doc(`${base}/people/${mine.id}`).update({phone:S.me.phone||'',iban:S.me.iban||'',ibans:S.me.ibans||[],photo:S.me.photo||''})}}
  else if(!S.asked[id]&&S.canWrite){S.asked[id]=1;
    // Adı listede birebir varsa sormadan bağla; boşta kimse yoksa kendini ekle; sadece emin olamazsak sor
    const nm=x=>String(x||'').trim().replace(/\s+/g,' ').toLocaleLowerCase('tr-TR');const free=S.people.filter(p=>!p.uid);
    const byTel=free.filter(p=>samePhone(p.phone,S.me.phone));const exact=free.filter(p=>nm(p.name)===nm(S.me.name));
    if(byTel.length===1){linkPerson(byTel[0].id)}
    else if(exact.length===1){linkPerson(exact[0].id)}
    else{addMe()}}}
function linkPerson(pid){const tid=S.tripId;if(!tid||!S.me)return;w(()=>S.db.doc(`trips/${tid}/people/${pid}`).update({uid:S.me.id,name:S.me.name,phone:S.me.phone||'',iban:S.me.iban||'',ibans:S.me.ibans||[],photo:S.me.photo||''}))}
async function joinCode(c){S.pendingCode=null;toast('Defter aranıyor…');
  try{const g=await timed(S.db.doc(`codes/${c}`).get());if(!g.exists||!g.data().tripId){S.joinOpen=true;renderSheet();setFE('jcode','Bu kodla bir defter bulamadık. Rakamları kontrol eder misin?');return}
    const id=g.data().tripId;const t=await timed(S.db.doc(`trips/${id}`).get());if(!t.exists){S.joinOpen=true;renderSheet();setFE('jcode','Bu defter silinmiş.');return}
    const already=S.joined.includes(id);tripData[id]={id,...t.data()};setJoined([...S.joined,id]);syncTrips();S.joinOpen=false;renderSheet();openTrip(id,'main');
    toast(already?`${t.data().name} açıldı`:`${t.data().name} defterine katıldın`)}
  catch(e){toast(e&&e.code==='permission-denied'?'Firestore kuralları güncellenmeli':'Katılamadık: '+((e&&e.code)||'interneti kontrol et'))}}
function addMe(){if(!S.me||!S.tripId)return;const tid=S.tripId;
  if(S.people.some(p=>p.uid===S.me.id))return;
  w(()=>S.db.collection(`trips/${tid}/people`).add({name:S.me.name,uid:S.me.id,phone:S.me.phone||'',iban:S.me.iban||'',ibans:S.me.ibans||[],photo:S.me.photo||'',createdAt:Date.now()}))}
function addPay(x,pend){const t=trip();notifyTrip(t?t.name:'Amel Defteri',pend?`${pFirst(x.from)}, ${ea(pFirst(x.to))} ${money(x.amt,x.cur||'TRY')} ödediğini bildirdi`:`${pFirst(x.from)}, ${ela(pFirst(x.to))} ödeşti: ${money(x.amt,x.cur||'TRY')}`);
  return S.db.collection(`trips/${S.tripId}/expenses`).add({type:'pay',cur:x.cur||'TRY',amount:Math.round(x.amt*100)/100,payer:x.from,parts:[x.to],title:'',cat:'odeme',date:today(),by:myPid()||'',mode:S.tlNow?'tl':'',...(pend?{pend:true}:{}),createdAt:Date.now()})}
function glint(){const g=document.querySelector('.halo-glint');if(g){g.classList.remove('halo-glint');void g.offsetWidth;g.classList.add('halo-glint')}}
/* ---------- olaylar ---------- */
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.dirty)render()},0));
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target;
  if(f.id==='ftrip'){const n=$('#tname').value.trim();S.terr=n?null:'Deftere bir ad ver.';if(!S.newCurs.length)S.newCurs=['TRY'];
    if(!n||!S.newCurs.length){S.newName=$('#tname').value;render();return setTimeout(()=>{if(!n)$('#tname')?.focus();else document.querySelector('#tcur .chip')?.focus()},30)}$('#tname').blur();
    if(!S.me){S.pending={type:'new',name:n,curs:[...S.newCurs]};gateProfile();return}
    createTrip(n,[...S.newCurs],f.querySelector('button[type=submit]'))}
  if(f.id==='fprofile')saveProfile();
  if(f.id==='facct')submitAcct();
  if(f.id==='flock')unlockPin();
  if(f.id==='fdel')delAccount();
  if(f.id==='fnewpw')submitNewPw();
  if(f.id==='fjoin'){const i=$('#jcode'),c=i.value.replace(/\D/g,'');if(c.length!==6){setFE('jcode','Kod 6 haneli olmalı. Şu an '+c.length+' rakam var.');return i.focus()}
    i.blur();if(S.me)return joinCode(c);
    // profil yoksa önce kodu doğrula, sonra adını sor
    (async()=>{try{const g=await timed(S.db.doc(`codes/${c}`).get());if(!g.exists||!g.data().tripId)return setFE('jcode','Bu kodla bir defter bulamadık. Rakamları kontrol eder misin?');
      const t=await timed(S.db.doc(`trips/${g.data().tripId}`).get());if(!t.exists)return setFE('jcode','Bu defter silinmiş.');
      S.pending={type:'join',code:c,name:t.data().name};S.joinOpen=false;renderSheet();gateProfile()}catch(e){toast('Kodu kontrol edemedik, interneti kontrol et')}})()}
  if(f.id==='faddp'){submitAddP();return}
  if(f.id==='fperson'){const i=$('#pnew'),n=i.value.trim();if(!n)return;
    if(S.people.some(p=>p.name.toLocaleLowerCase('tr-TR')===n.toLocaleLowerCase('tr-TR')))return setFE('pnew','Bu isim listede zaten var.');
    i.value='';w(()=>S.db.collection(`trips/${S.tripId}/people`).add({name:n,createdAt:Date.now()}))}
  if(f.id==='fexp'){S.form&&S.form.step&&S.form.step!=='sum'?stepNext():saveExp()}});
function gateProfile(){if(!AUTH.u&&AUTH.api!==false){S.acct=null;openAcct('signup');return}if(AUTH.u&&AUTH.u.verified===false){startVerify(false);return}S.view='profile';S.perr={};for(const k of Object.keys(S.fe))if(/^(pf-|acct-)/.test(k))delete S.fe[k];S.pf=null;render();scrollTo(0,0);setTimeout(()=>$('#pf-name')?.focus(),80)}
function createTrip(n,curs,btn){if(btn)btn.disabled=true;toast('Defter açılıyor…');
    (async()=>{try{const id=S.db.collection('trips').doc().id;const code=await claimCode(id);
      await timed(S.db.doc(`trips/${id}`).setWait({name:n,code,disp:'TRY',currencies:curs,rates:Object.fromEntries(curs.filter(k=>k!=='TRY').map(k=>[k,DEF[k]])),createdAt:Date.now()}));S.newCurs=[];S.newName='';
      setJoined([...S.joined,id]);syncTrips();tripData[id]=tripData[id]||{id,name:n,code,createdAt:Date.now()};openTrip(id,'created')}
    catch(e){toast(e&&e.code==='permission-denied'?'Firestore kuralları güncellenmeli':'Oluşturamadık: '+((e&&e.code)||'interneti kontrol et'))}
    if(btn)btn.disabled=false})()}
function pfCheck(k,v){v=String(v||'');
  if(k==='name')return v.trim().replace(/\s+/g,' ').length<2?'Adını ve soyadını yaz.':null;
  if(k==='phone')return phoneErr((S.pf&&S.pf.dial)||'90',v);
  if(k==='iban'){let ib=normIban(v);if(!ib)return null;if(!/^[A-Z]{2}/.test(ib))ib='TR'+ib;return ibanOk(ib)?null:'Bu IBAN tutmuyor, bir rakam eksik ya da yanlış olabilir. Boş da bırakabilirsin.'}return null}
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.pastepop'))e.preventDefault()},true);
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.id&&t.id.startsWith('acct-v-')){const pp=t.parentElement.querySelector('.pastepop');if(pp)pp.hidden=!!t.value}});
document.addEventListener('focusout',e=>{const t=e.target;if(t&&t.id&&t.id.startsWith('acct-v-')){const pp=t.parentElement.querySelector('.pastepop');setTimeout(()=>{if(pp&&document.activeElement!==pp)pp.hidden=true},150);if(t.value.trim()){t.value=fmtAcct(t.value);{const n=$('#acct-n-'+t.id.slice(7));if(n&&!n.value.trim()&&bankOf(t.value))n.value=bankOf(t.value)}syncAcctInputs();const m=acctErr(t.value);if(m)setFE(t.id,m);else clearFE(t.id)}}
  if(t&&t.id&&/^pf-(name|phone)$/.test(t.id)&&t.value.trim()){const m=pfCheck(t.id.slice(3),t.value);if(m)setFE(t.id,m);else clearFE(t.id)}});
function saveProfile(){{syncAcctInputs();const raw={name:$('#pf-name').value,phone:$('#pf-phone').value};const accts=pfAccts();
    const name=raw.name.trim().replace(/\s+/g,' ');const dialC=(S.pf&&S.pf.dial)||'90';const phone=buildPhone(dialC,raw.phone);
    const e={};if(name.length<2)e.name='Adını ve soyadını yaz.';
    {const pe=phoneErr(dialC,raw.phone);if(pe)e.phone=pe}
    const ae={};accts.forEach((a,i)=>{const m=acctErr(a.v);if(m)ae['acct-v-'+i]=m});for(const k of Object.keys(S.fe))if(k.startsWith('acct-v-')&&!ae[k])delete S.fe[k];Object.assign(S.fe,ae);
    S.pf={...(S.pf||{}),...raw};
    for(const k of['name','phone']){if(e[k])S.fe['pf-'+k]=e[k];else delete S.fe['pf-'+k]}if(Object.keys(e).length||Object.keys(ae).length){render();const k=Object.keys(e)[0];setTimeout(()=>(k?$('#pf-'+k):$('#'+Object.keys(ae)[0]))?.focus(),30);return}
    const ibans=accts.map(a=>({name:(a.name||'').trim()||bankOf(a.v),v:normIban(a.v)})).filter(a=>a.v);const iban=ibans[0]?ibans[0].v:'';
    const photo=S.pf.photo!==undefined?S.pf.photo:(S.me&&S.me.photo)||'';
    const isNew=!S.me;S.me={id:(S.me&&S.me.id)||(AUTH.u&&AUTH.u.uid)||('u'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)),name,phone,iban,ibans,photo};
    ls.set('tk_profile',JSON.stringify(S.me));syncUser();S.synced={};S.perr={};for(const k of Object.keys(S.fe))if(/^(pf-|acct-)/.test(k))delete S.fe[k];S.pf=null;document.activeElement&&document.activeElement.blur();
    const pend=S.pending;S.pending=null;
    if(isNew){S.fresh=true;S.first=false;if(S.tripId)leaveTrip();S.view='trips'}else S.view=S.tripId?'main':'trips';
    if(pend&&pend.type==='joinopen'){render();scrollTo(0,0);S.joinOpen=true;renderSheet();toast(`Hoş geldin ${first(name)}!`);return}
    if(pend&&pend.type==='newopen'){S.view='new';render();scrollTo(0,0);setTimeout(()=>$('#tname')?.focus(),60);return}
    if(pend&&pend.type==='join'){render();joinCode(pend.code);return}
    if(pend&&pend.type==='new'){S.view='new';render();createTrip(pend.name,pend.curs);return}
    toast(isNew?`Hoş geldin ${first(name)}!`:'Profil kaydedildi');if(isNew)setTimeout(offerBio,900);
    render();scrollTo(0,0);checkMe()}}
function saveExp(){const f=S.form;const a=parseAmt(f.amount);
  const ex=formExp(f);
  for(const st of EXP_STEPS){const e=stepCheck(f,st);if(e){S.fe[e[0]]=e[1];f.step=st;f.ret=true;S.subAnim=true;renderSheet();stepFocus();return}}
  if(!canSave())return;
  const shr=sharesOf(ex),pys=paysOf(ex);const topPayer=Object.entries(pys).sort((x,y)=>y[1]-x[1])[0];
  const body={cur:f.cur,amount:ex.amount,title:f.title.trim().slice(0,TITLE_MAX),cat:f.cat||'diger',payer:topPayer?topPayer[0]:f.payer,parts:Object.keys(shr),date:f.date||today(),createdAt:Date.now()};
  if(ex.split!=='eq'){body.split=ex.split;if(ex.unit)body.unit=ex.unit;if(ex.w)body.w=ex.w;if(ex.adj)body.adj=ex.adj;if(ex.items){body.items=ex.items.filter(i=>i.amt);body.extra=ex.extra||0}}
  if(f.multi&&Object.keys(pys).length>1)body.pays=ex.pays;
  if(f.rcpts&&f.rcpts.length)body.rcpt=f.rcpts.length;
  const col=S.db.collection(`trips/${S.tripId}/expenses`);const id=f.id||col.doc().id;const isNew=!f.id;const rc=f.rcptDirty?(f.rcpts||[]):undefined;const oldN=(()=>{const o=S.expenses.find(e=>e.id===id);return o?(o.rcpt===true?1:(+o.rcpt||0)):0})();
  if(!isNew){const old=S.expenses.find(e=>e.id===id);if(old){if(old.createdAt)body.createdAt=old.createdAt;if(old.by)body.by=old.by}body.editedBy=myPid()||'';body.editedAt=Date.now()}
  else body.by=myPid()||'';
  ls.set('tk_payer',f.payer);ls.set('tk_cur',f.cur);S.form=null;renderSheet();
  w(async()=>{await col.doc(id).set(body);if(rc!==undefined){S.db.doc(`trips/${S.tripId}/receipts/${id}`).delete();for(let k=0;k<rc.length;k++)await S.db.doc(`trips/${S.tripId}/receipts/${id}-${k}`).set({img:rc[k],eid:id,n:k,by:myPid()||'',at:Date.now()});for(let k=rc.length;k<Math.max(oldN,8);k++)S.db.doc(`trips/${S.tripId}/receipts/${id}-${k}`).delete()}toast(isNew?'Deftere yazıldı':'Güncellendi');glint()});
  if(isNew){const t=trip();const c=CATS.find(x=>x[0]===body.cat);
    notifyTrip(t?t.name:'Amel Defteri',`${pFirst(body.payer)} deftere yazdı: ${body.title||(c?c[1]:'Harcama')}, ${money(body.amount,body.cur)}`)}}
// Yazarken her metin alanının sağında "tümünü sil" (×) butonu: tek, yüzen buton; DOM'u bozmaz
const CLR_TYPES=['text','tel','search','email','number','url',''];
const clrOk=t=>t&&t.tagName==='INPUT'&&!t.closest('.clrskip')&&CLR_TYPES.includes((t.getAttribute('type')||'').toLowerCase())&&!t.readOnly&&!t.disabled;
let clrT=null;const clrB=document.createElement('button');clrB.type='button';clrB.className='clrbtn';clrB.tabIndex=-1;clrB.setAttribute('aria-label','Alanı temizle');clrB.hidden=true;
clrB.innerHTML='<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" stroke="var(--bg)" stroke-width="1.8" stroke-linecap="round"/></svg>';
document.body.appendChild(clrB);
const clrPos=()=>{const t=clrT;if(!t||!t.isConnected||document.activeElement!==t||!t.value){clrB.hidden=true;if(t)t.classList.remove('hasclr');return}
  t.classList.add('hasclr');const box=t.closest('.box,.amt')||t,r=box.getBoundingClientRect(),up=t.closest('.cnt-wrap')?7:0;clrB.style.left=(r.right-42)+'px';clrB.style.top=(r.top+r.height/2-20-up)+'px';clrB.hidden=false};
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.dataset&&(t.dataset.eqw!==undefined||t.dataset.pcw!==undefined)&&!t.classList.contains('lk')){t.placeholder=t.value||'0';t.value=''}});
document.addEventListener('focusout',e=>{const t=e.target;if(t&&t.dataset&&(t.dataset.eqw!==undefined||t.dataset.pcw!==undefined)){t.placeholder='—';if(S.form)setTimeout(updSplit,0)}});
document.addEventListener('focusin',e=>{if(clrOk(e.target)){if(clrT&&clrT!==e.target)clrT.classList.remove('hasclr');clrT=e.target;clrPos()}});
document.addEventListener('focusout',e=>{if(e.target===clrT)setTimeout(clrPos,0)});
document.addEventListener('input',e=>{if(e.target===clrT)clrPos()});
document.addEventListener('scroll',()=>{if(clrT)clrPos()},true);window.addEventListener('resize',()=>{if(clrT)clrPos()});
clrB.addEventListener('pointerdown',e=>e.preventDefault());
clrB.addEventListener('click',()=>{const t=clrT;if(!t)return;t.value='';t.dispatchEvent(new Event('input',{bubbles:true}));t.focus();clrPos()});
document.addEventListener('input',ev=>{const t=ev.target;
  if(t&&t.classList&&t.classList.contains('pin')){const d=t.value.replace(/\D/g,'').slice(0,PIN_LEN);if(d!==t.value)t.value=d;if(fe(t.id)&&!pinErr(d,t.id!=='ac-pw'||(S.acct&&S.acct.mode==='signup')))clearFE(t.id)}
  if(t&&(t.id==='ac-email'||t.id==='ac-pw')&&S.acct){if(t.id==='ac-email'){S.acct.email=t.value;if(fe('ac-email')&&emailOk(t.value.trim()))clearFE('ac-email')}else{S.acct.pw=t.value;}}

  if(t.id==='famt'){const v=t.value.trim();if(v&&!parseAmt(v))setFE('famt','Sadece rakam yaz, örn. 125,50');else clearFE('famt')}
  if(t.id==='jcode')clearFE('jcode');
  if(t.id==='pnew'){const n=t.value.trim().toLocaleLowerCase('tr-TR');if(n&&S.people.some(p=>p.name.toLocaleLowerCase('tr-TR')===n))setFE('pnew','Bu isim listede zaten var.');else clearFE('pnew')}
  if(t.id==='ap-phone'&&S.addP){const lim=limitPhone(S.addP.dial,t.value);if(lim!==t.value.replace(/\D/g,'')&&lim!==t.value)t.value=lim;if(fe('ap-phone')&&!phoneErr(S.addP.dial,t.value))clearFE('ap-phone')}
  if(t.id==='ap-name'&&fe('ap-name')&&t.value.trim().length>=2)clearFE('ap-name');
  if(t.id==='pf-phone'){const dial=(S.pf&&S.pf.dial)||'90',lim=limitPhone(dial,t.value);if(lim!==t.value.replace(/\D/g,'')&&lim!==t.value){t.value=lim}const n=buildPhone(dial,t.value).slice(dial.length),[,b]=phoneLen(dial);if(n.length===b){const m=pfCheck('phone',t.value);if(m)setFE('pf-phone',m);else clearFE('pf-phone')}}
  if(t.id&&/^pf-(name|phone)$/.test(t.id)&&fe(t.id)){if(!pfCheck(t.id.slice(3),t.value))clearFE(t.id)}
  if(t.id&&t.id.startsWith('acct-v-')){const up=t.value.toUpperCase();if(up!==t.value){const p=t.selectionStart;t.value=up;try{t.setSelectionRange(p,p)}catch(e){}}syncAcctInputs();const pp=t.parentElement.querySelector('.pastepop');if(pp)pp.hidden=!!t.value;if(fe(t.id)&&!acctErr(t.value))clearFE(t.id);return}
  if(t.id==='dq'){S.dialQ=t.value;const lq=t.value.trim().toLocaleLowerCase('tr-TR').replace(/^\+/,'');let any=false;for(const r of document.querySelectorAll('#dlist .crow')){const m=!lq||r.dataset.s.includes(lq);r.hidden=!m;if(m)any=true}const n=document.querySelector('#sheet .dnone');if(n)n.hidden=any;return}
  if(t.id==='csq'){S.curSheetQ=t.value;const lq=t.value.trim().toLocaleLowerCase('tr-TR');let any=false;for(const r of document.querySelectorAll('#sheet .crow')){const m=!lq||r.dataset.s.includes(lq);r.hidden=!m;if(m)any=true}const n=document.querySelector('#sheet .cnone');if(n)n.hidden=any;return}
  if(t.dataset&&t.dataset.q){const q=t.value;S.curQ[t.dataset.q]=q;const lq=q.trim().toLocaleLowerCase('tr-TR');const pnl=t.closest('.curinner');let any=false;
    for(const c of pnl.querySelectorAll('.chip')){const m=!lq||c.dataset.s.includes(lq);c.hidden=!m;if(m)any=true}pnl.querySelector('.curnone').hidden=any;return}
  if(t.id==='tname'){S.newName=t.value;{const c=$('#tname-cnt');if(c){const r=NAME_MAX-t.value.length;c.textContent=t.value.length+'/'+NAME_MAX;c.classList.toggle('low',r<=5)}}if(S.terr&&t.value.trim()){S.terr=null;t.classList.remove('bad');t.removeAttribute('aria-invalid');document.getElementById('tname-err')?.remove()}return}
  if(t.id&&t.id.startsWith('pf-')&&t.id!=='pf-photo'){S.pf=S.pf||{};S.pf[t.id.slice(3)]=t.value;return}
  if(t.id&&t.id.startsWith('acct-n-')){syncAcctInputs();return}
  if(!S.form)return;
  if(t.id==='famt'){S.form.amount=t.value;updSplit()}
  if(t.dataset&&t.dataset.pcw!==undefined){const k=t.dataset.pcw;S.form.plock=S.form.plock||{};if(t.value.trim())S.form.plock[k]=t.value;else delete S.form.plock[k];updSplit();return}
  if(t.dataset&&t.dataset.shw!==undefined){t.value=t.value.replace(/\D/g,'').slice(0,3);S.form.shw=S.form.shw||{};S.form.shw[t.dataset.shw]=t.value;updSplit();return}
  if(t.dataset&&t.dataset.eqw!==undefined){const k=t.dataset.eqw;S.form.lock=S.form.lock||{};if(t.value.trim())S.form.lock[k]=t.value;else delete S.form.lock[k];updSplit();return}
  if(t.dataset&&t.dataset.sw!==undefined){(S.form.split==='adj'?S.form.adj:S.form.w)[t.dataset.sw]=t.value;updSplit();return}
  if(t.dataset&&t.dataset.pay!==undefined){S.form.pays[t.dataset.pay]=t.value;updSplit();return}
  if(t.dataset&&t.dataset.it!==undefined){S.form.itemsAuto=false;const it=S.form.items[+t.dataset.it];if(t.dataset.k==='q'){const v=t.value.replace(/\D/g,'').slice(0,3);if(v!==t.value)t.value=v}if(it)it[t.dataset.k]=t.value;updSplit();return}
  if(t.id==='fextra'){S.form.extra=t.value;updSplit();return}
  if(t.id==='ftitle'){S.form.title=t.value;{const c=$('#ftitle-cnt');if(c){c.textContent=t.value.length+'/'+TITLE_MAX;c.classList.toggle('low',TITLE_MAX-t.value.length<=5)}}if(!S.form.catManual){const g=guessCat(t.value);if(g&&g!==S.form.cat||g&&!S.form.catAuto){S.form.cat=g;S.form.catAuto=true;for(const b of document.querySelectorAll('#fcat [data-act=cat]')){const on=b.dataset.id===g;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}if(fe('fcat'))clearFE('fcat')}}}
  if(t.id==='fdate'){if(t.value&&t.value<=today()){S.form.date=t.value;const v=$('#fdatev');if(v)v.textContent=dateLong(t.value)}else t.value=S.form.date}updSave()});
document.addEventListener('change',async ev=>{const t=ev.target;
  if(t&&t.closest&&t.closest('.dcsel')){S.dcur=t.value;ls.set('tk_dcur',t.value);S.rateEdit=false;render();autoRates();return}
  if(t.id==='pf-photo'){const fl=t.files&&t.files[0];if(!fl)return;try{const d=await readPhoto(fl);S.pf=S.pf||{};
      savePfInputs();S.pf.photo=d;render()}catch(e){toast('Bu fotoğraf açılamadı')}t.value='';return}
  if(t.dataset.rate){const k=t.dataset.rate,v=parseAmt(t.value);if(!v){return setFE(t.id,'Geçerli bir kur yaz, örn. 16,10')}clearFE(t.id);
    if(v!==rates()[k])w(()=>S.db.doc(`trips/${S.tripId}`).update({rates:{[k]:v},ratesAt:Date.now(),ratesSrc:'elle'}));return}
  if(!t.dataset.pid)return;const n=t.value.trim();const p=S.people.find(x=>x.id===t.dataset.pid);
  if(!p)return;if(!n){t.value=p.name;return}if(n!==p.name)w(()=>S.db.doc(`trips/${S.tripId}/people/${p.id}`).update({name:n}))});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&S.dialOpen){S.dialOpen=false;renderSheet();return}
  if(ev.key==='Escape'&&S.curSheet&&!S.confirm&&!S.form){S.curSheet=null;S.curSheetQ='';renderSheet();render();return}
  if(ev.key==='Escape'&&S.msheet&&!S.form&&!S.confirm){S.msheet=null;renderSheet();return}
  if(ev.key==='Escape'&&S.meInfo){S.meInfo=false;renderSheet();return}
  if(ev.key==='Escape'&&S.curInfo){S.curInfo=false;renderSheet();return}
  if(ev.key==='Escape'&&S.delAcct&&!S.delAcct.busy){S.delAcct=null;renderSheet();return}
  if(ev.key==='Escape'&&(S.form||S.confirm||S.joinOpen)){S.confirm?S.confirm=null:S.form?S.form=null:S.joinOpen=false;renderSheet()}
  if(ev.key==='Enter'&&ev.target.dataset&&ev.target.dataset.pid)ev.target.blur()});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const act=b.dataset.act,id=b.dataset.id;
  if((act==='close'||act==='cclose'||act==='joinclose'||act==='linkclose'||act==='cursheetclose'||act==='dialclose'||act==='apclose'||act==='subclose'||((act==='delclose'||act==='curclose'||act==='meclose')&&b.classList.contains('ov')))&&ev.target!==b)return;
  const f=S.form;
  switch(act){
  case'open':openTrip(id,'main');break;
  case'onbnext':{const i=onbIndex();if(i>=ONB.length-1){ls.set('tk_onb','1');S.view=S.trips.length?'trips':'new';render();scrollTo(0,0);if(S.view==='new')setTimeout(()=>$('#tname')?.focus(),60)}else onbGo(i+1);break}
  case'onbgo':onbGo(+id);break;
  case'onbdone':ls.set('tk_onb','1');S.view='trips';render();scrollTo(0,0);break;
  case'onbshow':S.view='onb';render();scrollTo(0,0);break;
  case'home':S.view='trips';leaveTrip();break;
  case'tab':if(id==='trips'){if(S.view!=='trips'&&(S.view==='activity'||S.view==='profile'||S.view==='pend')&&S.tripId){S.view='main';render();scrollTo(0,0)}else if(S.tripId)leaveTrip();else{S.view='trips';render();scrollTo(0,0)}}
    else if(id==='activity'){S.view='activity';render();scrollTo(0,0);ls.set('tk_seen',String(Date.now()));loadFeed(true)}
    else if(id==='pend'){S.view='pend';render();scrollTo(0,0);loadFeed(true)}
    else{S.view='profile';S.perr={};for(const k of Object.keys(S.fe))if(/^(pf-|acct-)/.test(k))delete S.fe[k];S.pf=null;render();scrollTo(0,0)}break;
  case'feedopen':openTrip(id);break;
  case'pnotify':case'pok':case'pundo':case'pcopy':{const x=(S.pendL||[])[+b.dataset.i];if(!x)break;const ref=`trips/${x.tid}/expenses`;const ntf=msg=>{const sv=S.tripId;S.tripId=x.tid;try{notifyTrip(x.tname,msg)}finally{S.tripId=sv}};
    if(act==='pcopy'){try{navigator.clipboard.writeText(x.acct.v).then(()=>toast(`${x.other} hesap bilgisi kopyalandı`),()=>toast(fmtAcct(x.acct.v)))}catch(e){toast(fmtAcct(x.acct.v))}break}
    if(act==='pnotify'){ask('Ödediğini bildir',`${ea(x.other)} ${money(x.amt,x.cur)} ödediğini bildireceksin.`,()=>w(async()=>{await S.db.collection(ref).add({type:'pay',cur:x.cur,amount:Math.round(x.amt*100)/100,payer:x.from,parts:[x.to],title:'',cat:'odeme',date:today(),by:x.meId,mode:x.tl?'tl':'',pend:true,createdAt:Date.now()});ntf(`${first(S.me.name)}, ${ea(x.other)} ${money(x.amt,x.cur)} ödediğini bildirdi`);toast('Bildirildi');await loadFeed(true)}),'Bildir');break}
    if(act==='pok'){ask('Aldığını onayla',`${x.other}, ${money(x.amt,x.cur)} ödediğini bildirdi. Onaylarsan bu hesaplaşma kapanır.`,()=>w(async()=>{await S.db.doc(`${ref}/${x.cid}`).update({pend:false,okBy:x.meId,okAt:Date.now()});ntf(`${first(S.me.name)}, ${x.other} ödemesini onayladı`);toast('Bir amel daha kapandı');await loadFeed(true)}),'Onayla');break}
    if(act==='pundo'){ask('Bildirimi geri al','Ödeme bildirimin silinecek.',()=>w(async()=>{await S.db.doc(`${ref}/${x.cid}`).delete();toast('Geri alındı');await loadFeed(true)}),'Geri al');break}
    break}
  case'newtrip':if(!S.me){S.pending={type:'newopen'};gateProfile();break}S.view='new';render();scrollTo(0,0);setTimeout(()=>$('#tname')?.focus(),60);break;
  case'joinsheet':S.joinOpen=true;renderSheet();break;
  case'login':S.pending=null;S.acct=null;openAcct('login');break;
  case'acctlink':S.pending=null;S.acct=null;openAcct('signup');break;
  case'acctswitch':{const a=S.acct||{};a.email=($('#ac-email')?.value||a.email||'').trim();a.pw='';a.info='';S.acct={mode:a.mode==='login'?'signup':'login',email:a.email};for(const k of Object.keys(S.fe))if(/^ac-/.test(k))delete S.fe[k];render();setTimeout(()=>$(S.acct.email?'#ac-pw':'#ac-email')?.focus(),40);break}
  case'pwshow':{const a=S.acct||(S.acct={});a.pw=$('#ac-pw')?.value||'';a.email=$('#ac-email')?.value||a.email;a.show=!a.show;render();const i=$('#ac-pw');if(i){i.focus();try{i.setSelectionRange(i.value.length,i.value.length)}catch(e){}}break}
  case'pwreset':pwReset();break;
  case'vcheck':checkVerified(true);break;
  case'vresend':if(resendLeft())break;S.vf.sentAt=Date.now();S.vf.err='';AUTH.api&&AUTH.api.sendVerification().catch(()=>{});render();toast('Bağlantıyı tekrar gönderdik');break;
  case'vchange':case'vback':{clearInterval(vTimer);const em=AUTH.u&&AUTH.u.email||'';(async()=>{try{act==='vchange'?await AUTH.api.deleteMe():await AUTH.api.signOut()}catch(e){try{await AUTH.api.signOut()}catch(e2){}}AUTH.u=null;S.vf=null;if(act==='vchange'){S.acct={mode:'signup',email:em};S.view='account';render();setTimeout(()=>{const i=$('#ac-email');if(i){i.focus();i.select()}},60)}else{const p=S.pending;S.pending=null;S.view='trips';render();if(p&&p.type==='join'){S.joinOpen=true;renderSheet()}}})();break}
  case'protoverify':window.__protoVerify&&window.__protoVerify();break;
  case'npshow':{const n=S.np||{};n.pw=$('#np-pw')?.value||'';n.show=!n.show;render();$('#np-pw')?.focus();break}
  case'actcont':S.act=null;if(AUTH.u&&AUTH.u.verified&&!S.me){afterAuth()}else{S.view='trips';render()}break;
  case'logout':logout();break;
  case'delacct':S.delAcct={};delete S.fe['del-pw'];renderSheet();setTimeout(()=>$('#del-pw')?.focus(),80);break;
  case'delclose':if(S.delAcct&&!S.delAcct.busy){S.delAcct=null;delete S.fe['del-pw'];renderSheet()}break;
  case'lkbio':unlockBio();break;
  case'lkother':doLogout().then(()=>openAcct('login'));break;
  case'biotoggle':(async()=>{if(bioCred()){ls.set('tk_bio','');toast(`${bioName()} kapatıldı`);render()}else if(await bioEnable()){toast(`${bioName()} açıldı`);render()}else toast(`${bioName()} açılamadı`)})();break;
  case'acctcancel':{const p=S.pending;S.pending=null;S.acct=null;for(const k of Object.keys(S.fe))if(/^ac-/.test(k))delete S.fe[k];S.view=S.tripId?'main':S.me?'profile':'trips';if(S.view==='profile'){S.pf=null}render();scrollTo(0,0);if(p&&p.type==='join'){S.joinOpen=true;renderSheet()}break}
  case'joinclose':case'joinclose2':S.joinOpen=false;renderSheet();break;
  case'people':S.view='people';render();scrollTo(0,0);break;
  case'main':S.view='main';render();scrollTo(0,0);break;
  case'meinfo':S.meInfo=true;renderSheet();break;
  case'meclose':S.meInfo=false;renderSheet();break;
  case'curinfo':S.curInfo=true;renderSheet();break;
  case'curclose':S.curInfo=false;renderSheet();break;
  case'acc':{S.acc=S.acc||{};S.acc[id]=!S.acc[id];S.accAnim=id;render();break}
  case'mtab':if(S.mtab!==id){S.mtab=id;render();window.scrollTo(0,0)}break;
  case'msec':S.msheet=id;S.mshAnim=true;S.mshTop=0;renderSheet();break;
  case'mshclose':S.msheet=null;renderSheet();break;
  case'add':openForm();break;
  case'edit':{const e=S.expenses.find(x=>x.id===id);if(e)openForm(e);break}
  case'cancel':case'close':S.form=null;renderSheet();break;
  case'sub':if(f&&S.canWrite){f.amount=$('#famt')?.value??f.amount;f.title=$('#ftitle')?.value??f.title;f.sub=id;S.subAnim=true;renderSheet();if(id==='split'||id==='payer')setTimeout(()=>{const i=document.querySelector('#sheet .sin');if(i&&id==='split'&&f.split!=='eq')i.focus({preventScroll:true})},80)}break;
  case'subok':if(f){if(f.sub==='split'){const m=splitCheck(f);if(m){setFE('parts',m);updSplit();break}}if(f.sub==='payer'){const m=payCheck(f);if(m){setFE('payer',m);updSplit();break}}f.sub=null;renderSheet()}break;
  case'subclose':if(f){f.sub=null;renderSheet()}break;
  case'fdate':if(f){f.date=id;f.sub=null;renderSheet()}break;
  case'fcur':if(S.canWrite&&CUR[id]){f.cur=id;f.sub=null;renderSheet()}break;
  case'fcuradd':if(f&&S.canWrite&&CUR[id]){const t=trip(),c=tripCurs();if(t&&!c.includes(id)){const upd={currencies:[...c,id]};if(id!=='TRY'&&!(t.rates&&+t.rates[id]>0))upd.rates={...(t.rates||{}),[id]:DEF[id]};w(()=>S.db.doc(`trips/${S.tripId}`).update(upd));setTimeout(()=>fetchRates(true,true),300)}f.cur=id;f.sub=null;S.curSheetQ='';delete HS_POS['Para birimi'];renderSheet()}break;
  case'cat':if(S.canWrite){f.title=$('#ftitle')?.value??f.title;f.cat=f.cat===id?'':id;f.catAuto=false;f.catManual=true;delete S.fe.fcat;f.sub=null;renderSheet()}break;
  case'sback':stepBack();break;
  case'sgo':if(f&&S.canWrite&&EXP_STEPS.includes(id)){f.step=id;f.ret=true;f.splitWas=f.split;S.subAnim=true;renderSheet();scrollSheetTop();stepFocus()}break;
  case'payer':if(S.canWrite){const sel=pSel(f),k=sel.indexOf(id);if(k<0)sel.push(id);else sel.splice(k,1);const old=f.pays||{};
    f.multi=sel.length>1;f.payer=sel[0]||null;f.pays=f.multi?Object.fromEntries(sel.map(x=>[x,old[x]||''])):{};
    if(f.multi){const ks=Object.keys(f.pays),a=parseAmt(f.amount);if(a&&!ks.some(k=>parseAmt(f.pays[k]))){const each=Math.floor(a/ks.length*100)/100;ks.forEach((k,n)=>f.pays[k]=String(n===0?Math.round((a-each*(ks.length-1))*100)/100:each).replace('.',','))}}
    if(sel.length)delete S.fe.payer;renderSheet()}break;
  case'shm':case'shp':{f.shw=f.shw||{};const v=Math.round(+String(f.shw[id]??'1'))||0;f.shw[id]=String(Math.max(0,Math.min(999,v+(act==='shp'?1:-1))));const i=document.querySelector(`[data-shw="${id}"]`);if(i)i.value=f.shw[id];updSplit();break}
  case'part':if(S.canWrite){if(f.lock)delete f.lock[id];if(f.plock)delete f.plock[id];f.parts=f.parts.includes(id)?f.parts.filter(x=>x!==id):[...f.parts,id];if(!f.parts.length)S.fe.parts='En az bir kişi seçili olmalı.';else delete S.fe.parts;renderSheet()}break;
  case'all':f.parts=S.people.map(p=>p.id);delete S.fe.parts;renderSheet();break;
  case'split':if(S.canWrite&&f){f.split=id;delete S.fe.parts;if(id==='items')autoItems(f);if(id==='items'&&!f.items.length)f.items=[{q:'1',t:'',amt:'',ps:[...f.parts]}];renderSheet()}break;
  case'scan':toast('Fiş tarama yakında geliyor');break;
  case'kp':kpPress(id);break;
  case'rcview':rcView(id||0);break;
  case'rcadd':if(f&&!f.scanning){f.sub='rcsrc';S.subAnim=true;f.title=$('#ftitle')?.value??f.title;f.amount=$('#famt')?.value??f.amount;renderSheet()}break;
  case'rccam':case'rcgal':if(f){f.sub=null;renderSheet();if(window.__PROTO)runReceipt(null);else $('#'+act)?.click()}break;
  case'rcclose':$('#rcv')?.remove();break;
  case'rcrm':case'rcdel':if(f){const k=act==='rcrm'?+id:rcIdx();const t=(f.rcTot||[])[k]||0;if(t&&f.rcSum&&parseAmt(f.amount)===f.rcSum){f.rcSum=Math.round((f.rcSum-t)*100)/100;f.amount=f.rcSum?String(f.rcSum).replace('.',','):''}f.rcTot=(f.rcTot||[]).filter((_,i)=>i!==k);f.rcIt=(f.rcIt||[]).filter((_,i)=>i!==k);f.rcpts=(f.rcpts||[]).filter((_,i)=>i!==k);f.rcptDirty=true;delete S.fe.rcpt;const wasOpen=!!$('#rcv');$('#rcv')?.remove();renderSheet();if(wasOpen&&f.rcpts.length)rcView(Math.min(k,f.rcpts.length-1))}break;

  case'itadd':f.itemsAuto=false;f.items.push({q:'1',t:'',amt:'',ps:[...f.parts]});renderSheet();setTimeout(()=>{const l=document.querySelectorAll('#sheet [data-it][data-k=t]');l[l.length-1]?.focus()},60);break;
  case'itdel':f.itemsAuto=false;f.items.splice(+id,1);renderSheet();updSplit();break;
  case'itp':{f.itemsAuto=false;const[i,pid]=id.split('|');const it=f.items[+i];if(it){it.ps=it.ps.includes(pid)?it.ps.filter(x=>x!==pid):[...it.ps,pid]}renderSheet();updSplit();break}
  case'dcur':S.dcur=id;ls.set('tk_dcur',id);S.rateEdit=false;render();autoRates();break;
  case'tl':S.tl=id==='1';ls.set('tk_tl',S.tl?'1':'0');S.rateEdit=false;render();if(S.tl)autoRates();break;
  case'rateedit':S.rateEdit=!S.rateEdit;render();break;
  case'ratefetch':fetchRates(true);break;
  case'delexp':{const eid=f.id;ask('Harcamayı sil','Bu harcama herkes için silinecek.',()=>{S.form=null;w(async()=>{await S.db.doc(`trips/${S.tripId}/expenses/${eid}`).delete();S.db.doc(`trips/${S.tripId}/receipts/${eid}`).delete();for(let k=0;k<8;k++)S.db.doc(`trips/${S.tripId}/receipts/${eid}-${k}`).delete();toast('Silindi')})},'Sil',true);break}
  case'delp':{const p=S.people.find(x=>x.id===id);if(!p)break;
    if(S.expenses.some(e=>e.payer===id||involved(e).has(id))){toast(`${p.name} harcamalarda geçiyor, önce onları düzenle`);break}
    const tid=S.tripId,keep={name:p.name,createdAt:p.createdAt||Date.now()},ref=S.db.doc(`trips/${tid}/people/${id}`);
    S.people=S.people.filter(x=>x.id!==id);render();
    w(async()=>{await ref.delete();toast(`${p.name} silindi`,()=>w(()=>ref.set(keep)))});break}
  case'curmore':{const open=!S.curOpen[id];S.curOpen[id]=open;b.setAttribute('aria-expanded',open);const pnl=document.querySelector(`[data-panel="${id}"]`);
    if(pnl){pnl.classList.toggle('open',open);if(open)setTimeout(()=>{const q=pnl.querySelector('.cursearch');q&&q.focus({preventScroll:true})},260)}break}
  case'acctadd':savePfInputs();if(S.pf.accts.length<ACCT_MAX){S.pf.accts.push({name:'',v:''});render();setTimeout(()=>$('#acct-n-'+(S.pf.accts.length-1))?.focus(),40)}break;
  case'acctdel':savePfInputs();S.pf.accts.splice(+id,1);for(const k of Object.keys(S.fe))if(k.startsWith('acct-v-'))delete S.fe[k];render();break;
  case'paste':{const i=+id,inp=$('#acct-v-'+i);(async()=>{try{const txt=(await navigator.clipboard.readText()||'').trim();if(!txt)throw 0;inp.value=fmtAcct(txt);{const n=$('#acct-n-'+i);if(n&&!n.value.trim()&&bankOf(txt))n.value=bankOf(txt)}syncAcctInputs();const m=acctErr(txt);if(m)setFE('acct-v-'+i,m);else clearFE('acct-v-'+i);b.hidden=true;inp.focus()}catch(e){inp.focus();setFE('acct-v-'+i,'Pano okunamadı. Alana uzun basıp Yapıştır\'ı seç.')}})();break}
  case'dialsheet':S.pf=S.pf||{};savePfInputs();S.dialOpen=true;S.dialQ='';renderSheet();setTimeout(()=>$('#dq')?.focus({preventScroll:true}),260);break;
  case'dialpick':if(S.dialCtx==='addp'&&S.addP){S.addP.dial=id;S.dialOpen=false;S.dialCtx=null;renderSheet();if(($('#ap-phone')?.value||'').trim()){const m=phoneErr(id,$('#ap-phone').value);if(m)setFE('ap-phone',m);else clearFE('ap-phone')}setTimeout(()=>$('#ap-phone')?.focus(),60);break}
    S.pf=S.pf||{};S.pf.dial=id;S.dialOpen=false;renderSheet();render();if(($('#pf-phone')?.value||'').trim()){const m=pfCheck('phone',$('#pf-phone')?.value||'');if(!m)clearFE('pf-phone');else setFE('pf-phone',m)}setTimeout(()=>$('#pf-phone')?.focus(),60);break;
  case'dialclose':case'dialclose2':S.dialOpen=false;S.dialCtx=null;renderSheet();break;
  case'addperson':addPerson(id||'people');break;
  case'apdial':S.addP.name=$('#ap-name')?.value||'';S.addP.phone=$('#ap-phone')?.value||'';S.dialCtx='addp';S.dialOpen=true;S.dialQ='';renderSheet();setTimeout(()=>$('#dq')?.focus({preventScroll:true}),260);break;
  case'apclose':case'apclose2':S.addP=null;renderSheet();break;
  case'cursheet':S.curSheet=id;S.curSheetQ='';S.newName=$('#tname')?.value??S.newName;renderSheet();break;
  case'cursheetclose':case'cursheetclose2':S.curSheet=null;S.curSheetQ='';renderSheet();render();break;
  case'curtoggle':{if(S.curSheet==='tcur'){const c=S.newCurs;S.newCurs=c.includes(id)?c.filter(x=>x!==id):[...c,id];if(S.newCurs.length)delete S.fe.tcur;renderSheet()}else{delete S.fe.cslist;toggleTripCur(id,'cslist');if(S.fe.cslist)renderSheet()}break}
  case'tcur':{const c=S.newCurs;S.newCurs=c.includes(id)?c.filter(x=>x!==id):[...c,id];if(S.newCurs.length)delete S.fe.tcur;render();break}
  case'tripcur':toggleTripCur(id,'tripcur');break;
  case'pushtest':pushTest();break;
  case'pushon':enablePush();break;
  case'pushoff':toast('Kapatmak için telefon ayarlarından bu uygulamanın bildirim iznini kapat');break;
  case'profile':S.view='profile';S.perr={};for(const k of Object.keys(S.fe))if(/^(pf-|acct-)/.test(k))delete S.fe[k];S.pf=null;render();scrollTo(0,0);break;
  case'profcancel':{const p=S.pending;S.pending=null;S.view=S.tripId?'main':p&&p.type==='new'?'new':'trips';S.perr={};for(const k of Object.keys(S.fe))if(/^(pf-|acct-)/.test(k))delete S.fe[k];S.pf=null;render();if(p&&p.type==='join'){S.joinOpen=true;renderSheet()}break}
  case'rmphoto':S.pf=S.pf||{};savePfInputs();S.pf.photo='';render();break;
  case'copyiban':{const p=pById(id);const a=acctFor(p,b.dataset.cur);if(!a)break;const v=normIban(a.v);
    try{navigator.clipboard.writeText(v).then(()=>toast(`${first(p.name)} hesap bilgisi kopyalandı`),()=>toast(fmtAcct(v)))}catch(e){toast(fmtAcct(v))}break}
  case'leave':{const t=S.trips.find(x=>x.id===id);if(!t)break;const before=[...S.joined];setJoined(S.joined.filter(x=>x!==id));syncTrips();leaveTrip();
    toast(`${t.name} listenden çıkarıldı`,()=>{setJoined(before);syncTrips()});break}
  case'copycode':{const t=trip();if(!t||!t.code)break;const txt=String(t.code);
    try{navigator.clipboard.writeText(txt).then(()=>toast('Kod kopyalandı: '+fmtCode(txt)),()=>toast('Kod: '+fmtCode(txt)))}catch(e){toast('Kod: '+fmtCode(txt))}break}
  case'undo':{const fn=undoFn;undoFn=null;$('#toast').innerHTML='';if(fn)fn();break}
  case'deltrip':{const t=S.trips.find(x=>x.id===id);if(!t)break;
    ask('Seyahati sil',`"${t.name}" ve içindeki tüm kişiler ve harcamalar herkes için silinecek.`,()=>w(async()=>{
      for(const sub of['expenses','people']){const s=await S.db.collection(`trips/${id}/${sub}`).get();for(const d of s.docs)await S.db.doc(`trips/${id}/${sub}/${d.id}`).delete()}
      await S.db.doc(`trips/${id}`).delete();setJoined(S.joined.filter(x=>x!==id));syncTrips();leaveTrip();toast('Seyahat silindi')}),'Sil',true);break}
  case'paid':{const x=(S.st||[])[+b.dataset.i];if(!x)break;
    ask('Ödediğini bildir',`${ea(pFirst(x.to))} ${money(x.amt,x.cur)} ödediğini bildireceksin.`,()=>w(async()=>{await addPay(x,true);toast('Bildirildi')}),'Bildir');break}
  case'payok':{const e=S.expenses.find(z=>z.id===id);if(!e)break;
    ask('Aldığını onayla',`${pFirst(e.payer)}, ${money(+e.amount,eCur(e))} ödediğini bildirdi. Onaylarsan bu hesaplaşma kapanır.`,()=>w(async()=>{await S.db.doc(`trips/${S.tripId}/expenses/${id}`).update({pend:false,okBy:myPid()||'',okAt:Date.now()});const t=trip();notifyTrip(t?t.name:'Amel Defteri',`${pFirst((e.parts||[])[0])}, ${pFirst(e.payer)} ödemesini onayladı`);toast('Bir amel daha kapandı');glint()}),'Onayla');break}
  case'claimundo':{const e=S.expenses.find(z=>z.id===id);if(!e)break;
    ask('Bildirimi geri al','Ödeme bildirimin silinecek.',()=>w(async()=>{await S.db.doc(`trips/${S.tripId}/expenses/${id}`).delete();toast('Geri alındı')}),'Ödemeyi geri al');break}
  case'payall':{const list=[...(S.st||[])];if(!list.length)break;
    ask('Defteri kapat',`${list.length} ödemenin hepsi yapıldı olarak kaydedilecek, herkesin hesabı sıfırlanacak.`,()=>w(async()=>{for(const x of list)await addPay(x);toast('Amel tamam');glint()}),'Defteri kapat');break}
  case'undopay':{const e=S.expenses.find(x=>x.id===id);if(!e)break;
    if(!S.canWrite){toast(`${pFirst(e.payer)} → ${pFirst((e.parts||[])[0])} · ${e.pend?'Onay bekliyor':'Onaylandı'}`);break}
    ask(`${pFirst(e.payer)} → ${pFirst((e.parts||[])[0])} · ${money(+e.amount,eCur(e))}`,`${e.pend?'Onay bekliyor':'Onaylandı'} · ${fmtDate(e.date)}. Geri alırsan ödeme silinir, borç geri gelir.`,()=>w(async()=>{await S.db.doc(`trips/${S.tripId}/expenses/${id}`).delete();toast('Geri alındı')}),'Geri al');break}
  case'cno':case'cclose':S.confirm=null;renderSheet();break;
  case'cyes':{const fn=S.confirm.fn;S.confirm=null;fn();renderSheet();break}
  }});
const dbReady=new Promise(r=>{window.__setDb=r});
window.__dbErr=e=>{if(e&&e.code==='permission-denied')toast('Veritabanı yazmaya kapalı (Firestore kuralları)');else toast('Kaydedemedik: '+(e&&e.code||'hata'))};
render();init();
// açılış ekranı: oturum başına bir kez, dokununca geçer
{const sp=document.getElementById('splash');let seen=false;try{seen=sessionStorage.getItem('ad_sp')==='1';sessionStorage.setItem('ad_sp','1')}catch(e){}
  const hide=()=>{if(!sp||sp.classList.contains('out'))return;sp.classList.add('out');setTimeout(()=>sp.remove(),320)};
  if(sp){if(seen)sp.remove();else{sp.addEventListener('click',hide);setTimeout(hide,matchMedia('(prefers-reduced-motion: reduce)').matches?900:1550)}}}
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
  // yeni sürüm: uygulama öne gelince kontrol et, form açık değilse sayfayı yenile
  const had=!!navigator.serviceWorker.controller;let reloading=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||reloading)return;const go=()=>{if(S.form||S.confirm||S.view==='profile'){setTimeout(go,3000);return}reloading=true;location.reload()};go()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})})}
}
