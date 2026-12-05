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
const VERSION = '946eb21dc9c5';
const FILES = ["assets/CopyField-Bd-OhMPq.js","assets/DidacticGuideModal-g9teXqEA.js","assets/GuideUnlockModal-B6u6Zw_2.js","assets/ModuleFrame-DQxYomAv.js","assets/ProductionModule-iscyAKLk.js","assets/ReflectionModule-CvB2T-Qq.js","assets/ShareModal-BV5n-iLo.js","assets/StartOnboardingModal-Bo4dPRob.js","assets/TheoryCompassModal-sznvnh13.js","assets/eye-BFz_1eyD.js","assets/index-aobiUGk1.js","assets/index-wpWQhUwa.css","assets/inter-tight-cyrillic-400-italic-BIHcMeUX.woff2","assets/inter-tight-cyrillic-400-italic-Ce-jVWfF.woff","assets/inter-tight-cyrillic-400-normal-DPRou3KO.woff","assets/inter-tight-cyrillic-400-normal-G7BuwYWK.woff2","assets/inter-tight-cyrillic-500-normal-5ykfyGeh.woff2","assets/inter-tight-cyrillic-500-normal-CRXauZSq.woff","assets/inter-tight-cyrillic-600-normal-BERwQ0yl.woff2","assets/inter-tight-cyrillic-600-normal-BeTasGgk.woff","assets/inter-tight-cyrillic-700-normal-DDZiLR3d.woff","assets/inter-tight-cyrillic-700-normal-DtWWjp29.woff2","assets/inter-tight-cyrillic-ext-400-italic-6wTXHhz7.woff","assets/inter-tight-cyrillic-ext-400-italic-C6mTUI3L.woff2","assets/inter-tight-cyrillic-ext-400-normal-CKO3cWyd.woff2","assets/inter-tight-cyrillic-ext-400-normal-DiHHcP5k.woff","assets/inter-tight-cyrillic-ext-500-normal-BZAF-_VI.woff2","assets/inter-tight-cyrillic-ext-500-normal-Dy1ZB9JY.woff","assets/inter-tight-cyrillic-ext-600-normal-B4SKDMEv.woff2","assets/inter-tight-cyrillic-ext-600-normal-_3ga77Eo.woff","assets/inter-tight-cyrillic-ext-700-normal-BFcoPt71.woff","assets/inter-tight-cyrillic-ext-700-normal-D_7NT8eF.woff2","assets/inter-tight-greek-400-italic-BPkhUwv-.woff","assets/inter-tight-greek-400-italic-DzyGLlCb.woff2","assets/inter-tight-greek-400-normal-BLLSFQTx.woff","assets/inter-tight-greek-400-normal-Br_GQm5W.woff2","assets/inter-tight-greek-500-normal-Ca-cFdRH.woff","assets/inter-tight-greek-500-normal-kave9HZE.woff2","assets/inter-tight-greek-600-normal-67HAlfW-.woff","assets/inter-tight-greek-600-normal-BIqmcc-q.woff2","assets/inter-tight-greek-700-normal-DU8XoIeX.woff","assets/inter-tight-greek-700-normal-RgALSHS4.woff2","assets/inter-tight-greek-ext-400-italic-BtAFMBgR.woff","assets/inter-tight-greek-ext-400-italic-CdFlmqvl.woff2","assets/inter-tight-greek-ext-400-normal-C3GMUg_S.woff2","assets/inter-tight-greek-ext-400-normal-DMqR5RoS.woff","assets/inter-tight-greek-ext-500-normal-BEGGcu3x.woff","assets/inter-tight-greek-ext-500-normal-Be7hKmpC.woff2","assets/inter-tight-greek-ext-600-normal-5gKW7MDU.woff","assets/inter-tight-greek-ext-600-normal-CiDI6ET5.woff2","assets/inter-tight-greek-ext-700-normal-D0RkHJEE.woff2","assets/inter-tight-greek-ext-700-normal-mW3dmpoD.woff","assets/inter-tight-latin-400-italic-Dz9g4I2T.woff2","assets/inter-tight-latin-400-italic-ivEQOaOX.woff","assets/inter-tight-latin-400-normal-BLrFJfvD.woff","assets/inter-tight-latin-400-normal-iW8qmuJY.woff2","assets/inter-tight-latin-500-normal-BFXNXuvF.woff2","assets/inter-tight-latin-500-normal-pobXraBK.woff","assets/inter-tight-latin-600-normal-BgSTtRxb.woff2","assets/inter-tight-latin-600-normal-D7bG6gX1.woff","assets/inter-tight-latin-700-normal-BZKd_v_8.woff2","assets/inter-tight-latin-700-normal-DvYAVZQd.woff","assets/inter-tight-latin-ext-400-italic-CbIosBIH.woff2","assets/inter-tight-latin-ext-400-italic-rmsctzsu.woff","assets/inter-tight-latin-ext-400-normal-BQQeeQrv.woff","assets/inter-tight-latin-ext-400-normal-DN7wyBvd.woff2","assets/inter-tight-latin-ext-500-normal-D3akd6m-.woff2","assets/inter-tight-latin-ext-500-normal-_hLDZz_3.woff","assets/inter-tight-latin-ext-600-normal-BgMgWFts.woff2","assets/inter-tight-latin-ext-600-normal-BvYdOF2O.woff","assets/inter-tight-latin-ext-700-normal-BpKPOkj3.woff2","assets/inter-tight-latin-ext-700-normal-CrlzIQ10.woff","assets/inter-tight-vietnamese-400-italic-DWRjBueA.woff","assets/inter-tight-vietnamese-400-italic-DYZ-aR_G.woff2","assets/inter-tight-vietnamese-400-normal-CqzIqjuX.woff2","assets/inter-tight-vietnamese-400-normal-kSDs3Vd1.woff","assets/inter-tight-vietnamese-500-normal-C7jl9LDK.woff2","assets/inter-tight-vietnamese-500-normal-CO4EMNTO.woff","assets/inter-tight-vietnamese-600-normal-BCXZ1BbA.woff","assets/inter-tight-vietnamese-600-normal-FGgebaLI.woff2","assets/inter-tight-vietnamese-700-normal-Cn_DV52A.woff2","assets/inter-tight-vietnamese-700-normal-DwHBAXeT.woff","assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2","assets/jetbrains-mono-cyrillic-400-normal-ugxPyKxw.woff","assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2","assets/jetbrains-mono-cyrillic-700-normal-CEoEElIJ.woff","assets/jetbrains-mono-greek-400-normal-B9oWc5Lo.woff","assets/jetbrains-mono-greek-400-normal-C190GLew.woff2","assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2","assets/jetbrains-mono-greek-700-normal-DEigVDxa.woff","assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff","assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2","assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2","assets/jetbrains-mono-latin-700-normal-D3wTyLJW.woff","assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2","assets/jetbrains-mono-latin-ext-400-normal-fXTG6kC5.woff","assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2","assets/jetbrains-mono-latin-ext-700-normal-CxPITLHs.woff","assets/jetbrains-mono-vietnamese-400-normal-CqNFfHCs.woff","assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","assets/jetbrains-mono-vietnamese-700-normal-BDLVIk2r.woff","assets/loader-circle-DTln928h.js","assets/maplibre-gl-worker-B9FtPRkf.mjs","assets/theoryLessons-BMw4Podl.js","assets/users-BgX721K8.js","assets/vault-CHkoY7BH.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"];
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
