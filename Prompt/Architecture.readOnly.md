```mermaid
flowchart TD
    REF["Prompt/ref.md<br/>프로젝트 초기화"] --> AGENT["Prompt/AGENT.md<br/>작업 흐름 제어"]
    AGENT --> INPUT{"입력 유형 판단"}
    INPUT -->|자료 · 파일 · 초안| WRITER["WRITER 실행<br/>blog-writer.prompt.md 조회"]
    INPUT -->|완성 원고 직접 제공| DESIGNER["DESIGNER 실행<br/>blog-image-seo.prompt.md 조회"]
    WRITER --> REVIEW{"원고 제공 및 사용자 승인<br/>WAITING_APPROVAL"}
    REVIEW -->|False · 수정 요청| REVISE["WRITER 원고 수정"]
    REVISE --> REVIEW
    REVIEW -->|True · 승인| DESIGNER
    DESIGNER --> DONE["작업 완료<br/>이미지 · 키워드 · 해시태그"]
    classDef approval fill:#fef3c7,stroke:#d97706,color:#78350f;
    classDef execution fill:#dcfce7,stroke:#16a34a,color:#14532d;
    class REVIEW approval;
    class DESIGNER execution;
```
