const CACHE_NAME = 'tomb-real-kaios-v12';
const ASSETS = [
  "./",
  "./atlases/menu.atlas",
  "./atlases/models.atlas",
  "./atlases/pause.atlas",
  "./atlases/play.atlas",
  "./atlases/preloader.atlas",
  "./atlases/score.atlas",
  "./atlases/settings.atlas",
  "./atlases/shop.atlas",
  "./failed.png",
  "./fonts/play/text.fnt",
  "./fonts/score/score.fnt",
  "./fonts/score/text.fnt",
  "./fonts/shop/cost.fnt",
  "./fonts/shop/count.fnt",
  "./fonts/shop/name.fnt",
  "./game.js",
  "./img/0.5/atlases/menu.png",
  "./img/0.5/atlases/models.png",
  "./img/0.5/atlases/pause.png",
  "./img/0.5/atlases/play.png",
  "./img/0.5/atlases/preloader.png",
  "./img/0.5/atlases/score.png",
  "./img/0.5/atlases/settings.png",
  "./img/0.5/atlases/shop.png",
  "./img/0.5/effects/glow.png",
  "./img/0.5/effects/gold.png",
  "./img/0.5/effects/shadow.png",
  "./img/0.5/effects/shadow_square.png",
  "./img/0.5/effects/smoke.png",
  "./img/0.5/effects/star.png",
  "./img/0.5/models/Bashnya03.png",
  "./img/0.5/models/Fon.png",
  "./img/0.5/models/Loc01.png",
  "./img/0.5/models/Planka.png",
  "./index.html",
  "./levels/levels.js",
  "./manifest.json",
  "./models/models.js",
  "./sound/desktop/sounds.mp3",
  "./sound/desktop/sounds.ogg",
  "./sound/mobile/sounds.mp3",
  "./sound/mobile/sounds.ogg",
  "./sound/sounds.js"
];

self.addEventListener('install', function(e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(function(c) { return c.addAll(ASSETS); }));
});
self.addEventListener('activate', function(e) {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(e) {
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function(r) { return r || fetch(e.request); }));
});
