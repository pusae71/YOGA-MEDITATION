#!/usr/bin/env bash
# 배포할 파일을 _site/ 에 모으고 배포 버전을 찍어요.
# GitHub Pages(.github/workflows/pages.yml)와 Netlify(netlify.toml)가 같은 스크립트를 써서 두 곳이 똑같이 배포돼요.
# 버전은 커밋 해시 앞 8자리예요: GitHub은 GITHUB_SHA, Netlify는 COMMIT_REF에 들어 있어요.
# 앱은 index.html에 찍힌 버전과 서버의 version.json을 비교해, 다르면 ‘업데이트’ 버튼을 보여 줘요(pwa.js).
set -euo pipefail
cd "$(dirname "$0")"

SHA="${GITHUB_SHA:-${COMMIT_REF:-}}"
[ -n "$SHA" ] || SHA="$(git rev-parse HEAD 2>/dev/null || date +%s)"
V="${SHA:0:8}"

rm -rf _site
mkdir _site
cp -r index.html style.css *.js manifest.webmanifest icons asanas voice _site/
touch _site/.nojekyll

# 스크립트와 스타일 주소에도 버전을 붙여, 브라우저·CDN에 남은 예전 파일을 쓰지 않게 해요.
sed -i -e "s|<meta name=\"app-version\" content=\"dev\">|<meta name=\"app-version\" content=\"$V\">|" \
       -e "s|<script src=\"\([a-z.]*\.js\)\"></script>|<script src=\"\1?v=$V\"></script>|" \
       -e "s|<link rel=\"stylesheet\" href=\"style.css\">|<link rel=\"stylesheet\" href=\"style.css?v=$V\">|" _site/index.html
printf '{"v":"%s"}\n' "$V" > _site/version.json

grep -q "content=\"$V\"" _site/index.html
grep -q "app.js?v=$V" _site/index.html
echo "Built _site (version $V)"
