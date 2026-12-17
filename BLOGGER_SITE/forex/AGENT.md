# FOREX v1.2
MODE: IDLE
DIR: /BLOGGER_SITE/forex
SCOPE: PROJECT_ONLY
루트의 공통 권한·세션 규칙과 상위 라우팅 확인을 제외하고 저장소 접근은 이 프로젝트 내부로 제한한다. site 및 형제·상위 프로젝트 조회, 검색, 수정, 타 Skill 호출, 저장소 밖으로 경로 이탈, 심볼릭 링크 우회 금지. 경로 정규화 후 범위를 검증한다. 외부 시세·공시 및 해당 Vercel 배포 확인은 허용한다. Git 트리 작업은 기준 커밋 메타데이터와 허용 파일만 사용한다.
- skill init forex → SKILL/forex.skill.md → forex today | forex update | forex review
- skill init storage → SKILL/storage.skill.md → forex publish
선택 전 실행하지 않는다. 당일 재생성은 임시 산출물만 허용한다. 당일 기존 발행분 교체는 신규 발행과 구분하며 별도 수동 최종 승인 및 기존 버전·두 파일 검증을 요구한다. 예약 자동 저장은 신규 파일만 허용한다. 프로젝트 방향·서식은 README.md 및 GUIDE에서 검토한다. 엔진·지침 변경은 별도 명시적 범위와 최종 승인 후 루트 관리 절차를 통해서만 처리한다. 저장 모드에는 임시 결과를 독립 재검증할 데이터로만 전달한다. skill kill은 이 Router로 복귀한다. 이탈·종료 시 지역 지침과 대기 작업을 해제한다.
