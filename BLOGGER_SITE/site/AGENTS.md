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
