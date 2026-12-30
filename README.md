# YOGA-MEDITATION

요가 수련 일지 · 명상 타이머 · 독서 노트 웹앱. PC와 휴대폰에서 같은 메일로 로그인하면 기록이 실시간으로 동기화돼요.

## 구성
- `index.html`, `style.css`, `app.js`, `data.js`, `figures.js`, `meditation.js`, `qrcode.js`, `asanas/` — 앱 본체
- `config.js` — Supabase 주소와 공개(publishable) 키. 기록은 RLS로 본인 것만 읽고 쓸 수 있음
- `cloud.js` — 메일 로그인(OTP/로그인 링크)과 `docs` 테이블 실시간 동기화
- `pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/` — 홈 화면 추가, 오프라인 캐시
- `supabase.min.js` — supabase-js v2 UMD 번들
- `.github/workflows/pages.yml` — `main`에 푸시하면 GitHub Pages로 배포

## 데이터베이스
`public.docs (user_id uuid, id text, body jsonb, updated_at)`, 기본 키 `(user_id, id)`, RLS `auth.uid() = user_id`, Realtime 켜짐.

## 처음 한 번 설정
1. 저장소 Settings → Pages → Source를 **GitHub Actions**로.
2. Supabase 대시보드 → Authentication → URL Configuration
   - Site URL: 배포 주소 (예: `https://pusae71.github.io/yoga-meditation/`)
   - Redirect URLs: 같은 주소 추가
