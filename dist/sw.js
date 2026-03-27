// Service Worker for Kapten Karaoke
// Provides offline support by caching songs, lyrics, and app assets

const CACHE_NAME = 'kapten-karaoke-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/assets/index.css',
  '/assets/index.js',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[SW] Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .catch((err) => {
        console.log('[SW] Failed to cache static assets:', err);
      })
  );
  
  // Skip waiting to activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => {
              console.log('[SW] Deleting old cache:', name);
              return caches.delete(name);
            })
        );
      })
  );
  
  // Claim clients immediately
  self.clients.claim();
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Skip cross-origin requests
  if (url.origin !== self.location.origin) {
    return;
  }
  
  // Strategy for audio files (songs)
  if (url.pathname.startsWith('/songs/')) {
    event.respondWith(cacheThenNetwork(request));
    return;
  }
  
  // Strategy for lyrics files
  if (url.pathname.startsWith('/lyrics/')) {
    event.respondWith(cacheThenNetwork(request));
    return;
  }
  
  // Strategy for images
  if (url.pathname.startsWith('/images/')) {
    event.respondWith(cacheThenNetwork(request));
    return;
  }
  
  // Default: Network first, fallback to cache
  event.respondWith(networkThenCache(request));
});

// Cache-then-network strategy (for media files)
async function cacheThenNetwork(request) {
  const cache = await caches.open(CACHE_NAME);
  
  // Try cache first
  const cachedResponse = await cache.match(request);
  if (cachedResponse) {
    // Return cached response and update cache in background
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse.ok) {
          cache.put(request, networkResponse.clone());
        }
      })
      .catch(() => {
        // Network failed, but we have cache
      });
    
    return cachedResponse;
  }
  
  // Not in cache, fetch from network
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // Cache the response
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('[SW] Network fetch failed:', error);
    return new Response('Network error', { status: 408 });
  }
}

// Network-then-cache strategy (for app assets)
async function networkThenCache(request) {
  const cache = await caches.open(CACHE_NAME);
  
  try {
    // Try network first
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // Update cache
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }
  } catch (error) {
    console.log('[SW] Network fetch failed, trying cache:', error);
  }
  
  // Fallback to cache
  const cachedResponse = await cache.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }
  
  // Nothing available
  return new Response('Resource not available offline', { status: 503 });
}

// Background sync for offline queue (optional enhancement)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-songs') {
    event.waitUntil(syncSongs());
  }
});

async function syncSongs() {
  // Implement song sync logic here
  console.log('[SW] Syncing songs...');
}

// Push notifications (optional enhancement)
self.addEventListener('push', (event) => {
  const options = {
    body: event.data?.text() || 'New content available!',
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    tag: 'kapten-karaoke',
  };
  
  event.waitUntil(
    self.registration.showNotification('Kapten Karaoke', options)
  );
});
