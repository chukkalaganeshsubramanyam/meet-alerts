self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Meet keyword alert', {
    body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png',
    vibrate: d.urgent ? [300, 100, 300, 100, 600] : [200], requireInteraction: !!d.urgent, tag: 'mka-' + Date.now() }));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('./')); });
