
/* =====================================
   TRIPLY - SERVICE WORKER
   ===================================== */

const CACHE_NAME = "triply-v3";

const APP_FILES = [
    "./",
    "./index.html",
    "./plan.html",
    "./trip.html",
    "./details.html",
    "./budget.html",
    "./group.html",
    "./faq.html",
    "./css/global.css",
    "./css/home.css",
    "./css/plan.css",
    "./css/trip.css",
    "./css/details.css",
    "./css/budget.css",
    "./css/group.css",
    "./css/faq.css",
    "./css/settings.css",
    "./js/app.js",
    "./js/settings.js",
    "./assets/triply-icon.svg",
    "./assets/mountain-scene.svg",
    "./assets/coast-scene.svg",
    "./app.webmanifest",
    "./assets/icon-192.png",
    "./assets/icon-512.png",
];

// INSTALL: Cache the app files
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
    );

    self.skipWaiting();
});

// ACTIVATE: Remove old caches
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(cacheNames =>
            Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            )
        )
    );

    self.clients.claim();
});

// FETCH: Serve cached files when available
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            return cachedResponse ||
                fetch(event.request).catch(() => {
                    if (event.request.mode === "navigate") {
                        return caches.match("./index.html");
                    }
                });
        })
    );
});
