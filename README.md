# YOGA-MEDITATION

요가 수련 일지 · 명상 타이머 · 독서 노트 웹앱. PC와 휴대폰에서 같은 메일로 로그인하면 기록이 실시간으로 동기화돼요.

## 구성
- `index.html`, `style.css`, `app.js`, `data.js`, `figures.js`, `meditation.js`, `pranayama.js`, `terms.js`, `qrcode.js`, `asanas/v2/`(자세 그림, `card/`는 이름이 들어간 큰 그림) — 앱 본체
- `pranayama.js` — 『요가 디피카』 203–216번 호흡법의 순서와 음성 안내(숨마다 나오는 구령, 시간표)
- `terms.js` — 『요가 디피카』 용어 풀이 표제어와 짧은 뜻. 한글, 로마자(점·줄 없이도), 뜻으로 찾음
- `voice/`, `voicelist.js` — 명상 단계, 48주 과정, 프라나야마를 읽어 주는 음성 파일과 그 목록(아래 ‘안내 음성’)
- `config.js` — Supabase 주소와 공개(publishable) 키. 기록은 RLS로 본인 것만 읽고 쓸 수 있음
- `cloud.js` — 메일 로그인(OTP/로그인 링크)과 `docs` 테이블 실시간 동기화
- `pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/` — 홈 화면 추가, 오프라인 캐시
- `supabase.min.js` — supabase-js v2 UMD 번들
- `build.sh` — 배포할 파일을 `_site/`에 모으고 배포 버전을 찍음(새 버전이 있으면 앱에 ‘업데이트’ 버튼이 뜸)
- `.github/workflows/pages.yml` — `main`에 푸시하면 `build.sh`로 GitHub Pages에 배포
- `netlify.toml` — Netlify에 연결해 두면 `main`에 푸시할 때 같은 `build.sh`로 Netlify에도 배포

## 안내 음성
아이폰의 읽어 주기(speechSynthesis)는 무음 모드에서 소리가 꺼져서, 문장마다 음성 파일을 미리 만들어 넣었어요.
[Supertonic 3](https://huggingface.co/Supertone/supertonic-3)(모델 OpenRAIL-M, 목소리 F5)로 만든 AI 음성이고, 사용 조건에 따라 앱에 AI가 만든 목소리라고 적어 두었어요.
재생은 Web Audio로 하고, 막히면 `<audio>`, 그것도 안 되면 폰의 읽어 주기로 넘어가요. ‘안 들려요’ 버튼은 앞의 두 방식을 바꿔요.
`meditation.js`나 `pranayama.js`의 읽는 문장을 고치면 그 문장의 음성도 다시 만들어야 해요. 만들지 않은 문장은 폰의 읽어 주기로 넘어가요.
- `tools/voice/texts.js` — 읽을 문장 목록. 숫자와 기호를 한글로 풀어 써요
- `tools/voice/make.py` — 없는 문장만 새로 만들고 안 쓰는 파일을 지운 뒤 `voicelist.js`를 고쳐 써요

## 데이터베이스
`public.docs (user_id uuid, id text, body jsonb, updated_at)`, 기본 키 `(user_id, id)`, RLS `auth.uid() = user_id`, Realtime 켜짐.

## 처음 한 번 설정
1. 저장소 Settings → Pages → Source를 **GitHub Actions**로.
2. Supabase 대시보드 → Authentication → URL Configuration
   - Site URL: 배포 주소 (예: `https://pusae71.github.io/YOGA-MEDITATION/`)
   - Redirect URLs: 같은 주소 추가. Netlify에도 배포하면 Netlify 주소(예: `https://이름.netlify.app/`)도 추가
3. (선택) Netlify: Add new site → Import an existing project → GitHub → 이 저장소 → Branch `main`.
   빌드 설정은 `netlify.toml`에서 읽으니 그대로 Deploy. 토큰은 필요 없음.

로그인 메일의 6자리 코드는 어느 주소에서나 되고, 메일 속 로그인 링크는 Redirect URLs에 넣은 주소에서만 돼요.
휴대폰 홈 화면의 앱과 이 브라우저에만 남은 기록은 주소(GitHub Pages / Netlify)마다 따로예요. 같은 메일로 로그인하면 기록은 어느 주소에서나 같아요.
