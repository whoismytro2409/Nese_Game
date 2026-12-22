const CACHE='nese-08-v2';
const ASSETS=['./','index.html','style.css?v=0.8.1','game.js?v=0.8.1','city-maps.js?v=0.8','character-art.js?v=0.8','voice-cues.js?v=0.8','voice-uk-08.mp3','obstacle-art.js?v=0.8','manifest.json','icon-192.png','icon-512.png',...Array.from({length:5},(_,i)=>'hero'+i+'.webp'),'city0.webp','city1.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('nese-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin||!req.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  if(req.mode==='navigate'){
   try{const response=await fetch(req,{cache:'no-cache'});if(response.status<500)return response;}catch(_){}
   return (await c.match('index.html'))||Response.error();
  }
  return (await c.match(req))||fetch(req);
 })());
});
