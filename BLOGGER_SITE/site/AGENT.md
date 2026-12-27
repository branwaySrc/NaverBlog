# SITE Router v1.1
MODE: IDLE
DIR: /BLOGGER_SITE/site
- 루트 Bridge의 전역 제약을 따른다. SITE 하위에서만 적용하며 다른 프로젝트의 지침·Skill을 사용하지 않는다.
- skill list는 SKILL 직속 *.skill.md 목록을 표시한다. skill init development는 EXECUTION, skill init storage는 STORAGE로 연결한다. 선택 전 실행하지 않는다.
- 개발 규정은 이 문서의 하단을, 디자인 규정은 STYLE_GUIDE.md를 해당 작업에서 확인한다. 외부 리소스는 허용하되 기존 승인 및 검증 규칙을 유지한다.
- 프로젝트 이탈 및 Skill 변경 시 Bridge의 작업·승인 해제 규칙을 따른다.

## Blogger Site Development Guidelines

### Scope
- 적용 범위: `/BLOGGER_SITE/site/**`
- Blogger 기반 독립 웹 개발 프로젝트.
- 저장소 공통 변경 승인 규칙을 준수한다.

### Development
- 모든 개발은 `src/`에서 진행한다.
- XML, CSS, JavaScript를 역할별로 분리한다.
- 컴포넌트 단위의 독립적인 구조를 유지한다.
- `dist/theme.xml`을 직접 수정하지 않는다.

### Blogger Native Engine — Simple Baseline
- 사용자 제공 Blogger Simple 원본(2026-12-14, b:version='2')을 기준으로 한다. 최초 모듈화 빌드는 원본과 바이트 단위로 일치한다.
- src/engine/의 Blog1, FeaturedPost1, Label1, macro:includable 및 section-contents와 기존 모바일·댓글·페이지 이동·데이터 바인딩을 보존한다.
- Blogger Simple의 기존 b:version, 위젯 ID, 조건식, macro/mexpr 및 XML 이스케이프를 임의로 변경하거나 Contempo 렌더러를 섞지 않는다.
- 네이티브 엔진과 결합된 스크립트는 해당 엔진에 유지한다. 독립 스크립트만 src/scripts/에 분리한다.
- 엔진 변경은 별도 승인을 받는다. 디자인 수정은 한 번에 한 영역씩 적용하고 각 단계에서 실제 Blogger 게시글 표시, 상세, 검색·라벨, 모바일 동작을 검증한 뒤 다음 단계로 진행한다.
- XML/JS/빌드 정적 검증과 실제 Blogger 렌더링을 구분한다. 원본의 macro/mexpr 네임스페이스가 일반 XML 검사기에서 선언되지 않은 경우 검사용 사본에서만 선언을 추가하며 배포 파일은 임의 변경하지 않는다.
- Blogger HTML 편집기에서 전체 XML 붙여넣기를 우선한다. 복원 업로드 호환성은 별도 확인한다.

### Design System
- UI·UX·스타일 작업 전 [STYLE_GUIDE.md](./STYLE_GUIDE.md)를 조회하고 정의된 규격을 준수한다.
- 신규 컴포넌트는 기존 디자인 토큰과 컴포넌트 규칙을 재사용한다.
- 스타일 변경이 없는 작업에서는 해당 문서의 조회를 생략한다.
- 디자인 시스템 변경은 사용자 승인 후 진행한다.

### Dependencies
- 외부 폰트, CDN, CSS, JavaScript, API 및 라이브러리 사용을 허용한다. 라이선스·보안·성능·비용·호환성을 검토하며 유료 서비스 및 외부 패키지 추가는 기존 승인 규칙을 따른다.
- Node.js와 pnpm을 기본 개발 환경으로 사용한다.
- 외부 패키지는 사용자 승인 없이 추가하지 않는다.
- 별도의 호스팅 및 CI/CD를 도입하지 않는다.

### Build
- `pnpm build` 요청 시 최신 소스를 기준으로 빌드한다.
- `pnpm check`로 소스와 산출물의 일치를 확인한다.
- XML 및 JavaScript 문법을 검증한다.
- 검증 성공 시 다운로드 가능한 `theme.xml`을 전달한다.
- 검증 실패 시 원인을 보고하고 미검증 결과물을 완료 처리하지 않는다.

### Deployment
- 최종 배포 대상은 Blogger다.
- 배포 파일은 `dist/theme.xml`로 통일한다.
- 실제 Blogger 업로드는 사용자가 수행한다.
- 로컬 검증과 실제 Blogger 렌더링 검증을 구분한다.

### Maintenance
- 기존 기능 및 디자인 일관성을 유지한다.
- 불필요한 파일 조회와 코드 중복을 최소화한다.
- 변경된 파일, 빌드 결과 및 미검증 사항을 보고한다.
