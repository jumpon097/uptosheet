const prefix="stock1306-fast-shell-";
const version=prefix+"1.9.4-10";
const shell=["./index.html","./manifest.webmanifest","./vendor/xlsx.full.min.js","./icons/icon-192.png","./icons/icon-512.png"];
const paths=new Set(shell.map(path=>new URL(path,self.location).href));
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==version).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  const nav=event.request.mode==="navigate"&&url.href.startsWith(self.registration.scope);
  if(!nav&&!paths.has(url.href))return;
  event.respondWith(caches.open(version).then(async cache=>(await cache.match(nav?new URL("./index.html",self.location).href:event.request))||fetch(event.request)));
});
