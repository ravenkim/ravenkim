// 포트폴리오 내용. 화면(index.html)은 이 데이터를 그리기만 한다.
// 캡처를 추가하려면: 포트폴리오/images/<폴더>/ 에 png를 넣고 `node scripts/images.mjs` 실행 → shots의 src를 .webp 경로로 채운다.
// 출처: 로컬 프로젝트 문서(gygo/docs, ver2/micro-platform/doc, ai/ai-platform/docs), tistory 554·612. 내부 IP·금액·고객 내부 정보는 넣지 않는다.
window.PORTFOLIO = {
  scale: [
    { label: '3D Tiles 건물 색상 조건 수', text: '약 5,000 → 10–15개 · 고양시 DT', before: 5000, after: 15 },
    { label: '개발 서버 기동 시간', text: '1분 → 1초 · KISTEP', before: 60, after: 1 },
    { label: '마이크로앱 최대 JS 청크', text: '2.34 → 0.23 MB · ONIX 2.0', before: 2.34, after: 0.23 },
    { label: '배포 시간', text: '5분 → 30초 · KISTEP', before: 300, after: 30 },
    { label: '3D 지도 JS Heap', text: '2.45 → 0.35 MB · 고양시 DT', before: 2.45, after: 0.35 },
    { label: '호스트 전송량 (gzip)', text: '6,826 → 1,665 kB · ONIX 2.0', before: 6826, after: 1665 },
    { label: '나의 장소 초기 JS', text: '2.23 → 0.61 MB · 고양시 DT', before: 2.23, after: 0.61 },
    { label: '전국 LOD1 건물 표시 시간', text: '63 → 30 s · 고양시 DT', before: 63, after: 30 },
    { label: '클릭 → 목록 표시', text: '1,071 → 491 ms · 고양시 DT', before: 1071, after: 491 },
    { label: '영상 타일 평균 대기', text: '969 → 552 ms · 고양시 DT', before: 969, after: 552 }
  ],

  cases: [
    {
      id: 'goyang', key: 'Heap −86%',
      org: '(주) 온품 · 고양특례시',
      title: '고양시 디지털트윈 3D 공간정보 플랫폼',
      one: '도시 전체의 3D 건물·영상지도·공간분석을 브라우저에서 다루는 Cesium 기반 지도 호스트와 마이크로앱. 컨소시엄 안에서 공통기능 플랫폼을 맡았습니다.',
      facts: [['기간', '2026.02 – 2026.12'], ['역할', '지도 호스트·공통기능 프론트엔드 리드'], ['비중', '지도 호스트 고유 커밋 약 930건 · 나의 장소 앱 단독'], ['협업', 'LX 총괄, 타 개발사 4곳 마이크로앱']],
      stack: ['React 18', 'UmiJS 4', 'qiankun', 'Cesium', 'antd 4', 'Redux Toolkit', 'turf', 'Spring Boot'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','고양특례시 디지털트윈 사업. LX가 총괄하고 여러 개발사가 마이크로앱을 나눠 만드는 컨소시엄 구조입니다.'],
        ['사용자','고양시 업무 담당자가 3D 지도에서 건물·영상지도를 보고 가시권·경사도·종횡단 같은 공간분석을 실행합니다.'],
        ['내 범위','지도 호스트와 공통기능(공간분석·시각화), 나의 장소 마이크로앱, 타 개발사용 개발 가이드와 Q&A']
      ],
      tech: [
        ['프론트엔드',['React 18','UmiJS 4','Redux Toolkit','antd 4'],'지도 호스트와 나의 장소 앱 화면, KRDS 기준 antd 전역 테마'],
        ['마이크로 프론트엔드',['qiankun'],'타 개발사 4곳의 마이크로앱을 지도 호스트에 탑재'],
        ['3D 지도 · 공간분석',['Cesium','3D Tiles','turf'],'3D 건물·영상지도 렌더링, 가시권·경사도·종횡단·토공량 분석'],
        ['백엔드 · 서버',['Spring Boot','nginx','GeoServer'],'토지이음·K-GeoP·새올 연계 API, gzip 전송, 영상 타일 캐시'],
        ['측정',['Chrome DevTools','HAR'],'JS Heap·long task·타일 요청을 재서 개선 전후를 비교']
      ],
      shots: [
        { src: 'images/goyang/home.webp', cap: '메인 3D 지도 · 좌측 메뉴와 우측 위젯' },
        { src: 'images/goyang/viewshed.webp', cap: '가시권 분석' },
        { src: 'images/goyang/slope.webp', cap: '경사도 분석' },
        { src: 'images/goyang/profile.webp', cap: '종·횡단 분석' },
        { src: 'images/goyang/skyline.webp', cap: '스카이라인 분석' },
        { cap: '나의 장소 마이크로앱 · 목록과 상세, PDF 내보내기' }
      ],
      did: [
        'Cesium 3D 지도 호스트 성능 개선을 측정 → 분석 → 개선 → 검증 사이클로 진행하고 결과를 문서로 남김',
        '**나의 장소**(통합대시보드·영상분할 포함) 마이크로앱 단독 개발',
        '공간분석 기능(경사도·경사방향·토공량·종횡단·가시권·조망·평균층수), 건물 속성 기반 시각화, SHP 3D 시각화',
        'KRDS 기준 antd 전역 테마와 마이크로앱 공통 셀렉터 작성, 웹표준 잔여 오류 소명 보고서',
        '타 개발사용 마이크로앱 개발 가이드 21종 중 13종 작성(다운로드 145회), 개발 Q&A 180건 중 177건 답변',
        '토지이음·K-GeoP·새올 연계 API(Spring Boot)와 시큐어코딩 6차·약 1,050건 조치'
      ],
      problems: [
        { p: '3D 지도가 점점 무거워짐', c: '건물마다 ID 조건을 하나씩 만드는 스타일(약 5,000개)과, 매 프레임(postRender)마다 도는 POI 가시성 계산', f: '높이·층수·노후도 **구간 분류**로 스타일 재작성. POI 계산은 `camera.moveEnd` + 위치 40 m / 고도 20 m 임계값으로 이동이 끝났을 때만. 언마운트 시 Cesium 리소스 정리', big: '−86%', r: 'JS Heap 2.45 → 0.35 MB, 노드 52,179 → 20,674, 색상 조건 약 5,000 → 10–15개, 이동 중 POI 재계산 15회/초 → 0' },
        { p: '영상지도 가운데가 늦게 채워짐', c: '서버당 동시 요청 18개, 캐시를 무력화하는 `_ts` 파라미터 221건, 불필요한 JWT 래퍼로 XHR/blob 로딩', f: '동시 요청 10개로 제한, `_ts` 제거, `rectangle`/`maximumLevel` 지정, 레이어 토글을 삭제·재생성 대신 `show`로. GeoServer 타일 캐시 활성화', big: '969 → 552 ms', r: '영상 타일 평균 대기 −43%, VWorld 623 → 262 ms, 1초 넘는 요청 144 → 59건, 16.6 ms 초과 프레임 80 → 46, 드론 정사영상 WMS 최대 응답 14.5 → 0.4 s' },
        { p: 'LOD1 건물이 화면 밖부터 로딩됨', c: '타일 경계 상자가 한 변 3.5–5.5 km라 Cesium의 `_foveatedFactor`가 모든 타일에서 0 → 화면 중앙 우선순위가 사실상 꺼짐. HAR 분석 결과 b3dm 요청의 70%가 취소', f: '`Cesium3DTile.prototype._foveatedFactor`를 화면 중심 지면 거리로 재정의, SSE 조정. 전국 LOD1은 클리핑 평면 + 스타일 판정으로 고양시 안만 표시하고, 지형 높이로 건물을 올리는 버텍스 셰이더 추가', big: '63 s → 30 s', r: '고도 20 km 전국 LOD1 표시 595타일·158 MB → 398타일·101 MB. b3dm 로딩 p90 10.7 s → 7.3 s, 최대 30.6 s → 15.7 s. headless Playwright로 검증' },
        { p: '나의 장소 첫 화면이 늦게 뜸', c: '초기 JS 2.23 MB가 압축 없이 전송, PDF/Word 내보내기와 html2canvas가 첫 청크에 포함, 마운트 직후 LOD1 로딩, antd 중복 인스턴스', f: 'shell-first 렌더링과 상세 화면 lazy, 내보내기는 동적 `import()`, LOD1은 사용자 동작 후 로딩, 마커 동기화는 `requestIdleCallback`, nginx gzip, 호스트 idle prefetch', big: '1,071 → 491 ms', r: '클릭 → 목록 표시 −54%, 초기 JS 2.23 → 0.61 MB(−73%), 첫 진입 Cesium long task 435 ms 제거' }
      ],
      retro: '타 개발사 앱에서 barrel import 한 줄 때문에 vendor 청크가 18.5 MB가 된 사례를 찾아서 고쳤고(entry 0.7 MB), 같은 실수가 반복되지 않도록 마이크로앱 개발 가이드에 점검 항목으로 넣었습니다.'
    },

    {
      id: 'onix', key: '전송량 −76%',
      org: '(주) 온품 · 사내 제품',
      title: 'ONIX 2.0 마이크로 프론트엔드 플랫폼',
      one: '여러 지자체 디지털트윈 사업을 하나의 플랫폼 위에서 만들도록, 공유 패키지·호스트·리모트 구조를 새로 설계했습니다.',
      facts: [['기간', '2026.02 – 현재'], ['역할', '아키텍처 설계·주 개발'], ['비중', '54개 레포 커밋 약 75%'], ['규모', '공유 패키지 25개 · 앱 50개 · Storybook 430 stories']],
      stack: ['React 19', 'TypeScript', 'Vite', 'Module Federation', 'Turborepo', 'Tailwind 4', 'shadcn/ui', 'Storybook', 'Cesium'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','지자체 디지털트윈 사업마다 qiankun + UMD 구조로 화면을 만들어 호스트가 무겁고 리모트끼리 버전이 자주 충돌했습니다.'],
        ['사용자','플랫폼 위에서 앱을 만드는 사내 개발자, 그리고 과천 기후변화 DT·도시 냉각 DT 같은 사업의 사용자'],
        ['내 범위','아키텍처 설계, 공유 패키지 25개, 호스트·리모트 템플릿, 분석 리모트 13종, 기후변화 DT 이관']
      ],
      tech: [
        ['프론트엔드',['React 19','TypeScript','Vite'],'호스트 8 · 리모트 34 · 웹 8개 앱'],
        ['마이크로 프론트엔드',['Module Federation'],'React 싱글톤 공유, 리모트를 호스트와 따로 배포'],
        ['모노레포 · 패키지',['Turborepo','Changesets','Nexus'],'공유 패키지 25개 빌드와 사내 패키지 배포'],
        ['UI · 문서',['Tailwind 4','shadcn/ui','Storybook'],'브랜드 스킨 `fe-ui-*`, `@scope`로 리모트 CSS 격리, 430 stories'],
        ['3D 지도',['Cesium 1.147'],'공유 분석 리모트 13종(측정·가시권·음영·경사·토공량 등)']
      ],
      shots: [
        { src: 'images/onix/project-general.webp', cap: '공통 기능 리모트 · 토공량(절·성토) 계산' },
        { src: 'images/onix/climate-gwacheon.webp', cap: '기후변화 DT · 과천 기후취약성 우선순위' },
        { src: 'images/onix/climate-flood.webp', cap: '기후변화 DT · 침수 시뮬레이션' },
        { src: 'images/onix/astar-lentor.webp', cap: '도시 냉각 DT (국제공동연구) · 지표온도' }
      ],
      did: [
        'qiankun + UMD 전역 구조를 **Module Federation + React 싱글톤** 구조로 전환',
        '공유 패키지 25개(`fe-core`, `fe-cesium`, `fe-ui-*` 브랜드 스킨, `vite-config` 등)와 호스트·리모트·웹 템플릿',
        '호스트 8 · 리모트 34 · 웹 8개 앱을 Turborepo 모노레포로 운영, Changesets로 사내 Nexus에 패키지 배포',
        '구 LX 3D 지도의 분석 기능을 공유 리모트 13종으로 재구축: 측정 7종, 가시권·시곡면·스카이라인, 조망, 음영(셀별 일조시간), 경사, 종횡단, 토공량',
        '기후변화 DT를 새 플랫폼으로 재구축하며 레거시와 결과를 대조 검증'
      ],
      problems: [
        { p: '호스트가 무겁고 리모트끼리 버전이 충돌', c: 'qiankun + 26 MB UMD 전역 라이브러리. 호스트가 모든 의존성을 끌어안고, 리모트마다 React·Cesium 버전이 달랐음(호스트 1.145 / 리모트 1.147)', f: 'Module Federation으로 전환하고 React를 싱글톤으로 공유. MF-safe `manualChunks` 규칙, Cesium `MapViewer` lazy 로딩. Cesium 1.147로 단일화하고 39개 앱에서 빌드 시 검사', big: '6,826 → 1,665 kB', r: '호스트 전송량 −76%, 초기 빌드 185 → 17 s, 최대 청크 2.34 → 0.23 MB, 모듈 그래프 26,000 → 5,600' },
        { p: '리모트 CSS가 호스트·다른 리모트를 깨뜨림', c: '모든 앱이 같은 전역 Tailwind 유틸리티를 공유해, 리모트 하나만 바꿔도 호스트를 다시 빌드해야 했음', f: '리모트마다 자기 Tailwind CSS를 `@scope([data-onix-remote=…])`로 감싸 배포하고, 스코프를 벗어난 스타일을 잡는 린트 추가', big: '호스트 재배포 0', r: '리모트를 호스트와 독립적으로 배포' },
        { p: '레거시 서비스를 옮기면 결과가 같은지 알 수 없음', c: '기후변화 DT 레거시 코드에 검증 수단이 없고 lint 에러 6,207개', f: 'API별로 레거시와 새 구현의 결과를 대조하는 테스트 작성. 대전 폭염 격자는 무작위 300지점 비교. SQL 인젝션·경로 탐색 취약점 수정', big: '차이 0건', r: '도로 열저감·살수 경로·침수 재실행 결과 레거시와 일치, 죽은 코드 800줄 제거, lint 6,207 → 0' },
        { p: '건물 포함 가시권 분석 시 화면 멈춤', c: '장면 렌더링을 거쳐 6만 개 샘플을 한 번에 읽음', f: '분석 격자를 한 변 128셀로 제한하고, VWorld 장애를 감지하면 Esri 위성영상으로 자동 전환', big: '멈춤 해소', r: '격자 상한으로 샘플 수를 제한해 화면 멈춤 없이 분석' }
      ],
      retro: '이 플랫폼 위에서 다른 개발자들이 앱을 만들기 때문에, 성능 개선과 함께 리모트 템플릿과 개발 규칙 문서도 같이 만들었습니다.'
    },

    {
      id: 'unix', key: '24개 서비스 / 1일',
      org: '(주) 온품 · 사내 개발자 플랫폼',
      title: 'unix 개발자 지원·배포 포털',
      one: '서비스 생성부터 테스트·개발·운영 배포, 보안 스캔, 모니터링까지 한곳에서 하는 사내 개발 플랫폼. 웹 3종과 인증·포털 API 대부분을 만들었습니다.',
      facts: [['기간', '2026.06 – 현재 (본개발 10월~)'], ['역할', '웹 3종 단독, 인증·포털 API 대부분, CI/CD 일부'], ['비중', 'unix 레포 커밋 약 79%'], ['협업', '인프라·배포 코어: 동료 개발자']],
      stack: ['React 19', 'Vite', 'TypeScript', 'Tailwind 4', 'shadcn/ui', 'TanStack Query/Table', 'Spring Boot 3.5', 'Jenkins', 'Helm', 'Trivy'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','레포와 Jenkins 잡을 손으로 만들고 시크릿이 실행 명령·로그에 노출되던 배포 방식, JSP 209페이지짜리 운영 포털'],
        ['사용자','커밋을 골라 배포·로그 확인·롤백하는 사내 개발자, 사용자·권한·운영 배포를 승인하는 운영자'],
        ['내 범위','로그인·운영 포털·개발자 지원 웹 3종 단독, 인증·포털 API 대부분, CI/CD 일부 (인프라·배포 코어는 동료)']
      ],
      tech: [
        ['프론트엔드',['React 19','Vite','TypeScript','TanStack Query/Table'],'로그인·운영 포털·개발자 지원 웹 3종'],
        ['UI',['Tailwind 4','shadcn/ui'],'세 웹이 같은 컴포넌트와 화면 규칙을 사용'],
        ['백엔드 · 인증',['Spring Boot 3.5','RS256 JWT','SSO'],'인증·포털 API, refresh 토큰 회전, 업무 앱 공통 로그인'],
        ['CI/CD · 보안',['Jenkins','Helm','Trivy'],'테스트 → 개발 → 운영 배포, 이미지 스캔 차단 게이트, 태그 교체 롤백'],
        ['모니터링',['OpenTelemetry'],'tail sampling 기반 서비스 모니터링']
      ],
      shots: [
        { src: 'images/unix/devspt-goyang.webp', cap: '개발자 지원 · 고양시 서비스별 테스트/개발/운영 배포 상태' },
        { src: 'images/unix/devspt-projects.webp', cap: '개발자 지원 · 내 프로젝트' },
        { src: 'images/unix/portal-home.webp', cap: '운영 포털 · 대문' },
        { src: 'images/unix/portal-templates.webp', cap: '운영 포털 · 서비스 템플릿 관리' },
        { src: 'images/unix/login.webp', cap: '공통 로그인 (SSO)' },
        { cap: '배포 상세 · 단계 진행·로그·롤백' }
      ],
      did: [
        '**로그인**(가입 승인·GitLab 연동·SSO), **운영 포털**(사용자·권한·프로젝트·서비스·템플릿·운영 배포 승인), **개발자 지원**(커밋 선택 → 테스트 → 개발 → 운영 배포, 로그·롤백·스캔·모니터링) 웹 3종',
        '서비스 생성 시 템플릿 버전으로 GitLab 레포를 자동 생성하는 API(모든 단계 재실행 안전)',
        '인증: RS256 JWT + HttpOnly 쿠키, refresh 토큰 회전과 재사용 탐지, 인가 코드 기반 SSO(고양·대전 등 업무 앱에 적용)',
        'Trivy 스캔 Job과 배포 차단 게이트, 최근 5개 이미지 보관과 태그 교체 롤백, OTel tail sampling 모니터링'
      ],
      problems: [
        { p: '배포가 앱마다 수작업', c: '레포·Jenkins 잡을 손으로 만들고 설정을 Jenkins에 직접 입력. 시크릿이 실행 명령과 로그에 노출, 테스트 환경·보안 스캔·모니터링 없음', f: '포털에서 서비스 생성 → 템플릿으로 레포 자동 생성 → 개발자 지원에서 커밋 선택 → 테스트(24시간 후 자동 삭제) → 개발 → 승인 후 운영. 시크릿은 k8s Secret으로만', big: '24개 / 1일', r: '고양시 서비스 24개를 하루에 이관 배포, 개발 환경에서 11개 프로젝트·약 90개 서비스 운영' },
        { p: '30분마다 세션이 끊김', c: '로그인 앱만 401에서 토큰을 갱신. 회전형 refresh 토큰은 여러 요청이 동시에 갱신하면 깨짐', f: '공통 세션 클라이언트 `@onix/fe-unix-api`: 401 시 **single-flight**로 한 번만 갱신 후 재시도, 갱신 후 403/500은 만료로 오인하지 않도록 수정. 설정은 런타임 `config.json`', big: '3개 앱 공통', r: '패키지 테스트 19개, 사내 Nexus 배포, 웹 3종이 같은 세션 로직 사용' },
        { p: '공유 미리보기를 앱마다 손으로 넣음', c: '앱마다 og 태그·파비콘을 각자 관리', f: 'nginx 시작 시 `index.html`에 og/twitter/favicon 태그를 주입하는 `ShareTagInjector`', big: '38개 프론트', r: '37개 프론트엔드를 마지막 정상 커밋으로 일괄 재배포(4개씩, 전부 성공)' },
        { p: '스캔 결과 화면이 1만 px', c: '이미지 스캔 결과 227건을 한 번에 렌더링', f: '심각도별 집계 + 20건 페이지네이션', big: '13,569 → 2,260 px', r: '결과 페이지 높이 약 1/6' }
      ],
      retro: '예전 운영 포털은 JSP 209페이지(약 11.7만 줄)에 토큰을 URL로 넘겼습니다. 같은 일을 SPA 3개와 API 4개로 바꾸면서, 보안 전공자로서 인증 흐름을 처음부터 다시 설계했습니다.'
    },

    {
      id: 'coral', key: '서비스 17개 · 모델 15종+',
      org: '(주) 온품 · 사내 AI 플랫폼',
      title: 'A100 AI 플랫폼 (CORAL)',
      one: '사내 GPU 서버(A100 80GB × 2)를 여러 팀이 함께 쓰고, 모델 배포부터 운영까지 한곳에서 관리하는 사내 AI 플랫폼. 설계부터 백엔드·인프라·운영 콘솔까지 혼자 만들고 운영합니다.',
      facts: [['기간', '2026.01 – 현재 (1세대 01–05월, CORAL 07월~)'], ['역할', '설계·백엔드·인프라·콘솔 단독'], ['커밋', '395건 (사실상 단독)'], ['규모', '서비스 17개 · API 약 154개 · 서빙 모델 15종+']],
      stack: ['React 19', 'Vite', 'TypeScript', 'Tailwind 4', 'recharts', 'FastAPI', 'PostgreSQL', 'Kubernetes(k3s)', 'Helm', 'vLLM', 'Prometheus'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','1세대는 FastAPI 단일 서버에 LLM·비전·RAG를 모두 넣어 한 번에 한 모델만 GPU에 올릴 수 있었습니다.'],
        ['사용자','모델을 API·채팅으로 쓰는 사내 여러 팀, 모델 켜기·끄기와 팀·사용자를 관리하는 운영자'],
        ['내 범위','설계, 백엔드, 인프라, 운영 콘솔까지 단독 개발·운영']
      ],
      tech: [
        ['운영 콘솔',['React 19','Vite','TypeScript','Tailwind 4','recharts'],'모델 켜기·끄기, GPU 사용 현황, SSE 채팅, 팀·사용자 관리'],
        ['백엔드',['FastAPI','PostgreSQL','pgvector'],'게이트웨이·LLM 라우터·RAG 등 서비스 17개, API 약 154개'],
        ['인프라',['Kubernetes(k3s)','Helm'],'팀별 네임스페이스·쿼터, 서비스 배포'],
        ['모델 서빙',['vLLM','ComfyUI'],'Qwen2.5·EXAONE·gpt-oss 등 15종+'],
        ['모니터링',['Prometheus','Grafana'],'GPU·서비스 지표와 알림']
      ],
      shots: [
        { cap: '운영 콘솔 · GPU 사용 현황' },
        { cap: '모델 목록 · Hugging Face 검색으로 모델 추가' },
        { cap: '채팅 · SSE 스트리밍 (이미지 포함)' },
        { cap: '팀 · 사용자 관리' }
      ],
      did: [
        '여러 팀이 사내 GPU를 함께 쓰도록 GPU 자원 할당, 모델 배포·해제, 운영 관리 기능을 설계·개발',
        'React 운영 콘솔: 모델 켜기·끄기, GPU 사용 현황, Hugging Face 검색으로 모델 추가, SSE 채팅, 팀·정책·사용자 관리, 사용자·운영자 가이드',
        '서비스 17개: 레지스트리 기반 게이트웨이(서비스 추가 시 코드 수정 없음), OpenAI·Anthropic 호환 LLM 라우터, RAG(BGE-M3 + pgvector), PPT 생성, 비전·3D(객체 탐지, SAM 3D, 3D Tiles 변환)',
        '서빙 모델 15종+: Qwen2.5, EXAONE, gpt-oss, VARCO-Vision, YOLO, TRELLIS.2, ComfyUI 워크플로 등',
        '인증 재설계(무인증 토큰 폐지 → 관리자 승인 가입·권한), 팀별 k8s 네임스페이스·쿼터, 배포 스크립트·Grafana 알림 등 운영 자동화'
      ],
      problems: [
        { p: '모델 하나가 GPU를 독점', c: '1세대는 FastAPI 단일 서버에 LLM·비전·RAG를 모두 넣어, 한 번에 한 모델만 GPU에 올릴 수 있었음', f: '역할별 독립 서비스 17개로 재설계하고, 게이트웨이가 레지스트리 파일을 읽어 라우팅하도록 해 새 서비스 연결 시 코드 수정을 없앰', big: '서비스 17개', r: '여러 팀이 여러 모델을 동시에 사용, API 약 154개를 하나의 Swagger로 제공' },
        { p: '루트 디스크가 차서 앱 이미지가 삭제됨', c: '12 GB ComfyUI 이미지가 Docker와 k3s에 이중 저장되고 재배포마다 추론 이미지를 다시 가져와 루트가 77–90%까지 참 → kubelet 이미지 GC가 플랫폼 앱 이미지 9개를 삭제', f: 'ComfyUI 런타임을 데이터 볼륨으로 옮기고 공통 PyTorch 베이스 이미지 도입. 추론 이미지는 데이터 볼륨에 보관했다가 모델을 켤 때만 가져오도록 변경', big: '71% → 46%', r: '루트 디스크 사용률 정상화, ComfyUI 이미지 12 GB → 600 MB, 재시작 약 6초' }
      ],
      retro: '백엔드와 인프라까지 혼자 맡은 첫 프로젝트입니다. 배포가 실패하면 사용자가 콘솔에서 이유를 바로 볼 수 있도록 API 응답과 화면을 함께 설계했습니다.'
    },

    {
      id: 'kistep', key: 'Lighthouse 45 → 95',
      org: '(주) 유클리드소프트 · 한국과학기술기획평가원(KISTEP)',
      title: '통합연구지원시스템 분석서비스',
      one: '연구자·과제를 클러스터로 묶어 다차원 네트워크로 분석하는 공공 시스템. 망분리 환경에서 1·2차 사업을 수행했습니다.',
      facts: [['기간', '2023.07 – 2023.12, 2024.03 – 2024.12'], ['역할', '프론트엔드 주 개발, 배포·서버 구성'], ['환경', '망분리']],
      stack: ['React', 'D3.js', 'Redux Saga', 'Django', 'ElasticSearch', 'Docker'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','연구자·과제 데이터를 클러스터로 묶어 관계를 분석하는 KISTEP 통합연구지원시스템. 망분리 환경입니다.'],
        ['사용자','연구자·과제 네트워크와 대용량 목록을 다루는 기관 분석 담당자'],
        ['내 범위','프론트엔드 주 개발(관계 그래프·차트·30만 건 테이블), WAS·웹 서버 구성과 배포 자동화']
      ],
      tech: [
        ['프론트엔드',['React','Redux Saga'],'화면 전체, API 정의만으로 액션·사가를 만드는 공통 구조'],
        ['시각화',['D3.js'],'연구자·과제 클러스터 관계 그래프, 워드클라우드·파이·버블 차트'],
        ['빌드 · 배포',['Vite','Docker','CI/CD'],'개발 서버 1분 → 1초, 배포 5분 → 30초'],
        ['백엔드 · 검색',['Django','ElasticSearch'],'분석 데이터 API와 검색']
      ],
      shots: [
        { cap: '다차원 네트워크 분석 · 연구자 클러스터 관계 그래프' },
        { cap: '30만 건 공통 테이블 · 컬럼 선택·테이블 간 드래그' },
        { cap: '시각 리포트 · 워드클라우드·버블 차트' }
      ],
      did: [
        'D3로 연구자·과제 클러스터 관계 그래프, 워드클라우드·파이·버블 차트(React 밖에서도 재사용 가능한 구조)',
        '가상 스크롤 기반 **30만 건** 공통 테이블: 페이지네이션 옵션, 컬럼 선택, 테이블 간 드래그 이동과 되돌리기, 리사이즈, 정렬, 카테고리 필터',
        '로그인·자동 로그아웃·자동 로그인, 다국어, 다크모드, 에러 메시지·API 요청 공통화, 엑셀 import/export',
        'WAS·웹 서버 구성, 서버 모니터링 서비스, 배포 자동화'
      ],
      problems: [
        { p: '초기 로딩이 느림', c: '하나의 큰 번들, 무거운 웹폰트', f: '코드 스플리팅·번들 최적화, 폰트 경량화', big: '45 → 95', r: 'Lighthouse 성능 점수' },
        { p: '개발 서버가 뜨는 데 1분', c: '기존 번들러 기반 개발 환경', f: 'Vite로 개발 환경 전환', big: '1분 → 1초', r: '개발 서버 기동 시간' },
        { p: '배포에 매번 5분', c: '수동 빌드·배포 절차', f: 'CI/CD 배포 자동화', big: '5분 → 30초', r: '배포 시간' },
        { p: 'API 하나 추가에 보일러 코드 15줄', c: 'redux + saga의 반복 액션·리듀서·사가', f: 'API 정의만으로 액션·사가를 만드는 공통 구조', big: '15줄 → 3줄', r: 'API당 작성 코드' }
      ],
      retro: '이때 만든 공통 구조가 이후 사내 보일러플레이트와 SimpleScaffold의 출발점이 됐습니다.'
    },

    {
      id: 'limelab', key: '도입 1달 → 2주',
      org: '(주) 유클리드소프트 · 사내 / KIAT',
      title: 'LLM 시각화 공통 템플릿 (LimeLab)',
      one: 'LLM 프로젝트마다 화면을 처음부터 만들던 비효율을 없애려고 만든 공통 템플릿. 여러 LLM 기능을 실시간으로 시험하고 고객 사업에 바로 가져다 쓰게 했습니다.',
      facts: [['기간', '2025.04 – 2025.10'], ['역할', '프론트엔드 설계·개발, 디자인 시스템 도입'], ['파생', 'KGS VOC, 유성구청 AI 챗봇']],
      stack: ['React', 'TypeScript', 'Storybook', 'Django', 'MariaDB'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','LLM 사업마다 채팅·스트리밍·피드백 화면을 복사해서 고쳐 쓰고 있었습니다.'],
        ['사용자','LLM 기능을 시험하는 사내 개발자·기획자, 그리고 이 템플릿으로 만든 고객 사업(KGS VOC, 유성구청 챗봇)'],
        ['내 범위','프론트엔드 설계·개발, Storybook·디자인 시스템 도입, 미디어 스트리밍 서버']
      ],
      tech: [
        ['프론트엔드',['React','TypeScript'],'채팅·상품 추천·법령·요약·미디어 분석 UI, 스트리밍 응답'],
        ['디자인 시스템',['Storybook'],'공통 컴포넌트 문서화, 고객 사업에 재사용'],
        ['백엔드',['Django','MariaDB'],'LLM 기능 API, 미디어 스트리밍 서버, DB 자동 생성 도구']
      ],
      shots: [
        { cap: '일반 채팅 · 스트리밍 응답' },
        { cap: '미디어 분석 · 이미지/유튜브 URL 입력' },
        { cap: 'Storybook 컴포넌트 문서' },
        { cap: '모바일 반응형 챗봇 UI' }
      ],
      did: [
        '일반 채팅, 쿠팡 데이터 기반 상품 추천, 법령 정보, 문장 요약, 미디어(이미지·유튜브·영상) 분석 UI',
        '스트리밍 응답 처리, 입력·응답 시나리오 애니메이션, 모바일 반응형 챗봇 템플릿',
        'Storybook과 디자인 시스템 도입, 공통 컴포넌트·인증·코드 정리',
        '미디어 스트리밍 서버, DB 자동 생성 도구'
      ],
      problems: [
        { p: 'LLM 사업마다 UI를 처음부터 개발', c: '채팅·스트리밍·피드백 같은 공통 화면이 프로젝트마다 복사·변형', f: '공통 기능을 템플릿과 컴포넌트로 분리하고 Storybook으로 문서화', big: '1달 → 2주', r: '새 LLM 프로젝트 초기 도입 기간' }
      ],
      retro: '이 템플릿으로 한국가스안전공사 VOC 플랫폼, 유성구청 예산·회계 챗봇을 빠르게 만들었습니다.'
    },

    {
      id: 'hanjan', key: '1인 출시·운영',
      org: '사이드 프로젝트 · 토스 미니앱',
      title: '한잔 기록',
      one: '위스키·와인·사케·전통주 테이스팅 노트와 가격 기록 앱. 기획·디자인·프론트엔드·백엔드 운영까지 혼자 해서 토스 앱 안에 출시했습니다.',
      facts: [['기간', '2026.07 – 2026.12'], ['출시', '2026.10.02 (토스 로그인 10.06)'], ['규모', '커밋 248 · 주류 667종 · 운영 배포 10회+'], ['수익', '인앱 결제 · 광고']],
      stack: ['React 19', 'Vite', 'Tailwind 4', 'Redux Toolkit', 'React Router 7', 'i18next', 'TanStack Virtual', 'Supabase'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','위스키·와인·사케·전통주 테이스팅 노트와 가격을 한곳에 기록하는 토스 미니앱'],
        ['사용자','토스 로그인으로 들어오는 토스 앱 사용자, 주류 667종 데이터'],
        ['내 범위','기획·디자인·프론트엔드·백엔드·운영 전부 혼자']
      ],
      tech: [
        ['프론트엔드',['React 19','Vite','Tailwind 4','React Router 7'],'토스 미니앱 화면 전체'],
        ['상태 · 목록',['Redux Toolkit','TanStack Virtual'],'데이터 소스 전환(Mock → Supabase → 토스), 긴 목록 가상화'],
        ['다국어',['i18next'],'609키, 누락을 스크립트로 검사'],
        ['백엔드',['Supabase','RLS','Edge Functions'],'토스 로그인·연결 해제·인앱 결제 지급, 마이그레이션 50개+']
      ],
      link: ['토스에서 열기', 'https://minion.toss.im/J5JYNkcx'],
      phone: true,
      shots: [
        { src: 'images/hanjan/01.webp', cap: '홈' },
        { src: 'images/hanjan/03.webp', cap: '위스키 지식' },
        { src: 'images/hanjan/04.webp', cap: '지식 상세' },
        { src: 'images/hanjan/05.webp', cap: '주류 상세' },
        { src: 'images/hanjan/06.webp', cap: '추천 칵테일' }
      ],
      did: [
        'Mock → Supabase → 토스 데이터 소스를 플래그 하나(`VITE_DATA_SOURCE`)로 전환하며 단계적으로 출시',
        'Supabase RLS·Edge Functions(토스 로그인·연결 해제·인앱 결제 지급·링크 미리보기), 마이그레이션 50개+',
        '관리자·신고·제안·배지 규칙을 DB 함수로(`is_admin()`, 신고 3회 자동 숨김, 하루 제안 5건, 좋아요 1,000 배지)',
        'i18n 609키를 스크립트로 검사해 누락 0 유지, 긴 목록은 TanStack Virtual'
      ],
      problems: [
        { p: '테스트 중 실데이터를 건드릴 위험', c: '토스 앱 안에서는 `initialURL`이 항상 `intoss://`라 테스트 환경을 구분할 수 없음', f: '샌드박스 도메인(`*.private-apps.tossmini.com`)으로 환경을 판별하고 local/dev/prod DB 3개로 분리', big: 'DB 3분리', r: 'QR·샌드박스 테스트가 실데이터와 격리' },
        { p: '출시 후 권한 버그 2건', c: '로컬에서 슈퍼유저로 테스트해 RLS 권한 문제가 가려짐', f: '일반 사용자 권한으로 재현 후 마이그레이션으로 수정, 비즈니스 규칙을 DB 레벨로 이동', big: '규칙을 DB로', r: '클라이언트 우회로 규칙을 깰 수 없음' },
        { p: '토스 콘솔 연결 해제 콜백 실패', c: 'OPTIONS preflight 요청을 처리하지 않음', f: '콜백 Edge Function에서 preflight 응답 처리', big: '콜백 정상화', r: '사용자 연결 해제 정상 동작' }
      ],
      retro: '출시 직후 하루에 6번 빌드한 날이 있었습니다. 그 뒤로는 수정을 모아 한 번에 배포하는 원칙을 세웠습니다.'
    },

    {
      id: 'breach', key: '침해 대응 단독',
      org: '(주) 온품 · 운영 서버',
      title: '리눅스 서버 침해 사고 대응',
      one: '비정상적인 서버 부하에서 침해를 알아채고, 원인 추적부터 긴급 차단, OS 재설치와 비밀값 관리 체계화까지 직접 진행했습니다.',
      facts: [['시기', '2026.05'], ['역할', '발견·분석·대응 단독'], ['기록', '기술 블로그 공개(민감정보 제거)']],
      stack: ['Linux', 'SSH', 'auth.log', 'lsattr/chattr', 'lsof', 'crontab'],
      // 개요(배경·사용자·내 범위)와 기술 스택(분류, 기술, 어디에 썼는지)
      ov: [
        ['배경','운영 서버에서 예상치 못한 비밀번호 변경, 모르는 관리자급 계정, 높은 부하를 발견했습니다.'],
        ['대상','사내 운영 서버 (학습 작업이 함께 돌던 서버)'],
        ['내 범위','발견, 원인 분석, 긴급 차단, OS 재설치와 비밀값 관리 체계화까지 단독']
      ],
      tech: [
        ['접속 분석',['auth.log','who · last · lastlog'],'접속 경로 재구성, 무차별 대입 뒤 로그인 성공 확인'],
        ['프로세스',['/proc','lsof','ss','pstree'],'학습 작업과 구분해 악성 프로세스 판별'],
        ['파일 속성 · 예약 작업',['lsattr / chattr','crontab'],'지워지지 않던 백도어 키 제거, 재시작 루프 차단'],
        ['재구축',['Rocky 10','K8s Secret','Helm'],'OS 재설치, 비밀값 관리 체계화, runbook·스크립트']
      ],
      link: ['대응 기록 읽기', 'https://ravenkim97.tistory.com/612'],
      timeline: [
        { t: '이상 징후', d: '예상치 못한 비밀번호 변경, 모르는 관리자급 계정, 긴 SSH 세션, 높은 load average', hit: true },
        { t: '계정·로그 분석', d: '의심 계정에 sudo·docker·lxd 권한. 인증 로그에서 무차별 대입 후 외부 IP 로그인 성공 확인' },
        { t: '백도어 제거', d: 'authorized_keys의 모르는 키. immutable·append-only 속성을 chattr로 풀고 삭제' },
        { t: '계정 차단', d: '계정 잠금·nologin, 프로세스 종료, sudo·docker·lxd 그룹 제거' },
        { t: '악성 프로세스', d: 'bash로 위장한 root 프로세스와 1분마다 되살리는 crontab 제거, /usr 권한 복구', hit: true },
        { t: '재구축', d: '루트 침해로 간주하고 OS 재설치(Rocky 10). 재구축 절차를 runbook·스크립트로, 비밀값은 K8s Secret·Helm으로' }
      ],
      did: [
        '`who`, `last`, `lastlog`, 인증 로그로 접속 경로를 재구성. SSH 무차별 대입, 방치된 기본 계정, 평문 자격증명을 근본 원인으로 규명',
        '`lsattr`로 삭제가 안 되던 백도어 키의 속성을 찾아 제거',
        '`/proc`, `lsof`, `ss`, `pstree`로 학습 작업과 구분해 악성 프로세스로 판단, crontab 재시작 루프 차단 후 70초 관찰로 재발 없음 확인',
        '방화벽 경고로 world-writable `/usr` 권한 복구'
      ],
      problems: [
        { p: '죽여도 다시 살아나는 프로세스', c: 'root crontab이 숨김 캐시 폴더의 바이너리를 1분마다 재실행', f: 'crontab 백업 후 항목 삭제, 바이너리 실행 권한·소유권 제거', big: '재발 0', r: '외부 연결 종료, root crontab 비움' },
        { p: '지워지지 않는 SSH 키', c: '파일에 immutable·append-only 속성', f: '`chattr`로 속성 해제 후 0바이트로 비움', big: '백도어 제거', r: '공격자 재접속 경로 차단' }
      ],
      retro: '이 일 이후 배포 플랫폼(unix)에 시크릿 노출 차단과 이미지 보안 스캔 단계를 기본으로 넣었습니다.'
    }
  ],


  // 회사별로 프로젝트를 묶을 때 쓰는 회사 정보 (프로젝트의 org가 이 이름으로 시작하면 그 회사)
  companies: [
    {
      name: '(주) 온품', when: '2025.10 – 현재', role: 'DTS(디지털 융합 본부) · 연구원',
      about: '디지털 트윈 기반 모니터링·분석·시뮬레이션 기업',
      did: [
        'Cesium 기반 **3D 지도 플랫폼** 프론트엔드를 주도 (LX 3D 지도 → 고양시 디지털트윈)',
        '사내 마이크로 프론트엔드 플랫폼 **ONIX 2.0** 설계·주 개발, 공유 패키지 25개와 분석 리모트 13종',
        '사내 개발 기반: 배포 포털(unix) 웹 3종과 인증, 사내 AI 플랫폼(CORAL)의 GPU 자원 할당·모델 배포 관리',
        '컨소시엄 타 개발사 기술 지원: 마이크로앱 개발 가이드 13종 작성, 개발 Q&A 180건 중 177건 답변',
        '운영 서버 침해 사고를 발견하고 원인 분석부터 재구축까지 대응'
      ],
      nums: [['−86%', '3D 지도 JS Heap'], ['−76%', '플랫폼 호스트 전송량'], ['24개 / 1일', '서비스 이관 배포'], ['177건', '타 개발사 Q&A 답변']]
    },
    {
      name: '(주) 유클리드소프트', when: '2023.03 – 2025.10', role: '솔루션사업본부 시각화팀 · 인턴 → 주임 → 전임',
      about: '빅데이터 분석 기반 AI 모델·응용 서비스 기업',
      did: [
        'React 기반 사내·공공 플랫폼의 **데이터 시각화** 구축 (연구지원·LLM 챗봇·MLOps·CCTV 관제·인사관리 등 9개 도메인)',
        '재사용 공통 컴포넌트와 프론트엔드 아키텍처 설계, 자체 **보일러플레이트** 도입',
        '데이터 수집 DB → 가공 → WAS 서빙 → 시각화까지 흐름 전반과 배포 자동화',
        '입사 1년 반 만에 전임(대리) 승진'
      ],
      nums: [['45 → 95', 'Lighthouse 성능 점수'], ['5분 → 30초', '배포 시간'], ['2주 → 1시간', '신규 프로젝트 초기 세팅'], ['1달 → 2주', 'LLM 프로젝트 도입']]
    }
  ],

  // 상세 없는 회사 작업 요약. 지금 화면·PDF에는 넣지 않는다(이력서용 참고)
  others: [
    { when: '2025.10 – 2026.04 · 온품 · LX', title: 'LX 디지털트윈 플랫폼 3D 지도', text: '입사 첫 프로젝트(커밋 약 343건). 렌더 전에 지자체 코드로 UI/UX 설정을 불러와 CSS 변수·레이아웃을 주입하는 동적 테마 계층, 하위호환 공통 버튼으로 KRDS 전환(243개 파일), Storybook 도입.', stack: 'React 18 · UmiJS · qiankun · antd · Cesium' },
    { when: '2026.10 · 온품 R&D', title: 'OpenCities vs Cesium 3D Tiles 뷰어 벤치마크', text: '상용 뷰어 없이 같은 수준을 낼 수 있는지 검증. LAS·IFC·드론 OBJ 오픈소스 변환, PostGIS+FastAPI 타일 백엔드, Playwright 자동 벤치마크. 대형 IFC(11.6만 요소)는 서버 속성 질의가 34 s → 0.14 s로 유리, 단순 모델은 정적 Cesium이 3–4배 빠름.', stack: 'React 19 · Resium · iTwin.js · PostGIS' },
    { when: '2025.01 – 2025.03 · 유클리드', title: '사내 MLOps 플랫폼', text: '자체 보일러플레이트 첫 적용. LakeFS 웹 UI(업로드·브랜치·편집·MinIO 연동), 로그인·권한 구조, 사용자·프로젝트별 리소스 관리.', stack: 'React · Spring · Kubeflow · LakeFS · MinIO' },
    { when: '2025.01 – 2025.03 · 유성구청', title: '예산·회계 업무가이드 AI 챗봇', text: '잦은 담당자 교체에 대비한 챗봇. QA 데이터 자동 크롤링, 모바일 채팅, 히스토리·연관 질문·질문 분류 관리.', stack: 'React · Django' },
    { when: '2024.09 – 2024.12 · 한국가스안전공사', title: 'KGS LLM VOC 플랫폼', text: 'Bllossom 모델 연동. 검색 히스토리, 인기·연관 질문, 관련 서식·법령 조회, 답변 피드백, 마크업 렌더링.', stack: 'React · Langchain · Python' },
    { when: '2024.07 – 2024.08 · 대전광역시', title: '대전 0시축제 CCTV 관제', text: '인파 밀집 예측·관제. 네이버 지도 위 CCTV 위치·밀집도, 소켓 실시간 스트리밍과 이상 알림, 지하철 노선별 마커.', stack: 'React · Node.js' },
    { when: '2023.03 – 2023.08 · 유클리드', title: '인사관리 시스템 (LIME-HRM)', text: '익명 다면평가, 공휴일 연동 직무일지, 간트차트, 트리형 공통코드, 관리자 설정형 CMS 게시판 빌더.', stack: 'React · Django' },
    { when: '2023.11 – 2024.01 · 한국산업기술평가관리원', title: 'RCMS 정보·통계 고도화', text: '연구비 집행·정산 고도화. Spring 서버와 WebSquare 화면 구축, 팀 프론트엔드 기초 교육.', stack: '전자정부프레임워크 · WebSquare' }
  ],

  side: [
    { when: '2026.10.24 · FEConf 2026', title: '라이트닝 토크 「AI와 똥손 개발자를 위한 디자인 가이드」', text: '수치 규칙으로 정의한 디자인 시스템을 AI가 따르게 하는 방법. ss-design-system: Claude Code 플러그인·CLI, KRDS·Material·AntD·shadcn 어댑터, 대비 검사·토큰 우회 탐지 스크립트.', link: 'https://github.com/SimpleScaffold/ss-design-system' },
    { when: '2024.12 – · 오픈소스', title: 'SimpleScaffold', text: 'React(Vite/Next) 보일러플레이트 조직. FSD 구조, RTK·shadcn·Storybook·Vitest·Playwright 기본 탑재. 한잔 기록 등 4개+ 프로젝트의 기반.', link: 'https://github.com/SimpleScaffold' },
    { when: '2026.11', title: '카페 엔딩 홍보 사이트', text: '데스크톱 전용 3D 모래시계 lazy 청크, 480/960/1600 반응형 WebP와 blur placeholder 자동 생성, GSAP 스크롤 연출.', link: 'https://cafeending.vercel.app' },
    { when: '2026.05 · 두유톤 해커톤', title: 'EcoReport', text: '캠퍼스 에너지 낭비를 사진으로 신고하면 AI가 판별해 포인트 지급. 기획 리드, 프론트엔드 전담, 인프라·배포.', stack: 'React 19 · Spring Boot · FastAPI · YOLO' },
    { when: '2026.10 · 행안부·NIA 공모전', title: 'AdGuardAI 불법광고 탐지', text: 'computed style 기반 숨김 텍스트·중첩 iframe 탐지. 47개 기법 모의 사이트에서 69/69, 정상 공지 오탐 8/30 → 0–1.', stack: 'Python · Playwright · DOM' }
  ],

  // 논문 · 특허 (kind: '논문' | '특허'). 특허는 출원 뒤 공개해도 되는 범위만 적는다.
  pubs: [
    {
      kind: '논문', when: '2023.04',
      title: 'A Study on the Risk and Countermeasures of Hacking Cable',
      venue: 'Journal of The Korea Society of Computer and Information (JKSCI) · Vol. 28, No. 4, pp. 75–81',
      text: '겉보기엔 평범한 케이블인 해킹 케이블의 위험성을 분석하고 대응 방안을 제시한 논문. 정보보안 전공 시절 연구로, 지금도 보안을 설계 단계에서 챙기는 출발점이 됐습니다.',
      links: [['DOI', 'https://doi.org/10.9708/jksci.2023.28.04.075'], ['원문', 'http://www.ibookkorea.net/Viewer/KSCI_28_04'], ['관련 기사', 'http://www.ccnnews.co.kr/news/articleView.html?idxno=294843']]
    }
  ]
}
