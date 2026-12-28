const CACHE_NAME = "lekha-shell-v16";
const SHELL_URLS = ["/", "/app", "/demo", "/onboarding", "/pricing", "/manifest.webmanifest", "/styles.css?v=9.0", "/landing.css?v=9","/goals.js?v=9","/setup.js?v=14","/setup.css?v=9"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_URLS).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("lekha-shell-") && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (["/listen","/sample-studio"].includes(url.pathname)||url.pathname.startsWith("/api/") || url.pathname === "/mcp") return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
