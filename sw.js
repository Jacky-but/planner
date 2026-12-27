/* Офлайн-режим: сначала сеть, при обрыве последняя сохранённая копия */
const C='planner-2',F=['./','index.html','config.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const t=new AbortController(),id=setTimeout(()=>t.abort(),6000),r=await fetch(e.request.url,{signal:t.signal,cache:'no-cache'});clearTimeout(id);if(r.ok)c.put(e.request.url.split('#')[0],r.clone());return r}catch(x){return(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?await c.match('index.html'):null)||Response.error()}})())});
