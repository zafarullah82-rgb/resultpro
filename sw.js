const C='resultpro-9',CORE=['./','index.html'],EXTRA=['jameel.ttf','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const FONT='https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;700&family=Noto+Nastaliq+Urdu:wght@400;700&display=swap';
async function fonts(c){const r=await fetch(FONT,{mode:'cors'});if(!r.ok)return;await c.put(FONT,r.clone());const u=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await Promise.allSettled(u.map(x=>c.add(x)))}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})));await Promise.allSettled(EXTRA.map(f=>c.add(f)));self.skipWaiting();try{await fonts(c)}catch(x){}})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('resultpro-')&&k!=C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;const u=new URL(q.url);if(u.origin!=location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(q,{ignoreSearch:u.origin==location.origin,ignoreVary:true})||(q.mode=='navigate'?await c.match('index.html'):null);
  const net=fetch(q).then(r=>{if(r.ok||r.type=='opaque')c.put(q,r.clone()).catch(()=>{});return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})())});
