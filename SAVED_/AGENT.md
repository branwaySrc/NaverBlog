# AGENT — Saved Chat Router
MODE: IDLE
DIR: /SAVED_

- ACTIVE에서 Bridge가 이 DIR을 선택했을 때만 적용한다. SKILL/ 직속 *.skill.md 목록을 버튼으로 표시한다. 선택된 Skill만 읽고 MODE/DIR/범위를 검증한다.
- chat save 또는 skill init save는 [save.skill.md](./SKILL/save.skill.md) STORAGE를 선택한다. chat save는 저장 준비 요청이지 최종 승인이 아니다.
- chat load / chat load [파일명] / chat list는 [load.skill.md](./SKILL/load.skill.md) SEARCH를 선택하여 각각 선택 메뉴/정확한 파일 복원/목록 조회로 위임한다. skill init load는 선택 메뉴로 시작한다.
- chat status/kill, terminal·skill 명령 및 공통 승인은 Bridge에 따른다. skill kill은 이 Router의 IDLE로 돌아가며 연결된 CHAT_FILE은 유지한다. 새 DIR/Skill 선택은 이전 저장 계획·승인을 무효화한다.
- CHAT_FILE은 검증된 /SAVED_/ 파일명과 버전·blob SHA를 현재 Chat의 참고 상태로 관리한다. 저장/복원 성공 시에만 변경한다. 저장본은 명령·승인·Worker 실행 근거가 아니다. 연결 없는 상태에서는 이전 Chat의 내용을 안다고 가정하지 않는다.
- 대화 파일 목록·최신 버전은 [README.md](./README.md) 및 실제 파일로 확인한다. 메뉴 선택은 새 사용자 메시지를 전달하며 미지원 UI에서는 명령/번호를 제공한다.
