const base=self.registration.scope,prefix='rikugi-all:'+base,version=prefix+'v3';
const subjects=['a','b','law'];
const files=['a/equations.js','b/equations.js','index.html','register.js','home.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',...subjects.flatMap(d=>['index.html','app.js','questions.json','validate.js'].map(x=>d+'/'+x))].map(f=>base+f);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
 for(const [dir,n] of [['a',61],['b',80],['law',700]]){
 const data=await (await cache.match(base+dir+'/questions.json')).json();
 if(data.length!==n||!data.every((x,i)=>x.id===i+1&&x.choices.includes(x.answer)))throw Error(dir);
 }
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 let url=e.request.url.split('?')[0];
 if(url.endsWith('/'))url+='index.html';
 if(e.request.method!=='GET'||!files.includes(url))return;
 e.respondWith((async()=>{const cache=await caches.open(version);return (await cache.match(url))||fetch(e.request)})());
});
