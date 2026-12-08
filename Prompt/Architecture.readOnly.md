```mermaid
flowchart TD
    REF["Prompt/ref.md<br/>프로젝트 초기화"] --> AGENT["Prompt/AGENT.md<br/>작업 흐름 제어"]
    AGENT --> IDLE["IDLE · 입력 대기"]
    IDLE --> INPUT{"입력 유형 및 요청 범위"}
    INPUT -->|자료 · 주제 · 초안| WRITER["WRITING<br/>blog-writer.prompt.md 조회"]
    INPUT -->|확정 원고 직접 제공| DESIGNER["DESIGNING<br/>blog-image-seo.prompt.md 조회"]
    INPUT -->|필수 입력 부족| NEED["필요 정보 확인"] --> IDLE
    WRITER --> SCOPE{"원고 작성 완료<br/>전체 제작인가?"}
    SCOPE -->|원고만| DONE["COMPLETED<br/>요청 결과물 모두 제공"]
    SCOPE -->|전체 제작| REVIEW{"WAITING_APPROVAL<br/>원고 제공 · 사용자 승인"}
    REVIEW -->|False · 수정 요청| REVISE["REVISING · 원고 수정"]
    REVISE --> REVIEW
    REVIEW -->|불명확 · 관련 없는 요청| REVIEW
    REVIEW -->|True · 현재 원고 승인| DESIGNER
    DESIGNER --> RESULT{"요청 범위 결과물 확인"}
    RESULT -->|모두 제공| DONE
    RESULT -->|일부 미완료| PARTIAL["PARTIAL<br/>완료 · 미완료 구분"]
    RESULT -->|제공 불가| FAILED["FAILED<br/>원인 보고"]
    WRITER -. 필수 오류 .-> ERROR{"제공한 요청 결과물 존재?"}
    REVISE -. 필수 오류 .-> ERROR
    DESIGNER -. 필수 오류 .-> ERROR
    ERROR -->|있음| PARTIAL
    ERROR -->|없음| FAILED
    ACTIVE["진행 중인 작업"] -. 사용자 취소 .-> CANCELLED["CANCELLED<br/>승인 초기화"]
    ACTIVE -. 명확한 신규 작업 .-> RESET["이전 승인 · 결과물 연결 초기화"]
    DONE -->|신규 작업| RESET
    CANCELLED -->|신규 작업| RESET
    PARTIAL -->|신규 작업| RESET
    FAILED -->|신규 작업| RESET
    RESET --> IDLE
    PARTIAL -->|재시도 요청| RETRY{"미완료 단계 및 승인 확인"}
    FAILED -->|재시도 요청| RETRY
    RETRY -->|원고 단계| WRITER
    RETRY -->|수정 필요| REVISE
    RETRY -->|승인 필요| REVIEW
    RETRY -->|유효한 확정 원고| DESIGNER
    classDef approval fill:#fef3c7,stroke:#d97706,color:#78350f;
    classDef execution fill:#dcfce7,stroke:#16a34a,color:#14532d;
    classDef exception fill:#fee2e2,stroke:#dc2626,color:#7f1d1d;
    class REVIEW approval;
    class DESIGNER,DONE execution;
    class PARTIAL,FAILED,CANCELLED exception;
```
