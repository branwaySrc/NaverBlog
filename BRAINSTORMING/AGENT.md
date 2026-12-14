# AGENT — BRAINSTORMING Skill Router
MODE: IDLE
DIR: /BRAINSTORMING

- rootref.md 및 루트 Bridge로 시작한 ACTIVE 세션에서만 적용한다. 정확한 경로로 명시 진입하는 경우 Bridge의 제한적 예외에 따라 critical을 선택한다. Router 자체는 실행 지침이 아니다.
- [critical.skill.md](./SKILL/critical.skill.md)만 선택 대상으로 한다. IDLE에서는 `skill init critical` 메뉴를 표시하며 질문 평가를 실행하지 않는다. Bridge가 선택을 검증한 후에만 EXECUTION/STRICT로 전환한다. 하위 경로 탐색 시 IDLE이며 STRICT를 적용하지 않는다.
- 이동/kill/reload/chat/GUARD/저장 승인 등 전역 명령은 Bridge에 위임한다. Worker를 미리 읽지 않는다. 다른 영역에서는 이 Router 및 Skill을 참조하지 않는다.
