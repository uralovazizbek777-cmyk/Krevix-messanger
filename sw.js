// Avval internetdan oladi, internet bo'lmasa saqlangan sahifani ko'rsatadi
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone();
    if (res.ok) caches.open("krevix").then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match(e.request)));
});
