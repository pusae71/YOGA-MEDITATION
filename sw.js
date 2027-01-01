/* 오프라인용 캐시: 앱 파일은 네트워크 우선(매번 서버에 새 버전이 있는지 확인), 자세 그림과 안내 음성은 캐시 우선.
   배포 때 파일 주소에 ?v=버전 이 붙으므로 캐시에는 주소의 ? 앞부분으로 한 벌만 저장해요. */
const V = 'yoga-v3';
const ART = '/asanas/v2/'; // 지금 쓰는 그림 폴더(data.js의 POSE_DIR). 다른 폴더에서 받아 둔 예전 그림은 지움
const CORE = ['./', 'index.html', 'style.css', 'config.js', 'supabase.min.js', 'cloud.js', 'pwa.js', 'data.js', 'posemeta.js', 'figures.js', 'meditation.js', 'pranayama.js', 'terms.js', 'voicelist.js', 'qrcode.js', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png'];
const key = u => { const x = new URL(u); return x.origin + x.pathname; };
const keep = (r, res) => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(key(r.url), c)); } return res; };
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
  .then(() => caches.open(V)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => r.url.includes('/asanas/') && !r.url.includes(ART)).map(r => c.delete(r)))))
  .then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) {
    if (/jsdelivr\.net$/.test(u.hostname)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })));
    return; // Supabase 요청은 캐시하지 않음
  }
  if (u.pathname.endsWith('/version.json')) return; // 버전 확인은 늘 서버에서
  if (u.pathname.includes('/voice/') && r.headers.has('range')) return; // 음성을 조각으로 달라는 요청(아이폰)은 서버가 직접 답함
  if (u.pathname.includes('/asanas/') || u.pathname.includes('/voice/')) {
    e.respondWith(caches.match(key(r.url)).then(m => m || fetch(r).then(res => keep(r, res))));
    return;
  }
  // no-cache: 브라우저에 남은 파일도 서버에 바뀌었는지 물어본 뒤에 씀
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => keep(r, res))
    .catch(() => caches.match(key(r.url)).then(m => m || (r.mode === 'navigate' ? caches.match(key(new URL('index.html', location.href).href)) : undefined))));
});
