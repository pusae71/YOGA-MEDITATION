/* Yoga & Meditation
   화면: 홈 · 수련 일지 · 독서 노트 · 아사나 · 명상
   저장: 이 브라우저(localStorage)에 자동 저장 + Claude 계정에 로그인되어 있으면 개인 공간(data/users/<id>)에 동기화 */
{
  'use strict';
  // Netlify 무료 요금제 주소에는 오른쪽 아래에 ‘Powered by Netlify’ 배지가 붙음(요금제에 포함, 숨길 수 없음): 메뉴와 버튼을 배지 위로 올림
  if (/\.netlify\.app$/.test(location.hostname)) document.documentElement.classList.add('nlbadge');

  /* ---------- 작은 도구 ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const p2 = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(parse(s).getTime());
  const today = () => ymd(new Date());
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  const wd = s => WD[parse(s).getDay()];
  const md = s => { const d = parse(s); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
  const fdate = s => `${md(s)} ${wd(s)}요일`;
  const fdateY = s => `${parse(s).getFullYear()}년 ${fdate(s)}`;
  const sdate = s => (parse(s).getFullYear() !== new Date().getFullYear() ? parse(s).getFullYear() + '년 ' : '') + `${md(s)} (${wd(s)})`;
  const addD = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
  const mon = s => { const d = parse(s); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return ymd(d); };
  const norm = s => String(s ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[\s\-_.·,()'’"]/g, '');
  /* 이름 끝의 로마 숫자를 숫자로: 비라바드라사나 Ⅱ = II = 2. 자세 목록과 검색어에 똑같이 써요 */
  const ROM = { i: 1, ii: 2, iii: 3, iv: 4 };
  const pnorm = s => norm(String(s ?? '').normalize('NFKC').replace(/([\s가-힣])(iv|i{1,3})(?=$|[\s|,·])/gi, (_, a, b) => a + ROM[b.toLowerCase()]));
  const fdur = sec => { sec = Math.round(+sec || 0); const m = Math.floor(sec / 60), s = sec % 60; return m && s ? `${m}분 ${s}초` : m ? `${m}분` : `${s}초`; };
  const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) && n >= 0 ? n : null; };
  const tr = v => String(v ?? '').trim();
  const byDateDesc = (a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || 0) - (a.createdAt || 0);
  const byDateAsc = (a, b) => (a.date || '').localeCompare(b.date || '') || (a.createdAt || 0) - (b.createdAt || 0);

  const sv = (d, f) => `<svg viewBox="0 0 24 24" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    cal: sv('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    book: sv('<path d="M4 5.5c2.5-1 5.5-1 8 .8v13c-2.5-1.8-5.5-1.8-8-.8zM20 5.5c-2.5-1-5.5-1-8 .8v13c2.5-1.8 5.5-1.8 8-.8z"/>'),
    pose: sv('<path d="M12 5c2.6 2.6 3.4 5.4 3.4 7.6 0 2.6-1.4 4.6-3.4 5.9-2-1.3-3.4-3.3-3.4-5.9C8.6 10.4 9.4 7.6 12 5zM15.4 10.2c1.6-1.1 3.5-1.6 5.6-1.6 0 5.4-3.6 9.6-9 9.9M8.6 10.2C7 9.1 5.1 8.6 3 8.6c0 5.4 3.6 9.6 9 9.9"/>'),
    med: sv('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/>'),
    wind: sv('<path d="M3 9h10.6a2.6 2.6 0 1 0-2.5-3.4M3 13h14.8a2.8 2.8 0 1 1-2.7 3.6M3 17h6.6a2 2 0 1 1-1.9 2.6"/>'),
    term: sv('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 8.6h6v2.6c0 2.2-1.2 3.6-3.4 4.4"/>'),
    star: sv('<path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>'),
    starF: sv('<path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>', 1),
    zoom: sv('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/>'),
    x: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
    left: sv('<path d="M15 18l-6-6 6-6"/>'),
    right: sv('<path d="M9 6l6 6-6 6"/>'),
    plus: sv('<path d="M12 5v14M5 12h14"/>'),
    search: sv('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>')
  };

  /* ---------- 저장소 ---------- */
  const KEY = 'yogastudy.v1', TKEY = 'yogastudy.timer';
  const KINDS = ['yoga', 'med', 'books', 'notes', 'custom'];
  const blank = () => ({ v: 1, yoga: [], med: [], books: [], notes: [], custom: [], fav: {}, pn: {}, tomb: {} });
  function tidy(o) {
    const s = Object.assign(blank(), o && typeof o === 'object' ? o : {});
    KINDS.forEach(k => { if (!Array.isArray(s[k])) s[k] = []; s[k] = s[k].filter(r => r && typeof r === 'object' && r.id); });
    ['fav', 'pn', 'tomb'].forEach(k => { if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; });
    return s;
  }
  let S = blank(), canStore = true;
  try { const raw = localStorage.getItem(KEY); if (raw) S = tidy(JSON.parse(raw)); } catch (e) { canStore = false; }

  function saveLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); canStore = true; } catch (e) { canStore = false; }
    syncLabel();
  }
  const get = (k, id) => S[k].find(r => r.id === id);
  function put(k, r, quiet) {
    const now = Date.now();
    r.updatedAt = now; r.createdAt = r.createdAt || now;
    const i = S[k].findIndex(x => x.id === r.id);
    if (i < 0) S[k].push(r); else S[k][i] = r;
    delete S.tomb[r.id];
    if (!quiet) { saveLocal(); push(r.id); }
    return r;
  }
  function del(k, id, quiet) {
    S[k] = S[k].filter(x => x.id !== id);
    S.tomb[id] = { k, u: Date.now() };
    if (!quiet) { saveLocal(); push(id); }
  }
  const isFav = k => !!(S.fav[k] && S.fav[k].on);
  function setFav(k, on) { S.fav[k] = { on, u: Date.now() }; saveLocal(); push('f_' + k); }
  let pnTimer = 0;
  /* 매일 체크: 화면을 다시 그리지 않고(펼친 주차가 닫히지 않게) 그 자리에서 바꿈 */
  function cdToggle(n, k, on) {
    const key = '_cd' + n, cur = (S.pn[key] && S.pn[key].t) || '', a = Array.from({ length: 7 }, (_, i) => cur[i] === '1' ? '1' : '0');
    a[k] = on ? '1' : '0';
    S.pn[key] = { t: a.join(''), u: Date.now() }; saveLocal(); push('p_' + key);
    const cnt = a.filter(x => x === '1').length;
    $$(`input[data-cday="${n}"][data-k="${k}"]`).forEach(i => { i.checked = on; i.closest('.cd').classList.toggle('on', on); });
    $$(`[data-cdn="${n}"]`).forEach(b => { b.textContent = cnt; });
    $$(`[data-cdsum="${n}"]`).forEach(b => { b.textContent = `✓ ${cnt}/7`; b.classList.toggle('none', !cnt); });
  }
  /* 지금 주차를 시작한 날 고치기 (예: 앱에서 누른 날과 실제로 시작한 날이 다를 때) */
  function cdStart(n, v) {
    const c = course(); if (!c || c.done || !isDate(v)) { render(); return; }
    c.hist[1] = { d: v, ts: 0 }; setCourse(c); render(); toast(`1주차 시작일을 ${fdate(v)}로 바꿨어요. 날짜가 모두 이날부터 이어져요`);
  }
  function setPN(k, t) { S.pn[k] = { t, u: Date.now() }; clearTimeout(pnTimer); pnTimer = setTimeout(() => { saveLocal(); push('p_' + k); }, 500); }

  /* ---------- 자세 ---------- */
  const PBY = {};
  POSES.forEach(p => { PBY[p.key] = p; const t = [p.no, p.n, p.roman, p.ko, ...p.aliases].join('|'); p.hay = norm(t) + '|' + pnorm(t); });
  function pz(key) {
    if (PBY[key]) return PBY[key];
    const c = get('custom', key);
    if (c && c.link && PBY[c.link]) return PBY[c.link];
    if (c) return { key: c.id, ko: c.ko, roman: c.roman || '', aliases: [], kind: '내 자세', custom: true, no: '', sub: '', hay: norm([c.ko, c.roman].join('|')) + '|' + pnorm([c.ko, c.roman].join('|')) };
    return { key, ko: '목록에 없는 자세', roman: String(key), aliases: [], kind: '내 자세', custom: true, missing: true, no: '', sub: '', hay: '' };
  }
  /* 그림 저장: 폰에서는 공유 창의 ‘이미지 저장’, PC에서는 파일로 내려받기 */
  async function saveCard(p) {
    const name = `${p.ko}.png`;
    try {
      const res = await fetch(poseCard(p) || poseImg(p)); if (!res.ok) throw 0;
      const b = await res.blob(), f = new File([b], name, { type: 'image/png' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) {
        try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast('그림을 내려받았어요');
    } catch (e) { toast('그림을 저장하지 못했어요. 그림을 길게 눌러 저장해 보세요'); }
  }
  const canon = key => { const c = get('custom', key); return c && c.link && PBY[c.link] ? c.link : key; };
  const allP = () => POSES.concat(S.custom.filter(c => !(c.link && PBY[c.link])).map(c => pz(c.id)));
  /* 자세 그림: 번호가 같은 파일을 보여 줘요. 목록에서는 화면 가까이 왔을 때 불러오고, 못 불러오면 앱이 그린 그림으로 대신해요. */
  const flabel = p => esc(`${p.ko} (${p.roman}) 자세 그림`);
  const img = (p, eager) => `<img class="pimg" src="${esc(poseImg(p))}" alt="${flabel(p)}" width="512" height="512" decoding="async"${eager ? '' : ' loading="lazy"'} draggable="false" data-n="${p.n}">`;
  document.addEventListener('error', e => {
    const t = e.target; if (!t || !t.matches || !t.matches('img.pimg')) return;
    if (FIG.has(+t.dataset.n)) t.outerHTML = FIG.svg(+t.dataset.n, esc(t.alt)); else t.outerHTML = '<span class="ph">그림을 불러오지 못했어요</span>';
  }, true);
  const fig = p => p.n ? img(p)
    : `<span class="ph" role="img" aria-label="${esc(p.ko)}: 내가 추가한 자세">내가 추가한 자세</span>`;
  const plabel = p => p.custom ? '내 자세' : p.steps ? '연속 동작' : p.extra ? '추가 자세' : `LOY ${p.no}`;
  function recentKeys() {
    const seen = new Set(), out = [];
    [...S.yoga].sort(byDateDesc).forEach(r => (r.poses || []).forEach(x => { const k = canon(x.k); if (!seen.has(k)) { seen.add(k); out.push(k); } }));
    return out;
  }
  const favKeys = () => Object.keys(S.fav).filter(isFav);
  function poseList(tab, q, sort) {
    const nq = pnorm(q);
    let list = nq ? allP() : tab === 'recent' ? recentKeys().map(pz) : tab === 'fav' ? favKeys().map(pz) : allP();
    if (nq) { const lk = {}; S.custom.forEach(c => { if (c.link) lk[c.link] = (lk[c.link] || '') + '|' + norm(c.ko) + '|' + pnorm(c.ko); }); list = list.filter(p => ((p.hay || '') + (lk[p.key] || '')).includes(nq)); }
    const n = p => p.ord || p.n || 9999;
    if (sort === 'abc') return [...list].sort((a, b) => a.ko.localeCompare(b.ko, 'ko') || n(a) - n(b));
    if (sort === 'recent' && tab === 'recent' && !nq) return list;
    return [...list].sort((a, b) => n(a) - n(b) || a.ko.localeCompare(b.ko, 'ko'));
  }
  function addCustom(name) {
    const c = put('custom', { id: 'USR-' + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 5), ko: tr(name), roman: '', link: null });
    return c.id;
  }

  /* ---------- 화면 상태 ---------- */
  const U = { v: 'home', date: today(), week: mon(today()), cal: false, cm: today().slice(0, 7), atab: null, asort: 'num', aq: '', book: null, bq: '', mt: null, mty: 'breath', gfam: null, hl: null, mvp: 'all', mvc: null, pr: null, pst: 0, pset: false, tq: '', tk: '', tback: null };
  const L = []; // 열린 시트들
  /* QR에 넣을 주소: 웹사이트로 올렸으면 그 주소, 아니면 Claude의 앱 주소 */
  const APPURL = window.CLOUD ? location.origin + location.pathname : 'https://claude.ai/artifact/CuZRAfvcEhUCT3MXEz1jwM';
  const VIEWS = { home: '', journal: 'journal', books: 'books', asanas: 'asanas', pranayama: 'pranayama', meditation: 'meditation', terms: 'terms' };
  const MENU = [['journal', '수련 일지', IC.cal], ['books', '독서 노트', IC.book], ['asanas', '아사나', IC.pose], ['pranayama', '프라나야마', IC.wind], ['meditation', '명상', IC.med], ['terms', '용어', IC.term]];
  const PRA = window.PRA, TERMS = window.TERMS;
  const MTYPE = Object.fromEntries([...MED.G.map(g => [g.id, g.name]), ['etc', '기타']]);
  // 프라나야마 기록도 명상 기록과 같은 자리에 담고, 종류로 구별함
  const isPr = t => { const g = MED.byId(t); return !!(g && g.pr); };
  const mw = m => isPr(m.type) ? '프라나야마' : '명상';

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ---------- 공통 조각 ---------- */
  function counts() { const c = {}; S.yoga.forEach(r => c[r.date] = (c[r.date] || 0) + 1); S.med.forEach(r => c[r.date] = (c[r.date] || 0) + 1); return c; }
  function weekHTML(start, sel, act) {
    const c = counts(), t = today();
    return `<div class="week" role="group" aria-label="${md(start)}부터 일주일">${[0, 1, 2, 3, 4, 5, 6].map(k => {
      const ds = addD(start, k), n = c[ds] || 0;
      return `<button class="day${ds === t ? ' today' : ''}${ds === sel ? ' sel' : ''}${k === 6 ? ' sun' : ''}" data-act="${act}" data-date="${ds}" aria-pressed="${ds === sel}" aria-label="${fdate(ds)}${ds === t ? ', 오늘' : ''}${n ? `, 기록 ${n}개` : ''}"><span class="w">${wd(ds)}</span><span class="d">${parse(ds).getDate()}</span><span class="c">${n ? `<i></i>${n}` : ''}</span></button>`;
    }).join('')}</div>`;
  }
  function dayTotals(date) {
    const ys = S.yoga.filter(r => r.date === date), ms = S.med.filter(m => m.date === date);
    const yMin = ys.reduce((a, r) => a + (+r.minutes || 0), 0);
    const mSec = ms.reduce((a, m) => a + (+m.sec || 0), 0);
    const inc = ms.filter(m => m.inPractice && m.practiceId && ys.some(y => y.id === m.practiceId)).reduce((a, m) => a + (+m.sec || 0), 0);
    return { ys, ms, yMin, mSec, inc, total: Math.round(yMin + (mSec - inc) / 60) };
  }
  function stripHTML(poses) {
    return `<div class="strip">${poses.map((x, n) => { const p = pz(x.k); return `<button class="sp" data-act="pose" data-key="${esc(p.key)}" aria-label="${n + 1}번째 ${esc(p.ko)} 자세 보기"><span class="fg">${fig(p)}<em>${n + 1}</em></span><b>${esc(p.ko)}</b><small>${plabel(p)}</small></button>`; }).join('')}</div>`;
  }
  function yCard(r) {
    const meds = S.med.filter(m => m.practiceId === r.id);
    const notes = S.notes.filter(n => (n.practices || []).includes(r.id));
    const meta = [r.minutes ? `<b>${esc(r.minutes)}분</b>` : '', r.title && `<b>${esc(r.title)}</b>`, r.place && esc(r.place), r.teacher && `${esc(r.teacher)} 선생님`].filter(Boolean);
    return `<article class="card rec" id="r-${esc(r.id)}">
      <div class="rh"><div class="meta"><span class="tag lime">요가</span>${meta.join('<span aria-hidden="true">·</span>') || '<span>수련 기록</span>'}</div>
      <div class="row"><button class="btn sm ghost" data-act="editrec" data-k="yoga" data-id="${esc(r.id)}">고치기</button><button class="btn sm ghost warn" data-act="delrec" data-k="yoga" data-id="${esc(r.id)}">삭제</button></div></div>
      ${(r.poses || []).length ? stripHTML(r.poses) : ''}
      ${r.memo ? `<p class="memo">${esc(r.memo)}</p>` : ''}
      ${meds.length || notes.length ? `<div class="links">${meds.map(m => `<button class="chip" data-act="editrec" data-k="med" data-id="${esc(m.id)}">${mw(m)} ${fdur(m.sec)} · ${MTYPE[m.type] || '명상'}${m.inPractice ? ' · 수련 시간에 포함' : ''}</button>`).join('')}${notes.map(n => { const b = get('books', n.bookId); return `<button class="chip" data-act="book" data-id="${esc(n.bookId)}" data-note="${esc(n.id)}">『${esc(b ? b.title : '책')}』${n.loc ? ' ' + esc(n.loc) : ''} 메모</button>`; }).join('')}</div>` : ''}
      <div class="row"><button class="btn sm" data-act="linkmed" data-id="${esc(r.id)}">${IC.plus}명상 연결</button><button class="btn sm" data-act="linknote" data-id="${esc(r.id)}">${IC.plus}책 메모 연결</button></div>
    </article>`;
  }
  function mCard(m, withDate) {
    const y = m.practiceId && get('yoga', m.practiceId);
    const meta = [`<b>${fdur(m.sec)}</b>`, esc(MTYPE[m.type] || '명상'), m.focus && `집중 대상: ${esc(m.focus)}`].filter(Boolean);
    return `<article class="card rec" id="r-${esc(m.id)}">
      <div class="rh"><div class="meta"><span class="tag${isPr(m.type) ? ' sky' : ''}">${mw(m)}</span>${withDate ? `<b>${sdate(m.date)}</b>` : ''}${meta.join('<span aria-hidden="true">·</span>')}</div>
      <div class="row"><button class="btn sm ghost" data-act="editrec" data-k="med" data-id="${esc(m.id)}">고치기</button><button class="btn sm ghost warn" data-act="delrec" data-k="med" data-id="${esc(m.id)}">삭제</button></div></div>
      ${m.memo ? `<p class="memo">${esc(m.memo)}</p>` : ''}
      ${y ? `<div class="links"><button class="chip" data-act="jump" data-date="${esc(y.date)}" data-id="${esc(y.id)}">${esc(y.title || '요가 수련')}과 연결${m.inPractice ? ' · 수련 시간에 포함' : ' · 따로 더함'}</button></div>` : ''}
    </article>`;
  }
  function nCard(n, showBook) {
    const b = get('books', n.bookId);
    const ps = (n.poses || []).map(k => pz(k)), ys = (n.practices || []).map(id => get('yoga', id)).filter(Boolean);
    return `<article class="card nt" id="n-${esc(n.id)}">
      <div class="nh"><div class="row">${showBook && b ? `<button class="chip" data-act="book" data-id="${esc(b.id)}">『${esc(b.title)}』</button>` : ''}<b>${n.date ? sdate(n.date) : '날짜 없음'}</b>${n.loc ? `<span>${esc(n.loc)}</span>` : ''}</div>
      <div class="row"><button class="btn sm ghost" data-act="editnote" data-id="${esc(n.id)}">고치기</button><button class="btn sm ghost warn" data-act="delnote" data-id="${esc(n.id)}">삭제</button></div></div>
      ${n.quote ? `<div class="blk"><span>옮긴 문장</span><blockquote>${esc(n.quote)}</blockquote></div>` : ''}
      ${n.summary ? `<div class="blk"><span>내 말로 쓴 요약</span><p class="tx">${esc(n.summary)}</p></div>` : ''}
      ${n.question ? `<div class="blk"><span>수련에서 떠오른 질문</span><p class="tx">${esc(n.question)}</p></div>` : ''}
      ${ps.length || ys.length ? `<div class="links">${ps.map(p => `<button class="chip" data-act="pose" data-key="${esc(p.key)}">${esc(p.ko)} <span class="mute">${plabel(p)}</span></button>`).join('')}${ys.map(y => `<button class="chip" data-act="jump" data-date="${esc(y.date)}" data-id="${esc(y.id)}">${sdate(y.date)} 수련${y.title ? ' · ' + esc(y.title) : ''}</button>`).join('')}</div>` : ''}
    </article>`;
  }
  function miniRec(r, kind) {
    if (kind === 'yoga') {
      const names = (r.poses || []).slice(0, 4).map(x => pz(x.k).ko).join(' → ');
      return `<button class="card mini" data-act="jump" data-date="${esc(r.date)}" data-id="${esc(r.id)}"><span class="mt">${sdate(r.date)} · 요가${r.minutes ? ' ' + esc(r.minutes) + '분' : ''}${r.title ? ' · ' + esc(r.title) : ''}</span><span class="mb">${esc(r.memo || names || '수련 기록')}</span></button>`;
    }
    return `<button class="card mini" data-act="jump" data-date="${esc(r.date)}" data-id="${esc(r.id)}"><span class="mt">${sdate(r.date)} · ${mw(r)} ${fdur(r.sec)} · ${MTYPE[r.type] || ''}</span><span class="mb">${esc(r.memo || r.focus || mw(r) + ' 기록')}</span></button>`;
  }

  /* ---------- 아사나 카드와 고르기 ---------- */
  function card(p, mode, order) {
    const on = order && order.length;
    const extra = [p.kind === '무드라' ? '무드라' : '', p.sub || (p.aliases || []).filter(a => !/^도판 /.test(a)).slice(0, 2).join(' · ')].filter(Boolean).join(' · ');
    const k = esc(p.key), fav = isFav(p.key);
    const mainAct = mode === 'browse' ? 'pose' : 'pick';
    const selLabel = mode === 'browse' ? '오늘 수련에 추가' : mode === 'note' ? (on ? '연결 해제' : '연결') : mode === 'one' ? '이 동작 고르기' : (on ? '한 번 더 추가' : '선택');
    return `<div class="pc${on ? ' on' : ''}" data-key="${k}">
      <button class="main" data-act="${mainAct}" data-key="${k}" aria-label="${esc(p.ko)} ${mode === 'browse' ? '자세히 보기' : '선택'}${on ? `, 선택 순서 ${order.join(', ')}` : ''}"><span class="fg">${fig(p)}</span><span class="no">${plabel(p)}</span><b>${esc(p.ko)}</b>${p.roman ? `<i>${esc(p.roman)}</i>` : ''}${p.mv ? `<span class="mv">${esc(p.mv.join(' · '))}</span>` : ''}${extra ? `<small>${esc(extra)}</small>` : ''}</button>
      ${on ? `<span class="ord" aria-hidden="true">${order.map(n => `<span>${esc(n)}</span>`).join('')}</span>` : ''}
      <button class="ic zoom" data-act="pose" data-key="${k}" aria-label="${esc(p.ko)} 그림 크게 보기">${IC.zoom}</button>
      <button class="ic star" data-act="fav" data-key="${k}" aria-pressed="${fav}" aria-label="${esc(p.ko)} 즐겨찾기">${fav ? IC.starF : IC.star}</button>
      <button class="sel" data-act="${mode === 'browse' ? 'addtoday' : 'pick'}" data-key="${k}">${selLabel}</button>
    </div>`;
  }
  function tabsHTML(tab, sort, q, scope) {
    const rc = recentKeys().length, fc = favKeys().length;
    const tabs = [['recent', `최근 수련한 자세${rc ? ' ' + rc : ''}`], ['fav', `즐겨찾기${fc ? ' ' + fc : ''}`], ['all', `전체 ${POSES.length}개`]];
    const sorts = [['num', '번호순'], ['abc', '가나다순']].concat(tab === 'recent' ? [['recent', '최근순']] : []);
    return `<div class="row" style="justify-content:space-between">
      <div class="seg" role="group" aria-label="자세 목록">${tabs.map(([v, t]) => `<button data-act="${scope}tab" data-v="${v}" aria-pressed="${!q && tab === v}">${t}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="정렬">${sorts.map(([v, t]) => `<button data-act="${scope}sort" data-v="${v}" aria-pressed="${sort === v}">${t}</button>`).join('')}</div></div>`;
  }
  function gridHTML(list, mode, orderOf, q) {
    const nq = tr(q);
    const exact = nq && allP().some(p => [p.ko, p.roman, ...(p.aliases || [])].some(x => pnorm(x) === pnorm(nq)));
    const add = nq && !exact ? `<button class="card empty" data-act="addcustom" data-name="${esc(nq)}" style="text-align:center">‘${esc(nq)}’ 이름으로 내 자세 추가<br><span class="small mute">다음에도 목록에서 고를 수 있어요</span></button>` : '';
    if (!list.length) return `${nq ? `<p class="empty" style="grid-column:1/-1">‘${esc(nq)}’와 맞는 자세가 없어요.</p>` : `<p class="empty" style="grid-column:1/-1">아직 여기에 담긴 자세가 없어요.</p>`}${add}`;
    return list.map(p => card(p, mode, orderOf ? orderOf(p.key) : null)).join('') + add;
  }
  /* 시트 안의 고르기: rec(순서 있는 선택), note(연결 집합), one(하나 고르기) */
  function pickOrder(l, key) {
    if (l.t === 'rec') return l.d.poses.map((x, n) => canon(x.k) === key ? n + 1 : 0).filter(Boolean);
    if (l.t === 'note') return l.d.poses.map(canon).includes(key) ? ['✓'] : [];
    return [];
  }
  function pickerTools(l) {
    const pk = l.d.pk;
    return `<label class="search"><span class="sr">자세 검색</span>${IC.search}<input type="search" data-pq="1" value="${esc(pk.q)}" placeholder="이름, 별칭, 번호로 찾기 (예: 다운독, 033)" autocomplete="off"></label>
      ${tabsHTML(pk.tab, pk.sort, pk.q, 'p')}${pk.q ? `<p class="small mute">전체 목록에서 찾은 결과예요. 고른 자세는 검색어를 바꿔도 그대로 남아요.</p>` : ''}`;
  }
  function pickerGrid(l) {
    const pk = l.d.pk, mode = l.t === 'rec' ? 'pick' : l.t;
    return gridHTML(poseList(pk.tab, pk.q, pk.sort), mode, k => pickOrder(l, k), pk.q);
  }
  function trayHTML(l) {
    if (l.t === 'rec') {
      const ps = l.d.poses;
      return `<div class="th"><span>고른 순서 <b>${ps.length}</b>개 · 카드를 다시 누르면 같은 동작을 한 번 더 넣어요</span>${ps.length ? `<button class="btn sm ghost" data-act="tclear">모두 빼기</button>` : ''}</div>
        ${ps.length ? `<ol>${ps.map((x, n) => { const p = pz(x.k); return `<li><span class="fg">${fig(p)}<em>${n + 1}</em></span><b>${esc(p.ko)} <small>${plabel(p)}</small></b><span class="bt"><button data-act="tmove" data-n="${n}" data-d="-1" aria-label="${n + 1}번 ${esc(p.ko)} 앞으로" ${n ? '' : 'disabled'}>${IC.left}</button><button data-act="tmove" data-n="${n}" data-d="1" aria-label="${n + 1}번 ${esc(p.ko)} 뒤로" ${n < ps.length - 1 ? '' : 'disabled'}>${IC.right}</button><button data-act="tdel" data-n="${n}" aria-label="${n + 1}번 ${esc(p.ko)} 빼기">${IC.x}</button></span></li>`; }).join('')}</ol>` : `<p class="none">아래 그림을 누르면 순서대로 여기에 모여요.</p>`}`;
    }
    const ks = l.d.poses;
    return `<div class="th"><span>연결한 자세 <b>${ks.length}</b>개</span></div>${ks.length ? `<div class="row">${ks.map((k, n) => `<button class="chip" data-act="tdel" data-n="${n}" aria-label="${esc(pz(k).ko)} 연결 빼기">${esc(pz(k).ko)} ${IC.x.replace('<svg', '<svg style="width:14px;height:14px"')}</button>`).join('')}</div>` : `<p class="none">연결할 자세를 아래에서 고르세요.</p>`}`;
  }
  function pickerHTML(l) {
    const open = l.d.pk.open;
    return `<div class="picker">
      ${l.t !== 'one' ? `<div class="tray" aria-live="polite">${trayHTML(l)}</div>` : ''}
      ${l.t !== 'one' ? `<button class="btn" data-act="ptoggle" aria-expanded="${open}">${open ? '그림 목록 접기' : '그림 목록 펼치기'}</button>` : ''}
      ${open ? `<div class="tools ptools">${pickerTools(l)}</div><div class="grid pgrid">${pickerGrid(l)}</div>` : ''}
    </div>`;
  }
  const layerEl = i => $(`.layer[data-i="${i}"]`);
  function refreshPicker(i, tools) {
    const el = layerEl(i), l = L[i]; if (!el || !l) return;
    const tray = $('.tray', el); if (tray) tray.innerHTML = trayHTML(l);
    if (tools) { const t = $('.ptools', el); if (t) t.innerHTML = pickerTools(l); }
    const g = $('.pgrid', el); if (g) g.innerHTML = pickerGrid(l);
  }
  const newPk = () => ({ tab: recentKeys().length ? 'recent' : 'all', sort: 'num', q: '', open: true });

  /* ---------- 화면: 홈 ---------- */
  /* 계정 칸: 로그인한 메일, 저장 상태, 로그아웃 */
  const acctState = () => SY.state === 'on' ? '동기화 켜짐' : SY.state === 'err' ? '저장 실패' : '연결 중…';
  const acctText = () => SY.state === 'err' ? '지금은 계정에 저장하지 못해 이 기기에만 저장하고 있어요. 연결되면 자동으로 계정에 올라가요.' : '기록이 계정에 저장돼요. 다른 기기에서 같은 메일로 로그인하면 이어서 볼 수 있어요.';
  function acctCard() {
    if (!CLOUD || !CLOUD.user) return '';
    return `<section class="acct" aria-label="계정"><div class="at"><b>계정</b><span data-acctstate>${acctState()}</span></div>
      <p class="am">${esc(CLOUD.user.email || '')}</p><p data-accttext>${acctText()}</p>
      <button class="btn sm ghost" data-act="logout">로그아웃</button></section>`;
  }
  function vHome() {
    const t = today();
    const recs = [...S.yoga.map(r => ['yoga', r]), ...S.med.map(r => ['med', r])].sort((a, b) => byDateDesc(a[1], b[1])).slice(0, 5);
    const notes = [...S.notes].sort(byDateDesc).slice(0, 5);
    const reading = S.books.filter(b => b.status === 'reading');
    return `<div class="hello"><h1>오늘의 수련과 책</h1><p class="mute">${fdateY(t)}</p></div>${window.PWA ? window.PWA.hint() : ''}
      <div class="acts">
        <button class="act yoga" data-act="newrec" data-date="${t}"><b>${IC.pose}수련 남기기</b><span>오늘의 동작과 감각을 적어요</span></button>
        <button class="act" data-act="open" data-t="bookpick"><b>${IC.book}책 기록하기</b><span>읽은 책과 문장을 남겨요</span></button>
      </div>
      <section class="sect" aria-labelledby="h-week"><div class="sh"><h2 id="h-week">이번 주</h2><button class="btn sm ghost" data-act="go" data-v="journal">수련 일지 열기</button></div>${weekHTML(mon(t), null, 'hday')}</section>
      <div class="two">
        <section aria-labelledby="h-rp"><div class="sh" style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px"><h2 id="h-rp">최근 수련</h2>${recs.length ? `<button class="btn sm ghost" data-act="go" data-v="journal">전체 보기</button>` : ''}</div>
          ${recs.length ? `<div class="list">${recs.map(([k, r]) => miniRec(r, k)).join('')}</div>` : `<p class="empty">아직 수련 기록이 없어요. 수련을 마치면 ‘수련 남기기’를 눌러 오늘 한 자세와 몸의 감각을 적어 보세요.</p>`}</section>
        <section aria-labelledby="h-rn"><div class="sh" style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px"><h2 id="h-rn">최근 독서 메모</h2>${S.books.length ? `<button class="btn sm ghost" data-act="go" data-v="books">내 서가 ${S.books.length}권</button>` : ''}</div>
          ${notes.length ? `<div class="list">${notes.map(n => { const b = get('books', n.bookId); return `<button class="card mini" data-act="book" data-id="${esc(n.bookId)}" data-note="${esc(n.id)}"><span class="mt">${n.date ? sdate(n.date) : ''} · 『${esc(b ? b.title : '책')}』${n.loc ? ' ' + esc(n.loc) : ''}</span><span class="mb">${esc(n.quote || n.summary || n.question || '메모')}</span></button>`; }).join('')}</div>`
          : reading.length || S.books.length ? `<div class="list">${(reading.length ? reading : S.books).slice(0, 4).map(b => `<button class="card mini" data-act="book" data-id="${esc(b.id)}"><span class="mt">${b.status === 'reading' ? '읽는 중' : b.status === 'done' ? '완독' : '내 서가'}${b.author ? ' · ' + esc(b.author) : ''}</span><span class="mb">${esc(b.title)}</span></button>`).join('')}</div>`
          : `<p class="empty">서가가 비어 있어요. ‘책 기록하기’로 읽고 있는 책의 제목만 먼저 올려 두어도 돼요.</p>`}</section>
      </div>${acctCard()}`;
  }

  /* ---------- 화면: 수련 일지 ---------- */
  function vJournal() {
    const s = U.week, e = addD(s, 6), t = today();
    const tot = dayTotals(U.date);
    const recs = [...tot.ys.map(r => ['yoga', r]), ...tot.ms.map(r => ['med', r])].sort((a, b) => (a[1].createdAt || 0) - (b[1].createdAt || 0));
    return `<div class="head"><div><h1>수련 일지</h1><p>날짜를 누르면 그날의 요가, 프라나야마, 명상 기록이 보여요.</p></div><button class="btn lime" data-act="newrec" data-date="${U.date}">${IC.plus}이날 기록 추가</button></div>
      <div class="weekbar"><div class="row"><button class="btn sm" data-act="wmove" data-d="-7">${IC.left}지난주</button><span class="rng">${md(s)} – ${md(e)}</span><button class="btn sm" data-act="wmove" data-d="7">다음 주${IC.right}</button></div>
      <div class="row">${U.date !== t ? `<button class="btn sm ghost" data-act="day" data-date="${t}">오늘로</button>` : ''}<button class="btn sm${U.cal ? ' lime' : ''}" data-act="caltoggle" aria-expanded="${U.cal}">${IC.cal}월간 달력</button></div></div>
      ${weekHTML(s, U.date, 'day')}
      ${U.cal ? calHTML() : ''}
      <div class="dayhead"><div><h2>${fdateY(U.date)}</h2><p class="sum">${recs.length ? `하루 합계 <b>${tot.total}분</b>${tot.ys.length ? ` · 요가 ${tot.yMin}분` : ''}${['프라나야마', '명상'].map(k => { const xs = tot.ms.filter(m => mw(m) === k); return xs.length ? ` · ${k} ${fdur(xs.reduce((a, m) => a + (+m.sec || 0), 0))}` : ''; }).join('')}${tot.inc ? ` (그중 ${fdur(tot.inc)}은 수련 시간에 포함)` : ''}` : '이날은 아직 기록이 없어요.'}</p></div></div>
      <div class="list">${recs.map(([k, r]) => k === 'yoga' ? yCard(r) : mCard(r)).join('') || `<p class="empty">‘이날 기록 추가’를 눌러 요가나 명상을 남겨 보세요. 같은 날 여러 번 저장할 수 있어요.</p>`}</div>`;
  }
  function calHTML() {
    const [y, m] = U.cm.split('-').map(Number);
    const first = new Date(y, m - 1, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, m, 0).getDate();
    const c = counts(), t = today();
    const cells = [];
    for (let k = 0; k < lead; k++) cells.push('<span></span>');
    for (let d = 1; d <= days; d++) {
      const ds = `${y}-${p2(m)}-${p2(d)}`, n = c[ds] || 0;
      cells.push(`<button class="cd${ds === t ? ' today' : ''}${ds === U.date ? ' sel' : ''}" data-act="day" data-date="${ds}" aria-label="${fdate(ds)}${n ? `, 기록 ${n}개` : ''}">${d}<small>${n ? `<i></i>${n}` : ''}</small></button>`);
    }
    return `<div class="card cal"><div class="mh"><button class="btn sm ghost" data-act="cmove" data-d="-1" aria-label="이전 달">${IC.left}</button><b>${y}년 ${m}월</b><button class="btn sm ghost" data-act="cmove" data-d="1" aria-label="다음 달">${IC.right}</button></div>
      <div class="grid">${['월', '화', '수', '목', '금', '토', '일'].map(w => `<span class="wh">${w}</span>`).join('')}${cells.join('')}</div></div>`;
  }

  /* ---------- 화면: 아사나 ---------- */
  function vAsanas() {
    if (!U.atab) U.atab = recentKeys().length ? 'recent' : 'all';
    return `<div class="head"><div><h1>아사나</h1><p>Light on Yoga 항목 번호로 정리한 자세 목록이에요. 그림을 누르면 내 메모와 수련한 날짜가 보여요.</p></div></div>
      ${mvHTML()}
      <div class="tools"><label class="search"><span class="sr">자세 검색</span>${IC.search}<input type="search" id="aq" value="${esc(U.aq)}" placeholder="이름, 별칭, 번호로 찾기 (예: 다운독, Adho Mukha, 033)" autocomplete="off"></label>
      <div id="atabs">${tabsHTML(U.atab, U.asort, U.aq, 'a')}</div></div>
      <div class="grid" id="agrid">${gridHTML(poseList(U.atab, U.aq, U.asort), 'browse', null, U.aq)}</div>
      <p class="note">번호는 Light on Yoga의 항목 번호로, 도판 번호·페이지·난이도와 별개예요. 한글 이름은 검색을 돕는 음역이라 한국어 번역본의 공식 표기와 다를 수 있어요. 그림은 책의 사진이 아니라 새로 만든 AI 일러스트 시안이에요. 전문가 감수를 거치지 않아 동작을 따라 하는 교본으로 쓸 수 없어요. 자세마다 붙인 움직임 갈래와 설명도 모양을 알려 주는 짧은 요약이라, 처음 하는 자세는 선생님과 함께 익혀 주세요. 먼저 검토할 그림 ${Object.keys(POSE_REVIEW).length}개는 자세 상세에 확인할 점을 적어 두었어요.</p>`;
  }

  /* ---------- 움직임별 누적 ---------- */
  const MVP = [['all', '전체 누적'], ['year', '올해'], ['month', '이번 달']];
  function mvStats(per) {
    const t = today(), from = per === 'year' ? t.slice(0, 4) : per === 'month' ? t.slice(0, 7) : '';
    const by = {}, poses = {};
    let n = 0;
    S.yoga.forEach(r => {
      if (from && !(r.date || '').startsWith(from)) return;
      (r.poses || []).forEach(x => {
        const k = canon(x.k), p = pz(k), m = p.mv ? p.mv[0] : '분류 없음';
        by[m] = (by[m] || 0) + 1; n++;
        (poses[m] = poses[m] || {})[k] = (poses[m][k] || 0) + 1;
      });
    });
    const rows = Object.keys(by).sort((a, b) => by[b] - by[a] || POSE_MOVES.indexOf(a) - POSE_MOVES.indexOf(b)).map(m => ({ m, c: by[m], ks: Object.entries(poses[m]).sort((a, b) => b[1] - a[1]) }));
    return { n, rows, kinds: new Set(Object.values(poses).flatMap(o => Object.keys(o))).size };
  }
  function mvHTML() {
    const st = mvStats(U.mvp), max = st.rows.length ? st.rows[0].c : 1;
    const head = `<div class="mvh"><h2>움직임별 누적</h2><div class="seg" role="group" aria-label="기간">${MVP.map(([v, t]) => `<button data-act="mvp" data-v="${v}" aria-pressed="${U.mvp === v}">${t}</button>`).join('')}</div></div>`;
    if (!st.n) return `<section class="card mvs" id="mvs">${head}<p class="hint">${U.mvp === 'all' ? '수련 기록에 자세를 담으면 후굴·전굴·비틀기처럼 어떤 움직임을 얼마나 했는지 여기에 쌓여요.' : '이 기간에는 아직 자세를 담은 수련 기록이 없어요.'}</p></section>`;
    return `<section class="card mvs" id="mvs">${head}
      <p class="small mute">자세 ${st.n}번 기록 · ${st.kinds}가지 자세. 한 자세는 대표 움직임 하나로 세어요. 줄을 누르면 그 움직임으로 한 자세가 보여요.</p>
      <div class="mvl">${st.rows.filter((r, j) => U.mvall || st.rows.length <= 6 || j < 5 || r.m === U.mvc).map(r => { const pc = Math.round(r.c / st.n * 100), open = U.mvc === r.m; return `<button class="mvr" data-act="mvc" data-v="${esc(r.m)}" aria-expanded="${open}"><span class="mvn">${esc(r.m)}</span><span class="mvb"><i style="width:${(r.c / max * 100).toFixed(1)}%"></i></span><span class="mvc"><b>${pc}%</b> ${r.c}번</span></button>${open ? `<div class="mvk">${r.ks.map(([k, c]) => { const p = pz(k); return `<button class="chip" data-act="pose" data-key="${esc(k)}">${esc(p.ko)} <span class="mute">${c}번</span></button>`; }).join('')}</div>` : ''}`; }).join('')}</div>${st.rows.length > 6 ? `<button class="btn sm ghost" data-act="mvall">${U.mvall ? '접기' : `나머지 ${st.rows.length - 5}개 보기`}</button>` : ''}</section>`;
  }

  /* ---------- 화면: 독서 노트 ---------- */
  const bstat = b => b.status === 'reading' ? '읽는 중' : b.status === 'done' ? '완독' : '';
  function vBooks() {
    if (U.book && get('books', U.book)) return vBook(get('books', U.book));
    const q = norm(U.bq);
    let body;
    if (q) {
      const bs = S.books.filter(b => norm([b.title, b.author, b.translator].join('|')).includes(q));
      const ns = S.notes.filter(n => { const b = get('books', n.bookId); return norm([n.quote, n.summary, n.question, n.loc, b && b.title, b && b.author].join('|')).includes(q); }).sort(byDateDesc);
      body = `<div class="sect" style="margin-top:8px"><div class="sh"><h2>책 ${bs.length}권</h2></div>${bs.length ? shelfHTML(bs) : '<p class="empty">맞는 책이 없어요.</p>'}</div>
        <div class="sect"><div class="sh"><h2>메모 ${ns.length}개</h2></div><div class="list">${ns.map(n => nCard(n, true)).join('') || '<p class="empty">맞는 메모가 없어요.</p>'}</div></div>`;
    } else body = S.books.length ? shelfHTML([...S.books].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))) : `<p class="empty">아직 서가가 비어 있어요. ‘책 기록하기’를 눌러 책 제목을 적으면 바로 서가에 올라가요. 저자, 번역자, 판본, 읽은 기간은 나중에 채워도 돼요.</p>`;
    return `<div class="head"><div><h1>독서 노트</h1><p>책을 누르면 그 책에 남긴 메모가 날짜순으로 보여요.</p></div><button class="btn lime" data-act="open" data-t="bookpick">${IC.plus}책 기록하기</button></div>
      <div class="tools"><label class="search"><span class="sr">책과 메모 검색</span>${IC.search}<input type="search" id="bq" value="${esc(U.bq)}" placeholder="책 제목, 저자, 메모 내용으로 찾기" autocomplete="off"></label></div>
      <div id="bres">${body}</div>`;
  }
  function shelfHTML(bs) {
    return `<div class="shelf">${bs.map(b => { const n = S.notes.filter(x => x.bookId === b.id).length; return `<button class="card book" data-act="book" data-id="${esc(b.id)}"><b>${esc(b.title)}</b><span class="au">${esc([b.author, b.translator && b.translator + ' 옮김'].filter(Boolean).join(' · ') || '저자 미입력')}</span><span class="bm">${bstat(b) ? `<span class="tag${b.status === 'reading' ? ' lime' : ''}">${bstat(b)}</span>` : ''}<span>메모 ${n}개</span></span></button>`; }).join('')}</div>`;
  }
  function vBook(b) {
    const ns = S.notes.filter(n => n.bookId === b.id).sort(byDateAsc);
    const info = [b.author && `저자 ${esc(b.author)}`, b.translator && `번역 ${esc(b.translator)}`, b.publisher && `출판사 ${esc(b.publisher)}`, b.edition && `판본 ${esc(b.edition)}`, (b.start || b.end) && `읽은 기간 ${b.start ? sdate(b.start) : ''} – ${b.end ? sdate(b.end) : ''}`].filter(Boolean);
    return `<button class="btn sm ghost" data-act="bback">${IC.left}내 서가</button>
      <div class="head" style="margin-top:10px"><div><h1>${esc(b.title)}</h1><div class="binfo">${info.map(x => `<span>${x}</span>`).join('') || '<span class="mute">저자와 판본은 ‘책 정보 고치기’에서 채울 수 있어요.</span>'}${bstat(b) ? `<span><span class="tag${b.status === 'reading' ? ' lime' : ''}">${bstat(b)}</span></span>` : ''}</div></div>
      <div class="row"><button class="btn pri" data-act="newnote" data-id="${esc(b.id)}">${IC.plus}메모 추가</button><button class="btn" data-act="editbook" data-id="${esc(b.id)}">책 정보 고치기</button><button class="btn ghost warn" data-act="delbook" data-id="${esc(b.id)}">삭제</button></div></div>
      <div class="list">${ns.map(n => nCard(n)).join('') || `<p class="empty">아직 이 책에 남긴 메모가 없어요. 날짜, 장이나 쪽수, 옮긴 문장, 내 말로 쓴 요약, 수련에서 떠오른 질문을 나눠 적을 수 있어요.</p>`}</div>`;
  }

  /* ---------- 화면: 명상 ---------- */
  const CONCEPTS = [
    ['프라티아하라', 'Pratyahara', '외부 자극에 끌려가는 감각을 거두어 마음 안으로 향하게 하는 단계.'],
    ['다라나', 'Dharana', '한 대상에 마음을 모으는 집중. 오늘 무엇에 주의를 두었는지 돌아볼 수 있어요.'],
    ['디야나', 'Dhyana', '한 대상에 대한 알아차림이 끊김 없이 이어지는 명상.'],
    ['사마디', 'Samadhi', '깊은 명상 속에서 명상하는 이와 대상의 구분이 사라지는 몰입을 가리키는 전통적인 개념.']
  ];
  const refA = id => { const r = MED.R[id]; return r ? `<a class="ref" href="${r[2]}" target="_blank" rel="noopener noreferrer" title="${esc(r[1])}">${esc(r[0])}</a>` : ''; };
  const lrow = ([h, t, id], tag) => `<div class="lr"><div class="lh">${tag ? `<span class="tag${tag === '연구' ? ' sky' : ''}">${tag}</span>` : ''}<b>${esc(h)}</b></div><p>${esc(t)}</p>${id ? `<p class="src1">출처 ${refA(id)}</p>` : ''}</div>`;
  const tipList = ts => `<div class="lr"><div class="lh"><span class="tag lime">앱의 제안</span></div><ul class="tips">${ts.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
  const poseChips = keys => `<div class="row">${keys.map(k => { const p = pz(k); return p ? `<button class="chip" data-act="pose" data-key="${esc(p.key)}">${esc(p.ko)} <span class="mute">${plabel(p)}</span></button>` : ''; }).join('')}</div>`;
  // 프라나야마 좌법 다섯 그림: 누르면 자세 상세로
  const seatGrid = () => `<div class="seats">${MED.SEAT.prana.map(([k, src, t]) => { const p = pz(k); return `<button class="seat" data-act="pose" data-key="${k}"><img class="pimg" src="${src}" alt="${esc(p.ko)} 앉은 자세 그림" width="512" height="512" loading="lazy" decoding="async" draggable="false"><b>${esc(p.ko)}</b><span>${esc(t)}</span></button>`; }).join('')}</div>`;
  function learnHTML() {
    const { FAMILIES, SEAT, HOWLONG, SAFE, byId } = MED;
    return `<p class="disc">경전 내용은 공개된 영어 번역을 바탕으로 앱에서 풀어 쓴 한국어 요약이고, 직접 인용이 아니에요. 연구 내용은 논문과 공공기관 자료를 요약한 것이며 의학적 조언이 아니에요.</p>
      <section class="msec"><h2>요가의 여덟 단계에서 명상</h2>
        <p class="hint">『요가 디피카』(Light on Yoga) 서론이 소개하는 요가의 여덟 단계 가운데 마지막 네 개념을 앱을 위해 쉽게 풀어 쓴 요약이에요.</p>
        <div class="concepts">${CONCEPTS.map(([k, r, t]) => `<div class="card cc"><span class="sk">${r}</span><h3>${k}</h3><p>${t}</p></div>`).join('')}</div>
        <div class="card sutra"><span class="small mute">파탄잘리 『요가 수트라』 3.1–3.2를 바탕으로 한 해설</span><p>다라나는 한 대상에 주의를 두는 집중이고, 디야나는 그 대상에 대한 주의가 이어지는 명상입니다.</p></div>
        <div class="row" style="margin-top:14px"><button class="btn" data-act="learnlink">${IC.book}내 독서 노트와 연결</button><span class="small mute">책에서 읽은 내용을 더 적고 싶을 때 내 서가의 판본을 골라 메모를 남겨요.</span></div>
      </section>
      <section class="msec"><h2>명상의 네 갈래</h2>
        <p class="hint">Lutz 외(2008)가 나눈 집중 명상과 열린 알아차림 명상에, 호흡 조절과 마음 가꾸기(자애·연민)를 더해 앱이 묶은 분류예요. 이름을 누르면 그 가이드로 가요.</p>
        <div class="concepts">${FAMILIES.map(([k, en, t, ids]) => `<div class="card cc"><span class="sk">${en}</span><h3>${k}</h3><p>${t}</p><div class="row">${ids.map(id => `<button class="chip" data-act="gopick" data-v="${id}">${esc(byId(id).name)}</button>`).join('')}</div></div>`).join('')}</div>
        <p class="src1">출처 ${refA('lutz')}</p>
      </section>
      <section class="msec"><h2>앉는 자리와 자세</h2>
        <div class="card lbox">${SEAT.text.map(x => lrow(x, '경전')).join('')}${tipList(SEAT.tips)}
          <div class="lr"><div class="lh"><span class="tag">누워서 쉴 때</span></div>${poseChips(SEAT.poses)}</div></div>
        <h3 class="seath">프라나야마할 때 앉는 다섯 자세</h3>
        <p class="hint">숨을 다스리는 수련은 등을 곧게 세우고 오래 편히 있을 수 있는 자세로 해요. 그림을 누르면 자세 설명을 볼 수 있어요.</p>
        ${seatGrid()}
        <div class="card lbox" style="margin-top:12px">${SEAT.pranaText.map(x => lrow(x, x[3] || '경전')).join('')}</div>
      </section>
      <section class="msec"><h2>얼마나, 얼마나 자주</h2>
        <div class="card lbox">${lrow(HOWLONG.text, '경전')}${HOWLONG.research.map(x => lrow(x, '연구')).join('')}${tipList(HOWLONG.tips)}</div>
      </section>
      <section class="msec"><h2>안전하게</h2>
        <div class="card lbox">${SAFE.research.map(x => lrow(x, '연구')).join('')}${lrow(SAFE.text, '경전')}${tipList(SAFE.tips)}
          <p class="src1">2020년 리뷰 원문 ${refA('far')}</p></div>
      </section>`;
  }
  /* 48주 과정: 진행 상태는 S.pn._course, 주간 돌아보기는 S.pn._cw{회차}_{주} (백업·동기화에 함께 들어감)
     v: 48주 과정에서 저장한 상태. v 없이 마친 상태는 예전 8주 과정(지금의 1단계)을 마친 것 */
  function course() { try { const o = JSON.parse((S.pn._course && S.pn._course.t) || 'null'); return o && o.week && o.hist ? o : null; } catch (e) { return null; } }
  function setCourse(o) { if (o) o.v = 48; S.pn._course = { t: o ? JSON.stringify(o) : '', u: Date.now() }; saveLocal(); push('p__course'); }
  const NW = () => MED.COURSE.weeks.length;
  const CWK = n => MED.COURSE.weeks[n - 1];
  const PH = n => MED.COURSE.phases.find(p => n >= p.from && n <= p.to) || MED.COURSE.phases[0];
  const old8 = c => !!(c && c.done && !c.v);
  // 기록이 n주차에 속하는지: 그 주 시작 이후, 다음 주 시작 전 (같은 날이면 기록한 시각으로 가름)
  const afterMark = (r, m) => !!m && (r.date > m.d || (r.date === m.d && (r.createdAt || 0) >= m.ts));
  const nextMark = (c, n) => { for (let k = n + 1; k <= NW(); k++) if (c.hist[k]) return c.hist[k]; return c.done || null; };
  const inWeek = (c, n, r) => afterMark(r, c.hist[n]) && !afterMark(r, nextMark(c, n));
  function weekStat(c, n) {
    const rs = S.med.filter(r => !isPr(r.type) && inWeek(c, n, r));
    return { n: rs.length, sec: rs.reduce((a, r) => a + (+r.sec || 0), 0), types: new Set(rs.map(r => r.type)) };
  }
  const cwKey = (c, n) => `_cw${c.r || 1}_${n}`;
  /* 주차별 매일 체크: S.pn._cd{주} 에 7자리 '0'/'1' (백업·동기화에 함께 들어감).
     날짜는 그 주를 시작한 날(진행 전인 주는 지금 주에서 7일씩 더한 예정일)부터 하루씩 */
  const cdKey = n => '_cd' + n;
  const cdGet = n => { const t = (S.pn[cdKey(n)] && S.pn[cdKey(n)].t) || ''; return Array.from({ length: 7 }, (_, k) => t[k] === '1'); };
  const cdCount = n => cdGet(n).filter(Boolean).length;
  // 1주차 시작일. 날짜는 여기서부터 달력처럼 7일씩 쭉 이어짐 (주차를 늦게 넘겨도 날짜는 밀리지 않음)
  function anchorD(c) {
    if (!c || old8(c)) return '';
    if (c.hist[1]) return c.hist[1].d;
    const k = Object.keys(c.hist).map(Number).sort((a, b) => a - b)[0];
    return k ? addD(c.hist[k].d, -7 * (k - 1)) : '';
  }
  const weekStart = (c, n) => { const a = anchorD(c); return a ? addD(a, 7 * (n - 1)) : ''; };
  // 1주차를 시작한 해의 마지막 날까지 (48주가 끝난 뒤 남은 날은 ‘연말까지’ 칸으로)
  const yearEnd = c => { const a = anchorD(c); return a ? a.slice(0, 4) + '-12-31' : ''; };
  function checkRow(c, n, end) {
    const on = cdGet(n), d0 = weekStart(c, n), td = today();
    const days = on.map((v, k) => [v, k, d0 ? addD(d0, k) : '']).filter(([, , d]) => !end || !d || d <= end);
    const cnt = days.filter(([v]) => v).length;
    return `<div class="cdays"><p class="small"><b>매일 체크</b> <span class="mute"><b class="cdn" data-cdn="${n}">${cnt}</b> / ${days.length}일${d0 ? ` · ${md(d0)}–${md(days[days.length - 1][2])}` : ''}</span></p><div class="cdbox">${days.map(([v, k, d]) => {
      const [, m, dd] = d ? d.split('-').map(Number) : [];
      return `<label class="cd${v ? ' on' : ''}${d === td ? ' td' : ''}"><input type="checkbox" data-cday="${n}" data-k="${k}"${v ? ' checked' : ''} aria-label="${d ? fdate(d) : `${n}주차 ${k + 1}일째`}"><b>${d ? `${m}/${dd}` : `${k + 1}일`}</b><small>${d ? wd(d) : '&nbsp;'}</small></label>`;
    }).join('')}</div></div>`;
  }
  // 48주 뒤 그해 마지막 날까지 남은 날: 49주차부터 같은 방식으로 체크
  function extraWeeks(c) {
    const end = yearEnd(c); if (!end) return '';
    const ns = []; for (let n = NW() + 1; weekStart(c, n) <= end; n++) ns.push(n);
    if (!ns.length) return '';
    const did = ns.reduce((a, n) => a + cdCount(n), 0);
    return `<details class="phase"><summary><span class="pn">+</span><span class="wt"><b>연말까지 이어 가기</b><small>${md(weekStart(c, ns[0]))}–${md(end)} · 자유 연습</small></span>${did ? `<span class="tag">✓ ${did}일</span>` : ''}</summary>
      <p class="pd">48주 과정이 끝난 뒤 그해 마지막 날까지 남은 날이에요. 47주차에 짠 나만의 일과를 이어 가며 체크해 보세요.</p>
      <div class="wks">${ns.map(n => `<div class="wk card"><div class="wb" style="padding-top:14px">${checkRow(c, n, end)}</div></div>`).join('')}</div></details>`;
  }
  // 과정의 연습 버튼: 누르면 그 자리에서 바로 명상과 음성 안내가 시작됨. n: 주차, q: 이어서 할 순서의 위치
  const goAttr = (n, g, m, q) => `data-act="coursego" data-w="${n}" data-g="${g}" data-m="${m}"${q ? ` data-q="${q}"` : ''}`;
  const PLAY = '<i class="play" aria-hidden="true"></i>';
  const planBtn = (n, g, m, note, done, q) => `<button class="pl" ${goAttr(n, g, m, q)}><b>${esc(MED.byId(g).name)} ${m}분</b><span>${esc(note)}</span>${done ? '<em>이번 주에 했어요</em>' : ''}${PLAY}</button>`;
  const goChip = (n, [g, m, note], q) => `<button class="chip go" ${goAttr(n, g, m, q)}>${PLAY}${esc(MED.byId(g).name)} ${m}분${note ? ' · ' + esc(note) : ''}</button>`;
  const longMin = w => w.long.seq.reduce((a, s) => a + s[1], 0);
  const lifeP = w => w.life ? `<p class="clife"><b>이번 주 일상 연습</b> ${esc(w.life)}</p>` : '';
  const safeP = w => w.safe ? `<p class="csafe"><b>안전하게</b> ${esc(w.safe)}</p>` : '';
  // 교재와 논문: 책은 수행 관점, 연구는 근거와 한계를 따로 읽어요.
  const studyP = (n, w) => !w.study ? '' : `<section class="lr" aria-label="이번 주 읽기 자료"><div class="lh"><span class="tag lime">읽기 자료</span><b>교재 · 연구 논문</b></div><p class="small mute">책의 판본·소개는 출판사 링크, 논문은 초록·원문 링크예요. 같은 자료는 주제에 맞춰 다시 읽어요.</p>
      <p><b>교재</b> ${w.study.books.map(refA).join(' · ')}</p><p>${esc(w.study.read)}</p>
      <p><b>연구 논문</b> ${refA(w.study.paper)}</p><p>${esc(w.study.evidence)}</p>
      <p><b>짧은 생활 수련</b> ${esc(w.study.daily[2])}</p><div class="plans">${goChip(n, [w.study.daily[0], w.study.daily[1], '생활 수련 · 짧게'])}</div><p class="small mute">오늘 불안하거나 멍해지거나 어지러우면 눈을 뜨고 몸이 닿는 감각을 느끼며 중단해도 괜찮아요.</p></section>`;
  const readingShelf = C => !C.library ? '' : `<details class="why cbasis"><summary>기본 교재 서가 · 9권</summary><p>${esc(C.readingIntro)}</p>${C.library.map(k => `<div class="lr"><p><b>${refA(k)}</b></p><p class="small mute">${esc(MED.R[k][1])}</p></div>`).join('')}<p class="hint">판본별 쪽수는 다르므로 소장한 책의 관련 주제를 직접 찾아 읽어요. 책 전문·본문 발췌는 앱에 넣지 않았어요. 한국어판을 찾을 때: <a href="https://www.bulkwang.co.kr/news/articleView.html?idxno=37200" target="_blank" rel="noopener noreferrer">『틱낫한 명상』(불광출판사)</a>, <a href="https://www.daejeon.go.kr/hanbatlibrary/searchDetail.do?ctrl=000003112338&amp;lang=kor&amp;loca=H0000001&amp;marcType=m&amp;siteCodeGubun=home&amp;sysDiv=TOT" target="_blank" rel="noopener noreferrer">『마음챙김 명상과 자기치유』(학지사·도서관 서지)</a>.</p></details>`;

  function weekBody(n) {
    const w = CWK(n);
    return `<p><b>이번 주 목표</b> ${esc(w.goal)}</p>${studyP(n,w)}
      <p class="small mute">기존 확장 연습 · 선택 사항. 연습을 누르면 바로 안내가 시작돼요.</p><div class="plans">${w.plan.map((s, i) => goChip(n, s, w.seq ? 'p' + i : '')).join('')}${(w.opt || []).map(s => goChip(n, s)).join('')}</div>
      ${lifeP(w)}${w.long ? `<p><b>선택 심화 · ${esc(w.long.t)} ${longMin(w)}분</b>${w.long.note ? ` · ${esc(w.long.note)}` : ' · 차례로'}</p><div class="plans">${w.long.seq.map((s, i) => goChip(n, s, 'l' + i)).join('')}</div><p class="small mute">긴 수련은 필요하지 않아요. 집중 수행은 지도자와 상의하고, 짧은 생활 수련을 선택해도 돼요.</p>` : ''}
      <p>${esc(w.why)}</p><p class="src1">출처 ${w.refs.map(refA).join(' · ')}</p>${safeP(w)}`;
  }
  function weekCard(c, n) {
    const w = CWK(n), cur = c && !c.done && c.week === n, past = c && (c.done ? !!c.hist[n] : n < c.week && !!c.hist[n]);
    const st = past ? weekStat(c, n) : null, refl = c && S.pn[cwKey(c, n)] && S.pn[cwKey(c, n)].t, cnt = cdCount(n);
    return `<details class="wk card${cur ? ' now' : ''}"><summary><span class="wn">${n}주</span><span class="wt"><b>${esc(w.t)}</b><small>${esc(w.limb)}</small></span><span class="tag ck${cnt ? '' : ' none'}" data-cdsum="${n}">✓ ${cnt}/7</span>${cur ? '<span class="tag lime">진행 중</span>' : past ? `<span class="tag">${st.n}번${st.n ? ' · ' + fdur(st.sec) : ''}</span>` : ''}</summary>
      <div class="wb">${checkRow(c, n)}${weekBody(n)}
        ${refl ? `<div class="refl"><b>내 돌아보기</b><p>${esc(refl)}</p></div>` : ''}
        ${!cur ? `<div class="row"><button class="btn sm" data-act="cjump" data-v="${n}">${c && !c.done ? `${n}주차로 옮기기` : `${n}주차부터 시작`}</button></div>` : ''}</div></details>`;
  }
  // 여섯 단계로 묶은 주차 목록. 진행 중인 단계(없으면 1단계)만 펼쳐 둠
  function weekList(c) {
    const cur = c && !c.done ? c.week : 0;
    return `<div class="phs">${MED.COURSE.phases.map(p => {
      const open = cur ? cur >= p.from && cur <= p.to : !c && p.n === 1;
      const ns = Array.from({ length: p.to - p.from + 1 }, (_, i) => p.from + i);
      const did = c ? ns.filter(n => c.hist[n] && (c.done || n < c.week)).length : 0;
      return `<details class="phase"${open ? ' open' : ''}><summary><span class="pn">${p.n}단계</span><span class="wt"><b>${esc(p.t)}</b><small>${p.from}–${p.to}주 · 하루 ${esc(p.mins)}</small></span>${did ? `<span class="tag">${did} / ${ns.length}주</span>` : ''}</summary>
        <p class="pd">${esc(p.d)}</p><div class="wks">${ns.map(n => weekCard(c, n)).join('')}</div></details>`;
    }).join('')}${extraWeeks(c)}</div>`;
  }
  function courseHTML() {
    const C = MED.COURSE, c = course(), N = NW();
    const basis = `<details class="why cbasis"><summary>이 과정은 어떻게 짰나요 · 근거</summary>${C.basis.map(([h, t, ids]) => `<div><b>${h}</b><p>${esc(t)}</p><p class="src1">출처 ${[].concat(ids).map(refA).join(' · ')}</p></div>`).join('')}<p class="hint">${esc(C.note)}</p></details>`;
    if (!c) return `<div class="card cintro"><h2>${N}주 명상 과정</h2><p>${esc(C.intro)}</p>
        <div class="row cstartd"><label for="cstart-d" class="small mute">1주차 시작일</label><input type="date" id="cstart-d" value="${today()}"><button class="btn pri" data-act="cstart" data-pick="1">이날부터 시작</button></div>
        <p class="small mute">이미 지난 날짜를 고르면 그날부터 지금까지 지난 주를 건너 오늘이 속한 주차부터 이어져요. 명상을 해 본 적이 있다면 아래에서 원하는 단계나 주차부터 시작해도 돼요.</p>${basis}${readingShelf(C)}</div>
      <h2 class="ch2">${N}주 한눈에 보기</h2>${weekList(null)}`;
    if (old8(c)) return `<div class="card cintro"><span class="tag lime">${fdate(c.done.d)} 1단계 마침</span><h2>8주 과정을 마쳤어요</h2>
        <p>명상 과정이 ${N}주로 늘었어요. 마친 8주는 1단계가 되었고, 이어서 2단계 9주차부터 시작할 수 있어요. 지금까지의 기록과 돌아보기는 그대로 남아요.</p>
        <div class="row"><button class="btn pri" data-act="ccont">9주차부터 이어 가기</button><button class="btn ghost" data-act="cstop">과정 닫기</button></div>${basis}${readingShelf(C)}</div>
      <h2 class="ch2">${N}주 한눈에 보기</h2>${weekList(c)}`;
    if (c.done) {
      const tot = C.weeks.map((w, i) => c.hist[i + 1] ? weekStat(c, i + 1) : { n: 0, sec: 0 });
      return `<div class="card cintro"><span class="tag lime">${fdate(c.done.d)} 마침</span><h2>${N}주 과정을 마쳤어요</h2>
        <p>${(T => T ? `과정 동안 명상 ${T}번, 모두 ${fdur(tot.reduce((a, s) => a + s.sec, 0))}를 기록했어요.` : '과정 기간에 남긴 명상 기록은 없어요.')(tot.reduce((a, s) => a + s.n, 0))} 주차마다 남긴 돌아보기는 아래 각 주를 펼치면 볼 수 있어요.</p>
        <p class="hint">47주차에 짠 나만의 일과를 ‘명상하기’에서 이어 가 보세요. 과정은 언제든 처음부터, 또는 원하는 단계부터 다시 할 수 있어요.</p>
        <div class="row"><button class="btn" data-act="cstart">처음부터 다시 하기</button><button class="btn ghost" data-act="cstop">과정 닫기</button></div></div>
      ${readingShelf(C)}<h2 class="ch2">주차별 기록</h2>${weekList(c)}`;
    }
    const n = c.week, w = CWK(n), ph = PH(n), nph = n === ph.to && n < N ? PH(n + 1) : null, st = weekStat(c, n), key = cwKey(c, n);
    return `<div class="card cnow">
        <div class="lh"><span class="tag lime">${n}주차 · ${n} / ${N}</span><span class="small mute">${ph.n}단계 ${esc(ph.t)} · ${fdate(weekStart(c, n))}부터</span></div>
        <h2>${esc(w.t)}</h2><p class="mute small">${esc(w.limb)}</p>
        <p><b>이번 주 목표</b> ${esc(w.goal)}</p>
        ${studyP(n,w)}<p class="gohint"><b>기존 확장 연습 · 선택 사항</b>${vkeys.size || SP ? `<label class="check"><input type="checkbox" data-tf="voice" ${TM.voice && anyVoice() ? 'checked' : ''} ${anyVoice() ? '' : 'disabled'}><span>음성으로 읽어 주기</span></label>` : ''}</p>
        <div class="plist">${w.plan.map(([g, m, note], i) => planBtn(n, g, m, note, st.types.has(g), w.seq ? 'p' + i : '')).join('')}</div>
        ${w.opt ? `<div class="plist opt"><span class="small mute">필요할 때</span>${w.opt.map(([g, m, note]) => planBtn(n, g, m, note, st.types.has(g))).join('')}</div>` : ''}
        ${w.seq ? '<p class="hint">첫 번째 연습을 마치고 저장하면 이어서 다음 연습을 바로 시작할 수 있어요.</p>' : ''}
        ${lifeP(w)}
        ${w.long ? `<div class="plist opt long"><span class="small mute"><b>선택 심화 · ${esc(w.long.t)}</b> · 모두 ${longMin(w)}분${w.long.note ? ' · ' + esc(w.long.note) : ''}</span>${w.long.seq.map(([g, m], i) => planBtn(n, g, m, `${i + 1}번째`, false, 'l' + i)).join('')}<span class="small mute">긴 수련은 필수가 아니에요. 집중 수행은 지도자와 상의하고 짧은 수련으로 대신할 수 있어요. 하나를 마치고 저장하면 다음 순서를 선택할 수 있어요.</span></div>` : ''}
        ${checkRow(c, n)}
        <div class="cstartd"><label for="cs-1" class="small mute">1주차 시작일</label><input type="date" id="cs-1" data-cstartd="1" value="${anchorD(c)}"></div>
        <p class="cstat">이번 주 명상 <b>${st.n}번</b>${st.n ? ' · ' + fdur(st.sec) : ''} <span class="mute">· 주 5–6일을 권해요</span></p>
        <p class="ctip"><b>이번 주 팁</b> ${esc(w.tip)}</p>
        ${safeP(w)}
        <details class="why"><summary>왜 이번 주에 이 연습을 하나요 · 근거</summary><p>${esc(w.why)}</p><p class="src1">출처 ${w.refs.map(refA).join(' · ')}</p></details>
        <div class="fld"><label for="cw-${n}">이번 주 돌아보기 <small>(선택)</small></label><textarea id="cw-${n}" data-pn="${key}" placeholder="${esc(w.q)}">${esc((S.pn[key] && S.pn[key].t) || '')}</textarea></div>
        ${nph ? `<p class="hint">이번 주로 ${ph.n}단계가 끝나요. 다음 주부터 ${nph.n}단계(${esc(nph.t)})를 시작해요. 여기서 멈추고 지금까지의 연습을 이어 가도 좋아요.</p>` : ''}
        <div class="row"><button class="btn pri" data-act="cnext">${n < N ? `${n + 1}주차로 넘어가기` : `${N}주 과정 마치기`}</button><button class="btn ghost warn" data-act="cstop">과정 그만두기</button></div>
        <p class="hint">${esc(C.note)}</p>
      </div>
      ${basis}${readingShelf(C)}
      <h2 class="ch2">${N}주 한눈에 보기</h2>${weekList(c)}`;
  }
  // 명상하기 화면 위쪽의 ‘이번 주 과정’ 카드
  function courseToday() {
    const c = course(), N = NW();
    if (!c) return `<div class="card ctoday"><p><b>무엇부터 할지 모르겠다면</b> ${N}주 과정을 따라 순서대로 해 보세요.</p><button class="btn sm" data-act="mtab" data-v="course">${N}주 과정 보기</button></div>`;
    if (old8(c)) return `<div class="card ctoday"><p><b>8주 과정을 마쳤어요</b> 과정이 ${N}주로 늘어서 9주차부터 이어 갈 수 있어요.</p><button class="btn sm" data-act="mtab" data-v="course">이어 가기</button></div>`;
    if (c.done) return '';
    const w = CWK(c.week), st = weekStat(c, c.week);
    return `<div class="card ctoday"><div class="lh"><span class="tag lime">${N}주 과정 ${c.week}주차</span><b>${esc(w.t)}</b><span class="small mute">이번 주 ${st.n}번</span></div>
      ${w.study ? `<p class="small mute">짧은 생활 수련</p><div class="plist">${planBtn(c.week,w.study.daily[0],w.study.daily[1],w.study.daily[2],st.types.has(w.study.daily[0]))}</div>` : ''}<p class="small mute">기존 확장 연습 · 선택 사항</p><div class="plist">${w.plan.map(([g, m, note], i) => planBtn(c.week, g, m, note, st.types.has(g), w.seq ? 'p' + i : '')).join('')}</div>
      ${w.life ? `<p class="small">${esc(w.life)}</p>` : ''}
      <button class="btn ghost sm" data-act="mtab" data-v="course">과정 보기</button></div>`;
  }
  // 저장까지 마친 명상은 새 명상을 고르면 자동으로 정리
  const tmIdle = () => {
    Object.assign(TM, { sid: null, acc: 0, st: 'idle', saved: null, ci: null, cq: null });
    if (isPr(TM.type)) { [TM.type, TM.dur] = TM.mt || ['breath', 600]; U.mty = TM.type; } // 프라나야마를 마치면 명상에서 고르던 것으로 돌려놓음
    tmSave();
  };
  const tmTidy = () => { if (TM.st === 'done' && TM.saved && get('med', TM.saved)) tmIdle(); };
  function readyIdle() {
    tmTidy();
    if (TM.st === 'idle') return true;
    toast(TM.st === 'done' ? `마친 ${curG().name} 안내를 저장하거나 닫은 뒤에 할 수 있어요` : `진행 중인 ${curG().name} 안내를 마친 뒤에 할 수 있어요`);
    return false;
  }
  // 과정의 연습을 누른 자리(과정 화면이나 명상하기)에서 바로 시작. n: 주차
  // q: 이어서 할 순서의 위치. p0, p1… 이번 주 연습(seq인 주), l0, l1… 긴 수련
  function courseGo(g, m, q, n) {
    const x = MED.byId(g); if (!x) return;
    if (U.mt !== 'do') U.mt = 'course';
    U.gfam = null;
    if (!readyIdle()) { render(); window.scrollTo(0, 0); return; }
    U.mty = x.id; TM.type = x.id; TM.dur = (+m || x.mins) * 60; TM.cq = q || null; TM.cw = CWK(+n) ? +n : null;
    A.tstart(); const t = $('.timer'); if (t) t.scrollIntoView({ block: 'start' });
  }
  // 연달아 하는 연습: 하나를 저장한 뒤 다음 순서 버튼 [가이드, 분, 위치]
  function courseThen() {
    const w = TM.cw && CWK(TM.cw); if (!w || !TM.saved || !TM.cq) return null;
    const i = +TM.cq.slice(1), L = TM.cq[0] === 'l' ? w.long && w.long.seq : w.seq ? w.plan : null;
    if (!L || !L[i] || L[i][0] !== TM.type || !L[i + 1]) return null;
    return [L[i + 1][0], L[i + 1][1], TM.cq[0] + (i + 1)];
  }

  function vMed() {
    // 과정을 하고 있으면 과정 화면부터 보여 줌
    if (!U.mt) { const c = course(); U.mt = c && !c.done ? 'course' : TM.st !== 'idle' ? 'do' : 'learn'; }
    const tabs = [['learn', '이해하기'], ['course', `${NW()}주 과정`], ['do', '명상하기'], ['log', '명상 기록']];
    let body = '';
    if (U.mt === 'learn') body = learnHTML();
    else if (U.mt === 'course') body = TM.st === 'idle' ? courseHTML() : curG().pr ? elseBusy(false) + courseHTML() : sessHTML() + (TM.st === 'done' ? `<div style="margin-top:22px">${courseHTML()}</div>` : '');
    else if (U.mt === 'do') body = doHTML();
    else {
      const ms = S.med.filter(m => !isPr(m.type)).sort(byDateDesc);
      body = `<div class="row" style="justify-content:space-between;margin-bottom:12px"><p class="small mute">날짜와 요일, 명상 종류, 실제 시간, 집중 대상, 메모를 모아 보여요.</p><button class="btn pri" data-act="newrec" data-kind="med" data-date="${today()}">${IC.plus}직접 기록하기</button></div>
        <div class="list">${ms.map(m => mCard(m, true)).join('') || '<p class="empty">아직 명상 기록이 없어요. 타이머를 쓰지 않은 날에도 ‘직접 기록하기’로 남길 수 있어요.</p>'}</div>`;
    }
    return `<div class="head"><div><h1>명상</h1></div></div>
      <div class="seg" role="group" aria-label="명상 화면" style="margin-bottom:18px">${tabs.map(([v, t]) => `<button data-act="mtab" data-v="${v}" aria-pressed="${U.mt === v}">${t}</button>`).join('')}</div>${body}`;
  }

  /* 타이머: 시작 시각과 누적 시간으로 계산해 화면이 잠시 멈춰도 실제 진행 시간이 맞음 */
  let TM = { sid: null, dur: 600, acc: 0, start: 0, st: 'idle', type: 'breath', cq: null, move: null, saved: null, date: null, note: '', focus: '', pid: '', inc: false, ci: null, cue: true, voice: true, tone: false, vm: 'app', vw: 'web', ar: '1', vn: '', vr: '0.85', cw: null, al: '3', iv: '0', sb: true, pv: {}, pm: {}, bv: true, brief: false, pd: 600, mt: null };
  try { const t = JSON.parse(localStorage.getItem(TKEY) || 'null'); if (t && t.sid) TM = Object.assign(TM, t); else if (t) ['cue', 'voice', 'tone', 'vm', 'vw', 'ar', 'vn', 'vr', 'cw', 'al', 'iv', 'sb', 'pv', 'dur', 'type', 'cq', 'move', 'pm', 'bv', 'brief', 'mt'].forEach(k => { if (t[k] != null) TM[k] = t[k]; }); } catch (e) { /* 없음 */ }
  if (!MED.byId(TM.type)) TM.type = 'breath';
  if (TM.st === 'idle' && isPr(TM.type)) TM.type = 'breath';
  U.mty = isPr(TM.type) ? (TM.mt || ['breath'])[0] : TM.type;
  const tmSave = () => { try { localStorage.setItem(TKEY, JSON.stringify(TM)); } catch (e) { /* 저장 불가 */ } };
  const elapsed = () => Math.min(TM.dur, TM.acc + (TM.st === 'run' ? (Date.now() - TM.start) / 1000 : 0));
  let tick = 0, actx = null, raf = 0, lastPh = '';
  const prG = () => { const p = PRA.byNo(U.pr); return p && p.g.length ? MED.byId(p.g[Math.min(p.g.length - 1, U.pst || 0)]) : null; };
  const curG = () => (TM.st === 'idle' ? (U.v === 'pranayama' && prG()) || MED.byId(U.mty) : MED.byId(TM.type)) || MED.G[0];
  const curPace = g => g.paces ? g.paces[Math.min(g.paces.length - 1, +(TM.pv[g.id] || 0))] : null;
  /* 프라나야마 안내는 고른 길이와 호흡 속도에 맞춰 시간표를 만듦. 명상은 정해 둔 단계를 길이에 맞춰 늘림 */
  // 책이 정한 주기 수가 있으면, 길게 해도 더 늘지 않는 시간은 고르지 못하게 함
  const prOpts = g => { let b = 0; return [5, 10, 15].filter(m => { const n = PRA.plan(g, m * 60, curPace(g), TM.brief).n, ok = n > b; b = Math.max(b, n); return ok; }); };
  const prMin = g => { const os = prOpts(g), m = +TM.pm[g.id] || g.mins; return os.includes(m) ? m : os[os.length - 1]; };
  let plk = '', plv = null;
  const prPlan = g => { const pc = curPace(g), d = TM.st === 'idle' ? prMin(g) * 60 : TM.pd, k = [g.id, d, pc.l, TM.brief].join('|'); if (k !== plk) { plk = k; plv = PRA.plan(g, d, pc, TM.brief); } return plv; };
  const gst = g => { if (g.pr) return prPlan(g).steps; const ts = MED.times(g, TM.dur); return g.steps.map((s, i) => [ts[i], s[1]]); };
  const noMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // 아이폰 무음 모드에서도 명상 소리가 나도록(사파리 16.4+): 재생용 오디오로 알림
  function playback() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* 지원 안 함 */ } }
  /* 아이폰은 앱을 내렸다 다시 열면 소리 장치(actx)가 멈춘 채 남는 일이 있음.
     새로 만든 장치는 손으로 누른 순간에만 켜지므로, 누른 때에만 새것으로 바꾸고 예약해 둔 종도 다시 예약함 */
  let astale = false;
  function audio() {
    playback();
    const ua = navigator.userActivation, tap = !ua || ua.isActive;
    try {
      if (actx && tap && (astale || !/^(running|suspended)$/.test(actx.state))) { const old = actx; actx = null; AL = null; try { old.close(); } catch (e) { /* 이미 닫힘 */ } }
      const made = !actx;
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (tap) astale = false;
      const p = actx.resume && actx.resume(); if (p && p.catch) p.catch(() => { /* 다음에 누를 때 다시 */ });
      if (made && TM.st === 'run') arm();
    } catch (e) { actx = null; }
    vunlock();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) astale = true; else if (actx && TM.st === 'run') try { const p = actx.resume(); if (p && p.catch) p.catch(() => { /* 누르면 다시 켜짐 */ }); } catch (e) { /* 지원 안 함 */ } });
  function note(freq, peak, len) {
    try {
      if (!actx) return;
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.type = 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + len + 0.1);
    } catch (e) { /* 소리 없이 진행 */ }
  }
  /* 싱잉볼: 배음마다 살짝 어긋난 두 음을 겹쳐 울렁임을 만들고, 높은 배음부터 먼저 사라지게 함.
     when은 actx 시각, big이면 큰 그릇(알람), 아니면 작은 그릇(단계 신호) */
  function bowl(ctx, when, peak, big) {
    const f0 = big ? 208 : 416, long = big ? 18 : 6;
    const out = ctx.createGain(); out.gain.value = peak; out.connect(ctx.destination);
    const oscs = [];
    [[1, .5, 1, .7], [2.71, .34, .72, 1.1], [5.15, .13, .4, 1.7], [8.2, .05, .2, 2.6]].forEach(([ratio, amp, dur, beat]) => {
      const g = ctx.createGain(), end = when + long * dur;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(amp, when + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, end);
      g.connect(out);
      [-beat / 2, beat / 2].forEach(d => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f0 * ratio + d;
        const h = ctx.createGain(); h.gain.value = d < 0 ? .6 : .4;
        o.connect(h).connect(g); o.start(when); o.stop(end + 0.05); oscs.push(o);
      });
    });
    return { out, oscs };
  }
  const chime = () => { try { if (actx) bowl(actx, actx.currentTime + 0.02, 0.22, false); } catch (e) { /* 소리 없이 진행 */ } };
  /* 알람: 시작할 때 끝나는 시각까지 미리 예약해, 다른 탭을 보고 있어도 제때 울리게 함 */
  const GAP = 9, LOOPS = 20;
  const rings = () => TM.al === 'off' ? 0 : TM.al === 'loop' ? LOOPS : +TM.al || 1;
  const ringLen = n => n ? (n - 1) * GAP + 14 : 0;
  let AL = null, ringEnd = 0, ringT = 0;
  function hush() {
    if (AL && actx) { const t = actx.currentTime; AL.hits.forEach(h => { try { h.out.gain.setTargetAtTime(0, t, 0.12); h.oscs.forEach(o => o.stop(t + 0.8)); } catch (e) { /* 이미 끝난 소리 */ } }); }
    AL = null; ringEnd = 0; clearTimeout(ringT);
    const b = $('#ringoff'); if (b) b.remove();
  }
  const strike = after => AL.hits.push(bowl(actx, AL.at + Math.max(0.02, after), 0.75, true));
  function newAL() { hush(); if (!actx) return false; AL = { at: actx.currentTime, wall: Date.now(), hits: [] }; return true; }
  function arm(first) {
    try {
      if (!newAL()) return;
      const now = elapsed();
      if (first && TM.sb) { strike(0); if (TM.voice && appV()) AL.hits[0].out.gain.setTargetAtTime(0.18, actx.currentTime + 1.8, 0.6); } // 첫 안내가 묻히지 않게 종소리를 줄임
      const iv = +TM.iv * 60;
      if (iv) for (let m = iv; m < TM.dur - 15; m += iv) if (m > now) strike(m - now);
      for (let k = 0; k < rings(); k++) strike(TM.dur - now + k * GAP);
    } catch (e) { AL = null; }
  }
  // 기기가 잠들어 예약한 소리가 밀렸는지
  const late = () => !AL || !actx || actx.state !== 'running' || Math.abs((Date.now() - AL.wall) / 1000 - (actx.currentTime - AL.at)) > 1;
  function ringNow() {
    const n = rings(); if (!n) { hush(); return; }
    try {
      if (late()) { audio(); if (!newAL()) return; for (let k = 0; k < n; k++) strike(k * GAP); }
      ringEnd = Date.now() + ringLen(n) * 1000; clearTimeout(ringT); ringT = setTimeout(hush, ringLen(n) * 1000);
    } catch (e) { /* 소리 없이 진행 */ }
  }
  // 새로 고침 뒤에는 화면을 한 번 눌러야 소리를 낼 수 있음
  document.addEventListener('pointerup', () => { if (TM.st === 'run' && !AL) { audio(); arm(); } });
  /* 앱 목소리: 미리 만들어 앱에 넣은 음성 파일(tools/voice). 아이폰의 읽어 주기는 무음 모드에서 꺼져서 따로 만들었음.
     재생 방식은 두 가지: 'web'은 종소리와 같은 소리 장치(Web Audio)로, 'file'은 음악처럼 <audio>로 재생함.
     한쪽이 막히면 다른 쪽으로, 둘 다 막히면 폰 목소리로 넘어감. 소리는 났다고 하는데 안 들리는 일은 앱이 알 수 없어서 ‘안 들려요’ 버튼으로 바꾸게 함 */
  const VC = window.VOICE || { dir: '', keys: [] }, vkeys = new Set(VC.keys), vraw = {};
  const NV = window.NATURAL_VOICE || {}, nbanks = Object.create(null), hasNatural = Object.keys(NV).length > 0;
  const naturalMode = () => hasNatural && U.v !== 'pranayama' && !curG().pr;
  const naturalEntry = t => naturalMode() && NV[MED.sayKey(t)];
  const appV = () => vkeys.size > 0 && TM.vm !== 'phone';
  const canSpeak = () => appV() || voiceOK();
  const wait = (ms, x) => new Promise((ok, no) => setTimeout(() => x ? no(new Error(x)) : ok(), ms));
  let VO = null, vq = [], vt = 0, vdog = 0, vid = 0, vsrc = null, vplaying = false, vopen = false, vcheck = false, vblob = null;
  // Release blob URLs only after playback completes or is cancelled; old file URLs remain untouched.
  function vrevoke() {
    if (!vblob) return;
    if (VO) { VO.onplaying = VO.onended = VO.onerror = null; }
    URL.revokeObjectURL(vblob); vblob = null;
  }
  const vstat = m => { const el = $('#vstat'); if (el) el.textContent = m; };
  const vurl = t => VC.dir + MED.sayKey(t) + '.mp3';
  // 명상 중에 인터넷이 끊겨도 이어지게 미리 받아 둠
  const vold = t => { const k = MED.sayKey(t); return vraw[k] = vraw[k] || fetch(vurl(t)).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('파일 ' + r.status))).catch(e => { delete vraw[k]; throw e; }); };
  // Each bank consists of whole original MP3 byte streams, not a transcoded audio file.
  // Use one cached Promise per versioned path, and slice a fresh MP3 ArrayBuffer per key.
  function vnatural(t) {
    const e = naturalEntry(t);
    if (!e) return Promise.reject(new Error('새 안내 음성 없음'));
    const [file, from, length] = e;
    if (!/^voice\/f5\/natural-\d+-[0-9a-f]{16}\.bin$/.test(file) || !Number.isSafeInteger(from) || !Number.isSafeInteger(length) || from < 0 || length <= 0) return Promise.reject(new Error('음성 목록 오류'));
    nbanks[file] = nbanks[file] || fetch(file).then(r => { if (!r.ok) throw new Error('음성 파일 ' + r.status); return r.arrayBuffer(); })
      .catch(e => { delete nbanks[file]; throw e; });
    return nbanks[file].then(raw => {
      if (from + length > raw.byteLength) { delete nbanks[file]; throw new Error('음성 파일 범위 오류'); }
      return raw.slice(from, from + length);
    });
  }
  const vget = t => naturalEntry(t) ? Promise.race([vnatural(t), wait(3500, '안내 음성 지연')]).catch(() => vold(t)) : vold(t);
  const vprep = () => { if (!TM.voice || !appV()) return; const g = curG(); [MED.SAY.rate, TM.cw ? MED.weekIntro(TM.cw) : '', ...gst(g).map(s => s[1]), ...(g.pr ? curPace(g).ph.map(p => p[3]) : []), TM.cw ? MED.weekAsk(TM.cw) : ''].forEach(t => { if (t && vkeys.has(MED.sayKey(t))) vget(t).catch(() => { /* 재생할 때 다시 받음 */ }); }); };
  /* 아이폰은 손으로 눌러 재생한 <audio>만 나중에 스스로 재생할 수 있어서, 누른 순간 소리 없는 파일을 한 번 틀어 둠 */
  function vunlock() {
    if (vopen || vplaying || !TM.voice || !appV()) return;
    try {
      if (!VO) { VO = new Audio(); VO.preload = 'auto'; VO.setAttribute('playsinline', ''); }
      VO.src = 'data:audio/wav;base64,' + btoa('RIFF\xf4\x07\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x40\x1f\0\0\x01\0\x08\0data\xd0\x07\0\0' + '\x80'.repeat(2000));
      const p = VO.play(); if (p) p.then(() => { vopen = true; }).catch(() => { /* 다음에 누를 때 다시 */ });
    } catch (e) { /* 지원 안 함 */ }
  }
  // 높낮이는 그대로 두고 빠르기만 바꿈(r이 1보다 작으면 느리게): 짧은 조각을 가장 잘 맞는 자리에 겹쳐 이음
  function tempo(b, r) {
    if (Math.abs(r - 1) < 0.01) return b;
    const x = b.getChannelData(0), sr = b.sampleRate, H = Math.round(sr * .02), N = H * 2, R = Math.round(sr * .008), n = Math.floor((x.length - N - R) / (H * r));
    if (n < 2) return b;
    const y = new Float32Array(n * H + N), w = Float32Array.from({ length: N }, (_, j) => .5 - .5 * Math.cos(2 * Math.PI * j / N));
    let p = 0;
    for (let i = 0; i < n; i++) {
      const c = Math.round(i * H * r);
      if (i) {
        let best = -Infinity, at = c;
        for (let q = Math.max(0, c - R); q <= c + R; q += 4) {
          let d = 0, e = 1e-6;
          for (let j = 0; j < N && p + H + j < x.length; j += 8) { d += x[q + j] * x[p + H + j]; e += x[q + j] * x[q + j]; }
          d /= Math.sqrt(e); if (d > best) { best = d; at = q; }
        }
        p = at;
      }
      for (let j = 0; j < N; j++) y[i * H + j] += x[p + j] * w[j];
    }
    const o = actx.createBuffer(1, y.length, sr); o.getChannelData(0).set(y); return o;
  }
  const vend = id => { if (id !== vid || !vplaying) return; clearTimeout(vdog); vt = setTimeout(vnext, vq.length ? 900 : 0); };
  async function vweb(t, id, again) {
    try {
      const raw = await Promise.race([vget(t), wait(6000, '파일을 받지 못함')]); if (id !== vid) return;
      if (!actx) throw new Error('소리 장치 없음');
      let b;
      try { b = await new Promise((ok, no) => actx.decodeAudioData(raw.slice(0), ok, no)); }
      catch (e) {
        if (!naturalEntry(t) || id !== vid) throw e;
        const old = await Promise.race([vold(t), wait(3500, '기존 음성 파일 지연')]); if (id !== vid) return;
        b = await new Promise((ok, no) => actx.decodeAudioData(old.slice(0), ok, no));
      }
      if (id !== vid) return;
      b = tempo(b, +TM.ar || 1);
      if (actx.state !== 'running') { await Promise.race([Promise.resolve(actx.resume()).catch(() => {}), wait(700)]); if (id !== vid) return; }
      if (actx.state !== 'running') throw new Error(actx.state);
      const s = actx.createBufferSource(), c0 = actx.currentTime; s.buffer = b; s.connect(actx.destination); s.onended = () => vend(id); s.start(); vsrc = s;
      vstat('읽는 중이에요 (방식 1)');
      vdog = setTimeout(() => { if (actx.currentTime - c0 < .3) vfall(t, id, again, '소리 장치가 멈춤'); }, 1500);
    } catch (e) { vfall(t, id, again, e && (e.message || e.name)); }
  }
  // Keep the direct MP3 file path for pranayama, missing keys, and natural-file failures.
  function vfileOld(t, id, again) {
    try {
      const v = VO = VO || new Audio(); let on = false; v.onerror = null;
      v.onplaying = () => { if (id === vid) { on = true; vopen = true; vstat('읽는 중이에요 (방식 2)'); } };
      v.onended = () => vend(id);
      v.src = vurl(t); v.defaultPlaybackRate = v.playbackRate = +TM.ar || 1; v.preservesPitch = true;
      const p = v.play(); if (p) p.catch(e => { if (e && e.name !== 'AbortError') vfall(t, id, again, e && e.name); });
      vdog = setTimeout(() => { if (!on) vfall(t, id, again, '재생이 시작되지 않음'); }, 5000);
    } catch (e) { vfall(t, id, again, e && e.name); }
  }
  async function vfile(t, id, again) {
    if (!naturalEntry(t)) return vfileOld(t, id, again);
    // Reuse the unlocked Audio element (including on iOS). Guard every awaited result.
    try {
      const raw = await Promise.race([vnatural(t), wait(3500, '안내 음성 지연')]); if (id !== vid || !vplaying) return;
      const v = VO = VO || new Audio(); let on = false;
      vrevoke();
      const failed = () => { if (id !== vid || !vplaying) return; vcut(); vfileOld(t, vid, again); };
      vblob = URL.createObjectURL(new Blob([raw], { type:'audio/mpeg' }));
      v.onplaying = () => { if (id === vid) { on = true; vopen = true; vstat('읽는 중이에요 (AI 음성 · 방식 2)'); } };
      v.onended = () => { if (id !== vid) return; vrevoke(); vend(id); };
      v.onerror = failed;
      v.src = vblob; v.defaultPlaybackRate = v.playbackRate = +TM.ar || 1; v.preservesPitch = true;
      const p = v.play(); if (p) p.catch(e => { if (e && e.name !== 'AbortError') failed(); });
      vdog = setTimeout(() => { if (!on) failed(); }, 5000);
    } catch (e) {
      if (id !== vid || !vplaying) return;
      vrevoke(); vfileOld(t, id, again);
    }
  }
  function vfall(t, id, again, why) {
    if (id !== vid || !vplaying) return;
    vcut(); const nid = vid;
    if (!again) { (TM.vw === 'file' ? vweb : vfile)(t, nid, true); return; }
    const rest = [t, ...vq].join(' '); vq = []; vplaying = false;
    if (why === 'NotAllowedError') { vstat('화면을 한 번 누르면 다음 안내부터 들려요'); return; }
    vstat(`소리를 내지 못했어요 (${why || '오류'})`); sayPhone(rest, vcheck);
  }
  // 지금 나는 소리만 끊음
  function vcut() { vid++; clearTimeout(vt); clearTimeout(vdog); if (vsrc) { vsrc.onended = null; try { vsrc.stop(); } catch (e) { /* 이미 끝남 */ } vsrc = null; } if (VO && vplaying) VO.pause(); vrevoke(); }
  function vnext() {
    clearTimeout(vt); clearTimeout(vdog);
    const t = vq.shift(); if (!t) { vplaying = false; vstat(vcheck ? '다 읽었어요. 안 들렸다면 ‘안 들려요’를 눌러 주세요.' : ''); return; }
    vplaying = true; (TM.vw === 'file' ? vfile : vweb)(t, ++vid);
  }
  // 안내를 모두 멈춤
  let spcut = 0;
  const spstop = () => { if (SP && (SP.speaking || SP.pending)) try { SP.cancel(); spcut = Date.now(); } catch (e) { /* 없음 */ } };
  function shush() { vq = []; vcut(); vplaying = false; spstop(); }
  /* x: 문장 하나 또는 차례로 읽을 문장들. check: ‘들어 보기’로 들어 보는 중. queue: 읽는 중이면 끊지 않고 뒤에 이어 읽음. delay: 이만큼(ms) 기다렸다 읽음 */
  function say(x, check, queue, delay) {
    if (!TM.voice || !canSpeak()) return;
    const ts = [].concat(x).filter(Boolean); if (!ts.length) return;
    if (!appV() || !ts.every(t => vkeys.has(MED.sayKey(t)))) { sayPhone(ts.join(' '), check); return; }
    playback(); vcheck = !!check;
    if (queue && vplaying) { vq.push(...ts); return; }
    vcut(); vq = ts; vplaying = true;
    if (delay) { vstat('종소리 뒤에 안내가 나와요'); vt = setTimeout(vnext, delay); } else vnext();
  }
  /* 폰 목소리: 기기의 한국어 음성이 있을 때만 */
  const SP = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let koVoice = null, voicesSeen = false, koVoices = [];
  const HQ = /premium|enhanced|프리미엄|향상|고품질|natural|neural/i;
  // 기기의 한국어 음성들: 고품질(향상된) 음성을 앞에 두고, 내가 고른 목소리가 있으면 그것을 씀
  function pickVoice() {
    try {
      const vs = SP.getVoices(); if (vs.length) voicesSeen = true;
      const rank = v => (/지안|jian/i.test(v.name) ? 2 : 0) + (HQ.test(v.name) ? 1 : 0);
      koVoices = vs.filter(v => /^ko/i.test(v.lang.replace('_', '-'))).sort((x, y) => rank(y) - rank(x) || x.name.localeCompare(y.name));
      koVoice = TM.vn === '-' ? null : koVoices.find(v => v.name === TM.vn) || koVoices[0] || null;
    } catch (e) { koVoice = null; koVoices = []; }
  }
  if (SP) { pickVoice(); try { SP.addEventListener('voiceschanged', () => { const had = koVoices.length; pickVoice(); if (had !== koVoices.length && ((U.v === 'meditation' && U.mt === 'do') || (U.v === 'pranayama' && U.pr)) && TM.st === 'idle') render(); }); } catch (e) { /* 이벤트 없음 */ } }
  // ‘기기 기본 한국어’를 고르면 koVoice는 비어 있으므로 한국어 음성이 있는지는 목록으로 판단함
  const voiceOK = () => !!SP && (!voicesSeen || koVoices.length > 0);
  // 앱 목소리로 돌아갈 수 있게, 폰 목소리가 안 되는 기기에서도 설정은 늘 보여 줌
  const anyVoice = () => vkeys.size > 0 || voiceOK();
  /* 아이폰 사파리: cancel 직후 바로 speak 하면 소리가 사라지는 일이 있어, 말하는 중일 때만 멈추고 잠깐 뒤에 말함.
     말 객체는 끝날 때까지 붙잡아 둠(중간에 사라지면 소리가 끊김). check=true면 소리가 시작되지 않을 때 알려 줌 */
  let curU = null;
  function sayPhone(text, check) {
    if (!SP || !TM.voice || !voiceOK()) return;
    playback();
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; if (koVoice) u.voice = koVoice; u.rate = +TM.vr || 0.85; u.pitch = 0.95; u.volume = 1;
      let started = false;
      const st = m => { if (check) { const el = $('#vstat'); if (el) el.textContent = m; } };
      st(`보냄 · ${koVoice ? koVoice.name : '기기 기본 한국어'} · 이 기기의 한국어 음성 ${koVoices.length}개`);
      u.onstart = () => { started = true; st(`읽는 중 · ${koVoice ? koVoice.name : '기기 기본 한국어'}`); };
      u.onend = () => { if (curU === u) curU = null; st(started ? '다 읽었어요. 소리가 안 들렸다면 무음 스위치와 볼륨을 확인해 주세요.' : '끝났다는 신호만 왔어요(소리를 내지 못함). 다른 목소리를 골라 보세요.'); };
      u.onerror = e => { const m = '음성을 낼 수 없어요 (' + (e && e.error || '오류') + ')'; st(m); if (check && e && e.error !== 'interrupted' && e.error !== 'canceled') toast(m); };
      curU = u;
      const go = () => { try { if (SP.paused) SP.resume(); SP.speak(u); } catch (e) { /* 음성 없이 진행 */ } };
      spstop(); if (Date.now() - spcut < 300) setTimeout(() => { if (curU === u) go(); }, 300); else go();
      if (check) setTimeout(() => { if (!started && curU === u) { st('2초가 지나도 시작하지 않았어요. 다른 목소리나 ‘기기 기본 한국어’를 골라 보세요.'); toast('소리가 안 나면 다른 목소리를 골라 보세요'); } }, 2500);
    } catch (e) { /* 음성 없이 진행 */ }
  }
  const VRATE = [['0.75', '아주 천천히'], ['0.85', '천천히'], ['0.95', '보통']];
  const vlabel = v => v.name.replace(/\s*\(.*?\)\s*/g, ' ').trim() + (HQ.test(v.name) ? ' · 고품질' : '');
  const ARATE = [['0.88', '더 천천히'], ['1', '천천히'], ['1.12', '보통']];
  function voiceOpts() {
    const app = appV(), seg = (act, now, os, l) => `<div class="fld"><span class="lb">${l}</span><div class="seg" role="group" aria-label="${l}">${os.map(([v, t]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${now === v}">${t}</button>`).join('')}</div></div>`;
    return `<div class="vopts">
      ${vkeys.size && SP ? seg('tvs', app ? 'app' : 'phone', [['app', naturalMode() ? 'AI 자연 음성' : '앱 목소리'], ['phone', '폰 목소리']], '목소리') : ''}
      ${!app && koVoices.length ? `<div class="fld"><label for="t-vn">폰에 있는 목소리</label><select id="t-vn" data-tf="vn"><option value="-" ${TM.vn === '-' ? 'selected' : ''}>기기 기본 한국어</option>${koVoices.map(v => `<option value="${esc(v.name)}" ${TM.vn !== '-' && koVoice && koVoice.name === v.name ? 'selected' : ''}>${esc(vlabel(v))}</option>`).join('')}</select></div>` : ''}
      ${app ? seg('tva', String(TM.ar), ARATE, '말하는 속도') : seg('tvr', String(TM.vr), VRATE, '말하는 속도')}
      <div class="row vbtns"><button class="btn sm" data-act="tvtest">들어 보기</button>${app ? '<button class="btn sm" data-act="tvway">안 들려요</button>' : ''}</div>
      <p class="small mute" id="vstat" aria-live="polite"></p>
      <p class="hint">${app ? (naturalMode() ? '명상을 위해 AI가 자연스럽게 읽은 한국어 안내 음성이에요. 연결이 어렵거나 재생되지 않으면 기존 안내 음성으로 바꿔요. 소리가 안 들리면 볼륨을 올린 뒤 ‘안 들려요’를 눌러 보세요.' : 'AI가 만든 차분한 중저음 여자 목소리예요. 소리가 안 들리면 볼륨을 올린 뒤 ‘안 들려요’를 눌러 보세요. 다른 방식으로 틀어요.') : '폰 목소리는 무음 모드를 꺼야 들려요. 지안이 목록에 없으면 폰이 웹 앱에 내주지 않는 거예요.'}</p>
    </div>`;
  }
  // 48주 과정에서 고른 연습이면 그 주의 제목·목표·돌아보기 질문을 함께 읽어 줌
  const cwk = () => { if (!TM.cw) return null; const w = CWK(TM.cw); return w ? { n: TM.cw, w } : null; };
  const prPart = (g, k) => { const pl = prPlan(g), t = pl.steps[k][0]; return t < pl.p ? '준비' : t < pl.e ? '호흡' : '마무리'; };
  const cueHTML = (g, k) => { const ss = gst(g); return k < 0 || !ss[k] ? '' : `<em>${g.pr ? prPart(g, k) : `${k + 1} / ${ss.length}단계`}</em>${esc(ss[k][1])}`; };
  function cueTick() {
    const g = MED.byId(TM.type), ss = g ? gst(g) : []; if (!ss.length) return;
    const now = elapsed(); let k = -1; ss.forEach(([t], i) => { if (now >= t) k = i; });
    if (k === TM.ci) return;
    const prev = TM.ci; TM.ci = k; tmSave();
    const box = $('#tcue'); if (box) box.innerHTML = cueHTML(g, k);
    $$('#tsteps li').forEach((li, i) => { if (i === k) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    if (TM.st === 'run' && prev != null && k > prev) { if (TM.voice && canSpeak()) say(ss[k][1], false, true); else if (TM.cue) chime(); }
  }
  /* 호흡 페이서: 원 크기와 들숨·날숨 표시, 바뀔 때 신호음 */
  const speaking = () => vplaying || !!(SP && SP.speaking);
  function pulse() {
    const g = curG(), pc = curPace(g); if (!pc) return;
    const busy = TM.st === 'run' || TM.st === 'pause';
    if (g.pr) { if (busy) prPulse(g, pc); return; }
    const ph = MED.phase(pc, busy ? elapsed() : 0), key = ph.n + ':' + ph.i;
    if (TM.st === 'run' && key !== lastPh) { if (TM.tone) note(ph.k === 'out' ? 330 : ph.k === 'in2' ? 523 : 440, 0.06, 0.45); lastPh = key; }
    const el = $('#pcr'); if (!el) return;
    if (!noMotion()) el.querySelector('i').style.transform = `scale(${(busy ? ph.scale : .55).toFixed(3)})`;
    el.querySelector('b').textContent = busy ? ph.txt : '원을 따라';
    el.querySelector('small').textContent = busy ? ph.left + '초' : '숨 쉬어요';
  }
  /* 프라나야마: 준비 → 호흡(숨이 바뀔 때마다 짧은 구령) → 사바아사나 */
  const PTONE = { in: 440, out: 330, hi: 523, ho: 262 };
  function prPulse(g, pc) {
    const pl = prPlan(g), t = elapsed(), part = t < pl.p ? 0 : t < pl.e ? 1 : 2;
    const ph = part === 1 ? PRA.phase(pc, t - pl.p) : null, key = ph ? ph.n + ':' + ph.i : 'x' + part;
    if (TM.st === 'run' && key !== lastPh) {
      const quick = ph && g.beat && ph.d <= 2; lastPh = key;
      if (ph) {
        if (TM.tone ? PTONE[ph.k] : quick && ph.k === 'out') note(quick ? 330 : PTONE[ph.k], 0.06, quick ? 0.16 : 0.45);
        // 다른 안내를 읽는 중이면 겹치지 않게 이번 구령은 건너뜀
        if (TM.bv && ph.cue && !speaking()) say(ph.cue);
      }
    }
    const el = $('#pcr'); if (!el) return;
    if (!noMotion()) el.querySelector('i').style.transform = `scale(${(ph ? ph.scale : .55).toFixed(3)})`;
    el.querySelector('b').textContent = ph ? ph.txt : part ? '쉬기' : '준비';
    el.querySelector('small').textContent = ph ? ph.sm || ph.left + '초' : part ? '사바아사나' : `${Math.max(1, Math.ceil(pl.p - t))}초 뒤 시작`;
    const c = $('#tcyc'); if (c) c.textContent = ph ? `${ph.n + 1} / ${pl.n}${g.unit || '주기'}` : part ? '온몸의 힘을 빼고 쉬어요' : '자세를 잡아요';
  }
  function pacerLoop() {
    cancelAnimationFrame(raf);
    const step = () => { pulse(); if (TM.st === 'run' && $('#pcr')) raf = requestAnimationFrame(step); };
    step();
  }
  // 명상 중에는 화면이 꺼지지 않게 (휴대폰에서 화면이 꺼지면 알람이 울리지 않을 수 있음)
  let WL = null;
  async function wake(on) {
    try {
      if (on && !WL && navigator.wakeLock && document.visibilityState === 'visible') { WL = await navigator.wakeLock.request('screen'); WL.addEventListener('release', () => { WL = null; }); }
      else if (!on && WL) { const w = WL; WL = null; await w.release(); }
    } catch (e) { WL = null; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && TM.st === 'run') { wake(true); if (actx && late()) { audio(); arm(); } } });
  function runTick() {
    clearInterval(tick);
    pacerLoop();
    wake(TM.st === 'run');
    if (TM.st !== 'run') return;
    tick = setInterval(() => {
      if (elapsed() >= TM.dur) { TM.acc = TM.dur; TM.st = 'done'; TM.date = TM.date || today(); tmSave(); clearInterval(tick); cancelAnimationFrame(raf); wake(false); ringNow(); const ask = cwk() && MED.weekAsk(TM.cw); if (ask) setTimeout(() => { if (TM.st !== 'done') return; if (AL && actx) AL.hits.forEach(h => { try { h.out.gain.setTargetAtTime(0.2, actx.currentTime, 0.4); } catch (e) { /* 끝난 소리 */ } }); say(ask, false, true); }, 6000); if (U.v === 'meditation' || U.v === 'pranayama') render(); return; }
      const d = $('#tdisp'), b = $('#tbar');
      if (d) d.textContent = clock(TM.dur - elapsed());
      if (b) b.style.width = (elapsed() / TM.dur * 100).toFixed(1) + '%';
      cueTick();
      pulse();
    }, 250);
  }
  const clock = s => { s = Math.max(0, Math.ceil(s)); return p2(Math.floor(s / 60)) + ':' + p2(s % 60); };
  function guideHTML(g, busy) {
    if (g.pr) return prGuide(g);
    const pc = curPace(g), mv = TM.move && pz(TM.move);
    const ts = MED.times(g, TM.dur), k = busy ? TM.ci ?? -1 : -1;
    return `<section class="guide" aria-label="${esc(g.name)} 안내">
      <div class="gh"><h3>${esc(g.name)}</h3><span class="tag">${esc(g.kind)}</span><span class="small mute">권장 ${g.mins}분</span></div>
      <p>${esc(g.intro)}</p>
      ${g.id === 'move' ? `<div class="row">${mv ? `<span class="chip">고른 동작: ${esc(mv.ko)}</span>` : ''}${busy ? '' : `<button class="btn sm" data-act="movepick">${mv ? '동작 바꾸기' : '동작 고르기'}</button>`}</div>` : ''}
      ${g.pose ? poseChips([g.pose]) : ''}
      ${g.kind === '호흡 조절' && !busy ? `<details class="why"><summary>앉는 자세 보기 · 다섯 가지</summary>${seatGrid()}</details>` : ''}
      ${pc && !busy ? `<div class="fld"><span class="lb">호흡 속도</span><div class="seg" role="group" aria-label="호흡 속도">${g.paces.map((p, n) => `<button data-act="tpace" data-v="${n}" aria-pressed="${p === pc}">${esc(p.l)}</button>`).join('')}</div><span class="hint">${esc(pc.s)}</span></div>` : ''}
      ${g.steps.length ? (ol => busy ? ol : `<details class="why"><summary>단계 미리 보기 · ${g.steps.length}단계</summary>${ol}</details>`)(`<ol class="steps" id="tsteps">${g.steps.map((s, i) => `<li${i === k ? ' aria-current="step"' : ''}><time>${clock(ts[i])}</time><span>${esc(s[1])}</span></li>`).join('')}</ol>`) : ''}
      ${g.why || g.trad ? `<details class="why"><summary>근거 보기 · 연구와 요가 경전</summary>
        ${g.why ? `<div><b>연구에서</b><p>${esc(g.why)}</p></div>` : ''}${g.trad ? `<div><b>요가 전통에서</b><p>${esc(g.trad)}</p></div>` : ''}
        <p class="src1">출처 ${g.refs.map(refA).join(' · ')}</p><p class="hint">앱을 위해 풀어 쓴 요약이에요. 직접 인용이 아니에요.</p></details>` : ''}
    </section>`;
  }
  const alarmHTML = () => {
    const seg = (k, lb, os) => `<div class="fld"><span class="lb">${lb}</span><div class="seg" role="group" aria-label="${lb}">${os.map(([v, t]) => `<button data-act="alset" data-k="${k}" data-v="${v}" aria-pressed="${String(TM[k]) === v}">${t}</button>`).join('')}</div></div>`;
    return `<section class="alarm" aria-label="싱잉볼 알람"><div class="ah"><b>싱잉볼 알람</b><button class="btn sm" data-act="altest">미리 듣기</button></div>
      ${seg('al', '끝날 때', [['1', '1번'], ['3', '3번'], ['loop', '끌 때까지'], ['off', '끄기']])}
      ${seg('iv', '중간에', [['0', '없음'], ['3', '3분마다'], ['5', '5분마다'], ['10', '10분마다']])}
      <label class="check"><input type="checkbox" data-tf="sb" ${TM.sb ? 'checked' : ''}><span>시작할 때도 한 번 울리기</span></label>
      <p class="hint">${TM.al === 'loop' ? '‘끌 때까지’는 최대 3분 동안 울려요. ' : ''}휴대폰은 화면을 켜 두세요. 종소리가 안 들리면 무음 모드를 꺼 주세요.</p></section>`;
  };
  // 타이머 카드와, 시작한 뒤에는 안내 단계나 저장 칸까지
  function sessHTML() {
    const idle = TM.st === 'idle', busy = TM.st === 'run' || TM.st === 'pause';
    const g = curG(), pc = curPace(g), n = g.pr ? 1 : g.steps.length;
    const left = idle ? TM.dur : TM.dur - elapsed();
    const btns = idle ? `<button class="btn pri" data-act="tstart">시작</button>`
      : TM.st === 'run' ? `<button class="btn" data-act="tpause">일시 정지</button><button class="btn" data-act="tstop">종료</button>`
      : TM.st === 'pause' ? `<button class="btn pri" data-act="tresume">재개</button><button class="btn" data-act="tstop">종료</button>` : '';
    const opts = TM.st === 'done' ? '' : `<div class="opts">
        ${n ? `<label class="check"><input type="checkbox" data-tf="cue" ${TM.cue ? 'checked' : ''}><span>단계가 바뀔 때 작은 종</span></label>` : ''}
        ${n && (SP || vkeys.size) ? `<label class="check"><input type="checkbox" data-tf="voice" ${TM.voice && anyVoice() ? 'checked' : ''} ${anyVoice() ? '' : 'disabled'}><span>음성으로 읽어 주기${anyVoice() ? '' : ' <span class="hint">이 기기에는 한국어 음성이 없어요</span>'}</span></label>` : ''}
        ${g.pr && TM.voice && anyVoice() ? bvBox() : ''}
        ${n && TM.voice && anyVoice() && TM.st !== 'run' ? voiceOpts() : ''}
        ${pc ? `<label class="check"><input type="checkbox" data-tf="tone" ${TM.tone ? 'checked' : ''}><span>들숨·날숨 신호음</span></label>` : ''}
      </div>`;
    const cx = TM.st !== 'done' && cwk();
    if (TM.st !== 'done') setTimeout(vprep, 0);
    const timer = `<div class="card timer">
        ${cx ? `<p class="small mute">${cx.n}주차 · ${esc(cx.w.t)}${idle && TM.voice ? ' · 시작하면 이번 주 목표와 마지막 돌아보기 질문도 읽어 줘요' : ''}</p>` : ''}
        ${idle ? `<div class="seg" role="group" aria-label="시간">${[5, 10, 15, 20, 30].map(m => `<button data-act="tdur" data-v="${m}" aria-pressed="${TM.dur === m * 60}">${m}분</button>`).join('')}</div>` : `<p class="gname">${esc(g.name)}${g.pr ? ` <span class="mute">· ${esc(pc.l)}</span>` : ''}</p>`}
        ${pc && TM.st !== 'done' ? `<div class="pacer" id="pcr" aria-hidden="true"><i></i><div><b></b><small></small></div></div>` : ''}
        ${busy && g.pr ? '<p class="small mute" id="tcyc"></p>' : ''}
        ${busy && n ? `<p class="cue" id="tcue" aria-live="polite">${cueHTML(g, TM.ci ?? -1)}</p>` : ''}
        <div class="disp" id="tdisp" aria-live="off">${clock(left)}</div>
        <div class="bar" aria-hidden="true"><i id="tbar" style="width:${idle ? 0 : (elapsed() / TM.dur * 100).toFixed(1)}%"></i></div>
        <p class="sub">${TM.st === 'run' ? '진행 중이에요. 일찍 끝내도 실제로 한 시간만큼 저장할 수 있어요.' : TM.st === 'pause' ? `일시 정지 · 지금까지 ${fdur(elapsed())}` : TM.st === 'done' ? `마쳤어요 · 실제 진행 ${fdur(elapsed())}` : `${TM.dur / 60}분 · ${esc(g.name)}${g.steps.length ? ` · 안내 ${g.steps.length}단계` : ''}${rings() ? ' · 끝나면 싱잉볼이 울려요' : ''}`}</p>
        ${TM.st === 'done' && ringEnd > Date.now() ? '<button class="btn lime" id="ringoff" data-act="aloff">알람 끄기</button>' : ''}
        ${btns ? `<div class="row tbtns">${btns}</div>` : ''}
        ${TM.st === 'run' && n && TM.voice && canSpeak() ? '<div class="vnow"><button class="btn sm" data-act="tvagain">지금 안내 다시 듣기</button><p class="small mute" id="vstat" aria-live="polite"></p></div>' : ''}
        ${opts}
        ${idle || TM.st === 'pause' ? alarmHTML() : ''}
      </div>`;
    return idle ? timer : `${timer}${TM.st === 'done' ? afterHTML() : guideHTML(g, true)}`;
  }
  function doHTML() {
    if (TM.st !== 'idle') return curG().pr ? elseBusy(false) : sessHTML();
    const g = curG();
    return `${courseToday()}<p class="disc">가이드 문구는 요가 경전과 명상 연구를 참고해 앱을 위해 새로 쓴 안내예요. 경전이나 논문의 직접 인용이 아니고, 『요가 디피카』의 시간표나 명상법 목록도 아니에요. 각 가이드의 ‘근거 보기’에서 참고 자료를 볼 수 있어요. 처음이라면 ‘이해하기’의 앉는 자리와 안전 안내를 먼저 읽어 보세요.</p>
      ${(fams => { const fi = U.gfam != null && fams[U.gfam] ? U.gfam : Math.max(0, fams.findIndex(f => f[1].includes(g.id)));
        return `<div class="seg gfam" role="group" aria-label="명상 갈래">${fams.map(([k, ids], i) => `<button data-act="gfam" data-v="${i}" aria-pressed="${i === fi}">${esc(k)} <small>${ids.length}</small></button>`).join('')}</div>
      <div class="gpick" role="group" aria-label="${esc(fams[fi][0])} 가이드">${fams[fi][1].map(MED.byId).map(x => `<button data-act="mtype" data-v="${x.id}" aria-pressed="${x.id === g.id}"><small>${esc(x.kind)}</small><b>${esc(x.name)}</b><span>${esc(x.pick)}</span></button>`).join('')}</div>`; })([...MED.FAMILIES.map(f => [f[0], f[3]]), ['자유', ['free']]])}
      ${guideHTML(g, false)}${sessHTML()}`;
  }
  function afterHTML() {
    const date = TM.date || today(), g = MED.byId(TM.type);
    const ys = S.yoga.filter(r => r.date === date);
    return `<div class="card after"><h3>${TM.saved && get('med', TM.saved) ? '저장했어요' : g && g.pr ? '이번 수련을 남길까요?' : '이번 명상을 남길까요?'}</h3>
      <p class="small mute">실제 진행한 시간 <b>${fdur(elapsed())}</b> · ${MTYPE[TM.type] || ''}</p>
      <div class="cols"><div class="fld"><label for="t-date">날짜</label><div class="dateline"><input type="date" id="t-date" data-tf="date" value="${date}"><span class="wd" id="t-wd">${wd(date)}요일</span></div></div>
      <div class="fld"><label for="t-focus">집중 대상</label><input type="text" id="t-focus" data-tf="focus" value="${esc(TM.focus)}" list="focuslist" placeholder="예: 호흡, 소리, 손바닥 감각"></div></div>
      <div class="fld"><label for="t-note">한 줄 소감</label><input type="text" id="t-note" data-tf="note" value="${esc(TM.note)}" placeholder="${esc(g ? g.q : '주의가 다른 곳으로 갔을 때, 무엇이 돌아오는 데 도움이 됐나요?')}"></div>
      ${ys.length ? `<div class="fld"><label for="t-pid">이날 요가 수련과 연결 <small>(선택)</small></label><select id="t-pid" data-tf="pid"><option value="">연결하지 않음</option>${ys.map(y => `<option value="${esc(y.id)}" ${TM.pid === y.id ? 'selected' : ''}>${esc(y.title || '요가 수련')}${y.minutes ? ' · ' + esc(y.minutes) + '분' : ''}</option>`).join('')}</select>
      <label class="check"><input type="checkbox" id="t-inc" data-tf="inc" ${TM.inc ? 'checked' : ''}><span>수련 시간에 포함 <span class="hint">요가 수련 중에 했다면 체크하세요. 하루 합계에 따로 더하지 않아요.</span></span></label></div>` : ''}
      <div class="row"><button class="btn pri" data-act="tsave">${TM.saved && get('med', TM.saved) ? '고친 내용 저장' : g && g.pr ? '수련 기록 저장' : '명상 기록 저장'}</button><button class="btn ghost" data-act="treset">${!TM.saved ? '저장하지 않고 닫기' : g && g.pr ? '닫기' : U.mt === 'course' ? '과정으로 돌아가기' : '새 명상 준비'}</button>${TM.saved && get('med', TM.saved) && !(g && g.pr) ? `<button class="btn ghost" data-act="mtab" data-v="log">명상 기록 보기</button>` : ''}</div>
      ${(nx => nx ? `<div class="ctoday"><p><b>${NW()}주 과정 · 이어서</b> ${esc(MED.byId(nx[0]).name)} ${nx[1]}분</p><button class="btn pri sm" data-act="cthen" data-g="${nx[0]}" data-m="${nx[1]}" data-q="${nx[2]}">이어서 시작</button></div>` : '')(courseThen())}
    </div>`;
  }

  /* ---------- 화면: 프라나야마 ---------- */
  // 다른 쪽(명상/프라나야마)의 안내가 진행 중일 때
  const elseBusy = pr => TM.st === 'idle' || !!curG().pr === pr ? '' : `<div class="ctoday card"><p><b>${esc(curG().name)}</b> ${TM.st === 'done' ? '안내를 마쳤어요. 기록을 남기거나 닫아 주세요.' : '안내가 진행 중이에요.'}</p><button class="btn pri sm" ${curG().pr ? 'data-act="go" data-v="pranayama"' : 'data-act="mtab" data-v="do"'}>보러 가기</button></div>`;
  const bvBox = () => `<label class="check"><input type="checkbox" data-tf="bv" ${TM.bv ? 'checked' : ''}><span>숨마다 말로 알려 주기</span></label>`;
  const segf = (act, now, os, lb) => `<div class="fld"><span class="lb">${lb}</span><div class="seg" role="group" aria-label="${lb}">${os.map(([v, t]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${String(now) === String(v)}">${esc(t)}</button>`).join('')}</div></div>`;
  const ulist = xs => `<ul class="tips">${xs.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  function vPrana() {
    if (TM.st !== 'idle' && curG().pr) return `<div class="head"><div><h1>프라나야마</h1></div></div>${sessHTML()}`;
    const p = PRA.byNo(U.pr); if (p) return prDetail(p);
    const ms = S.med.filter(m => isPr(m.type)).sort(byDateDesc);
    return `<div class="head"><div><h1>프라나야마</h1><p>『요가 디피카』에 나오는 호흡법이에요. 누르면 순서를 읽고, 음성 안내에 맞춰 바로 해 볼 수 있어요.</p></div></div>
      ${elseBusy(true)}
      <section class="card prsafe"><h2>시작하기 전에</h2>${ulist(PRA.RULES)}<p class="hint">여기까지는 책의 당부예요. 아래는 앱의 제안이에요.</p>${ulist(PRA.RULES2)}</section>
      <details class="why prseat"><summary>앉는 자세 보기</summary><p>책은 파드마아사나, 싣다아사나, 비라아사나 가운데 편한 자세로 앉으라고 해요.</p>${seatGrid()}</details>
      ${PRA.GRP.map((t, i) => `<section class="msec"><h2>${t}</h2><div class="gpick">${PRA.P.filter(x => x.grp === i).map(x => `<button data-act="pr" data-v="${x.no}"><b>${esc(x.ko)}</b><span>${esc(x.line)}</span>${x.tag ? `<em class="prtag">${esc(x.tag)}</em>` : ''}</button>`).join('')}</div></section>`).join('')}
      <section class="msec"><div class="row" style="justify-content:space-between;margin-bottom:12px"><h2>내 기록</h2><button class="btn sm" data-act="newrec" data-kind="med" data-mtype="p203" data-date="${today()}">${IC.plus}직접 기록하기</button></div>
        <div class="list">${ms.slice(0, 20).map(m => mCard(m, true)).join('') || '<p class="empty">아직 기록이 없어요. 음성 안내를 마치면 여기와 수련 일지에 남길 수 있어요.</p>'}</div></section>`;
  }
  const howHTML = p => p.how.map(([t, xs, at]) => `${t ? `<h3 class="prh3">${esc(t)}</h3>` : ''}<ol class="prsteps" start="${at || p.from || 1}">${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`).join('');
  function prDetail(p) {
    const g = prG(), i = PRA.P.indexOf(p), near = [PRA.P[i - 1], PRA.P[i + 1]];
    const all = JSON.stringify([p.how, p.warn, p.mean]), ws = PRA.WORDS.filter(([w]) => all.includes(w));
    return `<button class="btn ghost sm prback" data-act="go" data-v="pranayama">${IC.left}목록</button>
      <div class="head"><div><h1>${esc(p.ko)}${p.alt ? ` <span class="mute">(${esc(p.alt)})</span>` : ''}</h1><p><i lang="sa-Latn">${esc(p.sk)}</i> · 『요가 디피카』 ${p.page}쪽${p.tag ? ` · <b class="warntx">${esc(p.tag)}</b>` : ''}</p></div></div>
      ${elseBusy(true)}
      <p class="prmean">${esc(p.mean)}</p>
      <section class="card prwarn" aria-label="주의"><h2>주의</h2>${ulist(p.warn)}</section>
      ${g ? prStart(p, g) : p.talk ? `<section class="card prgo"><h2>음성으로 듣기</h2><p>따라 하는 호흡이 아니라 뜻을 설명해 줘요.</p><div class="row"><button class="btn pri" data-act="prtalk">설명 듣기</button><button class="btn" data-act="prtalkoff">멈추기</button></div><p class="small mute" id="vstat" aria-live="polite"></p></section>` : ''}
      ${p.how.length ? `<section class="msec"><h2>순서</h2><div class="card prhow">${howHTML(p)}</div></section>` : ''}
      ${p.note ? `<p class="prnote">${esc(p.note)}</p>` : ''}
      ${p.eff ? `<section class="msec"><h2>책이 말하는 효과</h2><p class="prmean">${esc(p.eff)}</p><p class="hint">책의 내용을 줄인 것이에요. 의학적으로 확인된 효과는 아니에요.</p></section>` : ''}
      ${ws.length ? `<section class="msec"><h2>여기 나온 말</h2><div class="prwords">${ws.map(([w, t, q]) => `<button data-act="term" data-v="${esc(q || w)}"><b>${esc(w)}</b><span>${esc(t)}</span></button>`).join('')}</div></section>` : ''}
      ${p.how.length ? `<details class="why prseat"><summary>앉는 자세 보기</summary>${seatGrid()}</details>` : ''}
      <div class="prnav">${near.map((x, k) => x ? `<button class="btn" data-act="pr" data-v="${x.no}">${k ? '' : IC.left}<span>${esc(x.ko)}</span>${k ? IC.right : ''}</button>` : '<span></span>').join('')}</div>`;
  }
  function prStart(p, g) {
    const pc = curPace(g), pl = prPlan(g), os = prOpts(g), idle = TM.st === 'idle', voice = TM.voice && anyVoice();
    if (idle) setTimeout(vprep, 0);
    return `<section class="card prgo"><h2>음성 안내로 해 보기</h2>
      ${p.g.length > 1 ? `<div class="seg" role="group" aria-label="단계">${p.g.map((id, k) => `<button data-act="prst" data-v="${k}" aria-pressed="${id === g.id}">${k + 1}단계</button>`).join('')}</div>` : ''}
      <button class="btn pri prbig" data-act="prstart">${esc(g.name)} 시작</button>
      <p class="small mute">약 ${Math.round(pl.end / 60)}분 · 자세 잡기 ${fdur(pl.p)} → 호흡 ${pl.n}${g.unit || '주기'} → 사바아사나 ${fdur(pl.end - pl.e)}</p>
      ${g.paces.length > 1 ? segf('tpace', g.paces.indexOf(pc), g.paces.map((x, k) => [k, x.l]), '호흡 속도') : ''}<p class="hint">${esc(pc.s)}</p>
      ${os.length > 1 ? segf('prmin', prMin(g), os.map(m => [m, Math.round(PRA.plan(g, m * 60, pc, TM.brief).end / 60) + '분']), '시간') : ''}
      <button class="btn ghost sm" data-act="prset" aria-expanded="${U.pset}">${U.pset ? '소리 설정 닫기' : '소리와 안내 설정'}</button>
      ${U.pset ? `<div class="prset">${segf('prbrief', TM.brief ? 1 : 0, [[0, '자세히'], [1, '짧게']], '자세 잡는 안내')}
        <div class="opts">${SP || vkeys.size ? `<label class="check"><input type="checkbox" data-tf="voice" ${voice ? 'checked' : ''} ${anyVoice() ? '' : 'disabled'}><span>음성으로 읽어 주기${anyVoice() ? '' : ' <span class="hint">이 기기에는 한국어 음성이 없어요</span>'}</span></label>` : ''}${voice ? bvBox() : ''}
        <label class="check"><input type="checkbox" data-tf="tone" ${TM.tone ? 'checked' : ''}><span>들숨·날숨 신호음</span></label></div>
        ${voice ? voiceOpts() : ''}${alarmHTML()}</div>` : ''}
    </section>`;
  }
  // 안내가 나오는 동안 타이머 아래에 보이는 것
  function prGuide(g) {
    const p = PRA.byNo(g.pr), k = TM.ci ?? -1, [t, xs, at] = p.how[g.st || 0] || p.how[0];
    return `<section class="guide" aria-label="${esc(g.name)} 안내"><div class="gh"><h3>주의</h3></div>${ulist(p.warn)}
      <details class="why"><summary>음성 안내 차례</summary><ol class="steps" id="tsteps">${gst(g).map((s, i) => `<li${i === k ? ' aria-current="step"' : ''}><time>${clock(s[0])}</time><span>${esc(s[1])}</span></li>`).join('')}</ol></details>
      <details class="why"><summary>책의 순서${t ? ' · ' + esc(t) : ''}</summary><ol class="prsteps" start="${at || p.from || 1}">${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details></section>`;
  }

  /* ---------- 화면: 용어 ---------- */
  function vTerms() {
    return `${U.tback ? `<button class="btn ghost sm prback" data-act="pr" data-v="${U.tback}">${IC.left}${esc(PRA.byNo(U.tback).ko)}로 돌아가기</button>` : ''}
      <div class="head"><div><h1>용어</h1><p>『요가 디피카』 용어 풀이(635–662쪽)와 『요가 수트라』 주요 용어 해설(14–16쪽)의 말 ${TERMS.LIST.length}개예요.</p></div></div>
      <div class="tools"><label class="search"><span class="sr">용어 검색</span>${IC.search}<input type="search" id="tq" value="${esc(U.tq)}" placeholder="한글, 로마자, 뜻으로 찾기" autocomplete="off" autocapitalize="off"></label>
      <div class="seg" role="group" aria-label="갈래">${[['', '전체'], ...Object.entries(TERMS.KIND)].map(([v, t]) => `<button data-act="tkind" data-v="${v}" aria-pressed="${U.tk === v}">${t}</button>`).join('')}</div></div>
      <div id="tlist">${termsHTML()}</div>
      <p class="note">뜻은 책의 용어 풀이를 참고해 앱이 다시 쓴 요약이에요. 같은 산스크리트어는 한 항목으로 묶고 서로 다른 한글 표기로도 검색할 수 있어요. 요가 수트라 보충 자료는 판본 미확인이라 쪽수만 표시해요.</p>`;
  }
  function termsHTML() {
    const q = tr(U.tq), xs = TERMS.find(q, U.tk);
    const row = x => `<div class="tm"><dt><b>${esc(x.h)}</b> <i lang="sa-Latn">${esc(x.r)}</i></dt><dd>${esc(x.t)}${x.source && x.source.startsWith('요가 수트라') ? ` <span class="small mute">· ${esc(x.source)}</span>` : ''}</dd></div>`;
    if (q) return xs.length ? `<p class="small mute tcount" aria-live="polite">${xs.length}개를 찾았어요 <button class="btn ghost sm" data-act="tclear">검색 지우기</button></p><dl class="terms">${xs.map(row).join('')}</dl>` : `<p class="empty">‘${esc(q)}’에 맞는 말이 없어요. 짧게 줄이거나 다른 표기로 찾아보세요.${U.tk ? ' 갈래를 ‘전체’로 바꿔 봐도 좋아요.' : ''}</p>`;
    const ls = [...new Set(xs.map(x => x.s[0]))];
    return `<nav class="letters" aria-label="첫 글자로 가기">${ls.map(c => `<button data-act="tletter" data-v="${c}">${c.toUpperCase()}</button>`).join('')}</nav>
      ${ls.map(c => `<section class="tsec" id="tl-${c}"><h2>${c.toUpperCase()}</h2><dl class="terms">${xs.filter(x => x.s[0] === c).map(row).join('')}</dl></section>`).join('')}`;
  }

  /* ---------- 시트 ---------- */
  function openL(t, d) { L.push({ t, d: d || {}, back: document.activeElement }); drawLayers(); }
  function closeL() {
    const l = L.pop(); drawLayers();
    if (l && l.back && document.contains(l.back)) l.back.focus({ preventScroll: true });
  }
  function drawLayers() {
    const host = $('#layers');
    while (host.children.length > L.length) host.lastElementChild.remove();
    L.forEach((l, i) => { if (!host.children[i] || host.children[i].dataset.t !== l.t || l.redraw) { l.redraw = false; drawLayer(i); } });
    document.body.classList.toggle('locked', L.length > 0);
  }
  function drawLayer(i) {
    const host = $('#layers'), l = L[i];
    let el = host.children[i];
    if (!el) { el = document.createElement('div'); host.appendChild(el); }
    el.className = 'layer'; el.dataset.i = i; el.dataset.t = l.t;
    const r = LAYERS[l.t](l, i);
    el.innerHTML = `<div class="scrim" data-act="close"></div><section class="panel${r.narrow ? ' narrow' : ''}${r.dlg ? ' dlg' : ''}" role="dialog" aria-modal="true" aria-labelledby="lt-${i}">
      <div class="ph2"><h2 id="lt-${i}">${r.title}</h2><button class="x" data-act="close" aria-label="닫기">${IC.x}</button></div>
      <div class="pb">${r.body}</div>${r.foot ? `<div class="pf">${r.foot}</div>` : ''}</section>`;
    const f = $('[autofocus]', el) || $('.x', el);
    if (f) f.focus({ preventScroll: true });
  }
  const redraw = i => { if (L[i]) drawLayer(i); };

  function medLinkHTML(d) {
    const ys = S.yoga.filter(r => r.date === d.date && r.id !== d.id);
    if (!ys.length) return `<p class="hint">같은 날 요가 기록이 있으면 여기서 연결할 수 있어요.</p>`;
    return `<div class="fld"><label for="r-pid">이날 요가 수련과 연결 <small>(선택)</small></label><select id="r-pid" data-f="practiceId"><option value="">연결하지 않음</option>${ys.map(y => `<option value="${esc(y.id)}" ${d.practiceId === y.id ? 'selected' : ''}>${esc(y.title || '요가 수련')}${y.minutes ? ' · ' + esc(y.minutes) + '분' : ''}</option>`).join('')}</select></div>
      <label class="check"><input type="checkbox" id="r-inc" data-f="inPractice" ${d.inPractice ? 'checked' : ''}><span>수련 시간에 포함 <span class="hint">예를 들어 요가 60분 중 5분을 명상했다면 체크하세요. 하루 합계는 60분, 명상 항목에는 5분으로 보여요.</span></span></label>`;
  }
  const LAYERS = {
    rec(l) {
      const d = l.d, yoga = d.kind === 'yoga', pr = !yoga && isPr(d.mtype);
      const has200 = yoga && d.poses.some(x => canon(x.k) === 'LOY-200');
      const mudra = yoga && d.poses.some(x => ['LOY-046', 'LOY-058'].includes(canon(x.k)));
      const body = `<div class="cols"><div class="fld"><label for="r-date">날짜</label><div class="dateline"><input type="date" id="r-date" data-f="date" value="${esc(d.date)}" required><span class="wd" id="r-wd">${isDate(d.date) ? wd(d.date) + '요일' : ''}</span></div></div>
        <div class="fld"><span class="lb">분류</span><div class="seg" role="group" aria-label="분류">${[['yoga', '요가'], ['pr', '프라나야마'], ['med', '명상']].map(([v, t]) => `<button data-act="rkind" data-v="${v}" aria-pressed="${(yoga ? 'yoga' : pr ? 'pr' : 'med') === v}" ${d.id && (v === 'yoga') !== yoga ? 'disabled' : ''}>${t}</button>`).join('')}</div></div></div>
        ${yoga ? `<div class="cols"><div class="fld"><label for="r-min">수련 시간 <small>(분)</small></label><input type="number" inputmode="numeric" min="0" id="r-min" data-f="minutes" value="${esc(d.minutes)}" placeholder="예: 60"></div>
          <div class="fld"><label for="r-title">수업명</label><input type="text" id="r-title" data-f="title" value="${esc(d.title)}" placeholder="예: 아침 아헹가 수업"></div>
          <div class="fld"><label for="r-place">장소</label><input type="text" id="r-place" data-f="place" value="${esc(d.place)}"></div>
          <div class="fld"><label for="r-teacher">선생님</label><input type="text" id="r-teacher" data-f="teacher" value="${esc(d.teacher)}"></div></div>
          <div class="fld"><label for="r-memo">메모</label><textarea id="r-memo" data-f="memo" placeholder="오늘 몸에서 느낀 점이나 기억하고 싶은 선생님의 말은?">${esc(d.memo)}</textarea></div>
          <div class="fld"><span class="lb">아사나 <small>· 자세만 골라도 저장돼요</small></span>
          ${has200 ? `<p class="hint">샤바사나(200)는 이완 자세로 기록돼요. 명상 시간에는 더하지 않아요. 그날 명상도 했다면 저장 뒤 기록의 ‘명상 연결’로 따로 남겨 주세요.</p>` : ''}
          ${mudra ? `<p class="hint">046·058은 무드라로 기록되고, 별도의 명상 세션으로 세지 않아요.</p>` : ''}
          ${pickerHTML(l)}</div>`
        : `<div class="fld"><span class="lb">${pr ? '호흡' : '명상'} 종류</span><div class="seg" role="group" aria-label="${pr ? '호흡' : '명상'} 종류">${Object.entries(MTYPE).filter(([v]) => isPr(v) === pr).map(([v, t]) => `<button data-act="rmtype" data-v="${v}" aria-pressed="${d.mtype === v}">${t}</button>`).join('')}</div></div>
          <div class="cols"><div class="fld"><label for="r-mmin">실제 시간 <small>(분)</small></label><input type="number" inputmode="decimal" min="0" step="0.5" id="r-mmin" data-f="mmin" value="${esc(d.mmin)}" placeholder="예: 10">${d.sec0 != null && d.mmin === d.mmin0 ? `<span class="hint">타이머 기록 ${fdur(d.sec0)}</span>` : ''}</div>
          <div class="fld"><label for="r-focus">집중 대상</label><input type="text" id="r-focus" data-f="focus" value="${esc(d.focus)}" list="focuslist" placeholder="예: 호흡, 소리, 발바닥 감각"></div></div>
          <div class="fld"><label for="r-mmemo">메모</label><textarea id="r-mmemo" data-f="mmemo" placeholder="주의가 다른 곳으로 갔을 때, 무엇이 돌아오는 데 도움이 됐나요?">${esc(d.mmemo)}</textarea></div>
          <div class="box" id="r-link">${medLinkHTML(d)}</div>`}`;
      return { title: d.id ? '기록 고치기' : '기록 남기기', body, foot: `<span class="sp">날짜와 분류 외에는 모두 선택 사항이에요</span><button class="btn ghost" data-act="close">취소</button><button class="btn pri" data-act="saverec">저장</button>` };
    },
    pose(l) {
      const p = pz(l.d.key), k = p.key;
      const hist = S.yoga.filter(r => (r.poses || []).some(x => canon(x.k) === k)).sort(byDateDesc);
      const notes = S.notes.filter(n => (n.poses || []).some(x => canon(x) === k)).sort(byDateDesc);
      const c = p.custom && get('custom', k);
      const note = (S.pn[k] && S.pn[k].t) || '';
      const plate = (p.aliases || []).filter(a => /^도판 /.test(a));
      const aliases = (p.aliases || []).filter(a => !/^도판 /.test(a));
      const inPick = L.some(x => x.t === 'rec' || x.t === 'note');
      const body = `<div class="pd"><div class="big">${p.n ? `<button class="bigb" data-act="posecard" data-key="${esc(k)}" aria-label="${esc(p.ko)} 그림 크게 보고 저장하기">${img(p, true)}<span class="ic zoom" aria-hidden="true">${IC.zoom}</span></button>` : '<span class="ph" role="img" aria-label="그림 없음">내가 추가한 자세라 그림이 없어요</span>'}</div>
        <div class="nm"><span class="small mute">${p.custom ? '내가 추가한 자세' : p.steps ? '연속 동작 · 기록에는 한 장으로 들어가요' : p.extra ? '추가 자세 · Light on Yoga에 따로 번호가 없어요' : `Light on Yoga 항목 ${p.no}${plate.length ? ' · ' + esc(plate.join(', ')) : ''}`}</span>
          <h3>${esc(p.ko)}</h3>${p.roman ? `<span>${esc(p.roman)}</span>` : ''}
          ${p.mv ? `<div class="mvtags"><span class="small mute">움직임</span>${p.mv.map((m, j) => `<span class="tag${j ? '' : ' lime'}">${esc(m)}</span>`).join('')}</div>` : ''}
          ${p.desc ? `<p class="pdesc">${esc(p.desc)}</p>` : ''}
          ${p.steps ? `<ul class="steps1">${p.steps.map(([s, b], j) => `<li><i>${j && j < p.steps.length - 1 ? j : '·'}</i><span>${esc(s)}</span>${b ? `<small>${esc(b)}</small>` : ''}</li>`).join('')}</ul>` : ''}
          <div class="row">${p.kind === '무드라' ? '<span class="tag">무드라</span>' : ''}${k === 'LOY-200' ? '<span class="tag">이완 자세</span>' : ''}${POSE_REVIEW[p.n] ? '<span class="tag">검토할 그림</span>' : ''}</div>
          ${POSE_REVIEW[p.n] ? `<p class="small mute">그림에서 확인할 점: ${esc(POSE_REVIEW[p.n])}</p>` : ''}
          ${p.sub ? `<p>${esc(p.sub)}</p>` : ''}
          ${aliases.length ? `<p class="small mute">검색어: ${esc(aliases.join(', '))}</p>` : ''}
          <div class="row" style="margin-top:6px"><button class="btn sm" data-act="fav" data-key="${esc(k)}" aria-pressed="${isFav(k)}">${isFav(k) ? IC.starF : IC.star}${isFav(k) ? '즐겨찾기 해제' : '즐겨찾기'}</button>
          ${inPick ? `<button class="btn sm lime" data-act="pickfrom" data-key="${esc(k)}">${IC.plus}선택에 추가</button>` : `<button class="btn sm lime" data-act="addtoday" data-key="${esc(k)}">${IC.plus}오늘 수련에 추가</button>`}</div>
          ${k === 'LOY-200' ? `<p class="hint">샤바사나는 이완 자세로 기록해요. 그날 명상도 했다면 수련 기록의 ‘명상 연결’로 따로 남길 수 있어요.</p>` : ''}
        </div></div>
        <div class="fld"><label for="pn-${esc(k)}">내 메모</label><textarea id="pn-${esc(k)}" data-pn="${esc(k)}" placeholder="이 자세에서 기억하고 싶은 감각이나 주의할 점">${esc(note)}</textarea></div>
        <section><h3 style="margin-bottom:8px">이 자세를 한 날 <span class="mute small">${hist.length}번</span></h3><div class="hist">${hist.map(r => { const pos = (r.poses || []).map((x, n) => canon(x.k) === k ? n + 1 : 0).filter(Boolean); return `<button data-act="jump" data-date="${esc(r.date)}" data-id="${esc(r.id)}"><span class="d">${fdateY(r.date)} · ${pos.join(', ')}번째${r.title ? ' · ' + esc(r.title) : ''}</span>${r.memo ? `<span class="t">${esc(r.memo)}</span>` : ''}</button>`; }).join('') || '<p class="hint">아직 이 자세를 기록한 날이 없어요.</p>'}</div></section>
        <section><h3 style="margin-bottom:8px">연결한 책 메모 <span class="mute small">${notes.length}개</span></h3><div class="hist">${notes.map(n => { const b = get('books', n.bookId); return `<button data-act="book" data-id="${esc(n.bookId)}" data-note="${esc(n.id)}"><span class="d">『${esc(b ? b.title : '책')}』${n.loc ? ' · ' + esc(n.loc) : ''}${n.date ? ' · ' + sdate(n.date) : ''}</span><span class="t">${esc(n.quote || n.summary || n.question || '')}</span></button>`; }).join('') || '<p class="hint">독서 노트의 메모에서 이 자세를 연결하면 여기에 모여요.</p>'}</div></section>
        ${c ? `<section class="box"><h3>내 자세 관리</h3><div class="fld"><label for="c-name">이름</label><input type="text" id="c-name" value="${esc(c.ko)}"></div><button class="btn sm" data-act="crename" data-key="${esc(k)}">이름 저장</button>
          <div class="fld"><label for="c-link">기본 목록 항목과 연결 <small>(예: 033)</small></label><input type="text" id="c-link" inputmode="numeric" placeholder="001–200 중 같은 자세의 번호"></div><p class="hint">예전에 직접 추가한 자세가 기본 목록의 자세와 같다면 번호를 적어 연결하세요. 일지와 메모는 그대로 남고, 같은 이름이라도 자동으로 합치지 않아요.</p>
          <div class="row"><button class="btn sm" data-act="clink" data-key="${esc(k)}">연결</button><button class="btn sm ghost warn" data-act="cdel" data-key="${esc(k)}">내 자세 삭제</button></div></section>` : ''}`;
      return { title: p.custom ? '내 자세' : p.extra ? esc(p.ko) : `${p.no} ${esc(p.ko)}`, body };
    },
    /* 그림 크게 보기: 이름이 들어간 그림을 보여 주고 저장해요 */
    posecard(l) {
      const p = pz(l.d.key), src = poseCard(p) || poseImg(p);
      return { title: esc(p.ko), body: `<div class="cardv"><img src="${esc(src)}" alt="${flabel(p)}" decoding="async"></div>${POSE_REVIEW[p.n] ? `<p class="small mute" style="text-align:center">그림에서 확인할 점: ${esc(POSE_REVIEW[p.n])}</p>` : ''}`,
        foot: `<button class="btn ghost" data-act="close">닫기</button><button class="btn pri" data-act="savecard" data-key="${esc(p.key)}">그림 저장</button>` };
    },
    bookpick() {
      const body = `<div class="box"><h3>새 책 서가에 올리기</h3>${bookFields({}, 'nb')}</div>
        ${S.books.length ? `<section><h3 style="margin-bottom:8px">서가에 있는 책에 메모 남기기</h3><div class="hist">${[...S.books].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).map(b => `<button data-act="newnote" data-id="${esc(b.id)}"><span class="d">${esc(b.title)}</span><span class="t mute">${esc(b.author || '')}</span></button>`).join('')}</div></section>` : ''}`;
      return { title: '책 기록하기', body, foot: `<button class="btn ghost" data-act="close">닫기</button><button class="btn pri" data-act="savebook">서가에 올리기</button>` };
    },
    bookedit(l) {
      return { title: '책 정보 고치기', body: bookFields(get('books', l.d.id) || {}, 'nb'), foot: `<button class="btn ghost" data-act="close">취소</button><button class="btn pri" data-act="savebook" data-id="${esc(l.d.id)}">저장</button>` };
    },
    note(l) {
      const d = l.d, b = get('books', d.bookId);
      const ys = isDate(d.pdate) ? S.yoga.filter(r => r.date === d.pdate) : [];
      const linked = d.practices.map(id => get('yoga', id)).filter(Boolean);
      const body = `<p class="small mute">『${esc(b ? b.title : '책')}』${b && b.author ? ' · ' + esc(b.author) : ''}</p>
        ${d.ctx ? `<p class="hint">${esc(d.ctx)}</p>` : ''}
        <div class="cols"><div class="fld"><label for="n-date">날짜</label><div class="dateline"><input type="date" id="n-date" data-f="date" value="${esc(d.date)}"><span class="wd" id="n-wd">${isDate(d.date) ? wd(d.date) + '요일' : ''}</span></div></div>
        <div class="fld"><label for="n-loc">장 또는 쪽수</label><input type="text" id="n-loc" data-f="loc" value="${esc(d.loc)}" placeholder="예: 3장, 120쪽"></div></div>
        <div class="fld"><label for="n-quote">직접 옮긴 문장</label><textarea id="n-quote" data-f="quote" placeholder="책에서 그대로 옮기고 싶은 문장">${esc(d.quote)}</textarea></div>
        <div class="fld"><label for="n-sum">내 말로 쓴 요약</label><textarea id="n-sum" data-f="summary" placeholder="읽은 내용을 내 말로 줄여 적어요">${esc(d.summary)}</textarea></div>
        <div class="fld"><label for="n-q">수련에서 떠오른 질문</label><textarea id="n-q" data-f="question" placeholder="매트 위에서 확인해 보고 싶은 것">${esc(d.question)}</textarea></div>
        <div class="fld"><span class="lb">관련 아사나 <small>(선택)</small></span>${pickerHTML(l)}</div>
        <div class="fld"><span class="lb">관련 수련 <small>(선택) · 날짜를 고르면 그날의 요가 기록이 보여요</small></span>
          ${linked.length ? `<div class="row">${linked.map(y => `<button class="chip" data-act="nunlink" data-id="${esc(y.id)}" aria-label="${sdate(y.date)} 수련 연결 빼기">${sdate(y.date)}${y.title ? ' · ' + esc(y.title) : ''} ${IC.x.replace('<svg', '<svg style="width:14px;height:14px"')}</button>`).join('')}</div>` : ''}
          <div class="box"><div class="dateline"><input type="date" id="n-pdate" data-f="pdate" value="${esc(d.pdate)}" aria-label="수련 날짜"><span class="wd" id="n-pwd">${isDate(d.pdate) ? wd(d.pdate) + '요일' : ''}</span></div>
          <div class="row" id="n-plist">${ys.length ? ys.map(y => `<button class="chip" data-act="nlink" data-id="${esc(y.id)}" aria-pressed="${d.practices.includes(y.id)}">${d.practices.includes(y.id) ? '✓ ' : ''}${esc(y.title || '요가 수련')}${y.minutes ? ' · ' + esc(y.minutes) + '분' : ''}</button>`).join('') : '<span class="hint">이날 요가 기록이 없어요.</span>'}</div></div></div>`;
      return { title: d.id ? '메모 고치기' : '메모 남기기', body, foot: `<button class="btn ghost" data-act="close">취소</button><button class="btn pri" data-act="savenote">저장</button>` };
    },
    shelfpick(l) {
      const body = `<p>${esc(l.d.msg || '메모를 남길 책을 내 서가에서 고르세요.')}</p>
        ${S.books.length ? `<div class="hist">${S.books.map(b => `<button data-act="shelfgo" data-id="${esc(b.id)}"><span class="d">${esc(b.title)}</span><span class="t mute">${esc([b.author, b.edition].filter(Boolean).join(' · '))}</span></button>`).join('')}</div>` : '<p class="empty">서가가 비어 있어요.</p>'}
        <div class="box"><h3>새 책으로 올리고 연결</h3>${bookFields(l.d.prefill || {}, 'nb')}<button class="btn" data-act="shelfnew">서가에 올리고 메모 쓰기</button></div>`;
      return { title: '내 서가에서 고르기', body };
    },
    one(l) {
      return { title: '동작 고르기', body: `<p class="hint">움직이는 명상에서 주의를 둘 동작을 직접 골라요.</p>${pickerHTML(l)}` };
    },
    backup() {
      const n = { y: S.yoga.length, m: S.med.length, b: S.books.length, nt: S.notes.length, c: S.custom.length };
      const body = `<div class="box"><h3>저장 상태</h3><p class="sync ${syncCls()}" style="padding:0"><i></i>${syncText()}</p>
        <p class="small mute">지금 기록: 요가 ${n.y} · 명상 ${n.m} · 책 ${n.b} · 독서 메모 ${n.nt} · 내 자세 ${n.c}</p></div>${window.PWA ? window.PWA.html() : ''}
        <div class="box"><h3>백업 내보내기</h3><p class="hint">모든 기록을 JSON 파일 하나로 저장해요. 다른 기기에서 ‘복원’으로 불러올 수 있어요.</p>
        <div class="row"><button class="btn pri" data-act="export">백업 파일 저장</button><button class="btn" data-act="copybk">백업 내용 복사</button></div></div>
        <div class="box"><h3>복원</h3><p class="hint">백업 파일을 고르거나 복사해 둔 내용을 붙여 넣으세요. 먼저 내용을 보여 드리고, 지금 기록에 합칠지 바꿀지 고르게 해요.</p>
        <div class="fld"><label for="rfile">백업 파일</label><input type="file" id="rfile" accept=".json,application/json"></div>
        <div class="fld"><label for="rtext">또는 붙여 넣기</label><textarea id="rtext" placeholder="{ &quot;v&quot;: 1, ... }" style="min-height:80px"></textarea><button class="btn sm" data-act="rparse">붙여 넣은 내용 확인</button></div>
        <div id="rprev"></div></div>`;
      return { title: '백업과 복원', body, foot: `<button class="btn ghost" data-act="open" data-t="sources">출처와 자료 기준</button><button class="btn" data-act="close">닫기</button>` };
    },
    /* 휴대폰으로 열기 */
    qr() {
      const q = qrcode(0, 'M'); q.addData(APPURL); q.make();
      const n = q.getModuleCount(); let d = '';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
      const body = `<div class="qr"><svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="앱 주소 QR 코드" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#000" d="${d}"/></svg>
        <p>휴대폰 카메라로 비추고 나타나는 링크를 누르세요.</p>
        <p class="hint">${CLOUD ? 'PC에서 쓰는 메일로 휴대폰에서도 로그인하면 같은 기록이 보여요.' : 'PC와 같은 Claude 계정(메일)으로 로그인해야 열리고, 같은 기록이 보여요.'}</p>
        <p class="qru">${esc(APPURL)}</p></div>`;
      return { title: '휴대폰으로 열기', narrow: true, body, foot: '<button class="btn" data-act="copyurl">주소 복사</button><button class="btn pri" data-act="close">닫기</button>' };
    },
    /* 로그인과 내 계정: 웹사이트용 앱에서만 */
    account(l) {
      const u = CLOUD && CLOUD.user, d = l.d;
      const upd = window.PWA ? `<section class="acct appver" aria-label="앱 버전"><div class="at"><b>앱 버전</b><span class="small mute">${esc(window.PWA.ver)}</span></div>
        <p class="small mute">새 버전이 나왔는지 확인하고, 있으면 바로 최신 버전으로 다시 열어요. 기록은 그대로 남아요.</p>
        <button class="btn lime sm" data-act="appupdate">업데이트</button></section>` : '';
      if (u) return { title: '내 계정', narrow: true, body: acctCard() + upd, foot: '<button class="btn" data-act="close">닫기</button>' };
      return { title: '로그인', narrow: true, body: '<p>로그인이 필요해요.</p>' };
    },
    sources() {
        const src = [
        ['B.K.S. 아헹가, 『요가 디피카』(Light on Yoga)', '아사나 명칭과 자세 확인의 기준', 'https://books.google.com/books?id=-jBmEAAAQBAJ'],
        ['Iyengar Yoga UK, Asanas Level 1 목록', '아사나 목록 대조', 'https://iyengaryoga.org.uk/wp-content/uploads/2023/09/Asanas-Level-1.pdf'],
        ['Light on Yoga 항목 색인 (1979 Schocken 개정 문고판 기반)', '항목 번호와 자세 구별', 'https://yogaman101.com/loyi3.htm'],
        ['Yoga Sanskrit', '산스크리트어 표기 대조', 'https://yogasanskrit.org/?page_id=331'],
        ['『요가 디피카』 549–574쪽', '프라나야마의 순서, 뜻, 효과, 주의', 'https://books.google.com/books?id=-jBmEAAAQBAJ'],
        ['『요가 디피카』 635–662쪽 (용어 풀이)', '용어의 표제어와 뜻', 'https://books.google.com/books?id=-jBmEAAAQBAJ'],
        ['Light on Yoga 서론', '명상 개념(여덟 단계) 참고', 'https://www.everand.com/book/569326610/Light-on-Yoga-The-Definitive-Guide-to-Yoga-Practice'],
        ['파탄잘리 『요가 수트라』 해설 (Swami Jnaneshvara)', '3.1–3.2 다라나·디야나 해설의 바탕', 'https://swamij.com/pdf/yogasutrasinterpretive.pdf#page=36']
      ];
      const use = { ys: '명상 가이드와 48주 과정의 경전 요약 (1.2–1.3, 1.12–1.14, 1.23, 1.27–1.34, 1.39, 2.1, 2.7–2.8, 2.29, 2.33–2.34, 2.43–2.50, 2.54, 3.1–3.2)', vyasa: '프라나야마할 때 앉는 자세 (2.46 주석)', hyp1: '프라나야마할 때 앉는 자세 (네 좌법)', hyp2: '호흡·응시 가이드의 경전 요약 (2.2, 2.7–2.10, 2.15–2.18, 2.31–2.32, 2.68)', hyp4: '소리 듣기 가이드의 경전 요약 (나다 아누산다나)', gita: '앉는 자리와 48주 과정의 요약 (6.1, 6.11–6.13, 6.16–6.17, 6.19, 6.26)', lutz: '집중·열린 알아차림 구분, 여러 가이드의 근거', goyal: '명상 프로그램 효과의 크기와 근거 수준', lev: '호흡 세기 가이드', zac: '느린 호흡 가이드', bal: '긴 날숨 호흡 가이드', hof: '자애 가이드', kz: '몸 훑기 가이드 (MBSR의 첫 보고)', nccih: '안전 안내', far: '안전 안내 (부작용 빈도)', mind: '호흡 알아차림·움직임 가이드 문구 참고', nhs: '호흡 알아차림 가이드 문구 참고',
        sati: '걷기·느낌 보기·이름 붙이기 가이드, 48주 과정 4단계', anapana: '3분 숨 공간 가이드, 48주 과정 21–22주', metta: '48주 과정 34주 (자애)', vism: '자기 연민·연민·함께 기뻐함·평정 가이드, 48주 과정 5단계',
        dahl: '명상의 세 계열 구분, 48주 과정의 순서', kuy: '3분 숨 공간·생각 지켜보기 가이드 (MBCT)', pars: '48주 과정의 속도와 집 연습', lehr: '48주 과정 12주 (공명 호흡)', lieb: '이름 붙이기·RAIN 가이드',
        kill: '생각 지켜보기 가이드', fred: '함께 기뻐함 가이드, 48주 과정 33주', neff: '자기 연민·RAIN 가이드', klim: '연민·주고받기 가이드', weng: '연민 가이드', emm: '함께 기뻐함 가이드 (감사)', desb: '평정 가이드',
        lind: '48주 과정의 안전 안내', brit: '48주 과정의 안전 안내', nidra: '요가 니드라 가이드', space3: '3분 숨 공간 가이드 문구 참고', mahasi: '걷기 명상·이름 붙이기 가이드 문구 참고', ggwalk: '걷기 명상 가이드 문구 참고',
        rain: 'RAIN 가이드 문구 참고', msc: '자기 연민 가이드 문구 참고', tong: '주고받기 가이드 문구 참고' };
      const medSrc = kind => Object.entries(MED.R).filter(([, r]) => r[3] === kind).map(([k, r]) => [r[1], use[k] || '', r[2]]);
      const list = xs => `<div class="src">${xs.map(([t, w, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer"><b>${t}</b><span>${w}</span><span>${u}</span></a>`).join('')}</div>`;
      const body = `<h3 class="srch">아사나와 명상 개념</h3>${list(src)}
        <h3 class="srch">명상 가이드: 요가 경전 (공개된 영어 번역)</h3>${list(medSrc('text'))}
        <h3 class="srch">명상 과정: 현대 명상 교재</h3>${list(medSrc('book'))}
        <h3 class="srch">명상 가이드: 연구와 공공기관 자료</h3>${list(medSrc('paper'))}
        <h3 class="srch">명상 가이드: 현대 마음챙김 안내</h3>${list(medSrc('guide'))}
        <div class="box"><h3>자료 기준</h3><ul style="margin:0;padding-left:18px;display:grid;gap:6px;line-height:1.6">
          <li>번호와 자세 식별은 1979년 Schocken 개정 문고판 기반 공개 색인을 우선하고, 산스크리트어 표기는 보조 자료와 대조했어요. 001–200이 한 번씩 등록되어 있어요.</li>
          <li>색인 번호는 Light on Yoga의 항목 번호예요. 도판 번호, 페이지, 난이도와는 별개예요. 내 판본의 페이지나 사진 번호는 직접 확인한 경우에만 메모에 적어 주세요.</li>
          <li>한글 이름은 검색용 음역이라 한국어 번역본의 공식 표기와 다를 수 있어요.</li>
          <li>046 샨무키 무드라와 058 마하 무드라는 무드라로 표시하고 명상 세션으로 따로 세지 않아요. 082와 135는 둘 다 Eka Pada Sirsasana이며 부제와 그림으로 구별해요. 200 샤바사나는 이완 자세로 기록해요.</li>
          <li>자세 그림은 책 사진이나 삽화가 아니라 새로 만든 AI 일러스트 시안이고, 항목 번호로 연결했어요. 우르드바 하스타사나, 프라사리타 파도타나사나 Ⅲ·Ⅳ(아쉬탕가 C·D), 발라사나, 수카사나, 수리야 나마스카라 A·B는 번호가 없어 따로 넣었어요. 전문가 감수를 거치지 않아 동작을 따라 하는 교본으로 쓸 수 없어요. 먼저 검토할 그림 ${Object.keys(POSE_REVIEW).length}개는 자세 상세에 ‘검토할 그림’과 확인할 점을 표시해요.</li>
          <li>프라나야마의 순서는 책의 번호를 그대로 따라 빠짐없이 옮기되 앱의 말로 풀어 썼고, 뜻·효과·주의는 짧게 줄였어요. 효과는 책이 말하는 것이며 의학적으로 확인된 내용이 아니에요. 음성 안내의 초와 횟수 가운데 책에 없는 것은 앱이 정했어요.</li>
          <li>용어의 뜻도 책의 용어 풀이를 바탕으로 앱이 짧게 다시 쓴 것이에요. 직접 인용이 아니에요.</li>
          <li>‘이해하기’의 네 개념은 앱을 위한 한국어 요약이며 책의 직접 인용이 아니에요.</li>
          <li>명상 가이드 문구는 위 경전 번역과 연구, 현대 마음챙김 안내를 참고해 앱을 위해 새로 쓴 안내예요. 경전 요약은 영어 번역을 바탕으로 풀어 쓴 것이라 직접 인용이 아니고, 절 번호는 번역본마다 조금 다를 수 있어요. 『요가 디피카』의 시간표나 명상법 목록도 아니에요.</li>
          <li>‘48주 과정’은 연구로 효과가 검증된 프로그램을 옮긴 것이 아니라, 마음챙김 프로그램의 8주 형식, 집중에서 열린 알아차림과 마음 가꾸기로 넓혀 가는 순서(Lutz 외 2008, Dahl 외 2015), 『요가 수트라』의 여덟 단계와 네 마음가짐, 『사티파타나 경』의 네 가지 알아차림을 바탕으로 앱이 짠 과정이에요. 기존 48주 수련과 진행 상태를 유지하면서 매 주 교재·논문 읽기와 짧은 생활 수련을 더했어요. 진행 주차와 주간 돌아보기는 백업과 계정 동기화에 함께 들어가요.</li>
          <li>연구 요약은 논문 초록과 본문, 미국 국립보건원(NCCIH) 자료를 바탕으로 했어요. 효과는 대체로 작거나 중간 정도이고, 의학적 치료를 대신하지 않아요. 호흡 속도(4초·6초 등)와 날숨 길이 같은 세부 값은 연구에서 정하지 않은 부분을 앱이 정한 기본값이에요.</li>
        </ul></div>`;
      return { title: '출처와 자료 기준', body };
    },
    confirm(l) {
      return { title: esc(l.d.title || '확인'), narrow: true, dlg: true, body: `<p>${esc(l.d.msg)}</p>`, foot: `<button class="btn" data-act="close" autofocus>취소</button><button class="btn pri" data-act="cok" style="background:${l.d.danger ? 'var(--warn)' : 'var(--ink)'};border-color:transparent">${esc(l.d.ok || '확인')}</button>` };
    }
  };
  function bookFields(b, p) {
    return `<div class="fld"><label for="${p}-title">책 제목 <small>(필수)</small></label><input type="text" id="${p}-title" value="${esc(b.title)}" placeholder="예: 요가 디피카" autofocus></div>
      <div class="cols"><div class="fld"><label for="${p}-author">저자</label><input type="text" id="${p}-author" value="${esc(b.author)}"></div>
      <div class="fld"><span class="lb">상태</span><div class="seg" role="group" aria-label="읽기 상태" id="${p}-status" data-v="${esc(b.status || '')}">${[['', '정하지 않음'], ['reading', '읽는 중'], ['done', '완독']].map(([v, t]) => `<button data-act="bstat" data-v="${v}" aria-pressed="${(b.status || '') === v}">${t}</button>`).join('')}</div></div></div>
      <details class="more"${b.translator || b.publisher || b.edition || b.start ? ' open' : ''}><summary>번역자, 출판사, 판본, 읽은 기간 적기</summary>
      <div class="cols" style="margin-top:8px"><div class="fld"><label for="${p}-tr">번역자</label><input type="text" id="${p}-tr" value="${esc(b.translator)}"></div>
      <div class="fld"><label for="${p}-pub">출판사</label><input type="text" id="${p}-pub" value="${esc(b.publisher)}"></div>
      <div class="fld"><label for="${p}-ed">판본</label><input type="text" id="${p}-ed" value="${esc(b.edition)}" placeholder="예: 개정판, 2판"></div>
      <div class="fld"><label for="${p}-start">읽기 시작</label><input type="date" id="${p}-start" value="${esc(b.start)}"></div>
      <div class="fld"><label for="${p}-end">다 읽은 날</label><input type="date" id="${p}-end" value="${esc(b.end)}"></div></div></details>`;
  }
  function readBook(el, base) {
    const v = id => tr(($('#nb-' + id, el) || {}).value);
    const title = v('title');
    if (!title) return null;
    return Object.assign(base || { id: rid('b_') }, { title, author: v('author'), translator: v('tr'), publisher: v('pub'), edition: v('ed'), start: v('start'), end: v('end'), status: ($('#nb-status', el) || {}).dataset?.v || '' });
  }
  function ask(title, msg, ok, fn, danger) { openL('confirm', { title, msg, ok, danger }); L[L.length - 1].fn = fn; }

  /* ---------- 기록 시트 열기 ---------- */
  function openRec(o) {
    o = o || {};
    if (o.id) {
      if (o.kind === 'yoga') { const r = get('yoga', o.id); if (!r) return; openL('rec', { id: r.id, kind: 'yoga', date: r.date, minutes: r.minutes ?? '', title: r.title || '', place: r.place || '', teacher: r.teacher || '', memo: r.memo || '', poses: (r.poses || []).map(x => ({ ...x })), pk: Object.assign(newPk(), { open: false }) }); }
      else { const m = get('med', o.id); if (!m) return; const mm = m.sec != null ? String(Math.round(m.sec / 6) / 10) : ''; openL('rec', { id: m.id, kind: 'med', date: m.date, mtype: m.type || 'breath', mmin: mm, mmin0: mm, sec0: m.sec ?? null, focus: m.focus || '', mmemo: m.memo || '', practiceId: m.practiceId || '', inPractice: !!m.inPractice, sid: m.sid || null }); }
      return;
    }
    openL('rec', { kind: o.kind || 'yoga', date: o.date || U.date || today(), minutes: '', title: '', place: '', teacher: '', memo: '', poses: (o.poses || []).map(k => ({ k, i: rid('s') })), pk: newPk(), mtype: o.mtype || 'breath', mmin: '', focus: '', mmemo: '', practiceId: o.practiceId || '', inPractice: false });
  }
  function saveRec(i) {
    const d = L[i].d;
    if (!isDate(d.date)) { toast('날짜를 확인해 주세요'); return; }
    let savedId;
    if (d.kind === 'yoga') {
      const r = d.id ? { ...get('yoga', d.id) } : { id: rid('y_') };
      const min = num(d.minutes);
      Object.assign(r, { date: d.date, minutes: min == null ? null : Math.round(min), title: tr(d.title), place: tr(d.place), teacher: tr(d.teacher), poses: d.poses.map(x => ({ k: x.k, i: x.i })), memo: d.memo || '' });
      put('yoga', r); savedId = r.id;
      // 날짜를 바꾼 수련에 연결돼 있던 '수련 중 명상'은 연결을 풀어 날짜가 섞이지 않게 함
      S.med.filter(m => m.practiceId === r.id && m.date !== r.date).forEach(m => put('med', Object.assign({ ...m }, { practiceId: null, inPractice: false })));
    } else {
      const r = d.id ? { ...get('med', d.id) } : { id: rid('m_') };
      const min = num(d.mmin);
      const sec = d.sec0 != null && d.mmin === d.mmin0 ? d.sec0 : min == null ? null : Math.round(min * 60);
      const pid = d.practiceId && S.yoga.some(y => y.id === d.practiceId && y.date === d.date) ? d.practiceId : null;
      Object.assign(r, { date: d.date, type: d.mtype || 'breath', sec, focus: tr(d.focus), memo: d.mmemo || '', practiceId: pid, inPractice: !!(pid && d.inPractice), sid: d.sid || r.sid || null });
      put('med', r); savedId = r.id;
    }
    closeL();
    U.date = d.date; U.week = mon(d.date); U.cm = d.date.slice(0, 7); U.hl = savedId;
    if (U.v === 'pranayama' && d.kind === 'med' && isPr(d.mtype)) render(); else if (U.v === 'meditation' && d.kind === 'med' && !isPr(d.mtype)) { U.mt = 'log'; render(); } else go('journal');
    toast(`${fdate(d.date)} 기록을 저장했어요`);
  }

  /* ---------- 독서 메모 ---------- */
  function openNote(bookId, o) {
    o = o || {};
    if (o.id) {
      const n = get('notes', o.id); if (!n) return;
      openL('note', { id: n.id, bookId: n.bookId, date: n.date || today(), loc: n.loc || '', quote: n.quote || '', summary: n.summary || '', question: n.question || '', poses: [...(n.poses || [])], practices: [...(n.practices || [])], pdate: n.date || today(), pk: Object.assign(newPk(), { open: false }) });
      return;
    }
    const pre = o.practice && get('yoga', o.practice);
    openL('note', { bookId, date: today(), loc: '', quote: '', summary: '', question: '', poses: [], practices: pre ? [pre.id] : [], pdate: pre ? pre.date : today(), ctx: o.ctx || '', pk: Object.assign(newPk(), { open: false }) });
  }
  function saveNote(i) {
    const d = L[i].d;
    const n = d.id ? { ...get('notes', d.id) } : { id: rid('n_') };
    Object.assign(n, { bookId: d.bookId, date: isDate(d.date) ? d.date : today(), loc: tr(d.loc), quote: d.quote || '', summary: d.summary || '', question: d.question || '', poses: [...new Set(d.poses)], practices: d.practices.filter(id => get('yoga', id)) });
    put('notes', n);
    const b = get('books', d.bookId); if (b) put('books', { ...b });
    closeL();
    U.v = 'books'; U.book = d.bookId; U.bq = '';
    go('books');
    toast('독서 메모를 저장했어요');
  }

  /* ---------- 백업 ---------- */
  const backupObj = () => ({ app: 'yoga-study', v: 1, exportedAt: new Date().toISOString(), yoga: S.yoga, med: S.med, books: S.books, notes: S.notes, custom: S.custom, fav: S.fav, pn: S.pn });
  function normalizeIncoming(o) {
    const s = tidy(o);
    const known = new Set([...Object.keys(PBY), ...s.custom.map(c => c.id), ...S.custom.map(c => c.id)]);
    // 예전 기록의 자세 표기를 고유 키로 맞춤. 모르는 이름은 버리지 않고 '내 자세'로 보존(같은 이름이 있어도 자동으로 합치지 않음)
    const fix = k => {
      const raw = String(k ?? '').trim();
      if (known.has(raw)) return raw;
      const m = raw.match(/^(?:LOY[-_ ]?)?0*(\d{1,3})$/i);
      if (m && +m[1] >= 1 && +m[1] <= 200) return 'LOY-' + p2(+m[1]).padStart(3, '0');
      const ex = s.custom.find(c => c.legacy === raw);
      if (ex) return ex.id;
      const c = { id: 'USR-' + Math.random().toString(36).slice(2, 9), ko: raw || '이름 없는 자세', roman: '', link: null, legacy: raw, createdAt: Date.now(), updatedAt: Date.now() };
      s.custom.push(c); known.add(c.id); return c.id;
    };
    s.yoga.forEach(r => { r.poses = (Array.isArray(r.poses) ? r.poses : []).map(x => typeof x === 'object' && x ? { k: fix(x.k ?? x.key ?? x.id ?? x.name), i: x.i || rid('s') } : { k: fix(x), i: rid('s') }); });
    s.notes.forEach(n => { n.poses = (Array.isArray(n.poses) ? n.poses : []).map(x => fix(typeof x === 'object' && x ? x.k ?? x.key ?? x.name : x)); n.practices = Array.isArray(n.practices) ? n.practices : []; });
    const fav = {}; Object.entries(s.fav).forEach(([k, v]) => { fav[fix(k)] = typeof v === 'object' ? v : { on: !!v, u: Date.now() }; }); s.fav = fav;
    const pn = {}; Object.entries(s.pn).forEach(([k, v]) => { pn[k.startsWith('_') ? k : fix(k)] = typeof v === 'object' ? v : { t: String(v), u: Date.now() }; }); s.pn = pn;
    return s;
  }
  let incoming = null;
  function preview(text) {
    const box = $('#rprev'); if (!box) return;
    try {
      const o = JSON.parse(text);
      if (!o || typeof o !== 'object' || !KINDS.some(k => Array.isArray(o[k]))) throw new Error('형식');
      incoming = normalizeIncoming(o);
      const c = k => incoming[k].length;
      box.innerHTML = `<div class="box" style="background:var(--bg)"><p>불러올 내용: 요가 ${c('yoga')} · 명상 ${c('med')} · 책 ${c('books')} · 독서 메모 ${c('notes')} · 내 자세 ${c('custom')}</p>
        <p class="hint">‘합치기’는 지금 기록을 지우지 않고 없는 기록만 더해요. 같은 기록은 더 최근에 고친 쪽을 남겨요.</p>
        <div class="row"><button class="btn pri" data-act="rmerge">지금 기록에 합치기</button><button class="btn warn" data-act="rreplace">모두 바꾸기</button></div></div>`;
    } catch (e) { incoming = null; box.innerHTML = `<p class="hint" style="color:var(--warn)">Yoga &amp; Meditation 백업 형식이 아니에요. 파일이나 붙여 넣은 내용을 확인해 주세요.</p>`; }
  }
  function merge(src) {
    let add = 0;
    KINDS.forEach(k => src[k].forEach(r => { const cur = get(k, r.id); if (!cur || (r.updatedAt || 0) > (cur.updatedAt || 0)) { put(k, { ...r }, true); push(r.id); if (!cur) add++; } }));
    Object.entries(src.fav).forEach(([k, v]) => { if (!S.fav[k] || (v.u || 0) > (S.fav[k].u || 0)) { S.fav[k] = v; push('f_' + k); } });
    Object.entries(src.pn).forEach(([k, v]) => { if (!S.pn[k] || (v.u || 0) > (S.pn[k].u || 0)) { S.pn[k] = v; push('p_' + k); } });
    saveLocal(); return add;
  }

  /* ---------- 계정 동기화 (선택) ---------- */
  const SY = { col: null, ready: false, remote: {}, q: new Set(), busy: false, state: 'local', timer: 0 };
  const syncCls = () => !canStore ? 'err' : SY.state === 'on' ? 'on' : SY.state === 'err' ? 'err' : '';
  const syncText = () => !canStore ? '이 브라우저에 저장할 수 없어요. 백업을 저장해 두세요.'
    : SY.state === 'on' ? (CLOUD ? '내 계정에 동기화 중' : 'Claude 계정에 동기화 중') + ' · 같은 계정의 휴대폰과 PC에서 같은 기록을 봐요'
    : SY.state === 'wait' ? '이 브라우저에 저장됨 · 계정 동기화 연결 중'
    : SY.state === 'slow' ? '이 브라우저에 저장됨 · 동기화 서버에 아직 닿지 않았어요'
    : SY.state === 'err' ? '이 브라우저에 저장됨 · 계정 동기화가 멈췄어요'
    : '이 브라우저에 자동 저장 중';
  function syncLabel() { const el = $('#sync1'); if (el) { el.className = 'sync ' + syncCls(); el.innerHTML = '<i></i>' + esc(syncText()); } $$('[data-acctstate]').forEach(e => { e.textContent = acctState(); }); $$('[data-accttext]').forEach(e => { e.textContent = acctText(); }); }
  function localDoc(id) {
    if (id.startsWith('f_')) { const k = id.slice(2), v = S.fav[k]; return v ? { k: 'fav', u: v.u || 0, d: { key: k, on: !!v.on } } : null; }
    if (id.startsWith('p_')) { const k = id.slice(2), v = S.pn[k]; return v ? { k: 'pn', u: v.u || 0, d: { key: k, t: v.t || '' } } : null; }
    for (const k of KINDS) { const r = get(k, id); if (r) return { k, u: r.updatedAt || 0, d: r }; }
    const t = S.tomb[id]; return t ? { k: t.k, u: t.u, x: 1, d: null } : null;
  }
  function applyRemote(id, doc) {
    const cur = localDoc(id);
    if (cur && (cur.u || 0) >= (doc.u || 0)) return false;
    if (doc.k === 'fav' && doc.d) { S.fav[doc.d.key] = { on: !!doc.d.on, u: doc.u }; return true; }
    if (doc.k === 'pn' && doc.d) { S.pn[doc.d.key] = { t: String(doc.d.t || ''), u: doc.u }; return true; }
    if (!KINDS.includes(doc.k)) return false;
    if (doc.x) { S[doc.k] = S[doc.k].filter(r => r.id !== id); S.tomb[id] = { k: doc.k, u: doc.u }; return true; }
    if (!doc.d || typeof doc.d !== 'object') return false;
    const r = JSON.parse(JSON.stringify(doc.d)); r.id = id; r.updatedAt = doc.u;
    const i = S[doc.k].findIndex(x => x.id === id); if (i < 0) S[doc.k].push(r); else S[doc.k][i] = r;
    delete S.tomb[id]; return true;
  }
  function push(id) { if (!SY.col) return; SY.q.add(id); clearTimeout(SY.timer); SY.timer = setTimeout(flush, 700); }
  async function flush() {
    if (!SY.col || !SY.ready || SY.busy) return;
    SY.busy = true; const col = SY.col;
    try {
      for (const id of [...SY.q]) {
        if (SY.col !== col) break;
        SY.q.delete(id);
        const doc = localDoc(id); if (!doc) continue;
        const r = SY.remote[id]; if (r && (r.u || 0) >= doc.u) continue;
        const body = { k: doc.k, u: doc.u, x: doc.x ? 1 : 0, d: doc.d ? JSON.parse(JSON.stringify(doc.d)) : null };
        try { await col.doc(id).set(body); if (SY.col === col) SY.remote[id] = body; }
        catch (e) { if (SY.col !== col) break; if (e && (e.code === 'quota_exceeded' || e.code === 'revoked' || e.code === 'invalid_argument')) { SY.state = 'err'; syncLabel(); break; } SY.q.add(id); }
      }
    } finally { SY.busy = false; if (SY.q.size && SY.state === 'on') { clearTimeout(SY.timer); SY.timer = setTimeout(flush, 3000); } }
  }
  /* 기록의 주인: 이 브라우저에 있는 기록이 어느 계정 것인지 적어 두고, 다른 계정으로 로그인하면
     앞 사람의 기록은 따로 치워 두고 그 계정의 기록만 보여 줌. 주인이 없던 기록은 처음 로그인한 계정으로 들어감. */
  const OKEY = 'yogastudy.owner';
  const owner = () => { try { return localStorage.getItem(OKEY) || ''; } catch (e) { return ''; } };
  function swap(id) {
    const cur = owner(); if (cur === id) return true;
    try {
      if (cur) localStorage.setItem(KEY + '.' + cur, JSON.stringify(S));
      let next = null; if (id) { const raw = localStorage.getItem(KEY + '.' + id); if (raw) next = tidy(JSON.parse(raw)); }
      if (id) localStorage.setItem(OKEY, id); else localStorage.removeItem(OKEY);
      if (cur) S = next || blank();
      else if (next) { const mine = S; S = next; merge(mine); }
      if (cur) { hush(); clearInterval(tick); Object.assign(TM, { sid: null, acc: 0, st: 'idle', saved: null, ci: null, note: '', focus: '', pid: '' }); tmSave(); L.length = 0; U.book = null; U.hl = null; drawLayers(); }
      saveLocal(); render(); return true;
    } catch (e) { return !canStore; }
  }
  let unbind = null;
  function unsync(state) { if (unbind) { try { unbind(); } catch (e) { /* 이미 끊김 */ } unbind = null; } clearTimeout(SY.timer); Object.assign(SY, { col: null, ready: false, remote: {}, q: new Set(), state: state || 'local' }); syncLabel(); }
  function bindSync(col) {
    unsync('wait'); SY.col = col;
    const slow = setTimeout(() => { if (SY.col === col && !SY.ready) { SY.state = 'slow'; syncLabel(); } }, 10000);
    const off = col.onSnapshot(snap => {
      if (SY.col !== col) return;
      snap.docChanges().forEach(ch => { if (ch.type === 'removed') delete SY.remote[ch.doc.id]; });
      let changed = false;
      snap.docs.forEach(d => { const v = d.data(); if (!v) return; SY.remote[d.id] = v; if (applyRemote(d.id, v)) changed = true; });
      if (changed) { saveLocal(); if (!L.length) render(); }
      if (!snap.metadata.fromCache && !SY.ready) {
        SY.ready = true; clearTimeout(slow); SY.state = 'on';
        // 이 기기에만 있거나 더 최근에 고친 기록을 올림
        KINDS.forEach(k => S[k].forEach(r => SY.q.add(r.id)));
        Object.keys(S.tomb).forEach(id => SY.q.add(id));
        Object.keys(S.fav).forEach(k => SY.q.add('f_' + k));
        Object.keys(S.pn).forEach(k => SY.q.add('p_' + k));
        flush();
      }
      syncLabel();
    }, () => { if (SY.col !== col) return; clearTimeout(slow); SY.state = 'err'; syncLabel(); });
    unbind = typeof off === 'function' ? off : null;
  }
  /* 로그인 상태가 바뀔 때: 웹사이트용 앱(cloud.js)에서만 */
  const CLOUD = window.CLOUD || null;
  /* 로그인 창: 웹사이트에서는 로그인해야만 기록 화면이 나옴 */
  const GT = { wait: true, mail: '', sent: false, msg: '' };
  const gated = () => !!CLOUD && !CLOUD.user;
  function drawGate() {
    const on = gated(); document.body.classList.toggle('gated', on);
    let el = $('#gate'); if (!on) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('main'); el.id = 'gate'; document.body.appendChild(el); }
    const typed = ($('#ac-code') || {}).value || '';
    el.innerHTML = `<div class="gbox"><span class="gic">${IC.pose}</span><h1>Yoga &amp; Meditation</h1>${GT.wait ? '<p class="mute" role="status">로그인 상태를 확인하는 중이에요…</p>' : `
      <p>메일로 로그인하면 나의 수련과 명상, 책 기록을 볼 수 있어요. 기록은 본인에게만 보여요.</p>
      <div class="fld"><label for="ac-mail">메일 주소</label><input type="email" id="ac-mail" value="${esc(GT.mail)}" autocomplete="email" inputmode="email" placeholder="name@example.com"></div>
      <button class="btn${GT.sent ? '' : ' lime'}" data-act="sendmail">${GT.sent ? '로그인 메일 다시 받기' : '1. 로그인 메일 받기'}</button>
      ${GT.sent ? `<div class="fld"><label for="ac-code">2. 메일로 받은 로그인 링크나 숫자</label><input type="text" id="ac-code" autocomplete="one-time-code" placeholder="여기에 붙여 넣기"><span class="hint">메일의 로그인 링크를 누르지 말고 복사해서 붙여 넣으세요. 휴대폰은 링크를 길게 누르면 복사할 수 있어요. 메일에 숫자가 있으면 숫자를 적어도 돼요.</span></div>
      <button class="btn lime" data-act="maillogin">3. 로그인</button>` : ''}
      ${GT.msg ? `<p class="gmsg" role="alert">${esc(GT.msg)}</p>` : ''}`}</div>`;
    if (typed && $('#ac-code')) $('#ac-code').value = typed;
  }
  function onAccount(u) {
    GT.wait = false; if (u) Object.assign(GT, { mail: '', sent: false, msg: '' });
    unsync();
    if (u) { if (swap(u.id)) bindSync(CLOUD.col(u.id)); else SY.state = 'err'; }
    if (!u) { while (L.length) closeL(); }
    drawGate(); render(); syncLabel(); acctLabel();
    L.forEach((l, i) => { if (l.t === 'account') redraw(i); });
  }
  function acctLabel() { const t = CLOUD && CLOUD.user ? '내 계정' : '로그인'; $$('[data-acct]').forEach(b => { b.hidden = !CLOUD; b.textContent = t; }); }
  async function startSync() {
    acctLabel();
    if (CLOUD) { CLOUD.boot(onAccount); return; }
    try {
      if (!window.claude || typeof window.claude.use !== 'function') return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      if (!swap(id)) return;
      bindSync(db.collection('data/users/' + id));
    } catch (e) { SY.state = 'local'; syncLabel(); }
  }

  /* ---------- 그리기 ---------- */
  function navHTML() {
    return MENU.map(([v, t, ic]) => `<button data-act="go" data-v="${v}" ${U.v === v ? 'aria-current="page"' : ''}>${ic}<span>${t}</span></button>`).join('');
  }
  function render() {
    const m = $('#main');
    if (gated()) { m.innerHTML = ''; return; }
    m.innerHTML = U.v === 'journal' ? vJournal() : U.v === 'books' ? vBooks() : U.v === 'asanas' ? vAsanas() : U.v === 'pranayama' ? vPrana() : U.v === 'meditation' ? vMed() : U.v === 'terms' ? vTerms() : vHome();
    $('#nav').innerHTML = navHTML(); $('#bnav').innerHTML = navHTML();
    syncLabel();
    if (U.hl) { const el = document.getElementById('r-' + U.hl) || document.getElementById('n-' + U.hl); if (el) { el.scrollIntoView({ block: 'center' }); el.style.outline = '2px solid var(--lime2)'; setTimeout(() => { el.style.outline = ''; }, 1800); } U.hl = null; }
    if ((U.v === 'meditation' && (U.mt === 'do' || U.mt === 'course')) || (U.v === 'pranayama' && curG().pr)) runTick();
  }
  function route() {
    const h = location.hash.replace('#', '');
    const v = Object.keys(VIEWS).find(k => VIEWS[k] === h) || 'home';
    if (v !== U.v) { U.v = v; window.scrollTo(0, 0); }
    if (v !== 'books') U.book = null;
    render();
  }
  let selfNav = false;
  function go(v) { const h = VIEWS[v] ?? ''; if (location.hash.replace('#', '') === h) { U.v = v; render(); window.scrollTo(0, 0); } else { selfNav = true; location.hash = h; } }
  /* 작성 중인 기록·메모가 열려 있으면 닫기 전에 확인 */
  function leave(fn) { if (L.some(l => l.t === 'rec' || l.t === 'note')) ask('작성 중인 내용', '저장하지 않은 기록이 있어요. 닫고 이동할까요?', '닫고 이동', () => { while (L.length) closeL(); fn(); }); else { while (L.length) closeL(); fn(); } }

  /* ---------- 동작 ---------- */
  const A = {
    go: d => leave(() => { if (d.v === 'books') U.book = null; if (d.v === 'pranayama') { U.pr = null; tmTidy(); } U.tback = null; if (d.v === 'terms') U.tq = ''; go(d.v); }),
    open: d => openL(d.t, {}),
    close: () => closeL(),
    newrec: d => openRec({ date: d.date, kind: d.kind, mtype: d.mtype }),
    editrec: d => openRec({ id: d.id, kind: d.k }),
    delrec: d => {
      const r = get(d.k, d.id); if (!r) return;
      ask('기록 삭제', `${fdate(r.date)}의 ${d.k === 'yoga' ? '요가' : mw(r)} 기록을 삭제할까요? 삭제하면 되돌릴 수 없어요.`, '삭제', () => {
        if (d.k === 'yoga') {
          S.med.filter(m => m.practiceId === r.id).forEach(m => { put('med', Object.assign({ ...m }, { practiceId: null, inPractice: false }), true); push(m.id); });
          S.notes.filter(n => (n.practices || []).includes(r.id)).forEach(n => { put('notes', Object.assign({ ...n }, { practices: n.practices.filter(x => x !== r.id) }), true); push(n.id); });
        }
        del(d.k, d.id); render(); toast('기록을 삭제했어요');
      }, true);
    },
    rkind: (d, i) => { const x = L[i].d; x.kind = d.v === 'yoga' ? 'yoga' : 'med'; if (d.v !== 'yoga' && isPr(x.mtype) !== (d.v === 'pr')) x.mtype = d.v === 'pr' ? 'p203' : 'breath'; if (!L[i].d.pk) L[i].d.pk = newPk(); redraw(i); },
    rmtype: (d, i) => { L[i].d.mtype = d.v; $$('[data-act=rmtype]', layerEl(i)).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); },
    saverec: (d, i) => saveRec(i),
    /* 고르기 */
    pick: (d, i) => {
      const l = L[i]; if (!l) return;
      if (l.t === 'rec') { l.d.poses.push({ k: d.key, i: rid('s') }); refreshPicker(i); if (['LOY-200', 'LOY-046', 'LOY-058'].includes(d.key)) { const el = layerEl(i); const keep = el.querySelector('.panel').scrollTop; redraw(i); layerEl(i).querySelector('.panel').scrollTop = keep; } }
      else if (l.t === 'note') { const at = l.d.poses.map(canon).indexOf(d.key); if (at < 0) l.d.poses.push(d.key); else l.d.poses.splice(at, 1); refreshPicker(i); }
      else if (l.t === 'one') { TM.move = d.key; TM.focus = '동작: ' + pz(d.key).ko; tmSave(); closeL(); render(); }
    },
    pickfrom: d => {
      const ri = L.map(x => x.t === 'rec' || x.t === 'note').lastIndexOf(true); closeL(); if (ri < 0) return;
      if (L[ri].t === 'rec') L[ri].d.poses.push({ k: d.key, i: rid('s') }); else if (!L[ri].d.poses.map(canon).includes(d.key)) L[ri].d.poses.push(d.key);
      refreshPicker(ri); toast(`${pz(d.key).ko}를 ${L[ri].t === 'rec' ? '선택' : '연결'}에 넣었어요`);
    },
    ptoggle: (d, i) => { L[i].d.pk.open = !L[i].d.pk.open; const el = layerEl(i), keep = $('.panel', el).scrollTop; redraw(i); $('.panel', layerEl(i)).scrollTop = keep; },
    ptab: (d, i) => { const pk = L[i].d.pk; pk.tab = d.v; pk.q = ''; if (d.v !== 'recent' && pk.sort === 'recent') pk.sort = 'num'; refreshPicker(i, true); },
    psort: (d, i) => { L[i].d.pk.sort = d.v; refreshPicker(i, true); },
    tmove: (d, i) => { const ps = L[i].d.poses, n = +d.n, m = n + +d.d; if (m < 0 || m >= ps.length) return; [ps[n], ps[m]] = [ps[m], ps[n]]; refreshPicker(i); const b = $(`.tray [data-act=tmove][data-n="${m}"][data-d="${d.d}"]`, layerEl(i)); if (b && !b.disabled) b.focus(); },
    tdel: (d, i) => { L[i].d.poses.splice(+d.n, 1); refreshPicker(i); },
    tclear: (d, i) => ask('선택 비우기', '고른 자세를 모두 뺄까요?', '모두 빼기', () => { L[i].d.poses = []; refreshPicker(i); }),
    addcustom: (d, i) => {
      const k = addCustom(d.name);
      if (i >= 0 && L[i] && L[i].d.pk) { L[i].d.pk.q = ''; A.pick({ key: k }, i); refreshPicker(i, true); toast(`‘${d.name}’를 내 자세로 추가했어요`); }
      else { U.aq = ''; render(); openL('pose', { key: k }); toast(`‘${d.name}’를 내 자세로 추가했어요`); }
    },
    fav: d => {
      const on = !isFav(d.key); setFav(d.key, on);
      $$(`.star[data-key="${CSS.escape(d.key)}"]`).forEach(b => { b.setAttribute('aria-pressed', on); b.innerHTML = on ? IC.starF : IC.star; });
      L.forEach((l, i) => { if (l.t === 'pose' && l.d.key === d.key) { const el = layerEl(i), k = $('.panel', el).scrollTop; redraw(i); $('.panel', layerEl(i)).scrollTop = k; } });
      if (U.v === 'asanas' && U.atab === 'fav' && !U.aq) { $('#agrid').innerHTML = gridHTML(poseList('fav', '', U.asort), 'browse', null, ''); }
      if (U.v === 'asanas') $('#atabs').innerHTML = tabsHTML(U.atab, U.asort, U.aq, 'a');
      toast(on ? '즐겨찾기에 넣었어요' : '즐겨찾기에서 뺐어요');
    },
    pose: d => openL('pose', { key: canon(d.key) }),
    posecard: d => openL('posecard', { key: d.key }),
    savecard: d => saveCard(pz(d.key)),
    addtoday: d => leave(() => openRec({ date: today(), poses: [d.key] })),
    crename: (d, i) => { const c = get('custom', d.key), v = tr($('#c-name', layerEl(i)).value); if (c && v) { put('custom', { ...c, ko: v }); redraw(i); render(); toast('이름을 바꿨어요'); } },
    clink: (d, i) => {
      const v = tr($('#c-link', layerEl(i)).value).replace(/\D/g, ''), n = +v, c = get('custom', d.key);
      if (!c || !(n >= 1 && n <= 200)) { toast('001–200 사이 번호를 적어 주세요'); return; }
      const key = 'LOY-' + String(n).padStart(3, '0');
      ask('기본 목록과 연결', `‘${c.ko}’를 ${String(n).padStart(3, '0')} ${PBY[key].ko}와 같은 자세로 연결할까요? 이 자세로 남긴 일지와 메모는 그대로 두고, 앞으로 ${PBY[key].ko}로 보여요.`, '연결', () => { put('custom', { ...c, link: key }); closeL(); render(); openL('pose', { key }); });
    },
    cdel: d => {
      const used = S.yoga.some(r => (r.poses || []).some(x => x.k === d.key)) || S.notes.some(n => (n.poses || []).includes(d.key));
      if (used) { toast('일지나 메모에 쓰인 자세라 지울 수 없어요. 이름을 바꾸거나 연결해 주세요'); return; }
      ask('내 자세 삭제', '이 자세를 목록에서 지울까요?', '삭제', () => { del('custom', d.key); closeL(); L.forEach((l, j) => { if (l.d && l.d.pk) refreshPicker(j, true); }); render(); }, true);
    },
    /* 아사나 화면 */
    atab: d => { U.atab = d.v; U.aq = ''; if (d.v !== 'recent' && U.asort === 'recent') U.asort = 'num'; render(); },
    asort: d => { U.asort = d.v; render(); },
    mvp: d => { U.mvp = d.v; U.mvc = null; const el = $('#mvs'); if (el) el.outerHTML = mvHTML(); },
    mvall: () => { U.mvall = !U.mvall; const el = $('#mvs'); if (el) el.outerHTML = mvHTML(); },
    mvc: d => { U.mvc = U.mvc === d.v ? null : d.v; const el = $('#mvs'); if (el) el.outerHTML = mvHTML(); },
    /* 일지 */
    day: d => { U.date = d.date; U.week = mon(d.date); U.cm = d.date.slice(0, 7); render(); },
    hday: d => { U.date = d.date; U.week = mon(d.date); U.cm = d.date.slice(0, 7); go('journal'); },
    wmove: d => { U.date = addD(U.date, +d.d); U.week = mon(U.date); U.cm = U.date.slice(0, 7); render(); },
    caltoggle: () => { U.cal = !U.cal; U.cm = U.date.slice(0, 7); render(); },
    cmove: d => { const [y, m] = U.cm.split('-').map(Number); const dt = new Date(y, m - 1 + +d.d, 1); U.cm = `${dt.getFullYear()}-${p2(dt.getMonth() + 1)}`; render(); },
    jump: d => leave(() => { U.date = d.date; U.week = mon(d.date); U.cm = d.date.slice(0, 7); U.hl = d.id; go('journal'); }),
    linkmed: d => { const y = get('yoga', d.id); if (y) openRec({ kind: 'med', date: y.date, practiceId: y.id }); },
    linknote: d => openL('shelfpick', { practice: d.id, msg: '이 수련과 연결할 메모를 쓸 책을 고르세요.' }),
    /* 책 */
    book: d => leave(() => { U.book = d.id; U.bq = ''; U.hl = d.note || null; go('books'); }),
    bback: () => { U.book = null; render(); window.scrollTo(0, 0); },
    bstat: (d, i, b) => { const seg = b.parentElement; seg.dataset.v = d.v; $$('button', seg).forEach(x => x.setAttribute('aria-pressed', x === b)); },
    savebook: (d, i) => {
      const el = layerEl(i), base = d.id ? { ...get('books', d.id) } : null;
      const b = readBook(el, base);
      if (!b) { toast('책 제목을 적어 주세요'); $('#nb-title', el).focus(); return; }
      put('books', b); closeL(); U.book = b.id; U.bq = ''; go('books'); toast(d.id ? '책 정보를 고쳤어요' : `『${b.title}』를 서가에 올렸어요`);
    },
    editbook: d => openL('bookedit', { id: d.id }),
    delbook: d => {
      const b = get('books', d.id); if (!b) return; const ns = S.notes.filter(n => n.bookId === b.id);
      ask('책 삭제', `『${b.title}』${ns.length ? `과 이 책의 메모 ${ns.length}개` : ''}를 삭제할까요? 삭제하면 되돌릴 수 없어요.`, '삭제', () => { ns.forEach(n => del('notes', n.id, true)); ns.forEach(n => push(n.id)); del('books', b.id); U.book = null; render(); toast('책을 삭제했어요'); }, true);
    },
    newnote: d => { while (L.length) closeL(); U.book = d.id; if (U.v !== 'books') go('books'); else render(); openNote(d.id); },
    editnote: d => openNote(null, { id: d.id }),
    delnote: d => { const n = get('notes', d.id); if (!n) return; ask('메모 삭제', `${n.date ? fdate(n.date) + '의 ' : ''}메모를 삭제할까요? 삭제하면 되돌릴 수 없어요.`, '삭제', () => { del('notes', d.id); render(); toast('메모를 삭제했어요'); }, true); },
    savenote: (d, i) => saveNote(i),
    nlink: (d, i) => { const ps = L[i].d.practices, at = ps.indexOf(d.id); if (at < 0) ps.push(d.id); else ps.splice(at, 1); keepRedraw(i); },
    nunlink: (d, i) => { const ps = L[i].d.practices; L[i].d.practices = ps.filter(x => x !== d.id); keepRedraw(i); },
    shelfgo: (d, i) => { const ctx = L[i].d; closeL(); openNote(d.id, { practice: ctx.practice, ctx: ctx.ctx }); },
    shelfnew: (d, i) => { const ctx = L[i].d; const b = readBook(layerEl(i)); if (!b) { toast('책 제목을 적어 주세요'); return; } put('books', b); closeL(); openNote(b.id, { practice: ctx.practice, ctx: ctx.ctx }); },
    learnlink: () => openL('shelfpick', { msg: '요가의 여덟 단계에 대해 더 적고 싶은 판본을 내 서가에서 고르세요.', ctx: '명상 ‘이해하기’에서 연결했어요. 프라티아하라·다라나·디야나·사마디에 대해 책에서 읽은 내용을 적어 보세요. 판본의 쪽수는 직접 확인한 것만 적어 주세요.', prefill: { title: '요가 디피카', author: 'B.K.S. 아헹가' } }),
    /* 명상 */
    mtab: d => { U.mt = d.v; if (d.v === 'course') tmTidy(); if (U.v !== 'meditation') go('meditation'); else render(); },
    mtype: d => { if (TM.st !== 'idle') return; const g = MED.byId(d.v); if (!g) return; U.mty = g.id; TM.type = g.id; TM.dur = g.mins * 60; TM.cq = null; TM.cw = null; tmSave(); render(); },
    gfam: d => { if (TM.st !== 'idle') return; U.gfam = +d.v; render(); },
    gopick: d => { const g = MED.byId(d.v); if (!g) return; U.mt = 'do'; U.gfam = null; if (readyIdle()) { U.mty = g.id; TM.type = g.id; TM.dur = g.mins * 60; TM.cq = null; TM.cw = null; tmSave(); } render(); window.scrollTo(0, 0); },
    coursego: d => courseGo(d.g, d.m, d.q, d.w),
    cthen: d => { hush(); Object.assign(TM, { sid: null, acc: 0, st: 'idle', saved: null, ci: null }); tmSave(); courseGo(d.g, d.m, d.q, TM.cw); },
    cstart: d => {
      const el = d && d.pick ? $('#cstart-d') : null, v = el && isDate(el.value) ? el.value : today();
      const go = () => {
        const days = Math.round((parse(today()) - parse(v)) / 864e5), wk = days > 0 ? Math.min(NW(), Math.floor(days / 7) + 1) : 1, hist = {};
        for (let k = 1; k <= wk; k++) hist[k] = { d: addD(v, 7 * (k - 1)), ts: k === 1 && v === today() ? Date.now() : 0 };
        setCourse({ r: Date.now().toString(36), week: wk, hist }); render(); window.scrollTo(0, 0);
        toast(wk > 1 ? `${fdate(v)}부터 시작해 ${wk}주차로 이어 가요` : `${NW()}주 과정 1주차를 시작했어요`);
      };
      const c = course(); if (c && !c.done) ask('처음부터 다시', '지금 과정을 닫고 1주차부터 다시 시작할까요? 명상 기록과 돌아보기 글은 지우지 않아요.', '다시 시작', go); else go();
    },
    cjump: d => {
      const n = +d.v, c = course();
      const go = () => { setCourse({ r: c && !c.done ? c.r : Date.now().toString(36), week: n, hist: { [n]: { d: today(), ts: Date.now() } } }); render(); window.scrollTo(0, 0); toast(`${n}주차를 시작했어요`); };
      if (c && !c.done) ask(`${n}주차로 옮기기`, `오늘부터 ${n}주차로 진행할까요? 지금까지의 주차별 횟수 구분은 새로 시작되지만, 명상 기록과 돌아보기 글은 그대로 남아요.`, '옮기기', go); else go();
    },
    cnext: () => {
      const c = course(); if (!c || c.done) return;
      const st = weekStat(c, c.week), mark = { d: today(), ts: Date.now() };
      const last = c.week >= NW();
      const go = () => {
        if (last) c.done = mark; else { c.week += 1; c.hist[c.week] = mark; }
        setCourse(c); render(); window.scrollTo(0, 0);
        const p = PH(c.week);
        toast(c.done ? `${NW()}주 과정을 마쳤어요` : c.week === p.from ? `${p.n}단계 ${p.t} · ${c.week}주차를 시작했어요` : `${c.week}주차를 시작했어요`);
      };
      if (st.n < 3) ask(last ? '과정 마치기' : '다음 주로', `이번 주에는 명상을 ${st.n}번 했어요. 한 주를 더 이어 가도 좋아요. 그래도 ${last ? '과정을 마칠까요' : '다음 주로 넘어갈까요'}?`, last ? '마치기' : '넘어가기', go); else go();
    },
    ccont: () => {
      const c = course(); if (!old8(c)) return;
      delete c.done; c.week = 9; c.hist[9] = { d: today(), ts: Date.now() };
      setCourse(c); render(); window.scrollTo(0, 0); toast('2단계 몸과 숨 깊이 · 9주차를 시작했어요');
    },
    cstop: () => { const c = course(); ask(c && c.done ? '과정 닫기' : '과정 그만두기', `${NW()}주 과정을 닫을까요? 명상 기록과 돌아보기 글은 지우지 않아요. 언제든 다시 시작할 수 있어요.`, '닫기', () => { setCourse(null); render(); }); },
    tpace: d => { const g = curG(); TM.pv = Object.assign({}, TM.pv, { [g.id]: +d.v }); tmSave(); render(); },
    movepick: () => openL('one', { pk: Object.assign(newPk(), { open: true }), poses: [] }),
    /* 프라나야마와 용어 */
    pr: d => { tmTidy(); U.pr = PRA.byNo(d.v) ? +d.v : null; U.pst = 0; U.tback = null; if (U.v !== 'pranayama') go('pranayama'); else { render(); window.scrollTo(0, 0); } },
    prst: d => { U.pst = +d.v; render(); },
    prset: () => { U.pset = !U.pset; render(); const b = $('[data-act=prset]'); if (b) b.focus({ preventScroll: true }); },
    prmin: d => { const g = prG(); if (!g) return; TM.pm = Object.assign({}, TM.pm, { [g.id]: +d.v }); tmSave(); render(); },
    prbrief: d => { TM.brief = d.v === '1'; tmSave(); render(); },
    prstart: () => {
      const g = prG(); if (!g || !readyIdle()) return;
      TM.mt = [TM.type, TM.dur]; TM.pd = prMin(g) * 60; TM.dur = prPlan(g).end; TM.cq = null; TM.cw = null;
      A.tstart(); window.scrollTo(0, 0);
    },
    prtalk: () => { const p = PRA.byNo(U.pr); if (!p || !p.talk) return; if (!TM.voice) { TM.voice = true; tmSave(); } audio(); say(p.talk); },
    prtalkoff: () => { shush(); vstat(''); },
    term: d => { U.tq = d.v; U.tk = ''; U.tback = U.v === 'pranayama' ? U.pr : null; go('terms'); },
    tkind: d => { U.tk = d.v; render(); },
    tletter: d => { const el = document.getElementById('tl-' + d.v); if (el) el.scrollIntoView({ block: 'start' }); },
    tclear: () => { U.tq = ''; render(); const q = $('#tq'); if (q) q.focus(); },
    tdur: d => { TM.dur = +d.v * 60; tmSave(); render(); },
    alset: d => { if (d.k !== 'al' && d.k !== 'iv') return; TM[d.k] = d.v; tmSave(); render(); const b = $(`[data-act=alset][data-k="${d.k}"][data-v="${d.v}"]`); if (b) b.focus({ preventScroll: true }); },
    altest: () => { audio(); try { if (newAL()) strike(0); } catch (e) { /* 소리 없음 */ } if (!actx) toast('이 브라우저에서는 소리를 낼 수 없어요'); },
    aloff: () => hush(),
    tstart: () => {
      audio();
      const g = curG();
      Object.assign(TM, { sid: rid('t_'), acc: 0, start: Date.now(), st: 'run', type: g.id, saved: null, date: today(), note: '', pid: '', inc: false, ci: g.pr || g.steps.length ? 0 : null, focus: g.id === 'move' ? (TM.move ? '동작: ' + pz(TM.move).ko : '') : g.focus });
      lastPh = ''; tmSave(); arm(true); render();
      say([cwk() ? MED.weekIntro(TM.cw) : '', (gst(g)[0] || [])[1]], false, false, TM.sb ? 3000 : 0);
    },
    tvr: d => { TM.vr = d.v; tmSave(); $$('[data-act=tvr]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); say(MED.SAY.rate, true); },
    tva: d => { audio(); TM.ar = d.v; tmSave(); $$('[data-act=tva]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); say(MED.SAY.rate, true); },
    // 안 들릴 때: 재생 방식을 바꿔 다시 들려줌
    tvway: () => { TM.vw = TM.vw === 'file' ? 'web' : 'file'; tmSave(); astale = true; A.tvtest(); },
    tvagain: () => { audio(); const s = gst(curG())[Math.max(0, TM.ci || 0)]; if (s) say(s[1]); },
    tvs: d => { shush(); TM.vm = d.v; tmSave(); audio(); render(); say(MED.SAY.rate, true); },
    tvtest: () => { audio(); const s = gst(curG())[0]; say(s ? s[1] : MED.SAY.test, true); },
    tpause: () => { TM.acc = elapsed(); TM.st = 'pause'; hush(); tmSave(); clearInterval(tick); shush(); render(); },
    tresume: () => { audio(); TM.start = Date.now(); TM.st = 'run'; lastPh = ''; tmSave(); arm(); render(); },
    tstop: () => { TM.acc = elapsed(); TM.st = 'done'; hush(); TM.date = TM.date || today(); tmSave(); clearInterval(tick); cancelAnimationFrame(raf); shush(); render(); },
    tsave: () => {
      hush();
      if (!isDate(TM.date)) { toast('날짜를 확인해 주세요'); return; }
      // 같은 타이머 세션은 한 번만: 이미 저장했다면 그 기록을 고쳐 씀
      const prev = (TM.saved && get('med', TM.saved)) || S.med.find(m => m.sid === TM.sid);
      const pid = TM.pid && S.yoga.some(y => y.id === TM.pid && y.date === TM.date) ? TM.pid : null;
      const r = Object.assign(prev ? { ...prev } : { id: rid('m_') }, { date: TM.date, type: TM.type, sec: Math.round(elapsed()), focus: tr(TM.focus), memo: tr(TM.note), practiceId: pid, inPractice: !!(pid && TM.inc), sid: TM.sid });
      put('med', r); TM.saved = r.id; tmSave(); render(); toast(prev ? `${mw(r)} 기록을 고쳤어요` : `${fdate(TM.date)}에 ${mw(r)} 기록을 저장했어요`);
    },
    treset: () => { hush(); shush(); if (!TM.saved && TM.st === 'done' && elapsed() > 5) { ask('기록하지 않기', `이번 ${curG().pr ? '수련' : '명상'}을 저장하지 않고 닫을까요?`, '닫기', () => { tmIdle(); render(); }); return; } tmIdle(); render(); },
    copyurl: async () => { try { await navigator.clipboard.writeText(APPURL); toast('주소를 복사했어요'); } catch (e) { toast('복사가 막혀 있어요. 주소를 직접 선택해 복사해 주세요'); } },
    sendmail: async () => {
      const m = tr($('#ac-mail').value); GT.mail = m;
      if (!/^\S+@\S+\.\S+$/.test(m)) { GT.msg = '메일 주소를 확인해 주세요.'; drawGate(); return; }
      GT.msg = '메일을 보내는 중이에요…'; drawGate();
      const err = await CLOUD.send(m); GT.sent = GT.sent || !err; GT.msg = err || `${m}(으)로 로그인 메일을 보냈어요. 안 보이면 스팸함도 확인해 주세요.`;
      drawGate(); const c = $('#ac-code'); if (c && !err) c.focus();
    },
    maillogin: async () => {
      const raw = tr($('#ac-code').value); GT.mail = tr($('#ac-mail').value) || GT.mail;
      if (!raw) { GT.msg = '메일로 받은 링크나 숫자를 넣어 주세요.'; drawGate(); return; }
      GT.msg = '로그인하는 중이에요…'; drawGate();
      const err = await CLOUD.verify(GT.mail, raw);
      if (err) { GT.msg = err; drawGate(); } else toast('로그인했어요');
    },
    logout: async () => {
      if (SY.state === 'on' && (SY.q.size || SY.busy)) { toast('아직 올리는 중인 기록이 있어요. 잠시 뒤 다시 눌러 주세요'); flush(); return; }
      unsync(); if (!swap('')) { toast('이 기기에 저장할 공간이 없어 로그아웃하지 못했어요'); onAccount(CLOUD.user); return; }
      while (L.length) closeL(); await CLOUD.signOut(); toast('로그아웃했어요');
    },
    pwainstall: () => { if (window.PWA) window.PWA.install(); },
    appupdate: async (d, i, b) => {
      if (!window.PWA) return;
      if (b) { b.disabled = true; b.textContent = '확인하는 중…'; }
      const r = await window.PWA.update();
      if (r === 'go') { if (b) b.textContent = '새 버전으로 여는 중…'; return; }
      if (b) { b.disabled = false; b.textContent = '업데이트'; }
      toast(r === 'same' ? '이미 최신 버전이에요' : '인터넷에 연결된 뒤 다시 눌러 주세요');
    },
    pwahide: () => { if (window.PWA) window.PWA.hide(); render(); },
    /* 백업 */
    export: async () => {
      const data = JSON.stringify(backupObj(), null, 1), name = `yoga-meditation-backup-${today()}.json`;
      let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
      if (dl) { try { await dl.save({ filename: name, data }); toast('백업 파일을 저장했어요'); } catch (e) { toast(e && e.code === 'declined' ? '저장을 취소했어요' : '이 화면에서는 파일 저장이 안 돼요. ‘백업 내용 복사’를 써 주세요'); } return; }
      // 휴대폰: 공유 시트로 파일 앱·드라이브·메일 등에 저장
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare) {
        try {
          const f = new File([data], name, { type: 'application/json' });
          if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Yoga & Meditation 백업' }); toast('백업 파일을 보냈어요. 저장한 곳을 기억해 두세요'); return; }
        } catch (e) { if (e && e.name === 'AbortError') { toast('저장을 취소했어요'); return; } }
      }
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('백업 파일을 내려받았어요'); }
      catch (e) { toast('파일 저장이 안 돼요. ‘백업 내용 복사’를 써 주세요'); }
    },
    copybk: async () => { try { await navigator.clipboard.writeText(JSON.stringify(backupObj())); toast('백업 내용을 복사했어요. 메모장 등에 붙여 넣어 보관하세요'); } catch (e) { const t = $('#rtext'); if (t) { t.value = JSON.stringify(backupObj()); t.select(); } toast('복사가 막혀 있어요. 아래 칸의 내용을 직접 복사해 주세요'); } },
    rparse: (d, i) => preview(($('#rtext', layerEl(i)) || {}).value || ''),
    rmerge: () => { if (!incoming) return; const n = merge(incoming); incoming = null; $('#rprev').innerHTML = `<p class="hint">합치기를 마쳤어요. 새 기록 ${n}개를 더했어요.</p>`; render(); toast('백업을 합쳤어요'); },
    rreplace: () => {
      if (!incoming) return;
      ask('모두 바꾸기', '지금 이 앱의 기록을 모두 지우고 백업 내용으로 바꿀까요? 지금 기록은 되돌릴 수 없어요. 먼저 ‘백업 파일 저장’으로 현재 기록을 보관해 두길 권해요.', '모두 바꾸기', () => {
        const src = incoming; incoming = null; const now = Date.now();
        KINDS.forEach(k => S[k].forEach(r => { if (!src[k].some(x => x.id === r.id)) { S.tomb[r.id] = { k, u: now }; push(r.id); } }));
        KINDS.forEach(k => { S[k] = src[k].map(r => ({ ...r, updatedAt: Math.max(r.updatedAt || 0, now) })); S[k].forEach(r => { delete S.tomb[r.id]; push(r.id); }); });
        S.fav = src.fav; S.pn = src.pn; Object.keys(S.fav).forEach(k => { S.fav[k].u = now; push('f_' + k); }); Object.keys(S.pn).forEach(k => { S.pn[k].u = now; push('p_' + k); });
        saveLocal(); while (L.length) closeL(); render(); toast('백업 내용으로 바꿨어요');
      }, true);
    },
    cok: (d, i) => { const fn = L[i] && L[i].fn; closeL(); if (fn) fn(); }
  };
  function keepRedraw(i) { const el = layerEl(i), k = $('.panel', el).scrollTop; redraw(i); $('.panel', layerEl(i)).scrollTop = k; }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    const li = b.closest('.layer'), i = li ? +li.dataset.i : -1;
    const fn = A[b.dataset.act]; if (!fn) return;
    e.preventDefault(); fn({ ...b.dataset }, i, b, e);
  });
  document.addEventListener('input', e => {
    const t = e.target, li = t.closest('.layer'), i = li ? +li.dataset.i : -1;
    if (t.id === 'aq') { U.aq = t.value; $('#agrid').innerHTML = gridHTML(poseList(U.atab, U.aq, U.asort), 'browse', null, U.aq); $('#atabs').innerHTML = tabsHTML(U.atab, U.asort, U.aq, 'a'); return; }
    if (t.id === 'tq') { U.tq = t.value; $('#tlist').innerHTML = termsHTML(); return; }
    if (t.id === 'bq') { U.bq = t.value; const pos = t.selectionStart; render(); const n = $('#bq'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) { /* 무시 */ } return; }
    if (t.dataset.pn) { setPN(t.dataset.pn, t.value); return; }
    if (t.dataset.tf) { TM[t.dataset.tf] = t.type === 'checkbox' ? t.checked : t.value; tmSave(); if (t.dataset.tf === 'voice') { if (t.checked) { audio(); say(MED.SAY.on, true); } else shush(); if (TM.st === 'idle' || TM.st === 'run' || TM.st === 'pause') render(); } if (t.dataset.tf === 'vn') { pickVoice(); say('이 목소리로 안내할게요.', true); } if (t.dataset.tf === 'tone' && t.checked) { audio(); note(440, 0.06, 0.45); } return; }
    if (i < 0 || !L[i]) return;
    if (t.dataset.pq) { L[i].d.pk.q = t.value; const el = layerEl(i); $('.pgrid', el).innerHTML = pickerGrid(L[i]); $$('[data-act=ptab]', el).forEach(b => b.setAttribute('aria-pressed', !t.value && b.dataset.v === L[i].d.pk.tab)); return; }
    if (t.dataset.f) L[i].d[t.dataset.f] = t.type === 'checkbox' ? t.checked : t.value;
  });
  document.addEventListener('change', e => {
    const t = e.target, li = t.closest('.layer'), i = li ? +li.dataset.i : -1;
    if (t.id === 'rfile' && t.files && t.files[0]) { t.files[0].text().then(preview).catch(() => preview('')); return; }
    if (t.dataset.tf === 'date') { TM.date = t.value; tmSave(); if (isDate(t.value)) render(); return; }
    if (t.dataset.cday) { cdToggle(+t.dataset.cday, +t.dataset.k, t.checked); return; }
    if (t.dataset.cstartd) { cdStart(+t.dataset.cstartd, t.value); return; }
    if (i < 0 || !L[i]) return;
    const l = L[i];
    if (t.id === 'r-date') {
      $('#r-wd', li).textContent = isDate(t.value) ? wd(t.value) + '요일' : '';
      if (l.d.kind === 'med') { if (l.d.practiceId && !S.yoga.some(y => y.id === l.d.practiceId && y.date === t.value)) { l.d.practiceId = ''; l.d.inPractice = false; } $('#r-link', li).innerHTML = medLinkHTML(l.d); }
    }
    if (t.id === 'n-date') $('#n-wd', li).textContent = isDate(t.value) ? wd(t.value) + '요일' : '';
    if (t.id === 'n-pdate') keepRedraw(i);
    if (t.id === 'r-pid' && !t.value) { l.d.inPractice = false; const c = $('#r-inc', li); if (c) c.checked = false; }
    if (t.id === 'r-mmin') { /* 직접 고친 시간은 그대로 저장 */ }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && (e.target.id === 'ac-mail' || e.target.id === 'ac-code')) { e.preventDefault(); A[e.target.id === 'ac-mail' ? 'sendmail' : 'maillogin']({}); return; } if (e.key === 'Escape' && L.length) { e.preventDefault(); closeL(); } });
  window.addEventListener('pwa', () => render());
  window.addEventListener('hashchange', () => { if (!selfNav) while (L.length) closeL(); selfNav = false; route(); });

  /* 새 버전으로 바뀌어도 열려 있던 화면과 작성 중인 내용을 되살림 */
  const hot = window.claude && window.claude.hot;
  function start(data) {
    try {
      if (data && data.U) { Object.assign(U, data.U); if (!isDate(U.date)) U.date = today(); U.week = mon(U.date); }
      if (data && Array.isArray(data.L)) data.L.forEach(l => { if (l && LAYERS[l.t]) L.push({ t: l.t, d: l.d || {}, fn: null }); });
    } catch (e) { /* 처음부터 */ }
    const dl = document.createElement('datalist'); dl.id = 'focuslist';
    dl.innerHTML = ['호흡', '호흡 세기 (1–9)', '느린 호흡', '긴 날숨', '콧가의 감각', '배의 움직임', '몸 감각', '소리', '떠오르는 것들', '자애의 문장', '손바닥 감각', '발바닥 감각', '몸이 바닥에 닿는 느낌'].map(v => `<option value="${v}">`).join('');
    document.body.appendChild(dl);
    drawGate(); route(); drawLayers();
    if (TM.st === 'run') runTick();
    if (hot && hot.snapshot) hot.snapshot(() => ({ U: { ...U, hl: null }, L: L.filter(l => l.t !== 'confirm').map(l => ({ t: l.t, d: l.d })) }));
    startSync();
  }
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});

  /* 점검용: 브라우저 콘솔에서 window.__ys 로 상태 확인 */
  window.__ys = { S: () => S, U, poses: POSES, list: poseList, dayTotals, drawn: () => FIG.drawn() };
}
