// This system sends no push notifications. This file only makes sure no background worker stays installed on a device.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
