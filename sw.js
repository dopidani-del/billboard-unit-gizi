
self.addEventListener('push', event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: 'Billboard Gizi',
      message: event.data ? event.data.text() : 'Ada perubahan data.'
    };
  }

  const title = data.title || 'Billboard Gizi';
  const options = {
    body: data.message || 'Ada perubahan data pasien.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    data: { url: './' }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil(
    clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }

      return clients.openWindow('./');
    })
  );
});
