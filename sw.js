const C='taller-cad-v106';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('taller-cad-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const q=e.request;e.respondWith(q.mode==='navigate'?fetch(q.url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const c=r.clone();caches.open(C).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./',{ignoreSearch:true})):caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
