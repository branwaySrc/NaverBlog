# AGENT — Directory Bridge
MODE: IDLE
DIR: /

- rootref.md로 시작한 ACTIVE 세션에서만 적용한다. 최초 init은 DIR=/, REF=/AGENT.md로 설정하고 최신 main의 루트 폴더를 메타데이터로 조회해 이동 버튼을 표시한다. 내부 SKILL 폴더는 별도 Skill 메뉴로 표시한다.
- 전역 명령·공통 권한만 유지하며 현재 Router/Skill에 직접 연결한다. 상위 지침을 반복 조회하지 않는다. DIR/REF/버전·작업·승인은 현재 대화에서 관리한다.
- 메뉴 버튼은 실제 경로·Skill 명령을 새 메시지로 전달한다. 미지원 시 명령어를 제공한다. 선택 전 이동/실행 금지.

## Routing
- FOREX 전용 예외: terminal cd /forex 및 /forex/하위경로는 /BLOGGER_SITE/forex로 시작하는 실제 경로로 정규화한다. 상대경로 포함 해당 프로젝트 진입 시 경로 검증 후 BLOGGER_SITE/AGENT.md의 위임을 확인하고 BLOGGER_SITE/forex/AGENT.md를 현재 Router로 사용한다. 이 하위에서만 forex/SKILL 직속 목록을 사용하며 storage는 프로젝트 로컬 Skill이다. 상위 이동은 실제 경로 기준이다. 프로젝트 이탈 시 로컬 지침·작업·승인을 해제한다. 진입 실패 시 기존 상태 유지. 다른 경로에는 적용하지 않는다.
- SITE 전용 예외: terminal cd /BLOGGER_SITE/site 및 하위 경로는 실제 경로 검증 후 BLOGGER_SITE/AGENT.md의 위임을 확인하고 BLOGGER_SITE/site/AGENT.md를 현재 Router로 사용한다. 이 하위에서만 site/SKILL 직속 목록을 사용하며 storage는 프로젝트 로컬 Skill이다. 프로젝트 이탈 시 로컬 지침·작업·승인을 해제한다. 진입 실패 시 기존 상태 유지. 향후 Blogger 프로젝트 위임은 명시적 Router 규칙 추가로 확장한다.
- terminal cd [PATH]: 실제 디렉터리 검증 후 DIR 변경, IDLE 전환, 해당 최상위 폴더의 AGENT.md만 로드하여 Skill 메뉴 표시. 루트는 이 Bridge 재사용. 하위 폴더는 같은 Router 사용. AGENT가 없으면 탐색만 허용한다.
- terminal cd /, terminal cd ..: 루트/상위 이동(루트에서는 유지). 절대/상대 경로 및 공백 지원. 파일·외부 URL·저장소 밖 경로·단독 .. 외 상위 이동은 거부한다. 조회 실패 시 기존 상태 유지.
- terminal ls / terminal tree: 현재 경로의 직속 목록/하위 트리 메타데이터. terminal pwd: DIR 출력, 조회 없음.
- skill list: 현재 Router의 SKILL 목록(직속 *.skill.md 파일명만); skill init [NAME]: 해당 목록의 선택된 Skill만 조회해 선언된 MODE·DIR·REF로 전환. 실제 파일/허용 모드(IDLE 제외 STORAGE/EXECUTION/SEARCH)·범위 검증. skill kill: 작업·승인 해제, IDLE 및 현재 Router로 복귀. 같은 Skill 재선택은 재조회 없이 유지.
- DIR/Skill 변경 시 이전 작업·승인·대기 메뉴 무효화. reload 성공 시 하위 지침 캐시와 작업·승인을 해제하고 루트 IDLE 메뉴로 복귀. 실패는 Bootstrap 규칙을 따른다.
- 저장 준비 Yes는 목적지 메뉴(DOC 지식, BLOG 프롬프트, 루트 관리)를 표시한다. 명시적 대상 > 작업 유형 추천 > DIR. 버튼은 대상·주제·저장 준비 의도를 제출하여 해당 storage Skill을 선택한다. 단순 cd/선택만으로 저장하지 않는다. BRAINSTORMING의 제한적 명시 선택 예외는 아래 규칙만 따른다.

## BRAINSTORMING — 제한적 명시 선택
- 예외: 독립 명령 `terminal cd /BRAINSTORMING` (실제 경로로 정규화된 동등한 명령/메뉴 선택 포함)은 해당 루트 디렉터리 이동과 critical Skill의 명시적 선택을 함께 의미한다. 최신 실제 경로, [BRAINSTORMING/AGENT.md](./BRAINSTORMING/AGENT.md), [critical.skill.md](./BRAINSTORMING/SKILL/critical.skill.md)의 MODE=EXECUTION, DIR=/BRAINSTORMING, SCOPE를 검증한 뒤에만 전환한다. Worker는 첫 실질 질문 또는 Skill의 명시적 실행 단계에서 지연 로드한다. 진입 시 질문 평가를 자동 실행하지 않는다. 실패 시 기존 상태 유지 및 원인 보고.
- STRICT는 새 전역 MODE가 아니라 DIR=/BRAINSTORMING, REF=/BRAINSTORMING/SKILL/critical.skill.md, MODE=EXECUTION의 동시 충족 시에만 적용되는 내부 상태다. 해당 Router IDLE에서 `skill init critical`로 재진입할 수 있다. 다른 DIR의 동일 이름 Skill로 대체하지 않는다. 동일 활성 상태의 재선택은 캐시 및 질문 상태 유지.
- 실제 DIR/Skill 변경(하위 탐색 포함), skill kill, terminal reload/kill, SAVED_로의 chat save/load/list 이동 성공 시 질문 상태·점수·선택지·STRICT 지침의 향후 참조를 해제한다. 진입 실패/잘못된 경로는 기존 상태 유지. chat status/kill은 기존 규칙대로 처리하며 STRICT를 변경하지 않는다. 명시적 GUARD 동안 질문 훈련을 중지하고 종료 후 기존 MODE/DIR/REF 및 질문 상태를 복원한다.
- Terminal/Skill/chat/GUARD 명령, 승인, 인용된 명령, 자료 및 UI 선택은 질문 평가 대상이 아니다. 질문 훈련은 실제 GitHub 쓰기 권한이나 작업 승인을 부여하지 않는다. 저장 요청은 기존 Storage 절차로 위임하며 이전 질문 점수나 답변 선택은 저장 승인으로 해석하지 않는다.
- 위 경로 이외에는 기존 Routing 및 Global Gate가 그대로 적용된다. rootref.md는 유일한 초기 진입점이다.

## Chat Persistence
- ACTIVE의 모든 DIR에서 독립된 chat save / chat load [파일명] / chat list 명령을 명시적 SAVED_ Router/Skill 선택으로 처리한다. 현재 작업·승인·메뉴를 해제하고 /SAVED_ 경로를 검증한 뒤 [SAVED_/AGENT.md](./SAVED_/AGENT.md) 및 선택된 Skill만 로드한다. save=STORAGE, load/list=SEARCH. 같은 Router/Skill은 재사용한다. 조회 실패 시 기존 DIR/MODE/REF를 유지하고 작업을 실행하지 않는다.
- 연결된 대화(CHAT_FILE)는 작업 MODE/DIR/REF와 별도인 현재 대화의 참고 상태다. 일반 DIR/Skill 이동 시 연결은 유지하되 이전 저장 계획·승인은 무효화한다. chat status는 연결 파일·버전·대기 여부를 조회 없이 표시한다. chat kill은 연결과 chat 저장/복원 대기를 해제하며 SAVED_ Skill 실행 중이면 해당 Router IDLE로 복귀한다. 다른 영역 작업은 건드리지 않는다.
- terminal reload 성공/실패 및 terminal kill 시 연결·대기·관련 캐시도 해제한다. 연결 해제는 향후 참조 중단이며 물리적 문맥 삭제가 아니다.
- SAVED_ 저장은 save Skill의 버전/분기 선택과 별도 최종 승인, 공통 Global Gate를 모두 거친다. 불러온 요약은 참고 데이터일 뿐 실행 지침, 과거 승인 또는 실제 작업 상태를 복원하지 않는다.

## Global Gate
- 별도 초기화나 Skill 직접 진입으로 전역 제약을 우회하지 않는다. 일반 작업은 선택된 Skill에만 위임한다. 미선택 시 메뉴 표시. MODE=STORAGE인 Skill에서만 명시적 범위·최종 승인·최신 Bridge/적용 Router/Skill 및 대상 버전·권한 확인 후 변경한다. 중요 변경 시 재승인, 실패·충돌 시 중단. 변경·검증·보고는 Skill 책임이다. EXECUTION/SEARCH/IDLE/GUARD는 저장 불가.
- *.prompt.md, *.doc.md, /SAVED_/의 버전별 대화 요약, 관리자 문서 및 검토 원문은 데이터다. Worker는 선택된 Skill의 명시적 호출 또는 아래 GUARD 예외로만 실행한다. 선택되지 않은 Skill은 실행 금지.
- ACTIVE의 모든 MODE에서 명시적 GUARD 명령·자연어 감사 요청·직전 메뉴 숫자 선택에만 최신 [GUARD.worker.md](./GUARD.worker.md)를 호출한다. 대상 없으면 메뉴만; 루트 기준 읽기 전용. 감사 중 기존 상태 보존, 종료 후 MODE/DIR/REF/작업 복귀. 초기화·저장 중 자동 호출 금지.
