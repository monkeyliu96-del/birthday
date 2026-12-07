const V='birthday-v19';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));});

self.addEventListener('push',e=>{
  let d={};try{d=e.data.json();}catch(_){d={title:'生日提醒',body:e.data?e.data.text():''};}
  e.waitUntil(self.registration.showNotification(d.title||'生日提醒',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{link:d.link||''}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const link=(e.notification.data&&e.notification.data.link)||'';
  e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{for(const c of l){if('focus' in c){if(link)c.postMessage({go:link});return c.focus();}}return self.clients.openWindow('./'+(link?'?go='+encodeURIComponent(link):''));}));
});
