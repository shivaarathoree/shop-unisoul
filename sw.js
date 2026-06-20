const CACHE_NAME = "myshop-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./assets/led_bulb.png",
  "./assets/modular_switch.png",
  "./assets/wire_coil.png",
  "./assets/brass_tap.png",
  "./assets/pvc_elbow.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];

// Install Event - cache core resources
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("[Service Worker] Caching app shell assets...");
      return cache.addAll(ASSETS);
    })
  );
});

// Activate Event - clean up obsolete cache objects
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log("[Service Worker] Clearing old cache:", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Fetch Event - Cache First, Fallback to Network
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then(networkResponse => {
        // Cache newly fetched assets dynamically (if they are valid GET requests)
        if (
          event.request.method === "GET" &&
          networkResponse.status === 200 &&
          (event.request.url.startsWith(self.location.origin) || event.request.url.startsWith("http"))
        ) {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        }
        return networkResponse;
      }).catch(err => {
        // Mute fetch errors for offline experience
        console.warn("[Service Worker] Fetch failed, network unavailable:", err);
      });
    })
  );
});
