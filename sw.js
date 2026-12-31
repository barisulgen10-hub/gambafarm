// Önce internet, olmazsa telefondaki kopya: güncellemeler hep gelir, internetsiz de açılır.
const C='gamba-7',ON=['./','index.html','css/oyun.css','vendor/three.min.js','manifest.webmanifest',...['main','ui','world','models','game','data','sound'].map(f=>`js/${f}.js`),'assets/key.jpg','assets/logo.png','assets/sesler.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(ON.map(u=>c.add(new Request(u,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gamba-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok&&a.status===200){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
