const CACHE = "cadre-doux-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = { title: "Cadre Doux", body: "Petit rappel" };
  try { d = { ...d, ...e.data.json() }; } catch {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title, { body: d.body, icon: "icon-180.png" }),
    self.clients.matchAll({ type: "window" }).then(cs => cs.forEach(c => c.postMessage(d)))
  ]));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(cs =>
    cs.length ? cs[0].focus() : self.clients.openWindow("./")));
});

// Réseau d'abord, copie locale si hors connexion
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  const utile = u.origin === self.location.origin ||
    ["cdn.tailwindcss.com", "fonts.googleapis.com", "fonts.gstatic.com"].includes(u.hostname);
  if (e.request.method !== "GET" || !utile) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok || r.type === "opaque") {
        const copie = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copie));
      }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
