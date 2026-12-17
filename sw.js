const CACHE='velopix-v31';
const MINE=k=>k.startsWith('velopix-')||k.startsWith('photobooth-');
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&MINE(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));return}
 if(/(^|\.)(translate\.googleapis\.com|mymemory\.translated\.net|supabase\.co)$/.test(new URL(r.url).hostname))return;
 if(/(^|\.)(jsdelivr\.net|esm\.sh|staticimgly\.com|huggingface\.co|hf\.co)$/.test(new URL(r.url).hostname)){e.respondWith(caches.open('vpai-1').then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();c.put(r,cp).catch(()=>{})}return res}))));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})))});
