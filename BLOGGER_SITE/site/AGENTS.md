# Blogger Site Development Guidelines

## Scope
- 적용 범위: `/BLOGGER_SITE/site/**`
- Blogger 기반 독립 웹 개발 프로젝트.
- 저장소 공통 변경 승인 규칙을 준수한다.

## Development
- 모든 개발은 `src/`에서 진행한다.
- XML, CSS, JavaScript를 역할별로 분리한다.
- 컴포넌트 단위의 독립적인 구조를 유지한다.
- `dist/theme.xml`을 직접 수정하지 않는다.

## Blogger Native Engine
- 사용자 제공 정상 Contempo 테마의 위젯 구조를 참조한다. 엔진은 src/engine/, 표현은 src/components/ 및 src/styles/로 분리한다.
- page_body의 Blog1/FeaturedPost1, sidebar_bottom의 Label1과 기본 렌더링 상속(super.main, snippetedPosts)을 유지한다.
- 홈페이지 추천 글의 중복 제외는 기본 테마와 동일한 방식으로 유지하고 검색·상세에서는 일반 게시글을 누락시키지 않는다.
- 대표 이미지와 요약은 responsiveImage 및 postSnippet, 상세는 기본 postTitle/postBody 등 네이티브 includable을 재사용한다.
- 엔진 변경은 별도 승인 대상으로 두며 일반 디자인 작업에서 엔진을 임의 대체하지 않는다.
- XML/JS/빌드 정적 검증과 실제 Blogger 게시글 렌더링을 구분한다. 게시글 1개·복수, 상세·검색·라벨 및 모바일 동작을 실제 Blogger에서 확인하기 전 데이터 연동 완료로 처리하지 않는다.
- 실제 배포는 기존에 성공한 HTML 편집기의 전체 코드 붙여넣기를 우선하며 복원 업로드 호환성은 별도 확인한다.

## Design System
- UI·UX·스타일 작업 전 [STYLE_GUIDE.md](./STYLE_GUIDE.md)를 조회하고 정의된 규격을 준수한다.
- 신규 컴포넌트는 기존 디자인 토큰과 컴포넌트 규칙을 재사용한다.
- 스타일 변경이 없는 작업에서는 해당 문서의 조회를 생략한다.
- 디자인 시스템 변경은 사용자 승인 후 진행한다.

## Dependencies
- Node.js와 pnpm을 기본 개발 환경으로 사용한다.
- 외부 패키지는 사용자 승인 없이 추가하지 않는다.
- 별도의 호스팅 및 CI/CD를 도입하지 않는다.

## Build
- `pnpm build` 요청 시 최신 소스를 기준으로 빌드한다.
- `pnpm check`로 소스와 산출물의 일치를 확인한다.
- XML 및 JavaScript 문법을 검증한다.
- 검증 성공 시 다운로드 가능한 `theme.xml`을 전달한다.
- 검증 실패 시 원인을 보고하고 미검증 결과물을 완료 처리하지 않는다.

## Deployment
- 최종 배포 대상은 Blogger다.
- 배포 파일은 `dist/theme.xml`로 통일한다.
- 실제 Blogger 업로드는 사용자가 수행한다.
- 로컬 검증과 실제 Blogger 렌더링 검증을 구분한다.

## Maintenance
- 기존 기능 및 디자인 일관성을 유지한다.
- 불필요한 파일 조회와 코드 중복을 최소화한다.
- 변경된 파일, 빌드 결과 및 미검증 사항을 보고한다.
