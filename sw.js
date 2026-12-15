const CACHE='steady-exam-assistant-v3';
const APP_FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_FILES)))});
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  const isAppFile=APP_FILES.some(file=>url.pathname.endsWith(file.replace('./','/')))||url.pathname.endsWith('/');
  if(!isAppFile)return;
  event.respondWith((async()=>{
    try{
      const fresh=await fetch(event.request,{cache:'no-store'});
      if(fresh&&fresh.ok){const cache=await caches.open(CACHE);await cache.put(event.request,fresh.clone());return fresh}
    }catch(error){}
    const cached=await caches.match(event.request);
    if(cached)return cached;
    return caches.match('./index.html');
  })());
});