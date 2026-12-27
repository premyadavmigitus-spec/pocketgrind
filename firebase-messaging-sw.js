importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyB2Lqrp897cE2pGQ8zB-SuMmV2X2kL19YY",
  authDomain: "pocketgrind.firebaseapp.com",
  databaseURL: "https://pocketgrind-default-rtdb.firebaseio.com",
  projectId: "pocketgrind",
  storageBucket: "pocketgrind.firebasestorage.app",
  messagingSenderId: "800109814280",
  appId: "1:800109814280:web:d74aadb974ef74e20467bd"
});

const messaging = firebase.messaging();

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow('/pocketgrind/');
    })
  );
});
