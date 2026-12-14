# NaverBlog — Skill-Based Agent Architecture

## 책임과 파일 명명
| 파일 | 역할 |
|---|---|
| [rootref.md](./rootref.md) | 유일한 초기 설정용 Bootstrap, 세션 및 저장 제안 |
| [AGENT.md](./AGENT.md) | 루트 Directory Bridge, 전역 GUARD·공통 통제 |
| [BLOG/AGENT.md](./BLOG/AGENT.md), [DOC/AGENT.md](./DOC/AGENT.md), [SAVED_/AGENT.md](./SAVED_/AGENT.md), [BRAINSTORMING/AGENT.md](./BRAINSTORMING/AGENT.md) | 로컬 Skill Router, MODE=IDLE (BRAINSTORMING 진입 예외는 아래 참조) |
| *.skill.md | 선택된 작업의 절차·작성 규칙·제약·결과 관리 |
| *.worker.md | 실제 호출되는 세부 실행 지침 |
| *.prompt.md | 저장용 프롬프트·템플릿, 비실행 데이터 |
| *.doc.md | 기록 및 지식 데이터, 비실행 |
| [SAVED_/README.md](./SAVED_/README.md), /SAVED_/<주제>v.NN.md | 대화 인덱스와 버전별 비실행 체크포인트 |
| [GUARD.worker.md](./GUARD.worker.md) | 전역 읽기 전용 감사 Worker |
| [BLOG/Architecture.readOnly.md](./BLOG/Architecture.readOnly.md), README.md | 관리자용 설명, 비실행 |

- 일반 기록은 .doc.md, 보관 프롬프트는 .prompt.md, 실제 호출 Worker는 .worker.md. DOC) 접두사 미사용. 예약명 유지 및 변경 시 참조 갱신.
- 기존 CHILDREN.md 작성 규칙은 각 storage Skill에 통합되어 별도 상속·조회하지 않는다.
- 보관 프롬프트를 실행 파일로 승격하려면 명시적 승인 및 호출 관계 정비가 필요하다.

## Architecture
```mermaid
flowchart TD
    BOOT["rootref · INACTIVE / GENERAL"] -->|terminal init| ROOT["ROOT AGENT · IDLE"]
    ROOT -->|cd /BLOG| BLOG["BLOG AGENT · IDLE"]
    ROOT -->|cd /DOC| DOC["DOC AGENT · IDLE"]
    ROOT -->|cd /BRAINSTORMING 명시 선택| BRAIN["BRAINSTORMING Router"]
    BRAIN --> CRIT["critical · EXECUTION / STRICT"]
    CRIT --> CW["critical.worker · TEACHER / ANALYST"]
    CRIT -. 이동·kill·reload .-> ROOT
    ROOT -->|cd /SAVED_ 또는 chat 명령| CHATS["SAVED_ AGENT · IDLE"]
    CHATS -->|save 선택| CS["save · STORAGE"]
    CHATS -->|load/list 선택| CL["load · SEARCH"]
    CS --> GATE
    ROOT -->|skill init storage| ROOTSTORE["ROOT storage · STORAGE"]
    BLOG -->|skill init createpost| CREATE["createpost · EXECUTION"]
    BLOG -->|skill init storage| BS["BLOG storage · STORAGE"]
    DOC -->|skill init storage| DS["DOC storage · STORAGE"]
    DOC -->|skill init search| SEARCH["DOC search · SEARCH"]
    CREATE --> WRITER["WRITER.worker"]
    WRITER --> APPROVE["원고 승인"]
    APPROVE --> DESIGNER["DESIGNER.worker"]
    ROOTSTORE --> GATE["공통 승인·최신 버전 검증"]
    BS --> GATE
    DS --> GATE
    GATE --> SAVE["저장 및 실제 확인"]
    ROOT -. 전역 명시적 요청 .-> GUARD["GUARD.worker · 읽기 전용"]
    BLOG -. 전역 GUARD .-> GUARD
    DOC -. 전역 GUARD .-> GUARD
    CREATE -. 전역 GUARD .-> GUARD
    GUARD --> RESTORE["기존 MODE/DIR/REF 및 작업 복귀"]
```

## Skills
| DIR | Skill | MODE | 역할 |
|---|---|---|---|
| / | [storage](./SKILL/storage.skill.md) | STORAGE | 루트 관리·명시 승인된 복합 변경 |
| /BLOG | [createpost](./BLOG/SKILL/createpost.skill.md) | EXECUTION | 원고·이미지·SEO 제작, 저장 금지 |
| /BLOG | [storage](./BLOG/SKILL/storage.skill.md) | STORAGE | AI 지침·보관 프롬프트 관리 |
| /DOC | [storage](./DOC/SKILL/storage.skill.md) | STORAGE | 지식 분류·문서 기록 |
| /DOC | [search](./DOC/SKILL/search.skill.md) | SEARCH | 읽기 전용 지식 검색 |
| /SAVED_ | [save](./SAVED_/SKILL/save.skill.md) | STORAGE | 대화 요약·버전·분기·인덱스 저장 |
| /SAVED_ | [load](./SAVED_/SKILL/load.skill.md) | SEARCH | 대화 인덱스 조회 및 선택 복원 |
| /BRAINSTORMING | [critical](./BRAINSTORMING/SKILL/critical.skill.md) | EXECUTION | 질문 평가·반복 개선·비판적 분석, 쓰기 금지 |

## Terminal / Skill Commands
모든 프로젝트의 초기 설정에는 rootref.md 최신 원문만 복사한다. 신규 대화는 자동 GitHub 조회 없이 시작한다. 제작은 terminal init → terminal cd /BLOG → skill init createpost 순서로 진입한다. 별도 Bootstrap 또는 Skill 직접 초기화는 허용하지 않는다.
| 명령어 | 동작 |
|---|---|
| terminal init | 루트 AGENT 로드, IDLE, 실제 루트 폴더 메뉴 |
| terminal cd [PATH] | 실제 디렉터리 검증, 해당 Router 및 Skill 목록 |
| terminal cd /BRAINSTORMING | 명시적 이동 + critical 선택, STRICT 활성화 |
| terminal cd / | 루트 복귀 |
| terminal cd .. | 상위 이동 |
| terminal ls | 직속 파일·폴더 목록 |
| terminal tree | 하위 트리 |
| terminal pwd | 현재 DIR (조회 없음) |
| skill list | 현재 Router의 실제 SKILL 파일명 메뉴 |
| skill init [NAME] | 선택된 Skill만 조회, 선언 MODE 적용 |
| skill kill | 작업·승인 해제, 해당 Router IDLE 복귀 |
| terminal status | STATE/MODE/DIR/REF/확인 버전 등 (조회 없음) |
| terminal help | 사용법 (조회 없음) |
| terminal reload | 최신 루트 Bridge 조회, 하위 캐시·작업·승인 해제 후 루트 IDLE |
| terminal kill | 전체 참조·작업·승인 해제, GENERAL 복귀 (조회 없음) |

- 버튼은 명령을 새 사용자 메시지로 전달한다. 미지원 시 텍스트 명령을 제공한다. 폴더 및 Skill 목록은 실제 트리·파일명만 사용하며 선택 전 Skill 본문 조회 금지. 내부 SKILL 폴더는 별도 메뉴로 표시.
- DIR은 탐색 경로, REF는 현재 Router/선택 Skill. 세션 상태와 CreatePost 작업 상태는 별개다. 매 응답에 MODE/DIR/REF를 결과물 밖에 표시한다.
- 기존 ACTIVE에서 init 반복 시 재조회 없음. 상위 지침은 반복 조회하지 않고 현재 지침을 재사용한다. DIR/Skill 변경 시 이전 작업·승인 무효화. 명시적 reload 또는 변경 전 최신 버전 검증이 예외다.
- GUARD는 ACTIVE의 모든 MODE에서 사용 가능하며 기존 작업으로 복귀한다. 콘텐츠 제작도 동일 Terminal 세션에서 수행한다. 모든 MODE는 명시적 Skill 선택으로 전환하며 하위 AGENT에서는 IDLE이다. 단, BRAINSTORMING의 정확한 진입 명령은 이동과 critical의 명시적 선택을 결합한다.
- ChatGPT 문맥 기반의 논리적 상태 관리이며 실제 셸이나 독립 프로세스가 아니다. 이미 읽은 토큰을 물리적으로 제거하지 않는다.

## BRAINSTORMING — 질문 훈련
- `terminal init → terminal cd /BRAINSTORMING`으로 진입한다. 이미 ACTIVE라면 cd만 수행한다. 정확한 경로와 critical Skill을 검증한 경우에만 EXECUTION/STRICT 활성화. 첫 질문에서 [critical.worker.md](./BRAINSTORMING/WORKER/critical.worker.md)를 지연 로드한다.
- OBJECTIVE/FACT/HYPOTHESIS/CONSTRAINT/FALSIFICATION/EXPERIMENT/DECISION을 100점 루브릭으로 평가한다. 80점 이상 및 핵심 결핍 없음이면 READY, 사용자가 분석 실행 또는 추가 개선을 선택한다. 질문이 짧거나 단순하면 해당되지 않는 항목은 제외하며 점수는 정성적 품질 판단이다.
- 질문 상태는 현재 대화에만 유지한다. 버튼은 최신 질문에 대한 명시적 선택으로 연결하고 미지원 환경에서는 명령 또는 번호를 표시한다. 분석 실행/추가 고도화/질문 복사/새 질문은 저장 승인과 무관하다.
- DIR/Skill 변경, skill kill, terminal reload/kill, SAVED_로의 이동 성공 시 STRICT 및 질문 상태를 해제한다. 하위 탐색은 STRICT가 아니다. 잘못된 이동은 상태 유지. 명시적 GUARD 후 기존 상태 복원. chat status/kill은 기존 규칙을 유지한다.
- 다른 영역과 GENERAL에는 질문 평가를 강제하지 않는다. 기존 Storage 승인·GUARD 및 BLOG 제작 규칙을 변경하지 않는다.
- 참고 기록: [질문 품질 향상 및 비판적 의사결정 프레임워크](./DOC/질문%20품질%20향상%20및%20비판적%20의사결정%20프레임워크.doc.md) (비실행 데이터).

## Chat Persistence
- [SAVED_ 인덱스](./SAVED_/README.md)는 DOC의 정제된 지식과 달리 신규 Chat으로 이어갈 대화 체크포인트를 관리한다. 새 Chat에서도 rootref 기반 terminal init 후 chat load를 명시적으로 실행한다.
- ACTIVE의 모든 DIR에서 chat save(저장 준비), chat load(선택 메뉴), chat load [파일명](정확한 버전 복원), chat list(인덱스), chat status(연결 상태), chat kill(연결 해제)을 지원한다.
- save/load/list는 Bridge를 통해 /SAVED_의 Skill을 명시적으로 선택한다. chat save는 기존 시리즈의 신규 버전 또는 새로운 주제 v.01 분기를 버튼으로 선택하고 별도 최종 승인을 받는다. 기존 파일은 변경하지 않으며 대화 파일과 README를 단일 커밋으로 갱신한다.
- 연결된 대화는 참고 데이터이며 일반 DIR/Skill 이동으로 지워지지 않는다. chat kill 또는 terminal kill/reload로 해제한다. 과거 승인 및 실행 상태는 복원하지 않는다.
- 저장소가 공개이면 공개해도 되는 정보만 저장한다. 민감정보·비밀·인증정보는 제외한다. 전체 원본 대화 자동 연결이나 실제 런타임 검증을 보장하지 않는다.

## Knowledge Detection & Storage
```mermaid
flowchart TD
    CHAT["일반 대화"] --> DETECT{"재사용 가치?"}
    DETECT -->|아니오| END["종료"]
    DETECT -->|예| OFFER["주제·범위 및 Yes/No"]
    OFFER -->|No| END
    OFFER -->|Yes| INIT{"ACTIVE?"}
    INIT -->|아니오| START["terminal init"]
    START -->|실패| END
    START -->|성공| DEST
    INIT -->|예| DEST["저장 목적지 선택 / 명시 대상"]
    DEST --> SKILL["해당 storage Skill"]
    SKILL --> PLAN["분류·경로·파일명·변경 계획"]
    PLAN --> APPROVE{"별도 최종 승인?"}
    APPROVE -->|아니오| HOLD["변경 없음"]
    APPROVE -->|예| CHECK["최신 지침·대상 버전·권한"]
    CHECK -->|중요 변경| PLAN
    CHECK -->|일치| SAVE["저장·조회 검증·보고"]
```
| 상황 | 신규 조회 |
|---|---|
| 일반 대화, No, status/help/kill | 없음 |
| init | 루트 AGENT 및 루트 트리 |
| cd /BLOG, /DOC 또는 /SAVED_ | 해당 Router 및 Skill 파일명 목록 |
| cd /BRAINSTORMING | 실제 경로·Router·critical Skill 확인 (Worker 지연 조회) |
| chat save/load/list | 필요한 SAVED_ Router/Skill, 인덱스 및 선택된 파일 |
| chat status/kill | 없음 |
| Skill 선택 | 해당 Skill 본문만 |
| 동일 작업 계속 | 필요한 자료/Worker만 |
| createpost 원고 승인 | 필요한 DESIGNER Worker |
| 저장 직전 | 최신 Bridge·적용 Router·Skill·대상 버전 |
| 명시적 GUARD | GUARD Worker와 감사 범위 |

Yes는 저장 준비 동의, No는 현재 제안만 종료하고 이후 재제안 가능. 일반 대화·탐색·Skill 선택은 저장 승인이 아니다. 승인 없는 삭제·덮어쓰기 금지. SEARCH/EXECUTION/IDLE/GUARD에서는 쓰기 금지.

## GUARD Commands
| 명령어 | 용도 |
|---|---|
| guard init -all | 전체 감사 |
| guard init /BLOG | BLOG 감사 |
| guard init /BLOG/WRITER | WRITER 감사 |
| guard init /BLOG/AGENT.md | BLOG Router 감사 |
| guard init /AGENT.md | 루트 Bridge 감사 |
| guard init /GUARD.worker.md | GUARD Worker 감사 |
| guard init /DOC | DOC 감사 |
| guard init /SAVED_ | 대화 저장 구조·버전·인덱스 감사 |
| guard init /BRAINSTORMING | STRICT 진입·해제·질문 평가·선택 게이트 감사 |
| guard init "/DOC/BLOG_STRATEGY" | 특정 폴더 감사 |
| guard init /DOC/SKILL/storage.skill.md | 특정 Skill 감사 |
| guard init / guard --help | 대상 메뉴 (단독 guard init 또는 guard --help) |

GUARD는 저장소 루트 기준 읽기 전용이다. 대상 없는 호출은 메뉴만, 실제 대상 선택 시 감사. 번호 선택은 직전 메뉴에 한정. 조회 불가·잘못된 경로를 전체 감사로 대체하지 않는다. 변경은 별도 STORAGE Skill 승인으로 분리한다.

- `/BLOGGER_SITE/`는 독립 웹 개발 영역으로 전체·부분 GUARD 감사 및 감사 메뉴에서 제외한다. 직접 감사 요청은 SKIPPED(미평가)로 처리하며 공통 저장 승인 규칙은 유지한다. 개발·빌드 방법은 [Blogger Site](./BLOGGER_SITE/site/README.md)를 참고한다.

## 개발 메모
20261208-구글 Blogger을 추가해서 네이버 블로그 색인 할 수 있는 환경 만들기.(20261214_Completed)
20261214-구글 Blogger 템플릿 제작(Minkiya) 다양한 서비스를 한 곳에서 보는 솔루션.(Incomplete)
