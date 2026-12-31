// Garde l'application sur le téléphone pour l'ouvrir sans internet.
const CACHE='pesee-2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Affiche la copie locale, puis la met à jour si internet est là.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const reseau=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(CACHE)).put(e.request,r.clone());return r});
  e.waitUntil(reseau.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>c||reseau));
});
