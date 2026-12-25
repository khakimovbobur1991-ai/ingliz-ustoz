/* Ingliz Ustoz: internetsiz ishlash. Yangi index.html yuklansa, internet bor paytda o'zi yangilanadi. */
const C="ingliz-ustoz-1",PAGE="./index.html",FILES=[PAGE,"./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ingliz-ustoz-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* avval internet, 4 soniyada javob bo'lmasa saqlangan nusxa */
async function fresh(req,key){const c=await caches.open(C),old=await c.match(key);
 const net=fetch(req).then(r=>{if(r.ok||r.type==="opaque")c.put(key,r.clone());return r});
 if(!old)return net;net.catch(()=>{});
 try{const r=await Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]);return r.ok||r.type==="opaque"?r:old}catch(e){return old}}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(r.mode==="navigate"&&u.origin===location.origin)e.respondWith(fresh(r,PAGE));
 else if(u.origin===location.origin)e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)));
 else if(u.href==="https://telegram.org/js/telegram-web-app.js")e.respondWith(fresh(r,u.href).catch(()=>new Response("",{headers:{"Content-Type":"text/javascript"}})))});
