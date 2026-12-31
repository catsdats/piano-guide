const C='pg-8',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'],P='piano-1',S='piano-1.js'; /* 音は大きいので別に取っておき、更新のたびに読み直さない */
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>caches.open(P).then(async c=>{if(!await c.match(S))await c.add(S)}).catch(()=>{})).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pg-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.url.endsWith('/'+S)){e.respondWith(caches.open(P).then(async c=>{const h=await c.match(S);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(S,r.clone());return r}));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
