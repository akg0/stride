const scope=self.registration.scope;
const index=new URL('index.html',scope).href;
const assets=new Set(["apple-touch-icon.png","assets/index-BeBIctSj.js","assets/index-DNLCUdK6.css","assets/pdf-CcZYcL52.js","assets/pdf.worker.min-yatZIOMy.mjs","assets/web-article-DcGcRbk1.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"].map(path=>new URL(path,scope).href));
const prefix='stride-pages:'+scope+':',key=prefix+"09283bb99ebd";
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(key).then(cache=>cache.addAll([...assets].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(name=>name.startsWith(prefix)&&name!==key).map(name=>caches.delete(name)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||request.credentials==='omit')return;
 let asset=url.href;
 if(request.mode==='navigate'&&(url.origin+url.pathname===scope||url.origin+url.pathname===index))asset=index;
 if(!assets.has(asset))return;
 event.respondWith(caches.open(key).then(cache=>cache.match(asset)).then(response=>response||fetch(request)));
});
