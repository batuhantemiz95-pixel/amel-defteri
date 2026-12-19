/* Prototip: yolculuk adımına atlama. ?go=<adım> ile açılınca durumu o adıma hazırlar */
(function(){const m=/[?&#]go=([\w-]+)/.exec(location.search+location.hash);if(!m)return;const go=m[1];window.__GO=go;
 const ME={id:'uBT',name:'Batuhan Temiz',phone:'905321112233',iban:'TR330006100519786457841326'};
 const noProfile=['splash','welcome','join-sheet','join-profile','join-error','new-profile'];
 const notJoined=[...noProfile,'new-form'];
 try{for(const k of Object.keys(localStorage))if(k.startsWith('tk_')||k==='ad_proto_store')localStorage.removeItem(k);
  if(!noProfile.includes(go))localStorage.setItem('tk_profile',JSON.stringify(ME));
  if(!notJoined.includes(go)&&!['created','empty','profile'].includes(go)){localStorage.setItem('tk_joined',JSON.stringify(['t1']));localStorage.setItem('tk_trip','t1')}
  if(go==='profile'){localStorage.setItem('tk_joined',JSON.stringify(['t1']))}
  if(go==='created'||go==='empty'){localStorage.setItem('tk_joined',JSON.stringify(['t1','t9']))}
  if(go==='tl')localStorage.setItem('tk_tl','1');
 }catch(e){}
 window.__PRESET={linked:!['whoami'].includes(go)&&!noProfile.includes(go),t9:go==='created'||go==='empty'};
})();
