# 포트폴리오

- **PDF로 보기:** [김해준_포트폴리오.pdf](김해준_포트폴리오.pdf) (A4 가로 54쪽)
- **웹 페이지:** <https://ravenkim.github.io/ravenkim/> (`main`에 push하면 `.github/workflows/pages.yml`이 자동으로 다시 배포합니다)

## 폴더 구성

| 파일 | 내용 |
|------|------|
| `data.js` | 포트폴리오 내용 전부. 문구·프로젝트는 이 파일만 고치면 됩니다 |
| `index.html` | 화면 코드(슬라이드, 배경, 인쇄) |
| `images/<폴더>/` | 화면 캡처(WebP) |
| `fonts/` | Pretendard (SIL OFL 1.1) |
| `scripts/` | 캡처 변환(`images.mjs`), PDF 출력(`export-pdf.sh`) |

## 수정하는 법

- **화면:** A4 가로(1122×793) 슬라이드를 화면 크기에 맞춰 한 장씩 보여 줍니다. 스크롤과 버튼 없이 끌기·휠·← →로 넘깁니다. 목록과 긴 글은 한 장에 들어가는 만큼만 넣고 나머지는 다음 장으로 넘깁니다. 폰에서는 화면 한 장이 슬라이드 한 장입니다.
- **메뉴:** 인트로(소개 포함) · 회사 프로젝트 · 개인 프로젝트 · 논문 · 특허 · 연락
- **회사 프로젝트:** 회사마다 "그 회사에서 한 일 요약"(`companies`)이 먼저 나오고, 이어서 "프로젝트 – 회사명" 카드가 나옵니다. 프로젝트의 `org`가 회사 이름으로 시작하면 그 회사로 묶이고, "사이드"로 시작하면 개인 프로젝트로 들어갑니다.
- **논문·특허:** `pubs`에 `kind: '논문' | '특허'`로 추가합니다. 특허는 출원 뒤 공개해도 되는 범위만 적습니다.
- **프로젝트 상세(`#/p/<id>`):** 모든 프로젝트가 같은 4단 구성입니다.
  - 01 Overview (`ov`)
  - 02 UI Gallery (`shots`. 화면이 없는 일은 `timeline`)
  - 03 Tech Stack (`tech`)
  - 04 My Role (`did` → `problems`·회고)
  - `src`가 없는 캡처 자리는 "캡처 추가 예정" 틀로 보입니다.
- **색:** `index.html` 맨 위 `:root`의 잠만보 다크 팔레트 토큰을 씁니다.

## 캡처 추가 · PDF 다시 만들기

처음 한 번, 이 폴더에서 변환 도구(sharp)를 설치합니다.

```bash
npm install
```

png나 jpg를 `images/<폴더>/`에 넣은 뒤 WebP로 변환합니다.

```bash
node scripts/images.mjs
```

PDF를 다시 만듭니다. Playwright headless Chromium을 사용합니다.

```bash
bash scripts/export-pdf.sh
```

## 넣지 않는 것

생년월일·전화번호, 내부 IP·포트, 계정·토큰, 고객사 계약 금액, 타 개발사 평가, 특허 출원 전 자료, 사고 보고서 원문.
