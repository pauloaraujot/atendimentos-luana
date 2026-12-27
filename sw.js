const C="atendimentos-luana-v2";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));await clients.claim()})())});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith((async()=>{try{const r=await fetch(e.request);const cp=r.clone();const c=await caches.open(C);c.put(e.request,cp);return r}catch(err){const m=await caches.match(e.request);if(m)return m;if(e.request.mode==="navigate"){const idx=await caches.match("./index.html")||await caches.match("./");if(idx)return idx}throw err}})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil((async()=>{const list=await clients.matchAll({type:"window",includeUncontrolled:true});for(const c of list){if("focus" in c)return c.focus()}return clients.openWindow("./")})())});
