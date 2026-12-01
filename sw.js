// Service worker: aplikacija radi i bez interneta.
// - kod, stilovi i prijevodi: spremaju se odmah pri instalaciji; poslije se poslužuju iz spremišta
//   i u pozadini osvježavaju (nova verzija vidi se kod sljedećeg otvaranja)
// - slike: spremaju se kad se prvi put prikažu ili kad korisnik u Postavkama odabere
//   „Spremi za čitanje bez interneta“ (tada ih sprema sama stranica u isto spremište)
// Kod promjene popisa datoteka povećaj VERZIJA.

const VERZIJA = 'v4';
const KOD = `isusovo-kod-${VERZIJA}`;
const SLIKE = 'isusovo-slike-v1';

const DATOTEKE = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'ikone/ikona.svg', 'ikone/ikona-180.png', 'ikone/ikona-192.png', 'ikone/ikona-512.png', 'ikone/ikona-maskable-512.png',
  'slike/03/07.webp',
  'js/app.js', 'js/jezik.js', 'js/art/likovi.js',
  'js/price/popis.js', 'js/price/sve.js', 'js/price/03-rodjenje.js', 'js/price/prosireno.js', 'js/price/prosireno-mladi.js',
  ...['en', 'de'].flatMap(j => [
    `js/prijevodi/${j}.js`, `js/prijevodi/${j}/ui.js`, `js/prijevodi/${j}/kratko.js`, `js/prijevodi/${j}/mladi.js`,
    ...[1, 2, 3, 4, 5, 6].map(n => `js/prijevodi/${j}/prosireno-${n}.js`),
  ]),
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(KOD);
    // jedna po jedna, da jedna neuspjela datoteka ne pokvari sve
    await Promise.all(DATOTEKE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('isusovo-kod-') && k !== KOD) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'spremi-sve') e.waitUntil(caches.open(KOD).then(c => Promise.all(DATOTEKE.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin !== location.origin) return;
  // videi s uputama: uvijek s interneta (preglednik ih učitava u dijelovima, a dijelovi se ne mogu spremiti)
  if (url.pathname.includes('/video/')) return;

  // slike: prvo iz spremišta
  if (/\.(webp|png|jpg|jpeg|svg)$/i.test(url.pathname) && url.pathname.includes('/slike/')) {
    e.respondWith((async () => {
      const c = await caches.open(SLIKE);
      const s = await c.match(r, { ignoreSearch: true });
      if (s) return s;
      const n = await fetch(r);
      if (n.ok) c.put(r, n.clone());
      return n;
    })());
    return;
  }

  // stranica i kod: s interneta (uvijek najnovije), a bez interneta ili na sporoj vezi iz spremišta
  e.respondWith((async () => {
    const c = await caches.open(KOD);
    const kljuc = r.mode === 'navigate' ? new URL('./', self.registration.scope).href : r;
    const mreza = fetch(r).then(n => { if (n.ok && n.type === 'basic') c.put(kljuc, n.clone()); return n; });
    e.waitUntil(mreza.catch(() => {}));
    const spremljeno = () => c.match(kljuc, { ignoreSearch: true });
    const istek = new Promise(res => setTimeout(res, 3000)).then(spremljeno);
    try {
      return (await Promise.race([mreza, istek])) || await mreza;
    } catch {
      return (await spremljeno()) || (await c.match('index.html')) || Response.error();
    }
  })());
});
