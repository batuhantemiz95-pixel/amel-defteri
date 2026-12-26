/* Prototip: seçilen adımın ekranını aç */
(function(){const SCN=/*SCN*/null;const go=window.__GO;if(!go)return;const P=window.__P;const sp=document.getElementById('splash');if(go!=='splash'&&sp)sp.remove();
 const $=s=>document.querySelector(s);const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const until=async(f,ms=3000)=>{const t=Date.now();while(Date.now()-t<ms){if(f())return true;await wait(40)}return false};
 const run=async()=>{await until(()=>P.S.db&&P.AUTH.ready);await wait(150);const S=P.S;
  const openT=async(id,view)=>{if(S.tripId!==id)P.openTrip(id,view||'main');else{S.view=view||'main';P.render()}await until(()=>S.people.length&&S.peopleReady===id);await wait(120)};
  switch(go){
  case'join-sheet':$('[data-act=joinsheet]').click();break;
  case'join-profile':S.pending={type:'join',code:'653617',name:'Batum'};P.gateProfile();break;
  case'join-error':S.pending={type:'join',code:'653617',name:'Batum'};P.gateProfile();await wait(100);$('#pf-name').value='Batuhan Temiz';$('#pf-phone').value='532 111 22';$('#acct-v-0').value='TR33 0006 1005 1978 6457 8413 2';$('#fprofile button[type=submit]').click();break;
  case'join-account':S.pending={type:'join',code:'653617',name:'Batum'};P.gateProfile();break;
  case'new-account':S.pending={type:'newopen'};P.gateProfile();break;
  case'account-error':S.pending={type:'newopen'};P.gateProfile();await wait(120);$('#ac-email').value='demo@amel';$('#ac-pw').value='amel';$('#facct button[type=submit]').click();break;
  case'login':$('[data-act=login]')?.click();await wait(120);$('#ac-email').value='demo@amel.app';S.acct.email='demo@amel.app';$('#ac-pw').focus();break;
  case'login-error':$('[data-act=login]')?.click();await wait(120);$('#ac-email').value='demo@amel.app';$('#ac-pw').value='yanlis123';$('#facct button[type=submit]').click();break;
  case'pw-reset':$('[data-act=login]')?.click();await wait(120);$('#ac-email').value='demo@amel.app';$('[data-act=pwreset]').click();break;
  case'legacy':break;
  case'delete-acct':S.view='profile';P.render();await wait(150);$('[data-act=delacct]')?.scrollIntoView({block:'center'});$('[data-act=delacct]')?.click();break;
  case'logout':S.view='profile';P.render();await wait(150);$('[data-act=logout]')?.scrollIntoView({block:'center'});$('[data-act=logout]')?.click();break;
  case'join-verify':S.pending={type:'join',code:'653617',name:'Batum'};P.gateProfile();break;
  case'new-verify':S.pending={type:'newopen'};P.gateProfile();break;
  case'verify-wait':S.pending={type:'newopen'};P.gateProfile();await wait(150);$('[data-act=vcheck]')?.click();break;
  case'telmatch':await openT('t1');break;
  case'addp-android':await openT('t1');P.openForm();await wait(200);$('[data-act=addperson]')?.click();break;
  case'addp-ios':await openT('t1');P.openForm();await wait(200);$('[data-act=addperson]')?.click();break;
  case'addp-ios-err':await openT('t1');P.openForm();await wait(200);$('[data-act=addperson]')?.click();await wait(300);$('#ap-name').value='Zeynep';$('#ap-phone').value='532 98';$('#faddp button[type=submit]').click();break;
  case'autolink':await openT('t1');break;
  case'trip':await openT('t1');break;
  case'new-form':S.view='new';S.newName='';P.render();break;
  case'new-profile':S.pending={type:'newopen'};P.gateProfile();break;
  case'created':await openT('t9','created');break;
  case'r-created':await openT('t9','created');break;
  case'home':break;
  case'activity':{await wait(300);P.S.view='trips';P.render();await wait(200);$('[data-act=tab][data-id=activity]').click();await wait(600);break}
  case'pend':{await wait(300);P.S.view='trips';P.render();await wait(200);$('[data-act=tab][data-id=pend]').click();await wait(900);break}
  case'rcpt-detail':case'rcpt-view':{await openT('t1');P.openForm();await wait(250);($('[data-act=rcadd]').click(),await wait(150),$('[data-act=rccam]').click());await wait(1700);$('#fnext').click();await wait(250);$('#fnext').click();await wait(250);$('#fsave').click();await wait(700);const e=P.S.expenses.slice().sort((a,b)=>b.createdAt-a.createdAt)[0];if(e){const b=document.querySelector(`[data-act=edit][data-id="${e.id}"]`);if(b)b.click();else P.openForm(e)}await wait(400);if(go==='rcpt-view'){$('[data-act=rcview]')?.click()}break}
  case'scan-rcpt':{await openT('t1');P.openForm();await wait(250);($('[data-act=rcadd]').click(),await wait(150),$('[data-act=rccam]').click());break}
  case'scan-done':{await openT('t1');P.openForm();await wait(250);($('[data-act=rcadd]').click(),await wait(150),$('[data-act=rccam]').click());await wait(1700);break}
  case'add-simple':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{step:'info'});P.renderSheet();await wait(100);P.S.form.amount='1200';const t=$('#ftitle');t.value='Pizza';t.dispatchEvent(new Event('input',{bubbles:true}));break}
  case'sub-payer':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{amount:'1200',title:'Pizza',cat:'yemek',step:'split'});P.renderSheet();break}
  case'sub-amt':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{amount:'1200',title:'Pizza',cat:'yemek',step:'info'});P.renderSheet();break}
  case'sub-split':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{amount:'1200',title:'Pizza',cat:'yemek',step:'split'});P.renderSheet();break}
  case'sub-cat':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{amount:'1200',step:'info'});P.renderSheet();break}
  case'sub-sum':case'sub-date':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{amount:'1200',title:'Pizza',cat:'yemek',step:'sum'});P.renderSheet();if(go==='sub-date'){await wait(120);P.S.form.step='info';P.S.form.ret=true;P.S.form.date=new Date(Date.now()-3*864e5).toISOString().slice(0,10);P.renderSheet()}break}
  case'split-amt':case'split-amt-err':{await openT('t1');P.openForm();await wait(200);P.S.form.amount='1000';P.S.form.title='Market';P.S.form.cat='market';
    (P.S.form.amount=P.S.form.amount||'1000',P.S.form.cat=P.S.form.cat||'market',P.S.form.step='split',P.renderSheet());await wait(120);const v=go==='split-amt'?{p1:'400'}:{p1:'600',p2:'500'};for(const[k,x]of Object.entries(v)){const i=$('[data-eqw="'+k+'"]');i.value=x;i.dispatchEvent(new Event('input',{bubbles:true}))}
    if(go==='split-amt-err'){await wait(100);$('#fnext').click()}break}
  case'split-rat':{await openT('t1');P.openForm();await wait(200);P.S.form.amount='3000';(P.S.form.amount=P.S.form.amount||'1000',P.S.form.cat=P.S.form.cat||'market',P.S.form.step='split',P.renderSheet());await wait(120);(P.S.form.split='rat',('rat'==='items'&&!P.S.form.items.length&&(P.S.form.items=[{t:'',amt:'',ps:[...P.S.form.parts]}])),P.renderSheet());await wait(120);
    for(const[k,x]of Object.entries({p1:'40'})){const i=$('[data-pcw="'+k+'"]');i.value=x;i.dispatchEvent(new Event('input',{bubbles:true}))}break}
  case'split-shr':{await openT('t1');P.openForm();await wait(200);Object.assign(P.S.form,{amount:'1000',title:'Kira',cat:'konaklama',step:'split'});P.renderSheet();await wait(120);$('[data-act=split][data-id=shr]').click();await wait(150);$('[data-act=shp][data-id=p1]').click();await wait(80);break}
  case'split-items':{await openT('t1');P.openForm();await wait(200);(P.S.form.amount=P.S.form.amount||'1000',P.S.form.cat=P.S.form.cat||'market',P.S.form.step='split',P.renderSheet());await wait(120);(P.S.form.split='items',('items'==='items'&&!P.S.form.items.length&&(P.S.form.items=[{t:'',amt:'',ps:[...P.S.form.parts]}])),P.renderSheet());await wait(120);
    const set=(sel,v)=>{const i=$(sel);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))};
    set('[data-it="0"][data-k=t]','Pizza');set('[data-it="0"][data-k=amt]','600');$('[data-act=itadd]').click();await wait(100);set('[data-it="1"][data-k=t]','Şarap');set('[data-it="1"][data-k=amt]','400');
    for(const p of['p1','p4']){$('[data-act=itp][data-id="1|'+p+'"]').click();await wait(40)}set('#fextra','100');break}
  case'pay-multi':{await openT('t1');P.openForm();await wait(200);P.S.form.amount='1500';(P.S.form.cat=P.S.form.cat||'yemek',P.S.form.step='split',P.renderSheet());await wait(120);document.querySelectorAll('.ptile')[1].click();await wait(200);
    for(const[k,x]of Object.entries({p1:'1000',p2:'500'})){const i=$('[data-pay="'+k+'"]');i.value=x;i.dispatchEvent(new Event('input',{bubbles:true}))}break}
  case'bio-offer':P.offerBio();break;
  case'bio-profile':case'bio-profile-on':S.view='profile';P.render();await wait(150);$('[data-act=biotoggle]')?.scrollIntoView({block:'center'});break;
  case'lock-bio':case'lock-pin':case'lock-biofail':break;
  case'lock-wrong':await wait(200);$('#lk-pw').value='111222';$('#flock button[type=submit]').click();break;
  case'pin-error':$('[data-act=acctlink]')?.click();await wait(150);$('#ac-email').value='yeni@mail.com';$('#ac-pw').value='123456';$('#facct button[type=submit]').click();break;
  case'signup':$('[data-act=acctlink]')?.click();break;
  case'f-verify':P.gateProfile();break;
  case'f-profile':P.gateProfile();break;
  case'f-home':break;
  case'f-join-sheet':$('[data-act=joinsheet]')?.click();break;
  case'f-joined':$('[data-act=joinsheet]')?.click();await wait(300);$('#jcode').value='208914';$('#fjoin button[type=submit]').click();break;
  case'r-new-form':$('[data-act=newtrip]')?.click();break;
  case'r-join-sheet':$('[data-act=joinsheet]')?.click();break;
  case'r-joined':$('[data-act=joinsheet]')?.click();await wait(300);$('#jcode').value='208914';$('#fjoin button[type=submit]').click();break;
  case'empty':await openT('t9','main');break;
  case'add':await openT('t1');P.openForm();break;
  case'edit':await openT('t1');P.openForm(S.expenses.find(e=>e.id==='e3'));break;
  case'me-tab':await openT('t1');await wait(100);P.render();await wait(80);$('[data-act=mtab][data-id=me]').click();break;
  case'me-info':await openT('t1');await wait(100);P.render();await wait(80);$('[data-act=mtab][data-id=me]').click();await wait(200);$('[data-act=meinfo]').click();break;
  case'cur-info':await openT('t1');await wait(100);P.render();await wait(80);$('[data-act=curinfo]').click();break;
  case'settle':await openT('t1');await wait(100);P.render();await wait(80);[...document.querySelectorAll('h2')].find(h=>h.textContent==='Kalan hesaplaşmalar')?.scrollIntoView();break;
  default:if(/^sc-/.test(go)){const sc=(SCN||[]).find(x=>'sc-'+x.id===go);if(!sc)break;await openT('t1');await wait(100);const db=S.db,tp='trips/t1/';
    for(const sub of['expenses','receipts']){const q=await db.collection(tp+sub).get();for(const d of q.docs)await db.doc(tp+sub+'/'+d.id).delete()}
    const B=sc.bal,cr=Object.keys(B).filter(k=>B[k]>0),dbt=Object.keys(B).filter(k=>B[k]<0);
    if(cr.length){const T=cr.reduce((a,k)=>a+B[k],0);const top=cr.sort((a,b)=>B[b]-B[a])[0];
      await db.collection(tp+'expenses').add({cur:'TRY',amount:T,title:'Ortak harcamalar',cat:'diger',payer:top,pays:Object.fromEntries(cr.map(k=>[k,B[k]])),split:'amt',w:Object.fromEntries(dbt.map(k=>[k,-B[k]])),parts:dbt,date:'2026-12-20',createdAt:Date.now(),by:top})}
    await until(()=>S.expenses.length===(cr.length?1:0));P.render();await wait(150);
    if(sc.closeAll)for(const x of[...(S.st||[])])await P.addPay(x);for(const[f,t]of sc.claims){const x=(S.st||[]).find(z=>z.from===f&&z.to===t);if(x)await P.addPay(x,true)}
    await wait(300);S.mtab='gen';P.render();await wait(80);const h=[...document.querySelectorAll('h2')].find(h=>h.textContent==='Kalan hesaplaşmalar');if(h)scrollTo(0,h.getBoundingClientRect().top+scrollY-56);else scrollTo(0,9999);break}
    break;
  case'settle-wait':{await openT('t1');await wait(100);const x=(S.st||[]).find(z=>z.from===P.myPid());if(x)await P.addPay(x,true);await wait(250);[...document.querySelectorAll('h2')].find(h=>h.textContent==='Kalan hesaplaşmalar')?.scrollIntoView();break}
  case'settle-in':case'payok':{await openT('t1');await wait(100);S.me={...S.me,id:'uTN',name:'Tunç'};P.render();await wait(80);const x=(S.st||[]).find(z=>z.from!==P.myPid()&&z.to===P.myPid());if(x)await P.addPay(x,true);await wait(250);[...document.querySelectorAll('h2')].find(h=>h.textContent==='Kalan hesaplaşmalar')?.scrollIntoView();if(go==='payok')document.querySelector('[data-act=payok]')?.click();break}
  case'tl':await openT('t1');await wait(100);{const s=$('.dcsel select');if(s){s.value='USD';s.dispatchEvent(new Event('change',{bubbles:true}))}}break;
  case'paid':await openT('t1');await wait(100);$('.stc')?.scrollIntoView({block:'start'});(document.querySelector('[data-act=paid]'))?.click();break;
  case'close':await openT('t1');await wait(100);$('[data-act=payall]')?.scrollIntoView({block:'center'});$('[data-act=payall]')?.click();break;
  case'settled':await openT('t1');await wait(100);for(const x of [...(S.st||[])])await P.addPay(x);await wait(200);scrollTo(0,0);break;
  case'settings':await openT('t1','people');break;
  case'profile':S.view='profile';P.render();break;
  }};
 run();
})();
