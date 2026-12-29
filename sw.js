const VERSI='sigap-3e67fb6c29';
const FILES=['./', './index.html', './manifest.json', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './lib/jspdf.plugin.autotable.min.js', './lib/jspdf.umd.min.js', './lib/jszip.min.js', './lib/xlsx.full.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='aktifkan')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sigap-')&&x!==VERSI).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Cache dulu supaya cepat dan bisa offline; versi baru masuk lewat sw.js baru.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSI).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
