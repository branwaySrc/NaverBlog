## 구조화하기

1. AGENT.md: 최초 진입점의 역할, 실행 범위 및 작업 절차를 정의한다.
2. CHILDREN.md: STORAGE 모드에서 상위 AGENT가 저장 작업을 위임한 경우 해당 디렉터리와 지정된 하위 범위에 적용하는 작성 지침이다. 이 범위의 다른 문서는 기록·분석 대상으로만 취급한다(IGNORE는 조회 금지가 아닌 실행 금지). EXECUTION 모드에서는 선택된 AGENT가 호출한 Worker를 실행하며 CHILDREN.md를 실행 지침으로 적용하지 않는다. GUARD의 명시적 감사 호출은 별도 예외다.
3. ref.md / rootref.md: 프로젝트 DIR 및 AGENT 진입점을 지정하는 초기 설정용 복사·붙여넣기 프롬프트다.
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
| `rootref.md` | 루트 프로젝트 초기 설정 |
| `Architecture.readOnly.md` | 관리자용 구조 시각화. 실행 지침 아님 |
| `README.md` | 관리자용 안내 및 메모 |

- 일반 문서의 DOC) 접두사는 사용하지 않는다.
- 예약 파일명은 유지한다.
- GUARD는 별도 실행 모드나 상시 통제 규약이 아니다. 감사 중 파일 변경 및 콘텐츠 제작을 하지 않는다. 실제 수정은 STORAGE의 별도 승인 절차를 따른다.
- 파일명을 변경할 때 관련 내부 참조 경로도 함께 갱신한다.

## GUARD Commands

STORAGE 프로젝트에서 사용하는 읽기 전용 감사 명령어다. 실제 명령어 규격과 감사 범위는 [GUARD.prompt.md](./GUARD.prompt.md), 호출 규칙은 [AGENT.md](./AGENT.md)를 참조한다.

| 명령어 | 용도 |
|---|---|
| `guard init -all` | 전체 저장소 감사 |
| `guard init /BLOG` | BLOG 디렉터리 및 하위 경로 감사 |
| `guard init /BLOG/WRITER` | WRITER 디렉터리 감사 |
| `guard init /BLOG/AGENT.md` | BLOG 실행 지침 감사 |
| `guard init /AGENT.md` | 루트 AGENT 감사 |
| `guard init /GUARD.prompt.md` | GUARD 프롬프트 감사 |
| `guard init "/블로그 운영 전략"` | 전략 및 기록 디렉터리 감사 |
| `guard init` | 감사 대상 선택 메뉴 |
| `guard --help` | 사용법 및 선택 메뉴 |

- 위 경로는 예시이며 저장소 내 실제 파일 또는 디렉터리의 경로를 지정할 수 있다.
- "가드를 실행해줘"처럼 대상 없는 요청은 명령어 예시와 선택 메뉴를 표시한다. 유효한 명령어를 선택하면 지정 범위만 감사한다.
- ChatGPT에서 해석하는 명령어 형식이며 별도의 터미널 프로그램은 아니다.

## 개발 메모

20261208-구글 Blogger을 추가해서 네이버 블로그 색인 할 수 있는 환경 만들기.(Incomplete)
