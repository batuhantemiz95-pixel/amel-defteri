/* Prototip: yolculuk adımına atlama. ?go=<adım> ile açılınca durumu o adıma hazırlar */
(function(){const m=/[?&#]go=([\w-]+)/.exec(location.search+location.hash);if(!m)return;const go=m[1];window.__GO=go;if(/-ios/.test(go))window.__IOS=true;
 const ME={id:'uBT',name:'Batuhan Temiz',phone:'905321112233',iban:'TR330006100519786457841326'};
 const unverified=['f-verify','join-verify','new-verify','verify-wait','act-verify','act-expired'];
 const noProfile=[...unverified,'signup','pin-error','f-profile','act-reset','splash','welcome','join-sheet','join-account','join-profile','join-error','new-account','new-profile','account-error','login','login-error','pw-reset'];
 const authOnly=['f-profile','join-profile','join-error','new-profile'];
 const notJoined=[...noProfile,'new-form','f-home','f-join-sheet','f-joined'];
 try{for(const k of Object.keys(localStorage))if(k.startsWith('tk_')||k==='ad_proto_store'||k==='ad_proto_auth')localStorage.removeItem(k);
  if(!noProfile.includes(go)&&go!=='legacy')localStorage.setItem('tk_auth',JSON.stringify({uid:'uBT',email:'demo@amel.app'}));
  if(unverified.includes(go)){localStorage.setItem('tk_auth',JSON.stringify({uid:'uAli',email:'ali@mail.com',verified:false}));localStorage.setItem('ad_proto_auth',JSON.stringify({'ali@mail.com':{uid:'uAli',pw:'482915',v:false}}))}
  if(go==='act-verify'||go==='act-expired'||go==='act-reset')history.replaceState(null,'',location.pathname+'?mode='+(go==='act-reset'?'resetPassword':'verifyEmail')+'&oobCode='+(go==='act-expired'?'gecersiz':'abc123'));
  if(authOnly.includes(go)){localStorage.setItem('tk_auth',JSON.stringify({uid:'uYeni',email:'yeni@amel.app',verified:true}));localStorage.setItem('ad_proto_auth',JSON.stringify({'yeni@amel.app':{uid:'uYeni',pw:'482915',v:true}}))}
  if(!noProfile.includes(go))localStorage.setItem('tk_profile',JSON.stringify(ME));
  const regHome=['home','r-new-form','r-created','r-join-sheet','r-joined'];
  if(!notJoined.includes(go)&&!['created','empty','profile','legacy',...regHome].includes(go)){localStorage.setItem('tk_joined',JSON.stringify(['t1']));localStorage.setItem('tk_trip','t1')}
  if(go==='profile'||go==='legacy'||regHome.includes(go)&&go!=='r-created'){localStorage.setItem('tk_joined',JSON.stringify(['t1']));localStorage.removeItem('tk_trip')}
  if(go==='created'||go==='empty'||go==='r-created'){localStorage.setItem('tk_joined',JSON.stringify(['t1','t9']))}
  if(go==='tl')localStorage.setItem('tk_tl','1');
  if(['lock-bio','lock-pin','lock-wrong','lock-biofail'].includes(go)){localStorage.setItem('tk_auth_at',String(Date.now()-8*864e5));localStorage.setItem('tk_joined',JSON.stringify(['t1']));localStorage.removeItem('tk_trip')}
  if(go==='lock-bio'||go==='lock-biofail'||go==='bio-profile-on'){localStorage.setItem('tk_bio',JSON.stringify({uid:'uBT',id:'proto'}))}
  if(go==='lock-biofail')window.__bioFail=true;
 }catch(e){}
 window.__PRESET={telmatch:go==='telmatch',whoami:go==='whoami',linked:!['whoami','autolink','telmatch'].includes(go)&&!noProfile.includes(go),t9:['created','empty','r-created','r-join-sheet','r-joined','f-join-sheet','f-joined'].includes(go),t9join:['r-join-sheet','r-joined','f-join-sheet','f-joined'].includes(go)};
})();
