// Replaces the 2019 site's service worker, at its address, and removes itself. The old one answered every
// address under this site that has no file extension with the old page, /pk84-site/team included.
// Keep this file: a browser that has the old worker finds this one the next time it checks.
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (names) {
        return Promise.all(names.map(function (name) { return caches.delete(name); }));
      })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (pages) {
        // The open pages are the old site's; loading them again gets what is really there. The query makes it a
        // load: the same address with a # part, a team link's, would only jump within the old page.
        return Promise.all(pages.map(function (page) {
          var url = new URL(page.url);
          url.searchParams.set('fresh', '1');
          return page.navigate(url.href).catch(function () {});
        }));
      })
  );
});
