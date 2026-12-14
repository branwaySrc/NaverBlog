# Blogger Site — Simple Baseline

사용자가 첨부한 Blogger Simple 원본을 역할별로 분리한 기준 버전이다. 이전 Contempo 기반 커스텀 테마는 Git 이력(d766bf4ec3dd0477bebaf280185962967b70b5d9)에 보존한다. 최초 분리 산출물은 원본 78,943바이트와 동일하다.

## 구조
- src/layout.xml: 페이지 뼈대와 모듈 배치
- src/engine/: blog.xml, featured-post.xml, labels.xml, sections.xml, section-contents.xml
- src/components/: navbar.xml, header.xml, sidebar.xml, footer.xml
- src/styles/: global.css, template-skin.xml
- src/scripts/main.js: 독립 로딩 스크립트
- build.js: 재귀 토큰 치환 및 XML 이스케이프 보존
- dist/theme.xml: 자동 생성 배포 파일

## 실행
Node.js 20 이상과 pnpm 환경에서 `pnpm build`, `pnpm check`를 실행한다. 외부 패키지는 추가하지 않는다. dist/theme.xml을 직접 수정하지 않는다.

## 적용 및 검증
1. Blogger 기존 테마를 백업한다.
2. 테마 → HTML 편집에서 dist/theme.xml 전체 코드를 붙여넣고 저장한다.
3. 게시글 목록·상세·검색·라벨·모바일·페이지 이동을 실제 Blogger에서 확인한다.

## 개발 순서
Baseline(원본 동일) → 컬러·타이포그래피 → 레이아웃 → 컴포넌트 → 솔루션 카드 → 상세·반응형. 각 단계별로 빌드 및 실제 게시글 렌더링 확인을 거친다. STYLE_GUIDE.md v1.1은 향후 디자인 목표이며 기준 버전에 아직 적용되지 않았다.

일반 XML 파서에서는 원본의 macro/mexpr가 미선언 네임스페이스로 처리될 수 있다. 정적 검사에서는 검사용 사본에만 선언을 추가하고 배포 원문은 보존한다. 실제 Blogger 재적용은 미검증이다.

이 프로젝트는 GUARD 감사 제외 대상이며 저장소 공통 승인 규칙은 유지된다.
