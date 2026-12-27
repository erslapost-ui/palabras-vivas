// Guarda la app entera en el iPad para jugar sin conexión.
// VERSION y ARCHIVOS los escribe herramientas/version.mjs: no editar a mano.
const VERSION = '833efc3f0a';
const ARCHIVOS = [
  "index.html",
  "arte.js",
  "trazos.js",
  "manifest.webmanifest",
  "fuentes/andika-latin-400-normal.woff2",
  "fuentes/andika-latin-700-normal.woff2",
  "fuentes/londrina-solid-latin-900-normal.woff2",
  "iconos/icono-180.png",
  "iconos/icono-192.png",
  "iconos/icono-512.png",
  "img/ajustes.webp",
  "img/alado.webp",
  "img/alien.webp",
  "img/barco.webp",
  "img/buho.webp",
  "img/caldero.webp",
  "img/cangrejo.webp",
  "img/cera0.webp",
  "img/cera0h.webp",
  "img/cera1.webp",
  "img/cera10.webp",
  "img/cera10h.webp",
  "img/cera11.webp",
  "img/cera11h.webp",
  "img/cera1h.webp",
  "img/cera2.webp",
  "img/cera2h.webp",
  "img/cera3.webp",
  "img/cera3h.webp",
  "img/cera4.webp",
  "img/cera4h.webp",
  "img/cera5.webp",
  "img/cera5h.webp",
  "img/cera6.webp",
  "img/cera6h.webp",
  "img/cera7.webp",
  "img/cera7h.webp",
  "img/cera8.webp",
  "img/cera8h.webp",
  "img/cera9.webp",
  "img/cera9h.webp",
  "img/cohete.webp",
  "img/dino.webp",
  "img/dios.webp",
  "img/dragon.webp",
  "img/f_dinos.webp",
  "img/f_espacio.webp",
  "img/f_magia.webp",
  "img/f_mar.webp",
  "img/f_mesa.webp",
  "img/f_mitos.webp",
  "img/h_a.webp",
  "img/h_atras.webp",
  "img/h_c.webp",
  "img/h_f.webp",
  "img/h_g.webp",
  "img/h_p.webp",
  "img/h_r.webp",
  "img/h_s.webp",
  "img/hada.webp",
  "img/hidra.webp",
  "img/huevo.webp",
  "img/isla.webp",
  "img/lapiz.webp",
  "img/lava.webp",
  "img/libro.webp",
  "img/loro.webp",
  "img/luna.webp",
  "img/m_dinos.webp",
  "img/m_espacio.webp",
  "img/m_magia.webp",
  "img/m_mar.webp",
  "img/m_mesa.webp",
  "img/m_mitos.webp",
  "img/mago.webp",
  "img/mapa.webp",
  "img/nido.webp",
  "img/oir.webp",
  "img/palma.webp",
  "img/papel.webp",
  "img/planeta.webp",
  "img/ptero.webp",
  "img/pulpo.webp",
  "img/punta.webp",
  "img/satelite.webp",
  "img/serpiente.webp",
  "img/sirena.webp",
  "img/sol.webp",
  "img/templo.webp",
  "img/torre.webp"
];
const CACHE = 'palabras-vivas-' + VERSION;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(['./', ...ARCHIVOS].map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('palabras-vivas-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => { if (e.data === 'ya') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request, { ignoreSearch: true }))
    || (e.request.mode === 'navigate' && await c.match('./'))
    || fetch(e.request)));
});
