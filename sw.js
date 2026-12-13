const C='activlab-v8';
const CORE=['manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.concat(['index.html']))).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const nav=r.mode==='navigate'||r.destination==='document';
 e.respondWith((nav?fetch(r.url,{cache:'no-store',credentials:'same-origin'}):fetch(r)).then(res=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(nav?'index.html':r,cp))}return res})
  .catch(()=>caches.match(nav?'index.html':r).then(m=>m||caches.match('index.html'))))});
