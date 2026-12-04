/*
 * Dienstarbeiter der App. Er legt alle Dateien im Gerät ab, damit die App ohne Netz startet.
 *
 * Diese Datei ist eine Vorlage. Der Build (vite.config.ts) setzt die Platzhalter ein und schreibt
 * das Ergebnis nach dist/sw.js: die Liste der Dateien, eine Kennung der Fassung und eine der Karte.
 *
 * Zwei Speicher:
 *   app-…  alles außer der Karte, wird beim Einrichten vollständig geholt
 *   map-…  der Kartenausschnitt (24 MB), wird nach dem ersten Start im Hintergrund geholt
 * Die Karte liest einzelne Kacheln über Bereichsanfragen (HTTP Range). Der Speicher des Browsers
 * kennt nur ganze Antworten, deshalb schneidet mapResponse() den verlangten Bereich selbst heraus.
 */
const VERSION = '6afef7c26576';
const FILES = ["assets/CopyField-DCGh2yh6.js","assets/DidacticGuideModal-CnwFURGw.js","assets/GuideUnlockModal-DGbg6nBE.js","assets/ModuleFrame-D1HYJb1t.js","assets/ProductionModule-BuFCZSB-.js","assets/ReflectionModule-C3rmk5Gu.js","assets/ShareModal-BXJSGcOB.js","assets/StartOnboardingModal-B8qHE6V-.js","assets/TheoryCompassModal-BFU506nx.js","assets/eye-IjnzI_tL.js","assets/ibm-plex-mono-cyrillic-400-normal-BSMlKf0J.woff2","assets/ibm-plex-mono-cyrillic-400-normal-CEL4l2ZJ.woff","assets/ibm-plex-mono-cyrillic-500-normal-Ael50iVv.woff","assets/ibm-plex-mono-cyrillic-500-normal-Bq9vWWag.woff2","assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff","assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2","assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff","assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2","assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff","assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2","assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff","assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2","assets/ibm-plex-mono-latin-ext-400-normal-BmRBH3aV.woff2","assets/ibm-plex-mono-latin-ext-400-normal-D3D2R8hC.woff","assets/ibm-plex-mono-latin-ext-500-normal-CAhNIIs5.woff2","assets/ibm-plex-mono-latin-ext-500-normal-CZ70TYgx.woff","assets/ibm-plex-mono-vietnamese-400-normal-BulugwFq.woff2","assets/ibm-plex-mono-vietnamese-400-normal-DDuiU_S-.woff","assets/ibm-plex-mono-vietnamese-500-normal-C8zxqsMH.woff","assets/ibm-plex-mono-vietnamese-500-normal-DZ4AoWbu.woff2","assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff","assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2","assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff","assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2","assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2","assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff","assets/ibm-plex-sans-cyrillic-700-normal-D_uavGvn.woff2","assets/ibm-plex-sans-cyrillic-700-normal-RFb1v-CK.woff","assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff","assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2","assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2","assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff","assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff","assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2","assets/ibm-plex-sans-cyrillic-ext-700-normal-BmRLXWpJ.woff2","assets/ibm-plex-sans-cyrillic-ext-700-normal-DCQwxkRk.woff","assets/ibm-plex-sans-greek-400-normal-D9ESIMu3.woff","assets/ibm-plex-sans-greek-400-normal-_efipK4i.woff2","assets/ibm-plex-sans-greek-500-normal-CuWXN6rf.woff","assets/ibm-plex-sans-greek-500-normal-JMMifIXV.woff2","assets/ibm-plex-sans-greek-600-normal-D-CqTdkO.woff","assets/ibm-plex-sans-greek-600-normal-DzTrcv_p.woff2","assets/ibm-plex-sans-greek-700-normal-CkZN0sRy.woff","assets/ibm-plex-sans-greek-700-normal-wyJ6jzdA.woff2","assets/ibm-plex-sans-latin-400-italic-CZTNEAuW.woff2","assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2","assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff","assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2","assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff","assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff","assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2","assets/ibm-plex-sans-latin-700-normal-Bth3BMcD.woff","assets/ibm-plex-sans-latin-700-normal-Bxkt5Cjx.woff2","assets/ibm-plex-sans-latin-ext-400-italic-Du9zzoL2.woff2","assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2","assets/ibm-plex-sans-latin-ext-400-normal-RBey6euL.woff","assets/ibm-plex-sans-latin-ext-500-normal-D0aIdm-b.woff","assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2","assets/ibm-plex-sans-latin-ext-600-normal-DIrixKbi.woff","assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2","assets/ibm-plex-sans-latin-ext-700-normal-DZH6Xh-4.woff","assets/ibm-plex-sans-latin-ext-700-normal-aMgXseD4.woff2","assets/ibm-plex-sans-vietnamese-400-normal-DG4YqDda.woff2","assets/ibm-plex-sans-vietnamese-400-normal-fK1oJ5dG.woff","assets/ibm-plex-sans-vietnamese-500-normal-BEb3_waV.woff","assets/ibm-plex-sans-vietnamese-500-normal-e4dixQRQ.woff2","assets/ibm-plex-sans-vietnamese-600-normal-DgdngZtN.woff","assets/ibm-plex-sans-vietnamese-600-normal-DpPYBSTl.woff2","assets/ibm-plex-sans-vietnamese-700-normal-BV5B8Are.woff","assets/ibm-plex-sans-vietnamese-700-normal-CkEo6LDy.woff2","assets/index-D67yzjVi.css","assets/index-DggFJ4gv.js","assets/loader-circle-87uzDh3Z.js","assets/maplibre-gl-worker-B9FtPRkf.mjs","assets/philosophicalTheories-D2VRD5q0.js","assets/sparkles-BIvLpx7c.js","assets/users-mMhCjYNL.js","assets/vault-BZX87gXw.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"];
const MAP = 'map/hamburg.pmtiles';
const MAP_VERSION = '28fb0a9d8ec9';

const APP_CACHE = `app-${VERSION}`;
const MAP_CACHE = `map-${MAP_VERSION}`;
const base = new URL('./', self.location.href);
const at = (path) => new URL(path, base).href;

self.addEventListener('install', (event) => {
  // cache: 'reload' umgeht den HTTP-Zwischenspeicher, sonst könnte eine alte Datei in die neue Fassung geraten.
  event.waitUntil(caches.open(APP_CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(at(file), { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) if (name !== APP_CACHE && name !== MAP_CACHE) await caches.delete(name);
      await self.clients.claim();
    })(),
  );
});

async function storeMap() {
  const cache = await caches.open(MAP_CACHE);
  if (await cache.match(at(MAP))) return;
  const response = await fetch(at(MAP), { cache: 'no-store' });
  if (response.status === 200) await cache.put(at(MAP), response);
}

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
  // Hält den Dienstarbeiter wach, bis die Karte liegt, ohne die Aktivierung aufzuhalten.
  if (event.data === 'store-map') event.waitUntil(storeMap().catch(() => {}));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const target = new URL(request.url);
  if (target.origin !== self.location.origin || !target.pathname.startsWith(base.pathname)) return;
  if (target.origin + target.pathname === at(MAP)) event.respondWith(mapResponse(request));
  else event.respondWith(appResponse(request, target));
});

async function appResponse(request, target) {
  const cache = await caches.open(APP_CACHE);
  // Jeder Seitenaufruf bekommt die Startseite. Die App hat nur diese eine.
  const hit = await cache.match(request.mode === 'navigate' ? at('index.html') : target.origin + target.pathname);
  return hit ?? fetch(request);
}

// Die Karte als Ganzes, einmal je Lebensdauer des Dienstarbeiters aus dem Speicher gelesen.
let mapBlob = null;

async function mapResponse(request) {
  if (!mapBlob) {
    const hit = await (await caches.open(MAP_CACHE)).match(at(MAP));
    if (!hit) return fetch(request);
    mapBlob = await hit.blob();
  }
  const size = mapBlob.size;
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') ?? '');
  if (!range) return new Response(mapBlob, { headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(size), 'Accept-Ranges': 'bytes' } });
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(mapBlob.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': 'application/octet-stream', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' },
  });
}
