```mermaid
flowchart TD
    REF["/rootref.md<br/>유일한 초기 설정"] -->|terminal init| BRIDGE["/AGENT.md · IDLE"]
    BRIDGE -->|terminal cd /BLOG| ROUTER["BLOG/AGENT.md · IDLE"]
    ROUTER -->|skill init createpost| SKILL["SKILL/createpost.skill.md<br/>EXECUTION"]
    SKILL --> IDLE["IDLE · 입력 대기"]
    IDLE --> SCOPE["Request Scope<br/>ARTICLE · THUMBNAIL · BODY_IMAGE_1 · BODY_IMAGE_2 · SEO_KEYWORDS · HASHTAGS"]
    SCOPE --> INPUT{"필수 입력 및 범위 확인"}
    INPUT -->|부족 · 불명확| NEED["필요 정보 확인"] --> IDLE
    INPUT -->|ARTICLE 포함| WRITER["WRITING<br/>blog-writer.worker.md 조회"]
    INPUT -->|ARTICLE 제외| CONFIRM{"확정 원고 확보?"}
    CONFIRM -->|아니오| NEED
    CONFIRM -->|예| DESIGNER["DESIGNING<br/>blog-image-seo.worker.md 조회<br/>미완료 요청 항목만 실행"]
    WRITER --> NEXT{"DESIGNER 요청 항목 존재?"}
    NEXT -->|없음| DONE["COMPLETED<br/>모든 요청 항목 완료"]
    NEXT -->|있음| REVIEW{"WAITING_APPROVAL<br/>현재 원고 승인"}
    REVIEW -->|False · 수정 요청| REVISE["REVISING · 원고 수정"]
    REVISE --> NEXT
    REVIEW -->|불명확 · 관련 없는 요청| REVIEW
    REVIEW -->|DESIGNER 범위 제외 · ARTICLE 완료| DONE
    REVIEW -->|True · 현재 원고 승인| REMAIN{"미완료 DESIGNER 항목?"}
    REMAIN -->|있음| DESIGNER
    REMAIN -->|없음| DONE
    DESIGNER --> RESULT{"요청 항목별 결과물 및 검증 수준 충족?"}
    RESULT -->|모두 완료| DONE
    RESULT -->|일부 완료| PARTIAL["PARTIAL<br/>완료 · 미완료 구분"]
    RESULT -->|완료 없음| FAILED["FAILED<br/>원인 보고"]
    WRITER -. 필수 오류 .-> ERROR{"완료된 요청 항목 존재?"}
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
    PARTIAL -->|재시도| RETRY{"원고 또는 검증 요구 변경?"}
    FAILED -->|재시도| RETRY
    RETRY -->|원고 변경| UPDATE["REVISING · 승인 초기화 및 원고 수정"]
    UPDATE --> RECHECK["수정 원고 기준 기존 결과물 유효성 재검토"]
    RECHECK --> REVIEW
    RETRY -->|검증 요구 변경| REVALIDATE["변경 요구 충족 여부 재검토<br/>불충족 항목 미완료"]
    RETRY -->|변경 없음| RESUME{"남은 항목 및 승인 확인"}
    REVALIDATE --> RESUME
    RESUME -->|원고 미완료| WRITER
    RESUME -->|승인 필요| REVIEW
    RESUME -->|확정 원고 · DESIGNER 미완료| DESIGNER
    RESUME -->|미완료 없음| DONE
    classDef approval fill:#fef3c7,stroke:#d97706,color:#78350f;
    classDef execution fill:#dcfce7,stroke:#16a34a,color:#14532d;
    classDef exception fill:#fee2e2,stroke:#dc2626,color:#7f1d1d;
    class REVIEW approval;
    class DESIGNER,DONE execution;
    class PARTIAL,FAILED,CANCELLED exception;
```
