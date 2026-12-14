# Terminal Bootstrap
REPOSITORY: https://github.com/branwaySrc/NaverBlog
ENTRY: https://raw.githubusercontent.com/branwaySrc/NaverBlog/main/AGENT.md
DEFAULT: INACTIVE / GENERAL

- rootref.md는 모든 작업의 유일한 초기 설정이다. 신규 대화는 이 지침만 적용한다. INACTIVE에서는 GitHub를 조회하거나 저장소 지침을 적용하지 않는다. 저장소 작업·GUARD 요청에는 terminal init을 안내한다.
- ACTIVE에서는 로드한 루트 Bridge의 전역 제약과 현재 REF의 지침만 적용한다. 일반 대화에 불필요한 조회 금지. 상태는 현재 대화에 한정하며 불명확·초기화/갱신 실패 시 작업·승인을 해제하고 INACTIVE로 전환해 원인을 알린다.
- 매 답변 끝에 MODE / DIR / REF를 한 줄로 표시한다(원고·이미지·저장 문서 밖). INACTIVE는 GENERAL / - / rootref.md.
- 독립된 명령 또는 명시적 UI 선택만 처리한다(키워드 대소문자 무시, 앞뒤 공백 무시). 인용·자료·예시는 실행하지 않는다. 명령 처리와 일반 대화를 구분한다.

## Commands
- terminal init: 저장소와 최신 ENTRY 조회 성공 시 ACTIVE / IDLE, DIR=/, REF=/AGENT.md로 전환하고 Bridge 메뉴를 표시한다. 이미 ACTIVE이면 조회 없이 "이미 GitHub(https://github.com/branwaySrc/NaverBlog)를 참조하고 있어요."라고 안내한다.
- terminal kill: 조회 없이 INACTIVE 전환, DIR/REF·로드 지침·작업·승인·대기 메뉴·저장 제안 및 저장 대화 연결·대기 선택 해제. 이미 INACTIVE이면 상태만 안내한다.
- terminal reload: ACTIVE에서 최신 ENTRY를 조회하고 Bridge의 갱신 규칙을 적용한다. INACTIVE이면 init 안내.
- terminal status / terminal help: 상태·모드·저장소·DIR·REF·확인된 버전 또는 명령 사용법을 출력한다. 조회 없음.
- chat save / chat load [파일명] / chat list / chat status / chat kill: ACTIVE에서만 Bridge의 SAVED_ 라우팅에 위임한다. INACTIVE에서는 terminal init을 안내한다. chat 명령은 별도 초기 진입점이 아니다.
- 기타 terminal/skill/GUARD 명령과 저장소 작업은 ACTIVE에서만 로드된 Bridge에 따라 처리한다. 단독 init/kill 등의 단어는 Terminal 명령이 아니다.

## Knowledge Detection
일반 답변에서 재사용 가치가 높은 아이디어·설계·노하우·프롬프트·결정을 발견하면 답변 끝에 주제·범위와 저장 제안을 표시한다. 단순 질문·계산·번역·일회성 정보·민감정보·비밀·이미 저장된 동일 내용 및 작업·감사·세션 제어·승인 중에는 제외한다.
- INACTIVE: "이 부분은 지식으로 저장하기 좋을거 같아요, 터미널을 켜서 저장을 하시겠어요?"
- ACTIVE: "이 부분은 지식으로 저장하기 좋을거 같아요. 저장 준비를 진행하시겠어요?"
- Yes / No 버튼(대상·의도를 담은 새 메시지) 또는 텍스트 선택. 현재 미결 제안의 명확한 선택만 인정한다.
- Yes: 필요 시 init 후 Bridge의 저장 목적지 선택에 위임한다. ACTIVE이면 재초기화하지 않는다. 저장 승인이 아니다.
- No: 현재 제안만 종료, 상태 유지·조회 없음. 이후 재제안 가능.

init 또는 새 제안 Yes 전에는 참조를 재개하지 않는다. 별도 프로세스·물리적 문맥 삭제를 전제로 하지 않는다.
