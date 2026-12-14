# Blogger Site — Industrial Editorial Blue

Blogger Simple 원본을 역할별로 분리한 솔루션 디렉터리. 최초 기준 버전(d413658742667a37dc461af583f98945908d951a)의 빌드 산출물은 사용자 제공 원본 78,943바이트와 동일하다. Contempo 기반 초기 커스텀 테마는 Git 이력(d766bf4ec3dd0477bebaf280185962967b70b5d9)에 보존한다.

## 구조
- `src/layout.xml`: 페이지 뼈대와 모듈 배치
- `src/engine/`: Blogger 기본 위젯, 목록·상세·모바일·댓글·라벨 렌더링
- `src/components/`: navbar, header, sidebar, solution-card, footer
- `src/styles/`: global.css, template-skin.xml
- `src/scripts/main.js`: 목록 요약, 상세 프로필, 탐색 상태, 모바일 메뉴의 점진적 개선
- `build.js`: 재귀 토큰 치환 및 XML 이스케이프 보존
- `dist/theme.xml`: 자동 생성 배포 파일
- `STYLE_GUIDE.md` v1.2: 디자인 규격
- `POST_GUIDE.md` v1.2: 앱 로고, Jump Break, 요약 및 상세 게시글 작성 규격

## 실행
Node.js 20 이상과 pnpm 환경에서 `pnpm build`, `pnpm check`를 실행한다. 외부 패키지는 추가하지 않는다. pnpm이 없는 환경에서는 `node build.js`, `node build.js --check`로 같은 스크립트를 실행할 수 있다. dist/theme.xml을 직접 수정하지 않는다.

## 적용 및 검증
1. Blogger 기존 테마를 백업한다.
2. 테마 → HTML 편집에서 dist/theme.xml 전체 코드를 붙여넣고 저장한다.
3. 글 1개·복수, 로고 정상·누락·오류, Jump Break·일반 글, 상세·댓글·외부 링크, 검색·라벨·페이지 이동, PC·모바일(?m=1 포함)을 실제 Blogger에서 확인한다.
4. 검수한 변경만 GitHub에 저장한다.

## 개발 이력
Phase 01 사이드바·디자인 규격 → Phase 02 목록·이미지 → Phase 03 홈·추천 → Phase 04 상세 → Phase 05 검색·카테고리 → Phase 06 반응형 → Phase 07 최종 디자인 검토 및 최소 수정.
Phase 06까지 승인 및 저장됨(99ecc33110d3dfb608bf9a66d7573bc48f21f673). Phase 07은 최종 검수용 변경이며 실제 Blogger 적용 검증 후 저장 승인 대상으로 한다.

일반 XML 파서에서는 원본의 macro/mexpr가 미선언 네임스페이스로 처리될 수 있다. 검사용 사본에만 선언을 추가하며 배포 원문은 보존한다. CSS의 Blogger 전용 변수 치환도 서버의 책임이다. 로컬 모의 화면 및 정적 검사와 실제 Blogger 서버 렌더링을 구분한다. 기존 엔진의 임의 대체와 미승인 의존성 추가는 금지한다.

이 프로젝트는 저장소 GUARD 감사 제외 대상이며 공통 승인 규칙은 유지된다. 위 개발 단계의 최종 디자인 검토는 프로젝트 자체 UI 검수다.
