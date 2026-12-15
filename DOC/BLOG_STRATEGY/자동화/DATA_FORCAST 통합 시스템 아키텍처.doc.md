# DATA_FORCAST 통합 시스템 아키텍처

- 작성일: 2026-12-15 (Asia/Seoul)
- 상태: v0.1.0 / 신규 모듈 설계 기록, 구현 전
- 출처: 사용자와 ChatGPT의 DATA_FORCAST 설계 대화 및 DATA_FORCAST_MASTER_GUIDE.md
- 범위: 네이버 블로그 자체 운영, 사용자 수동 발행. 이 문서는 지식 기록이며 실행 지시·자동화 등록·권한 변경·발행 승인이 아니다.
- 기존 기준: [네이버 블로그 콘텐츠 운영 전략 v1.0](../%EA%B2%80%EC%83%89%20%EB%85%B8%EC%B6%9C/%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EC%9A%B4%EC%98%81%20%EC%A0%84%EB%9E%B5%20v1.0.doc.md) 및 [네이버 블로그 데이터 기반 콘텐츠 수요 분석 및 예측 시스템 설계 v1.0](./%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%EB%8D%B0%EC%9D%B4%ED%84%B0%20%EA%B8%B0%EB%B0%98%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EC%88%98%EC%9A%94%20%EB%B6%84%EC%84%9D%20%EB%B0%8F%20%EC%98%88%EC%B8%A1%20%EC%8B%9C%EC%8A%A4%ED%85%9C%20%EC%84%A4%EA%B3%84%20v1.0.doc.md)를 보존한다. 신규 제안은 승인·검증 전 기존 운영 기준을 대체하지 않는다.

## 1. 목적과 역할

사용자 의도: 현재 뉴스·미래 시즌·과거 패턴을 교차 분석하여 매일 10개 이상의 실무 콘텐츠를 기획한다. 비즈니스 문서, 사무 작업, 무료 디자인 도구, 업무 솔루션 및 무료 서식을 독자의 실제 문제와 연결한다. 사용자가 콘텐츠와 이미지를 검수하여 네이버 블로그에 직접 발행하고 통계를 주기적으로 제공한다. ChatGPT는 예측과 성과 차이를 분석하고 다음 전략 및 필요한 데이터를 지휘한다.

| 주체 | 담당 | 경계 |
|---|---|---|
| ChatGPT | 외부 데이터 수집, 분석·기획·본문·이미지 브리프, 예측, 성과 분석·추가 데이터 요청 | 승인된 범위 내 분석; 필수 승인 우회 금지 |
| Codex Local | GitHub 원고 수신, 한글 문서 변환, 이미지 제작, 파일 검증 | 로컬 실행 환경과 도구 필요; 자동 발행 금지 |
| 사용자 | 검수·평가·수정·직접 발행·통계 전달 | 최종 편집·발행 권한 |
| GitHub | 기준·입력·원고·예측·상태·성과·이력 SSOT | 저장소는 실행 엔진이 아님 |
| 네이버 블로그 | 발행 및 실제 성과 발생 | 사용자 운영 |
| 스케줄러 | 시간·선행 작업 완료 기반 실행 | 실행 환경별 권한·지원 검증 |

## 2. 운영 흐름

```mermaid
flowchart TD
  A["뉴스·검색 트렌드·시즌·과거"] --> B["ChatGPT: 수집·분석·선정"]
  B --> C["전략·키워드·예측·본문·이미지 지시"]
  C --> D["GitHub SSOT: 원본·제작 요청"]
  D --> E["Codex Local: 문서·이미지 제작"]
  E --> F["사용자 검수·수정·수동 발행"]
  F --> G["네이버: 게시글 및 통계"]
  G --> H["ChatGPT: 정규화·예측 검증"]
  H --> I["추가 데이터 요청·전략 실험"]
  I --> D
  D --> B

```

10개 논리 계층: Data Source → Collection → Standardization → Intelligence → Decision Engine → Content Production → Quality Assurance → Publication → Performance Analytics → Feedback & Optimization. GitHub는 전 계층의 공식 원본을 관리한다. Bridge는 프로젝트 내 연결 계약을 의미하며 공통 기술 표준의 명칭은 아니다.

## 3. 16개 Bridge 계약 및 측정

| ID | Bridge | 입력 → 출력 | 측정 |
|---|---|---|---|
| B01 | Static Configuration | 운영 기준 → 버전 설정 | 변경 이력, 규격 일치 |
| B02 | Data Collection | 외부 출처 → 뉴스·검색·이벤트 기록 | 수집량·최신성·중복·출처 누락 |
| B03 | Data Intelligence | 수집 자료 → Trend·Seasonal·History | 관심도·반복성·D-Day·커버리지 |
| B04 | Content Opportunity | 분석 → 실무 문제·솔루션 후보 | 후보 수, 실무 적합도 |
| B05 | Decision & Scoring | 후보·기준·기존 글 → 선정 | 선정률, 점수 분포, 충돌률 |
| B06 | Forecast Intelligence | 선정·기존 실적 → 발행 전 예측 | 근거, 범위, 신뢰 수준 |
| B07 | Planning & Writing | 선정 → 전략·키워드·본문 | 완성률, 출처 충족률, 작성 시간 |
| B08 | Chat-to-Codex | 원고·브리프·Manifest → 작업 요청 | 인계 성공률, 버전 일치 |
| B09 | Local Production | 요청 → 문서·이미지·검증 결과 | 제작 시간, 파일 오류 |
| B10 | Quality Assurance | 결과물 → 사실·링크·라이선스·파일 검사 | 검증 통과율, 오류 |
| B11 | Human Review | 패키지 → 승인·수정·보류 | 승인률, 사용자 평가 |
| B12 | Manual Publication | 승인 자료 → 실제 URL·제목·시각 | 발행률, 지연 |
| B13 | Screenshot Ingestion | 통계 캡처 → 실제 관측값 | 판독률, 누락, 중복 |
| B14 | Forecast Evaluation | 예측·관측 → 오차 보고 | MAE, WAPE, 편향, 범위 적중률 |
| B15 | Data Request | 불확실성 → 추가 자료 요청 | 해결률, 정보 부족 감소 |
| B16 | Strategy Optimization | 실적·가설 → 개선·실험 | 전략별 성과, 변경 전후 품질 |

B09의 다운로드용 무료 서식 제작은 신규 선택지이다. 기존 기준은 사용자의 직접 제작이며 확정 전 유지한다. Bridge별 담당 Skill, 입력 경로, 출력 경로, 스키마, 성공·실패 조건, 다음 작업 및 승인 경계를 명시한다. 하나의 Agent가 여러 Skill을 실행할 수 있으며 Bridge 수와 Agent 수는 같을 필요가 없다.

### Bridge Contract 예시

```yaml
schema_version: "1.0"
bridges:
  - id: B08
    name: chat-to-codex
    depends_on: [B06, B07]
    input_required: [content_id, input_commit_sha, content_md, image_brief]
    output: production/jobs/<content_id>.yaml
    success_conditions: [schema_valid, input_files_exist]
    next: [B09]
  - id: B09
    name: local-production
    depends_on: [B08]
    output: production/receipts/<content_id>.yaml
    success_conditions: [required_files_exist, file_validation_passed]
    failure_state: production_failed
    next: [B10]
```

YAML은 설정 규격일 뿐 실제 실행에는 검증기와 Orchestrator가 필요하다. 현재 저장소의 AGENT.md, Router, *.skill.md 및 Global Gate를 변경하지 않는다. AGENTS.md 등 아래 경로는 별도 실행 환경을 위한 후보이며 현재 규칙을 대체하지 않는다.

## 4. SSOT 공식 원본 및 권장 논리 구조

| 경로 후보 | 공식 기록 |
|---|---|
| static/ | 블로그 정체성·디자인·작성·사용자 기준 |
| config/ 및 schemas/ | 출처·Bridge·평가·예측·KPI 설정 및 데이터 규격 |
| data/{news,trends,seasonal,historical}/ | 수집 데이터 |
| intelligence/ | Macro/Meso/Micro, 키워드, 기회 분석 |
| content/packages/ | ID별 원고 및 제작 브리프 |
| forecasts/content/ | 발행 전 예측 원본(최초 보존) |
| production/{jobs,receipts}/ | 제작 요청·결과·상태 |
| statistics/{raw,normalized,post_level}/ | 통계 관측; 원본 이미지 위치·해시 연결 |
| registry/ | 콘텐츠·키워드·발행 인덱스 |
| evaluation/ 및 feedback/ | 예측 비교·사용자 검수·추가 자료 요청·전략 |
| experiments/ | 실험 설계 및 결과 |
| reports/ 및 logs/ | 파생 보고서 및 실행 이력 |
| docs/decisions/ | ADR·변경 근거 |
| .agents/skills/ 및 .github/workflows/ | 실행 환경에 맞춘 Skill·워크플로 후보 |

데이터 원본과 재생성 가능한 인덱스를 구분한다. Git commit SHA와 스키마 버전을 기록하고, 동일 작업의 중복 실행을 방지한다. HWPX·이미지 등 대용량 파일은 로컬/별도 저장소/LFS 후보로 두고 위치·해시·검증 기록을 연결한다. 현재 NaverBlog 저장소는 공개이므로 실제 민감한 운영 통계·캡처 및 비밀정보는 비공개 저장 환경에 보관한다.

## 5. 실행·인계 원칙

```mermaid
stateDiagram-v2
  [*] --> discovered
  discovered --> analyzed
  analyzed --> selected
  selected --> ready_for_production
  ready_for_production --> producing
  producing --> produced
  producing --> production_failed
  produced --> validated
  validated --> review_pending
  review_pending --> revision_requested
  revision_requested --> ready_for_production
  review_pending --> approved
  review_pending --> rejected
  approved --> published
  published --> measured
  measured --> evaluated
```

data_missing, deferred 등 예외 상태 및 실패 사유도 기록한다. 상태는 실제 산출물 검증 후 전환한다. 예약 작업 및 GitHub Actions는 고정 시간 간격 대신 선행 작업 완료를 확인한다. AFK 감지나 20초 자동 승인을 전제로 하지 않는다. 신규 분석 자동화와 실제 저장·발행 권한은 별개이며 현재 저장소의 승인 게이트를 준수한다.

## 6. 기존 기준과 신규 제안 구분

- 기존 A/B/C 제작 비율 3:4:3, 일평균 순방문자 3,000명 목표는 기존 문서 기준이다. 신규 세부 분류와 예측 모델은 추가 설계이며 자동 변경하지 않는다.
- 기존 Word 원고·이미지 2장 및 사용자 직접 양식 제작 기준과 신규 한글(HWP/HWPX)·콘텐츠별 이미지 브리프 및 Codex 서식 제작 선택지를 구분한다.
- 현재 문서 저장만 수행한다. 실제 Agent, Skill, 워크플로, 예약 및 데이터 저장 환경은 아직 구현·검증 전이다.

## 관련 모듈

- [DATA_FORCAST 데이터 표준화 및 측정 체계](./DATA_FORCAST%20%EB%8D%B0%EC%9D%B4%ED%84%B0%20%ED%91%9C%EC%A4%80%ED%99%94%20%EB%B0%8F%20%EC%B8%A1%EC%A0%95%20%EC%B2%B4%EA%B3%84.doc.md)
- [DATA_FORCAST 콘텐츠 발굴 및 생산 시스템](../%EA%B2%80%EC%83%89%20%EB%85%B8%EC%B6%9C/DATA_FORCAST%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EB%B0%9C%EA%B5%B4%20%EB%B0%8F%20%EC%83%9D%EC%82%B0%20%EC%8B%9C%EC%8A%A4%ED%85%9C.doc.md)
- [DATA_FORCAST 네이버 블로그 통계 및 예측 개선 시스템](./DATA_FORCAST%20%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%ED%86%B5%EA%B3%84%20%EB%B0%8F%20%EC%98%88%EC%B8%A1%20%EA%B0%9C%EC%84%A0%20%EC%8B%9C%EC%8A%A4%ED%85%9C.doc.md)
- [DATA_FORCAST 단계별 구축 매뉴얼](../%EC%8B%A4%ED%96%89%20%EB%A7%A4%EB%89%B4%EC%96%BC/DATA_FORCAST%20%EB%8B%A8%EA%B3%84%EB%B3%84%20%EA%B5%AC%EC%B6%95%20%EB%A7%A4%EB%89%B4%EC%96%BC.doc.md)
