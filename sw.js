// Sube el número de versión cada vez que cambies index.html para que los teléfonos descarguen la nueva
const CACHE = "mike-tracker-v17";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./vendor/three.min.js"];
// Guarda cada archivo por separado: si alguno falta, los demás sí quedan guardados para usar sin internet
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });

// Pide a la red pero se rinde después de "ms" milisegundos (internet lento = usar la copia guardada)
const withTimeout = (p, ms) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error("lento")), ms); p.then(r => { clearTimeout(t); ok(r); }, e => { clearTimeout(t); no(e); }); });

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // La página: abre al instante con la copia guardada y actualiza en segundo plano.
  if (e.request.mode === "navigate") {
    const net = fetch(e.request, { cache: "no-store" }).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put("./index.html", c)); } return res; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match("./index.html").then(cached => cached || withTimeout(net, 4000).catch(() => caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  })));
});
