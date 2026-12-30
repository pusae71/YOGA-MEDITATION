/* 웹사이트용 로그인·동기화 (Supabase). app.js가 window.CLOUD를 보고 쓰는 방식에 맞춤. */
(function () {
  const cfg = window.YOGA_CONFIG || {};
  if (!cfg.supabaseUrl || !cfg.supabaseKey || !window.supabase) return; // 설정 없으면 이 브라우저에만 저장
  const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' }
  });
  const T = 'docs';
  const here = () => location.origin + location.pathname;
  const pick = u => u ? { id: u.id, email: u.email || '' } : null;
  const fail = e => {
    const m = (e && e.message) || '';
    if (/rate limit|security purposes/i.test(m)) return '메일을 너무 자주 요청했어요. 1분쯤 뒤에 다시 해 주세요.';
    if (/expired|invalid/i.test(m)) return '링크나 숫자가 맞지 않거나 시간이 지났어요. 로그인 메일을 다시 받아 주세요.';
    return m ? '로그인하지 못했어요: ' + m : '로그인하지 못했어요. 인터넷 연결을 확인해 주세요.';
  };

  function col(uid) {
    return {
      doc(id) {
        return {
          async set(body) {
            const { error } = await sb.from(T).upsert({ user_id: uid, id, body, updated_at: new Date().toISOString() });
            if (error) { const e = new Error(error.message); e.code = error.code === '42501' ? 'revoked' : (error.code || 'x'); throw e; }
          }
        };
      },
      onSnapshot(cb, errCb) {
        const map = new Map(); let alive = true, ch = null;
        const emit = (changes, fromCache) => {
          const docs = [...map.entries()].map(([id, v]) => ({ id, data: () => v }));
          cb({ docs, docChanges: () => changes, metadata: { fromCache } });
        };
        async function load() {
          const all = []; let from = 0;
          for (;;) {
            const { data, error } = await sb.from(T).select('id, body').eq('user_id', uid).range(from, from + 999);
            if (error) throw error;
            all.push(...data); if (data.length < 1000) break; from += 1000;
          }
          return all;
        }
        ch = sb.channel('docs-' + uid)
          .on('postgres_changes', { event: '*', schema: 'public', table: T, filter: 'user_id=eq.' + uid }, p => {
            if (!alive) return;
            if (p.eventType === 'DELETE') { const id = p.old && p.old.id; if (!id) return; map.delete(id); emit([{ type: 'removed', doc: { id } }], false); }
            else { const r = p.new; map.set(r.id, r.body); emit([{ type: 'modified', doc: { id: r.id } }], false); }
          })
          .subscribe(async st => {
            if (st === 'SUBSCRIBED') {
              try { const rows = await load(); if (!alive) return; map.clear(); rows.forEach(r => map.set(r.id, r.body)); emit([], false); }
              catch (e) { if (alive && errCb) errCb(e); }
            } else if ((st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') && alive && errCb && !map.size) errCb(new Error(st));
          });
        return () => { alive = false; if (ch) sb.removeChannel(ch); };
      }
    };
  }

  const CLOUD = {
    user: null,
    boot(onAccount) {
      let last;
      const fire = u => { const id = u ? u.id : ''; if (id === last) return; last = id; CLOUD.user = pick(u); onAccount(CLOUD.user); };
      sb.auth.onAuthStateChange((_ev, s) => setTimeout(() => fire(s && s.user), 0));
      sb.auth.getSession().then(({ data }) => fire(data.session && data.session.user)).catch(() => fire(null));
    },
    col,
    async send(email) {
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: here(), shouldCreateUser: true } });
      return error ? fail(error) : null;
    },
    async verify(email, raw) {
      raw = String(raw || '').trim();
      let token = '', hash = '', type = 'email';
      try {
        const u = new URL(raw);
        const q = new URLSearchParams(u.search + '&' + u.hash.replace(/^#/, ''));
        if (q.get('access_token') && q.get('refresh_token')) {
          const { error } = await sb.auth.setSession({ access_token: q.get('access_token'), refresh_token: q.get('refresh_token') });
          return error ? fail(error) : null;
        }
        hash = q.get('token_hash') || q.get('token') || '';
        if (q.get('type')) type = q.get('type');
        if (!hash && q.get('code')) {
          const { error } = await sb.auth.exchangeCodeForSession(q.get('code'));
          return error ? fail(error) : null;
        }
      } catch (e) { token = raw.replace(/\D/g, ''); }
      if (!hash && !token) return '메일로 받은 링크나 숫자를 그대로 붙여 넣어 주세요.';
      if (token) {
        const { error } = await sb.auth.verifyOtp({ email, token, type: 'email' });
        return error ? fail(error) : null;
      }
      let r = await sb.auth.verifyOtp({ token_hash: hash, type: type === 'signup' ? 'signup' : 'email' });
      if (r.error && type !== 'email') r = await sb.auth.verifyOtp({ token_hash: hash, type });
      if (r.error) r = await sb.auth.verifyOtp({ token_hash: hash, type: 'magiclink' });
      return r.error ? fail(r.error) : null;
    },
    async signOut() { await sb.auth.signOut(); }
  };
  window.CLOUD = CLOUD;
})();
