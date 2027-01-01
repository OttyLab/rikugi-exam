const rootURL=new URL('./',document.currentScript.src);
(async()=>{
 const badge=document.getElementById('ready');
 try{
 const reg=await navigator.serviceWorker.register(new URL('sw.js',rootURL),{scope:rootURL.href});
 await navigator.serviceWorker.ready;
 const c=await caches.open('rikugi-all:'+reg.scope+'v2');
 for(const path of ['','a/','b/','law/'])if(!await c.match(rootURL.href+path+'index.html'))throw Error();
 badge.textContent='● 3科目ともオフラインで利用できます';
 }catch{badge.textContent='オフライン未準備 · HTTPSと接続を確認'}
})();
