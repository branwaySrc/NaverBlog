# SITE Storage Skill
MODE: STORAGE
DIR: /BLOGGER_SITE/site
SCOPE: /BLOGGER_SITE/site/
- 루트 Global Gate 및 AGENTS.md를 준수한다. UI/UX 변경은 STYLE_GUIDE.md를 확인한다. Router·Skill 등 관리 규정 변경은 루트 관리 Storage에 위임한다.
- 변경 대상·현재 버전·구체적 변경안·검증 계획을 확인하고 별도 최종 승인을 받는다. Skill 선택이나 이전 개발 승인만으로 저장하지 않는다.
- 저장 직전 최신 Bridge·SITE Router·이 Skill·대상 버전·권한을 확인한다. 충돌·필수 조회 실패·중요 범위 변경 시 중단하고 재승인한다.
- 승인된 소스 변경만 수행한다. dist/theme.xml은 빌드로만 생성하며 직접 편집하지 않는다. 가능한 검증을 수행하고 실패 시 완료 처리하지 않는다. 실제 Blogger 렌더링과 정적 검증을 구분한다.
- 승인 범위 내 커밋 후 실제 변경 파일·버전·링크·검증 결과 및 미검증 사항을 보고한다. 다른 Skill 실행 및 다른 프로젝트 변경은 금지한다.
