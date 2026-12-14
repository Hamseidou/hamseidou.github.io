// Réseau d'abord ; la copie gardée ne sert qu'à ouvrir l'application sans connexion.
const C="veillees-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copie=r.clone();caches.open(C).then(c=>c.put(e.request,copie))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
