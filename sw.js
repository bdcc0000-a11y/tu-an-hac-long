// V5.1 Mobile PWA Service Worker — precaches core shell + v5.js; lazy chapter caching via Cache50.
const scope=self.registration.scope,cacheName='tu-an-518-'+scope
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['index.html','icons51.js','weapons51.js','v5.js','art/cover.webp','app.webmanifest','icon192.png','icon512.png'].map(p=>new Request(new URL(p,scope),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(/^tu-an-\d+-/.test(k)&&k.replace(/^tu-an-\d+-/,'')===scope&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(scope)||r.headers.has('range'))return
 e.respondWith((async()=>{
  const c=await caches.open(cacheName).catch(()=>null)
  if(!c)return fetch(r)
  const indexReq=new Request(new URL('index.html',scope))
  if(r.mode==='navigate'||new URL(r.url).pathname===new URL('index.html',scope).pathname){
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6000)
   try{
    const fresh=await fetch(r,{cache:'no-store',signal:ctrl.signal})
    if(fresh.ok){try{await c.put(indexReq,fresh.clone())}catch{};return fresh}
    return await c.match(indexReq)||fresh
   }catch{return await c.match(indexReq)||Response.error()}
   finally{clearTimeout(timer)}
  }
  const old=await c.match(r).catch(()=>null);if(old)return old
  const res=await fetch(r)
  if(res.ok)try{await c.put(r,res.clone())}catch{}
  return res
 })())
})
