// Réseau d'abord ; la copie locale sert seulement sans internet.
const CACHE="atelier-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(
    fetch(r).then(res=>{
      if(res.ok){const copie=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copie)))}
      return res;
    }).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||Response.error())
  );
});
