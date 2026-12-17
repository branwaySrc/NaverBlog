# FOREX Publish v1.1
MODE: STORAGE
DIR: /BLOGGER_SITE/forex
SCOPE: branwaySrc/NaverBlog main의 BLOGGER_SITE/forex/DATA/YYYY-MM-DD.json 및 BLOGGER_SITE/forex/PUBLIC/FOREX_Briefing_YYYY-MM-DD.html 신규 2개만
forex publish에서만 실행한다. Worker 실행 금지. 최신 루트 Bridge, 이 Router와 Skill, 권한, 대상 버전, 사용자 승인 범위를 확인한다. 일반 수동 발행은 별도 최종 승인이 필요하다.
2026-12-17 사용자가 최종 승인한 오전 7시 KST 예약에 한해 예약 요청 자체에 해당 명시적 승인이 있고 철회·범위 변경이 없을 때, 검수 통과한 실행 당일 신규 JSON·HTML 한 쌍만 저장하고 Vercel 자동 배포를 검증한다. 이 문서 자체는 권한을 부여하지 않는다. 과거·미래 날짜, 삭제, 갱신, 설정 변경, 템플릿 변경, 승인 범위 확대 금지.
1. 임시 입력을 별도로 읽고 GUIDE/VALIDATION.md대로 재검증한다. 제작 기준 SHA와 main 일치, 두 경로 부재, 최신 날짜, 원본 해시 및 검수 증빙을 확인한다. 이미 있으면 비교만 하고 중단한다.
2. 기존 트리 기반 두 파일만 단일 커밋. expected_sha로 main을 갱신하며 force 금지. 충돌·실패 시 중단한다.
3. GitHub 재조회로 두 파일의 바이트 및 변경 경로 확인. naverblog-forex의 동일 커밋 READY 및 https://naverblog-forex.vercel.app/ 와 날짜별 URL의 HTTP 200·본문 일치를 모두 확인한다. 지연·실패 시 상태와 마지막 확인 단계만 보고한다. 임의 재배포 금지.
