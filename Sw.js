const C="resultbook-v1",SDK="https://www.gstatic.com/firebasejs/10.12.2/";
const FILES=["./","index.html","manifest.json","icon-192.png",SDK+"firebase-app.js",SDK+"firebase-auth.js",SDK+"firebase-firestore.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("fetch",e=>{const u=e.request.url;if(e.request.method!="GET"||!(u.startsWith(self.registration.scope)||u.startsWith(SDK)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
