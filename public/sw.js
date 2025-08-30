// Simple PWA Service Worker (cache-first for static assets)
const CACHE_NAME = 'bigbear-cache-v1'
const ASSETS = [
  '/',
  '/index.html',
  '/assets/bg-concrete.png',
  '/assets/mascot.svg',
  '/assets/logo.svg',
  '/assets/hoodies/hoodie1.png',
  '/assets/hoodies/hoodie2.png',
  '/assets/hoodies/hoodie3.png',
]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  )
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request).then(res => res || fetch(e.request).then((fetchRes) => {
        const copy = fetchRes.clone()
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, copy))
        return fetchRes
      }))
    )
  }
})
