self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("simats-cache").then(cache => { 
      return cache.addAll(["homepage.html"]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
