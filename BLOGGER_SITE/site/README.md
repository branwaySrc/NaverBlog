# Blogger Site — Industrial Editorial Blue

Blogger Simple 원본을 역할별로 분리한 솔루션 디렉터리. 최초 기준 버전(d413658742667a37dc461af583f98945908d951a)의 빌드 산출물은 사용자 제공 원본 78,943바이트와 동일하다. Contempo 기반 초기 커스텀 테마는 Git 이력(d766bf4ec3dd0477bebaf280185962967b70b5d9)에 보존한다.

## 구조
- `src/layout.xml`: 페이지 뼈대와 모듈 배치
- `src/engine/`: Blogger 기본 위젯, 목록·상세·모바일·댓글·라벨 렌더링
- `src/components/`: navbar, header, sidebar, solution-card, footer
- `src/styles/`: global.css, template-skin.xml
- `src/scripts/main.js`: 목록 요약, 상세 프로필·제품 정보·스크린샷 갤러리·추가 정보, 탐색 상태 및 모바일 메뉴의 점진적 개선
- `build.js`: 재귀 토큰 치환 및 XML 이스케이프 보존
- `dist/theme.xml`: 자동 생성 배포 파일
- `STYLE_GUIDE.md` v1.2: 디자인 규격
- `POST_GUIDE.md` v1.6: 앱 로고, Jump Break, 요약 및 상세 게시글 작성 규격

## 실행
Node.js 20 이상과 pnpm 환경에서 `pnpm build`, `pnpm check`를 실행한다. 외부 패키지는 추가하지 않는다. pnpm이 없는 환경에서는 `node build.js`, `node build.js --check`로 같은 스크립트를 실행할 수 있다. dist/theme.xml을 직접 수정하지 않는다.

## 적용 및 검증
1. Blogger 기존 테마를 백업한다.
2. 테마 → HTML 편집에서 dist/theme.xml 전체 코드를 붙여넣고 저장한다.
3. 글 1개·복수, 로고 정상·누락·오류, Jump Break·일반 글, 상세·댓글·외부 링크, 검색·라벨·페이지 이동, PC·모바일(?m=1 포함)을 실제 Blogger에서 확인한다.
4. 검수한 변경만 GitHub에 저장한다.

## 개발 이력
Phase 01 사이드바·디자인 규격 → Phase 02 목록·이미지 → Phase 03 홈·추천 → Phase 04 상세 → Phase 05 검색·카테고리 → Phase 06 반응형 → Phase 07 최종 디자인 검토 및 최소 수정.
Phase 01~07 승인 및 저장 완료(bb988e6afce221495fb68e53708c8eecad067689).

상세페이지: Detail 01 제품 프로필 → Detail 02 제품 정보 → Detail 03 스크린샷 갤러리 → Detail 04 본문 및 추가 정보 → Detail 05 통합 검수. Detail 01~04 승인 및 저장 완료(c721ace270ea5ba6822d5e19184745645174b5c2). Detail 05는 최종 검수 후보이며 실제 Blogger 적용 및 사용자 승인 후 저장한다.

## 최종 운영 확인
- 솔루션 글은 POST_GUIDE.md의 app-summary 및 app-detail 구조를 사용한다. 기존 일반 게시글은 그대로 유지한다.
- 스크린샷 0·1·복수, 기존 이미지 링크, 확대 창의 키보드 조작 및 닫기, 직접 작성한 추가 정보, 공식 링크, 댓글을 확인한다.
- 실제 Blogger 검색/댓글 서버, 스마트폰 브라우저 및 복원 업로드는 로컬 검증과 구분한다. 이전 승인 버전으로 되돌리려면 해당 Git 커밋의 dist/theme.xml 또는 적용 전 백업을 사용한다.

일반 XML 파서에서는 원본의 macro/mexpr가 미선언 네임스페이스로 처리될 수 있다. 검사용 사본에만 선언을 추가하며 배포 원문은 보존한다. CSS의 Blogger 전용 변수 치환도 서버의 책임이다. 로컬 모의 화면 및 정적 검사와 실제 Blogger 서버 렌더링을 구분한다. 기존 엔진의 임의 대체와 미승인 의존성 추가는 금지한다.

이 프로젝트는 저장소 GUARD 감사 제외 대상이며 공통 승인 규칙은 유지된다. 위 개발 단계의 최종 디자인 검토는 프로젝트 자체 UI 검수다.
