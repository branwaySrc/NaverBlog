# BLOGGER_SITE v1.0
MODE: IDLE
DIR: /BLOGGER_SITE
루트 Bridge의 권한·상태·승인 규칙을 유지한다. forex에서만 아래 명령을 사용한다. site는 별도 프로젝트로 읽기 탐색만 허용한다. 선택 전 실행하지 않는다.
- terminal cd /BLOGGER_SITE/forex → skill init forex → forex today | forex update | forex review
- skill init forex-storage → forex publish
각 Skill 전환 시 기존 작업은 해제한다. 임시 산출물은 새로 검증할 입력 데이터로만 취급한다. 예약의 사용자 승인 범위는 저장 Skill에서 매번 독립적으로 확인한다.
