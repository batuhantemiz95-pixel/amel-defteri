const V='tk-v211',SHELL=['./','index.html','manifest.webmanifest','favicon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin){ // network first for the page so updates arrive, cache fallback offline
    if(u.pathname.endsWith('import.json'))return;
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  if(u.hostname==='www.gstatic.com'){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))}
});
self.addEventListener('push',e=>{let p={};try{p=e.data?e.data.json():{}}catch(x){p={notification:{body:e.data&&e.data.text()}}}
  const n=p.notification||p.data||{};const link=(p.fcmOptions&&p.fcmOptions.link)||n.click_action||n.link||'./';
  e.waitUntil(self.registration.showNotification(n.title||'Amel Defteri',{body:n.body||'',icon:n.icon||'icon-192.png',badge:'badge-96.png',data:{link},tag:'amel-'+Date.now()}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const link=(e.notification.data&&e.notification.data.link)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow(link)}))});
