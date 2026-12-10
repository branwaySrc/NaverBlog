## 구조화하기

1. AGENT.md: 최초 진입점의 역할, 실행 범위 및 작업 절차를 정의한다.
2. CHILDREN.md: STORAGE 모드에서 상위 AGENT가 저장 작업을 위임한 경우 해당 디렉터리와 지정된 하위 범위에 적용하는 작성 지침이다. 이 범위의 다른 문서는 기록·분석 대상으로만 취급한다(IGNORE는 조회 금지가 아닌 실행 금지). EXECUTION 모드에서는 선택된 AGENT가 호출한 Worker를 실행하며 CHILDREN.md를 실행 지침으로 적용하지 않는다. GUARD의 명시적 감사 호출은 별도 예외다.
3. ref.md / rootref.md: 초기 설정용 복사·붙여넣기 프롬프트다. rootref.md는 최소 Bootstrap으로 Terminal 명령어·세션 전환·Knowledge Detection·작업 위임만 담당한다. 저장·승인·갱신 검증은 루트 AGENT.md가 담당하며, BLOG/ref.md는 별도 EXECUTION 초기화를 담당한다.
4. GUARD.prompt.md: 사용자가 명시적으로 호출하는 읽기 전용 저장소 감사 프롬프트다. 명명, 구조, 참조, 지침 품질 및 실행 흐름을 검토하고 개선안을 보고한다.

## 파일 명명 규칙

| 파일명 패턴 | 역할 |
|---|---|
| `*.doc.md` | 일반 기록 및 지식 문서. 실행 지침으로 적용하지 않음 |
| `*.prompt.md` | 개별 AI 작업 프롬프트. EXECUTION AGENT가 호출할 때만 실행 (GUARD 예외) |
| `GUARD.prompt.md` | 루트 예약 감사 프롬프트. STORAGE에서 사용자 명시적 요청 시에만 호출 |
| `AGENT.md` | 실행 진입점 |
| `CHILDREN.md` | 하위 디렉터리 작성 지침 |
| `ref.md` | 프로젝트 초기 설정 |
| `rootref.md` | 경량 Bootstrap: Terminal 세션 및 지식 저장 제안 |
| `Architecture.readOnly.md` | 관리자용 구조 시각화. 실행 지침 아님 |
| `README.md` | 관리자용 안내 및 메모 |

- 일반 문서의 DOC) 접두사는 사용하지 않는다.
- 예약 파일명은 유지한다.
- GUARD는 별도 실행 모드나 상시 통제 규약이 아니다. 감사 중 파일 변경 및 콘텐츠 제작을 하지 않는다. 실제 수정은 STORAGE의 별도 승인 절차를 따른다.
- 파일명을 변경할 때 관련 내부 참조 경로도 함께 갱신한다.

## Terminal Session

STORAGE 프로젝트에 [rootref.md](./rootref.md)를 복사하여 사용한다. 새 대화는 GitHub를 조회하지 않는 INACTIVE 상태에서 시작하며, Terminal이 ACTIVE인 경우에만 [AGENT.md](./AGENT.md)의 저장·감사 업무를 진행한다. 아래는 관리자용 사용 안내다. 일반 대화와 지식 가치 판단은 세션 상태와 무관하게 GitHub 조회 없이 처리한다. 이미 로드된 AGENT는 저장소 관련 작업에서만 재사용한다.

| 명령어 | 기능 |
|---|---|
| `terminal init` | GitHub 및 최신 AGENT.md 로드, ACTIVE 전환 |
| `terminal kill` | GitHub 조회 및 저장소 지침 적용 중단 |
| `terminal reload` | ACTIVE에서 최신 AGENT.md 재조회 및 AGENT의 작업·승인 유효성 재확인 |
| `terminal status` | 현재 상태 출력 (조회 없음) |
| `terminal help` | 명령어 안내 (조회 없음) |

- 활성화 중 `terminal init`을 다시 입력하면 "이미 GitHub(https://github.com/branwaySrc/NaverBlog)를 참조하고 있어요."라고 안내하며 다시 조회하지 않는다.
- 명령어는 독립적인 입력으로 사용한다. 문장에 포함된 kill 등의 단어로 세션을 종료하지 않는다.

| 사용자 행동 | INACTIVE | ACTIVE |
|---|---|---|
| 일반 질문·아이디어 논의 | GitHub 조회 없음 | 일반 대화는 조회 없음 |
| 저장 가치가 있는 대화 | 필요 시 저장 제안 | 필요 시 저장 제안 |
| 저장 또는 GUARD 요청 | terminal init 안내 | 관련 파일만 조회 |
| 저장 제안 Yes | 초기화 후 저장 준비 | 재초기화 없이 저장 준비 |
| 저장 제안 No | 조회 없음, 제안 종료 | 추가 조회 없음, 제안 종료 |
| 실제 파일 변경 | 불가 | 별도 승인 및 최신 규칙·버전 확인 후 저장 |
| terminal kill | 상태 유지, 조회 없음 | INACTIVE 전환, 미사용 승인 무효화 |

## Lightweight Bootstrap — 참조 및 위임

| 상황 | 참조·처리 대상 |
|---|---|
| 일반 대화 및 지식 가치 판단 | rootref.md (GitHub 조회 없음) |
| terminal status / help / kill, 저장 제안 No | rootref.md (GitHub 조회 없음) |
| 최초 terminal init, INACTIVE에서 저장 제안 Yes | rootref.md → 최신 AGENT.md |
| ACTIVE에서 저장 제안 Yes 및 저장 준비 | 로드한 AGENT.md → 필요 파일 |
| 실제 저장 | AGENT.md → 최신 규칙·대상 버전 확인 → CHILDREN.md |
| GUARD 명시적 호출 | AGENT.md → 최신 GUARD.prompt.md |

rootref.md는 세션과 위임만 관리한다. 저장 승인, 변경 전 검증, 갱신 후 작업 유효성, 결과 확인은 AGENT.md의 책임이다. 일반 대화에서 AGENT·CHILDREN·GUARD를 반복 조회하지 않는다.

## Knowledge Detection Workflow

```mermaid
flowchart TD
    CHAT["일반 대화 · INACTIVE 또는 ACTIVE"] --> DETECT{"새로운 지식으로 저장할 가치가 있는가?"}
    DETECT -->|아니오| DONE["응답 종료 · 추가 조회 없음"]
    DETECT -->|예| OFFER["저장할 주제와 범위 제안<br/>Yes / No"]
    OFFER -->|No| DECLINE["현재 제안 종료 · 세션 유지<br/>이후 대화에서 저장 가치 재판단 가능"]
    OFFER -->|Yes| STATE{"Terminal ACTIVE?"}
    STATE -->|아니오| INIT["terminal init<br/>최신 AGENT.md 조회"]
    INIT -->|실패| FAIL["INACTIVE · 원인 안내<br/>저장 없음"]
    INIT -->|성공| CLASSIFY["AGENT · 분류 및 저장 계획"]
    STATE -->|예| CLASSIFY
    CLASSIFY --> APPROVE{"사용자 별도 저장 승인"}
    APPROVE -->|거절 또는 대기| HOLD["변경 없음"]
    APPROVE -->|승인| VALIDATE["최신 규칙 · 대상 버전 확인<br/>CHILDREN 작성 규칙 적용"]
    VALIDATE -->|중요한 변경| CLASSIFY
    VALIDATE -->|일치| SAVE["GitHub 저장 · 결과 검증"]
```

| 단계 | 실행 주체 | 처리 내용 | GitHub 접근 |
|---|---|---|---|
| 1. 일반 대화 | rootref.md | 일반 응답 제공 | 없음 |
| 2. Knowledge Detection | rootref.md | 독창성·재사용성·중요도 판단 | 없음 |
| 3. 저장 제안 | rootref.md | 저장할 주제 제시, Yes / No | 없음 |
| 4. No | rootref.md | 현재 제안만 종료, 이후 대화에서 재제안 가능 | 없음 |
| 5. Yes | rootref.md | INACTIVE이면 초기화, ACTIVE이면 재사용 | 초기화 시만 |
| 6. 저장 준비 | AGENT.md | 기존 문서 검토, 분류·파일명·저장 위치 제안 | 필요 파일만 |
| 7. 최종 승인 | 사용자 | 실제 저장 범위 승인 | 없음 |
| 8. 작성 및 저장 | AGENT.md / CHILDREN.md | 최신 규칙과 버전 확인, 작성·커밋·검증 | 필요 파일만 |

No는 현재 제안만 종료하며 이후 대화에서 다시 저장을 제안할 수 있다. Yes는 저장 준비 동의이며 실제 파일 변경 승인이 아니다. terminal kill은 이전 대화의 토큰을 물리적으로 삭제하지 않는다. 저장소 참조와 지침 적용을 논리적으로 중단하는 명령어다.

## GUARD Commands

Terminal이 ACTIVE인 STORAGE 프로젝트에서 사용하는 읽기 전용 감사 명령어다. INACTIVE에서는 terminal init을 먼저 사용한다. 실제 명령어 규격과 감사 범위는 [GUARD.prompt.md](./GUARD.prompt.md), 호출 규칙은 [AGENT.md](./AGENT.md)를 참조한다.

| 명령어 | 용도 |
|---|---|
| `guard init -all` | 전체 저장소 감사 |
| `guard init /BLOG` | BLOG 디렉터리 및 하위 경로 감사 |
| `guard init /BLOG/WRITER` | WRITER 디렉터리 감사 |
| `guard init /BLOG/AGENT.md` | BLOG 실행 지침 감사 |
| `guard init /AGENT.md` | 루트 AGENT 감사 |
| `guard init /GUARD.prompt.md` | GUARD 프롬프트 감사 |
| `guard init /DOC` | 전체 기록 문서 디렉터리 감사 |
| `guard init "/DOC/블로그 운영 전략"` | 블로그 전략 및 기록 디렉터리 감사 |
| `guard init` | 감사 대상 선택 메뉴 |
| `guard --help` | 사용법 및 선택 메뉴 |

- 위 경로는 예시이며 저장소 내 실제 파일 또는 디렉터리의 경로를 지정할 수 있다.
- "가드를 실행해줘"처럼 대상 없는 요청은 명령어 예시와 선택 메뉴를 표시한다. 유효한 명령어를 선택하면 지정 범위만 감사한다.
- ChatGPT에서 해석하는 명령어 형식이며 별도의 터미널 프로그램은 아니다.

## 개발 메모

20261208-구글 Blogger을 추가해서 네이버 블로그 색인 할 수 있는 환경 만들기.(Incomplete)
