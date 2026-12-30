const C='sba-v10',F=['./','index.html','reports.js','more.js','settings.js','extras.js','design.js','ui.js','trackers.js','lessons.js','manifest.json','icon192.png','icon512.png'];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))};
