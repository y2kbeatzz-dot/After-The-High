const cacheName='after-the-high-3-20261230b'
const assets=['./','./index.html','./ath.js','./ath.css','./ridge.svg','./sobriety.js?v=homepage-quit-tools-20260909-2','./ath.webmanifest','./ath-icon.svg']
const urls=assets.map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if((key.startsWith('after-the-high-2-')||key.startsWith('after-the-high-3-'))&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET'||!urls.includes(request.url.split('#')[0]))return
 event.respondWith((async()=>{
  try{
   const response=await fetch(request)
   if(response.ok)return response
  }catch{}
  return (await caches.open(cacheName)).match(request).then(hit=>hit||Response.error())
 })())
})
