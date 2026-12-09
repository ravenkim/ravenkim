#!/usr/bin/env bash
# 포트폴리오 index.html → A4 가로 PDF (Playwright가 설치한 headless Chromium 사용)
# 사용법: bash 포트폴리오/scripts/export-pdf.sh
#  - Chromium이 없으면: npx playwright install chromium-headless-shell
#  - 이미지 JPEG 변환에 sharp가 필요합니다: 포트폴리오 폴더에서 npm install
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-$(ls -d "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | sort -V | tail -1)}"

if [ -z "${CHROME}" ] || [ ! -x "${CHROME}" ]; then
  echo "chrome-headless-shell을 찾지 못했습니다. 'npx playwright install chromium-headless-shell' 후 다시 실행하거나 CHROME 환경변수로 경로를 지정하세요." >&2
  exit 1
fi

# PDF 크기를 줄이려고 WebP 캡처의 JPEG 사본을 .print-images/에 만든다
node "$DIR/scripts/images.mjs" --print >/dev/null

# index.html 끝(</html>) 앞에 인쇄용 스크립트를 넣은 임시 파일을 만든다.
# 화면과 같은 A4 가로 슬라이드를 순서대로 만들고(__printAll), 화면 밖 이미지(loading=lazy)는 즉시 불러오고, JPEG 사본으로 바꾼다
tmp="$DIR/.print.html"
{ sed '$d' "$DIR/index.html"
  printf '<script>(window.__printAll?window.__printAll():Promise.resolve()).then(function(){document.querySelectorAll("img").forEach(function(i){i.loading="eager";var s=i.getAttribute("src");if(/^images\\/.+\\.webp$/.test(s))i.src=s.replace(/^images\\//,".print-images/").replace(/\\.webp$/,".jpg")})})</script>\n'
  printf '</html>\n'; } > "$tmp"

pdf="$DIR/김해준_포트폴리오.pdf"
"$CHROME" --headless --disable-gpu --no-sandbox \
  --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf="$pdf" "file://$tmp" 2>/dev/null
rm -f "$tmp"
echo "생성: $pdf"
