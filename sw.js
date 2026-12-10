// K_Metronome Tuner v1.4 offline cache
const C = 'kmt-v1.4';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'samples/ac_kick.wav', 'samples/ac_snare.wav', 'samples/ac_hat.wav', 'samples/ac_open.wav', 'samples/ac_tomhi.wav', 'samples/ac_tomlo.wav', 'samples/ac_crash.wav', 'samples/ac_rim.wav', 'samples/el_kick.wav', 'samples/el_808.wav', 'samples/el_snare.wav', 'samples/el_clap.wav', 'samples/el_hat.wav', 'samples/el_open.wav', 'samples/el_rim.wav', 'samples/el_tomhi.wav', 'samples/el_tomlo.wav', 'samples/el_crash.wav', 'samples/wood.wav', 'samples/cow.wav'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (e.request.method === 'GET' && res.ok && new URL(e.request.url).origin === location.origin) { const cl = res.clone(); caches.open(C).then(c => c.put(e.request, cl)); }
    return res;
  }).catch(() => r)));
});
