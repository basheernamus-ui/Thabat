/* ثبات بلا إنترنت. غيّر V مع كل نسخة */
const V='thabat-7',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('thabat-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* الصفحة: من النت أول شي (3 ثواني بالكتير) لتوصل النسخة الجديدة، وإلا من المحفوظ. الباقي من المحفوظ */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const put=x=>{if(x&&x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r.mode==='navigate'?'index.html':r,c))}return x};
  if(r.mode==='navigate'){const net=fetch(r).then(put),old=caches.match('index.html');e.waitUntil(net.catch(()=>{}));
    e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).then(x=>x.ok?x:old.then(o=>o||x)).catch(()=>old.then(o=>o||net)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)))});
