# DATA_FORCAST 데이터 표준화 및 측정 체계

- 작성일: 2026-12-15 (Asia/Seoul)
- 상태: v0.1.0 / 신규 모듈 설계 기록, 구현 전
- 출처: 사용자와 ChatGPT의 DATA_FORCAST 설계 대화 및 DATA_FORCAST_MASTER_GUIDE.md
- 범위: 네이버 블로그 자체 운영, 사용자 수동 발행. 이 문서는 지식 기록이며 실행 지시·자동화 등록·권한 변경·발행 승인이 아니다.
- 기존 기준: [네이버 블로그 콘텐츠 운영 전략 v1.0](../%EA%B2%80%EC%83%89%20%EB%85%B8%EC%B6%9C/%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EC%9A%B4%EC%98%81%20%EC%A0%84%EB%9E%B5%20v1.0.doc.md) 및 [네이버 블로그 데이터 기반 콘텐츠 수요 분석 및 예측 시스템 설계 v1.0](./%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%EB%8D%B0%EC%9D%B4%ED%84%B0%20%EA%B8%B0%EB%B0%98%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EC%88%98%EC%9A%94%20%EB%B6%84%EC%84%9D%20%EB%B0%8F%20%EC%98%88%EC%B8%A1%20%EC%8B%9C%EC%8A%A4%ED%85%9C%20%EC%84%A4%EA%B3%84%20v1.0.doc.md)를 보존한다. 신규 제안은 승인·검증 전 기존 운영 기준을 대체하지 않는다.

## 1. 데이터 계층 및 명칭

| 계층 | 기록 대상 | 장점 |
|---|---|---|
| Static Configuration | 정체성·디자인·작성·검수·반복 이벤트 기준 | 공통 기준 버전 관리 |
| Dynamic | 뉴스·검색·신규 도구·정책·일정 | 최신 소재 발굴 |
| Historical | 과거 검색·이벤트·성과 | 반복성 및 기준 실적 |
| Forecast | 발행 전 예상 지표·범위·근거 | 사전 판단 검증 |
| Statistics | 실제 관측 조회수·방문자·검색어·인기글 | 실적 측정 |
| Feedback | 사용자 평가·가설·데이터 요청·실험 | 전략 개선 |

기존 문서의 사용자 정의 STATIC은 실제 블로그 통계라는 의미로 유지한다. 신규 설계에서 정적 설정을 Static Configuration으로 명시하여 혼용을 피한다. 실제 경로·명칭은 구현 단계에서 확정한다.

## 2. 구성요소와 도입 효과

| 요소 | 역할 | 장점 / 우선순위 |
|---|---|---|
| Markdown | 사람과 AI가 읽는 원고·보고서 | 기본 |
| YAML·Front Matter | 설정 및 문서 속성 | 날짜·상태·ID 자동 분류 / 기본 |
| JSON·JSONL | 구조화 데이터 교환, 이력 누적 | 자동 조회·검증 / 기본 |
| CSV | 표 형태 수치 | 엑셀 통계 / 후속 |
| JSON Schema | 필드·자료형·필수 조건 정의 | 누락/형식 자동 검출 / 기본 |
| Data Dictionary | 지표·단위·분모·의미 정의 | 해석 통일 / 기본 |
| Unique ID·Metadata | 콘텐츠·실행·출처·관측 식별 | 연결 추적 / 기본 |
| Taxonomy·Ontology | 분류 및 개념 관계 | 카테고리 비교·연관 소재 / 관계는 확장 |
| Data Lineage | 출처·입력 SHA·가공 이력 | 근거 재현 / 기본 |
| Versioning·ADR·Changelog | 규격·Skill·결정 버전 | 변경 전후 비교 |
| Manifest·Bridge Contract | 산출물 및 인계 계약 | 누락·버전 불일치 검출 |
| State Machine·Queue | 작업 상태 및 대기열 | 진행률·실패 추적 |
| Retry·Checkpoint | 실패 재시도 및 복구 | 중단 후 재개 |
| Idempotency·Concurrency | 중복 실행 및 동시 충돌 제어 | 중복 산출 방지 |
| Observability·Evals·Golden Dataset | 로그와 기준 사례 | 품질 회귀 검증 |
| SQLite·DuckDB·Parquet | 파일 기반 대량 분석 | 효율적인 집계 |
| Embedding·RAG·Vector DB | 유사 문서 검색 | 대규모 소재 중복 검토 |
| Knowledge Graph | 개념 간 관계 | 뉴스→업무→솔루션 |
| Backtesting·Dashboard | 과거 검증·시각화 | 예측 개선·운영 상황 확인 |

YAML은 실행 프로그램이 아니다. 스키마 검증과 실제 검색/실행은 별도 구현이 필요하다. 스키마 유효성은 사실 정확성을 보장하지 않는다. 추후 분석 DB는 GitHub의 원본에서 재생성 가능하게 설계한다.

## 3. Static Configuration 후보

| 기준 | 파일명 후보 |
|---|---|
| 블로그 목적·대상 | BLOG_IDENTITY.yaml, TARGET_AUDIENCE.yaml |
| 브랜드·문체·플랫폼 | BRAND_GUIDELINE.md, WRITING_STYLE.md, NAVER_CONTENT_RULES.md |
| 디자인·이미지 | DESIGN_SYSTEM.yaml, IMAGE_SPEC.yaml |
| 콘텐츠 분류·키워드 | CONTENT_TAXONOMY.yaml, KEYWORD_POLICY.yaml |
| 평가·예측·성과 | SCORING_RULES.yaml, FORECAST_RULES.yaml, KPI_DEFINITION.yaml |
| 검수·사용자 기준 | QUALITY_CHECKLIST.yaml, USER_PREFERENCES.yaml, REVIEW_POLICY.yaml |
| 반복 이벤트 | EVENT_CALENDAR.yaml |

반복 이벤트의 정의와 연도별 공식 확정 일정은 분리한다. 설정 변경은 버전·사유·승인 기록을 남긴다. 기존 운영 규칙과 충돌 시 임의 교체하지 않는다.

## 4. 데이터 계약 및 YAML Front Matter

```yaml
---
schema_version: "1.0"
content_id: CNT-20261215-001
run_id: RUN-20261215-001
document_type: content_plan
status: selected
created_at: "2026-12-15T07:00:00+09:00"
category: business_templates
primary_keyword: "부서별 예산계획서 엑셀"
search_intent: download
source_ids: []
source_urls: []
input_commit_sha: null
signals:
  trend_index: null
  momentum_7d: null
  seasonal_index: null
  historical_recurrence: null
  event_date: null
  data_confidence: null
scoring:
  version: "1.0"
  opportunity_score: null
forecast_id: null
production:
  skill_version: null
  model: null
  started_at: null
  finished_at: null
  api_cost_usd: null
quality:
  fact_check: pending
  schema_validation: pending
  license_check: pending
publication_id: null
---

```

예시 ID와 날짜는 설명용이다. 예측·실적·검수 원본은 각각 별도 파일에서 ID로 연결하고 중복 저장을 피한다. null은 미측정/미확인, 0은 실제 관측값 0이다. 누락 사유와 확인 상태를 기록한다. 사실·AI 평가·가설·예측·사용자 평가를 분리한다. 숫자의 기간·단위·분모·지역·기기·검색 조건을 기록한다.

## 5. 데이터 추가와 측정 가능성

| 추가 필드 | 측정할 수 있는 것 |
|---|---|
| content_id + 게시글 ID/URL | 기획→발행→실적 연결 |
| source_id + 원문 URL | 출처별 발굴·검증 성과 |
| 기사 발행/이벤트/수집 시각 | 최신성·수집 지연 |
| 이벤트일 + 발행일 | 시즌 선점 효과 |
| 검색 조회 조건 + 시계열 | 동일 조건 트렌드 비교 |
| 선정 점수·제외 사유 | 필터 품질(미발행 후보의 실적은 미관측) |
| 최초 제목·실제 제목 | 운영자 수정률 |
| 작업 시작·종료·오류 | 제작 시간·실패·재시도율 |
| 모델·Skill·규칙 버전 및 SHA | 변경 전후 품질 |
| 토큰·비용(관측 가능 시) | 생산 비용 및 효율 |
| 사용자 평가·수정 사유 | 만족도·품질 병목 |
| 동일 경과일 글별 조회수 | 예측 오차·코호트 비교 |
| 실제 검색어·유입 경로 | 검색 의도·유입 구조 |
| 자료 유형·파일 검증 | 자료별 품질·수요 |
| 실제 다운로드·외부 이동(계측 시) | 브릿지 전환 성과 |
| 업데이트 날짜 및 전후 실적 | 기존 글 개선 효과 탐색 |

## 6. 지표·데이터 품질 및 보안

초기 KPI: 선정 수, 제작 완료 수, 사용자 승인률, 실제 발행 수, D+7/D+30 조회수, 검색 유입 관측값, 예측 MAE/WAPE. 조회수와 순방문자, 검색 유입을 혼합하지 않는다. 원본과 파생 리포트를 분리하고 동일 관측의 재수집을 합산하지 않는다. 공개 저장소에는 설계·예시만 기록하며 실제 운영 캡처/통계·개인정보·API 키·토큰은 적합한 비공개 환경에서 관리한다.

공식 참고: [YAML](https://yaml.org/), [JSON Schema](https://json-schema.org/). 실제 실행 환경의 파서·검증기 및 지원 범위는 확인 필요.

## 관련 모듈

- [DATA_FORCAST 통합 시스템 아키텍처](./DATA_FORCAST%20%ED%86%B5%ED%95%A9%20%EC%8B%9C%EC%8A%A4%ED%85%9C%20%EC%95%84%ED%82%A4%ED%85%8D%EC%B2%98.doc.md)
- [DATA_FORCAST 콘텐츠 발굴 및 생산 시스템](../%EA%B2%80%EC%83%89%20%EB%85%B8%EC%B6%9C/DATA_FORCAST%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EB%B0%9C%EA%B5%B4%20%EB%B0%8F%20%EC%83%9D%EC%82%B0%20%EC%8B%9C%EC%8A%A4%ED%85%9C.doc.md)
- [DATA_FORCAST 네이버 블로그 통계 및 예측 개선 시스템](./DATA_FORCAST%20%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%ED%86%B5%EA%B3%84%20%EB%B0%8F%20%EC%98%88%EC%B8%A1%20%EA%B0%9C%EC%84%A0%20%EC%8B%9C%EC%8A%A4%ED%85%9C.doc.md)
- [DATA_FORCAST 단계별 구축 매뉴얼](../%EC%8B%A4%ED%96%89%20%EB%A7%A4%EB%89%B4%EC%96%BC/DATA_FORCAST%20%EB%8B%A8%EA%B3%84%EB%B3%84%20%EA%B5%AC%EC%B6%95%20%EB%A7%A4%EB%89%B4%EC%96%BC.doc.md)
