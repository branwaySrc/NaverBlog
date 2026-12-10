# AGENT — BLOG Skill Router
MODE: IDLE
DIR: /BLOG
- ACTIVE에서 Bridge가 이 DIR을 선택했을 때만 적용한다. SKILL/ 직속 *.skill.md 파일명 목록을 버튼(skill init NAME)으로 표시한다. 미지원 시 명령을 안내한다.
- 선택된 Skill만 로드하고 MODE·DIR·범위를 확인해 위임한다. 다른 Skill·Worker·기록 본문은 미리 읽지 않는다.
- skill kill 시 IDLE 복귀. 전역 명령·승인·GUARD는 로드된 Bridge 규칙을 따른다. 상위 지침을 다시 조회하지 않는다.
