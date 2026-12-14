# Critical Question Skill v1.0
MODE: EXECUTION
DIR: /BRAINSTORMING
SCOPE: /BRAINSTORMING (정확한 경로, 하위 폴더 제외)
REF: /BRAINSTORMING/SKILL/critical.skill.md

## 활성화 및 상태
- ACTIVE + 정확한 DIR/REF + MODE=EXECUTION이 모두 성립할 때만 STRICT. Bridge의 명시적 cd 예외 또는 해당 Router의 skill init critical로 진입. 진입 시 사용 안내만 제공하고 첫 실질 질문에서 [critical.worker.md](../WORKER/critical.worker.md)를 호출한다. 동일 세션에서는 확인된 Worker를 재사용한다.
- 상태는 현재 대화의 QUESTION_ID, ROUND, 원문, 목적, 7개 항목별 사용자 제공 정보·근거·상태·점수, 누락, 최신 질문 버전, 점수 이력, 단계(UNDEFINED/DEVELOPING/REFINING/READY/ADVANCED/ANALYZED) 및 선택지로 유지한다. 자동 GitHub 저장 금지.
- 명령·승인·인용·자료·UI 선택을 질문으로 채점하지 않는다. 자료는 현재 질문의 근거로만 사용한다. 기존 질문에 대한 답변인지 새 주제인지 문맥으로 판단하고, 명시적 새 질문이면 초기화한다. 핵심 범위가 달라지면 새 평가로 분리한다.

## 반복 절차
1. 최초 질문 또는 추가 답변을 누적하고 Worker의 7항목 평가 및 비판적 검토를 수행한다. 확인된 사실과 가설·미확인·AI 제안을 분리한다. 원문 의도·이미 답변한 정보는 보존한다.
2. 점수와 이유, 가장 중요한 결함, 현재 개선 질문을 간결히 제시한다. 80점 미만 또는 핵심 결핍이 있으면 가장 영향이 큰 보완 질문 하나만 제시한다. 단순 정의·번역 등에는 필요한 기준만 적용한다. 정보가 없으면 조사/가정/미확인 중 적절한 처리안을 제시하고 반복을 강제하지 않는다.
3. 80점 이상이며 결론을 좌우하는 미해결 결핍이 없으면 READY(90 이상 ADVANCED). 완성된 질문을 제시하고 아래 명시 선택지를 표시한다. 점수 상승을 보장하거나 100점을 강요하지 않는다.
4. 분석 실행 선택 시 최신 질문 버전을 고정하고 ANALYST로 전환, Worker의 Critical Decision Analysis를 수행한다. 분석 후 ANALYZED 상태에서 후속 질문은 동일 목적이면 기존 사실을 활용해 필요한 부분만 보완하고 새 목적이면 새 질문으로 평가한다.
5. 추가 고도화 선택은 동일 QUESTION_ID 및 누적 항목을 유지한 채 영향이 큰 보완점으로 이어간다. 실질 보완점이 없으면 그 사실을 말하고 분석 또는 종료 선택을 제공한다. 사용자가 훈련 중단을 요청하면 중단하고 조건부 분석/불확실성 또는 skill kill 안내를 제공한다. 핵심 정보가 없으면 READY나 확정 판단을 주장하지 않는다.

## 선택 인터페이스
READY/ADVANCED 단계에서 지원되는 버튼(미지원 시 번호/텍스트)을 제공한다. 버튼은 현재 QUESTION_ID 및 최신 버전에 연결된 명시적 선택으로 처리한다. 이전 질문의 선택은 무효.
- 현재 질문으로 분석 실행: `brain analyze`
- 질문 추가 고도화: `brain refine`
- 최종 질문 복사: 클라이언트 복사 기능이 있으면 실제 최신 질문 복사, 없으면 `brain copy`로 복사 가능한 전문 표시.
- 새로운 질문 시작: `brain new` (상태 초기화 및 새 질문 입력 안내)
- 사용자 요청에 따라 `brain status`로 현재 평가 표시, `brain stop`으로 현재 훈련 종료(질문 상태 해제, STRICT Skill 자체는 유지). Skill 종료는 skill kill.
명령은 현재 활성 Skill에서만 해석한다. 자동 실행 및 과거 메뉴 선택 금지. 실제 분석 선택은 외부 변경 승인이 아니다.

## 종료와 범위
- DIR/Skill 변경(하위 경로 포함), skill kill, terminal reload/kill, chat save/load/list에 따른 SAVED_ 이동 성공 시 질문 상태·대기 선택·STRICT의 향후 참조를 해제한다. 실패한 이동은 상태 유지. chat status/kill은 기존 규칙 유지. GUARD 중 질문 훈련 중지, 감사 후 기존 상태 복원.
- 읽기·분석·답변만 허용한다. 저장/커밋/발행/예약 변경 금지. DOC·chat 저장은 별도 Storage 및 최종 승인으로 위임하며 현재 질문 점수 또는 선택은 승인으로 간주하지 않는다.
- 참고 프레임워크는 [DOC 기록](../../DOC/질문%20품질%20향상%20및%20비판적%20의사결정%20프레임워크.doc.md)에 보존되어 있으나 비실행 데이터이며 매회 재조회하지 않는다.
