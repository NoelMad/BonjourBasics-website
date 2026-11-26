const CACHE_NAME = 'bonjour-basics-v2'; // Bumped version to clear old cache
const urlsToCache = [
  'index.html',
  'getting-started.html',
  'tutorial.html',
  'practice.html',
  'tips.html',
  'css/style.css',
  'js/script.js',
  'images/logo.jpg',
  'images/vowel-pronunciation-shape-illustration.jpg',
  'images/Sentence_Anatomy_Illustration.jpg', // Fixed capitalization & underscores
  'images/greetings-illustration.jpg',
  'images/numbers-days-illustration.jpg',
  'images/icon1.png',
  'images/icon2.png',
  'videos/french-tutorial.mp4'
];

// Install Event: Cache all essential files
self.setItem = self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Activate Event: Clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Fetch Event: Serve cached content when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});