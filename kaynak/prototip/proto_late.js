/* Prototip: seçilen adımın ekranını aç */
(function(){const go=window.__GO;if(!go)return;const P=window.__P;const sp=document.getElementById('splash');if(go!=='splash'&&sp)sp.remove();
 const $=s=>document.querySelector(s);const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const until=async(f,ms=3000)=>{const t=Date.now();while(Date.now()-t<ms){if(f())return true;await wait(40)}return false};
 const run=async()=>{await until(()=>P.S.db);await wait(150);const S=P.S;
  const openT=async(id,view)=>{if(S.tripId!==id)P.openTrip(id,view||'main');else{S.view=view||'main';P.render()}await until(()=>S.people.length&&S.peopleReady===id);await wait(120)};
  switch(go){
  case'join-sheet':$('[data-act=joinsheet]').click();break;
  case'join-profile':S.pending={type:'join',code:'653617',name:'Batum'};P.gateProfile();break;
  case'join-error':S.pending={type:'join',code:'653617',name:'Batum'};P.gateProfile();await wait(100);$('#pf-name').value='Batuhan Temiz';$('#pf-phone').value='532 111 22';$('#pf-iban').value='33 0006 1005 1978 6457 8413 2';$('#fprofile button[type=submit]').click();break;
  case'whoami':await openT('t1');break;
  case'trip':await openT('t1');break;
  case'new-form':S.view='new';S.newName='';P.render();break;
  case'new-profile':S.pending={type:'newopen'};P.gateProfile();break;
  case'created':await openT('t9','created');break;
  case'empty':await openT('t9','main');break;
  case'add':await openT('t1');P.openForm();break;
  case'edit':await openT('t1');P.openForm(S.expenses.find(e=>e.id==='e3'));break;
  case'settle':await openT('t1');await wait(100);$('.st')?.closest('.card')?.scrollIntoView({block:'start'});break;
  case'tl':await openT('t1');break;
  case'paid':await openT('t1');await wait(100);$('.st')?.closest('.card')?.scrollIntoView({block:'start'});(document.querySelector('[data-act=paid]'))?.click();break;
  case'close':await openT('t1');await wait(100);$('[data-act=payall]')?.scrollIntoView({block:'center'});$('[data-act=payall]')?.click();break;
  case'settled':await openT('t1');await wait(100);for(const x of [...(S.st||[])])await P.addPay(x);await wait(200);scrollTo(0,0);break;
  case'settings':await openT('t1','people');break;
  case'profile':S.view='profile';P.render();break;
  }};
 run();
})();
