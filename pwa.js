/* 홈 화면에 앱처럼 추가하기 (PWA) */
(function () {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').catch(() => {});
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
