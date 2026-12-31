/* Service Worker — notifications push */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("push", event => {
  let data = {};
  try { data = event.data.json(); } catch {}
  const title = data.title || "Notification";
  const body = data.body || "";
  const options = {
    body,
    icon: "icon-180.png",
    badge: "icon-180.png",
    tag: data.kind || undefined,
    data
  };

  event.waitUntil((async () => {
    await self.registration.showNotification(title, options);
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    clients.forEach(c => c.postMessage({ kind: data.kind || "", title, body }));
  })());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (clients.length) return clients[0].focus();
    return self.clients.openWindow("./");
  })());
});
