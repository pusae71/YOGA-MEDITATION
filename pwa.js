/* 홈 화면에 앱처럼 추가하기 (PWA) */
(function () {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  /* 새 버전 알림: 배포 때 index.html에 찍힌 버전과 서버의 version.json을 비교해, 다르면 ‘업데이트’ 버튼을 띄워요.
     누르면 버전을 붙인 주소로 다시 열어 브라우저·CDN에 남은 예전 파일 대신 새 파일을 받아요. */
  const mine = (document.querySelector('meta[name=app-version]') || {}).content || 'dev';
  if (/[?&]v=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  let shown = false, last = 0;
  async function check() {
    if (mine === 'dev' || shown || !navigator.onLine || Date.now() - last < 60000) return;
    last = Date.now();
    try {
      const v = await latest();
      if (v && v !== mine) show(v);
    } catch (e) { /* 오프라인 등: 다음에 다시 */ }
  }
  function show(v) {
    shown = true;
    const d = document.createElement('div');
    d.className = 'upd'; d.setAttribute('role', 'status');
    d.innerHTML = '<span>새 버전이 나왔어요</span><button class="btn lime sm" type="button">업데이트</button>';
    const b = d.querySelector('button');
    b.addEventListener('click', () => { b.disabled = true; b.textContent = '여는 중…'; apply(v); });
    document.body.appendChild(d);
  }
  async function latest() {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('version ' + r.status);
    return (await r.json()).v || '';
  }
  // 버전을 붙인 주소로 다시 열어, 브라우저·CDN에 남은 예전 파일 대신 새 파일을 받음
  async function apply(v) {
    try { const reg = await navigator.serviceWorker.getRegistration(); if (reg) await Promise.race([reg.update(), new Promise(r => setTimeout(r, 3000))]); } catch (e) { /* 그대로 다시 열기 */ }
    location.replace(location.pathname + '?v=' + encodeURIComponent(v || Date.now().toString(36)) + location.hash);
  }
  setTimeout(check, 3000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  addEventListener('online', check);
  setInterval(() => { if (document.visibilityState === 'visible') check(); }, 30 * 60000);
  const HK = 'yogastudy.pwahide';
  let prompt = null;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const hidden = () => { try { return localStorage.getItem(HK) === '1'; } catch (e) { return false; } };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
  addEventListener('appinstalled', () => { prompt = null; });
  const steps = () => ios
    ? '<ol class="pwasteps"><li>Safari 아래쪽의 공유 버튼(네모에 위 화살표)을 눌러요.</li><li>“홈 화면에 추가”를 골라요.</li><li>오른쪽 위 “추가”를 누르면 앱처럼 열려요.</li></ol>'
    : '<ol class="pwasteps"><li>Chrome 오른쪽 위 ⋮ 메뉴를 눌러요.</li><li>“홈 화면에 추가” 또는 “앱 설치”를 골라요.</li></ol>';
  window.PWA = {
    ver: mine,
    /* ‘내 계정’의 업데이트 버튼: 서버의 최신 버전을 확인해 새 버전이면 바로 다시 열고,
       이미 최신이면 'same', 인터넷이 없거나 확인하지 못하면 'off'를 돌려줌 */
    async update() {
      if (!navigator.onLine) return 'off';
      let v = '';
      try { v = await latest(); } catch (e) { return 'off'; }
      if (v && v === mine) return 'same';
      await apply(v);
      return 'go';
    },
    hint() {
      if (standalone() || hidden()) return '';
      return `<div class="pwahint"><div><b>휴대폰 홈 화면에 추가하기</b><span>앱처럼 바로 열고, 인터넷이 없어도 기록을 볼 수 있어요.</span></div>
        <div class="pb">${prompt ? '<button class="btn lime" data-act="pwainstall">추가</button>' : ''}<button class="btn" data-act="pwahide">닫기</button></div>
        ${prompt ? '' : steps()}</div>`;
    },
    html() {
      if (standalone()) return '<div class="card"><h3>홈 화면 앱</h3><p class="small mute">지금 홈 화면에 추가한 앱으로 열려 있어요.</p></div>';
      return `<div class="card"><h3>홈 화면에 추가</h3>${prompt ? '<button class="btn lime" data-act="pwainstall">이 기기에 앱 추가</button>' : steps()}</div>`;
    },
    async install() { if (!prompt) return; prompt.prompt(); try { await prompt.userChoice; } catch (e) {} prompt = null; },
    hide() { try { localStorage.setItem(HK, '1'); } catch (e) {} }
  };
})();
