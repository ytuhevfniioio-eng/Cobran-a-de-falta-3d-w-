const CACHE='falta3d-v1';
const FONT='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;800&display=swap';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(FILES);
  try{
    const r=await fetch(FONT);
    await c.put(FONT,r.clone());
    const urls=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);
    await c.addAll(urls);
  }catch(_){}
  await self.skipWaiting();
})()));

self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreVary:true}).then(hit=>hit||fetch(e.request)));
});
