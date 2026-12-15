# DATA_FORCAST 콘텐츠 발굴 및 생산 시스템

- 작성일: 2026-12-15 (Asia/Seoul)
- 상태: v0.1.0 / 신규 모듈 설계 기록, 구현 전
- 출처: 사용자와 ChatGPT의 DATA_FORCAST 설계 대화 및 DATA_FORCAST_MASTER_GUIDE.md
- 범위: 네이버 블로그 자체 운영, 사용자 수동 발행. 이 문서는 지식 기록이며 실행 지시·자동화 등록·권한 변경·발행 승인이 아니다.
- 기존 기준: [네이버 블로그 콘텐츠 운영 전략 v1.0](./%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EC%9A%B4%EC%98%81%20%EC%A0%84%EB%9E%B5%20v1.0.doc.md) 및 [네이버 블로그 데이터 기반 콘텐츠 수요 분석 및 예측 시스템 설계 v1.0](../%EC%9E%90%EB%8F%99%ED%99%94/%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%EB%8D%B0%EC%9D%B4%ED%84%B0%20%EA%B8%B0%EB%B0%98%20%EC%BD%98%ED%85%90%EC%B8%A0%20%EC%88%98%EC%9A%94%20%EB%B6%84%EC%84%9D%20%EB%B0%8F%20%EC%98%88%EC%B8%A1%20%EC%8B%9C%EC%8A%A4%ED%85%9C%20%EC%84%A4%EA%B3%84%20v1.0.doc.md)를 보존한다. 신규 제안은 승인·검증 전 기존 운영 기준을 대체하지 않는다.

## 1. 콘텐츠 목표

단순 뉴스 전달이 아니라 독자의 실무 결핍을 발견하여 비즈니스 문서·무료 디자인 도구·무료 양식·업무 효율 솔루션과 연결한다. 매일 10개 이상 기획하는 목표와 실제 발행량을 구분한다. 근거가 불충분하면 부족 사유를 기록한다. 기존 A/B/C 3:4:3(트렌드·전문 3, 기초·사무 4, 범용·문제해결 3)은 기존 전략으로 유지한다.

## 2. 데이터 수집 및 교차 분석

| 구간 | 분석 |
|---|---|
| 최근 24시간 | 새 뉴스·정책·업무 도구 발표 |
| 최근 7·30일 | 관심 변화·지속성 |
| 과거 3~5년 동일 시기 | 검색 추이·반복 이벤트(확보 가능한 경우) |
| 향후 7·30·90일 | 마감·시즌·정책 시행·연쇄 수요 |
| 최신 내부 통계 | 실제 독자 수요와 기존 콘텐츠 실적 |

후보 출처: [네이버 뉴스](https://news.naver.com/), [Google News](https://news.google.com/), [네이버 데이터랩](https://datalab.naver.com/), [Google Trends](https://trends.google.com/), [정책브리핑](https://www.korea.kr/), [국세청](https://www.nts.go.kr/), [고용노동부](https://www.moel.go.kr/), [기업마당](https://www.bizinfo.go.kr/), [KOSIS](https://kosis.kr/), [Product Hunt](https://www.producthunt.com/), [Microsoft 365 공식 블로그](https://www.microsoft.com/en-us/microsoft-365/blog/), [Google Workspace Updates](https://workspaceupdates.googleblog.com/). 절대 검색량은 기존 설계의 네이버 검색광고 API 등 실제 접근 가능 여부 검증 후 별도 수집한다.

뉴스 원문 전체 복제를 피하고 제목·요약·URL·발행일·사건일·수집 시각·실무 관련성을 기록한다. 동일 사건의 복수 기사 중복을 제거한다. 상대 검색 관심도는 절대 검색량과 다르며 동일 조회 조건에서 비교한다. 접근 불가 데이터는 명시한다.

### Macro–Micro 분석

```mermaid
flowchart LR
  T["현재 Trend"] --> M["Macro: 거시 변화"]
  H["History: 반복 패턴"] --> M
  S["Seasonal: 미래 이벤트"] --> M
  M --> A["Meso: 산업·직무 영향"]
  A --> B["Micro: 실무 결핍"]
  B --> K["Keyword: 검색 의도 검증"]
  K --> C["Solution: 무료 도구·서식·가이드"]

```

예시(가설): 창업지원사업 시즌 → 디자인·개발 외주 업무 증가 가능성 → 견적 및 계약 필요 → 프리랜서 계약서/견적서 검색 수요 검증 → 무료 서식 및 작성법. 뉴스만으로 검색 증가나 산업 호황을 단정하지 않는다. 각 단계의 근거, 반대 신호, 적용 시점 및 확인되지 않은 항목을 보존한다.

## 3. 후보 평가 및 선정

30~50개 후보 목표 → 실무 적합성 및 중복 검토 → 핵심 근거 검증 → 10개 이상 우선순위 선정. 평가 항목 확장안(기존 6항목 모델과 별도):

| 항목 | 배점 |
|---|---:|
| 현재 트렌드 | 15 |
| 상승 모멘텀 | 10 |
| 계절 적합성 | 10 |
| 과거 반복 수요 | 10 |
| 미래 이벤트 | 10 |
| 블로그 정체성 | 15 |
| 무료 서식 연결 | 10 |
| 솔루션 실용성 | 10 |
| SEO 기회 | 5 |
| 차별성 | 5 |

항목별 0~100 평가에 배점/100을 곱해 합산한다. 미확인 항목은 null/사유로 남기며 핵심 증거가 없으면 보류한다. 비교 가능한 커버리지·가중치 버전·근거 신뢰도를 보존한다. 이 점수는 검색량, 상위 노출 확률 또는 실제 유입 예측과 다르다. 기존 6항목 평가와 신규 10항목의 전환은 확정 전 미적용이다.

신규 세부 분류 예시(별도 운영 가설): 무료 서식 3, 무료 업무·디자인 도구 2, AI·자동화 2, 시즌 2, 정책·실무 1. 기존 A/B/C를 임의 대체하지 않고 주 카테고리와 보조 태그로 교차 분석한다. 동일 검색 의도의 제목만 변경한 중복 글을 피한다. 실제 제목·발행 기한 및 근거를 기록한다.

## 4. 콘텐츠별 결과물과 검토 보고서

```text
content/packages/<content_id>/
  MANIFEST.yaml
  01_STRATEGY.md
  02_RESEARCH.md
  03_KEYWORDS.yaml
  04_CONTENT.md
  05_IMAGE_BRIEF.yaml
  06_ASSET_BRIEF.yaml

```

발행 전 예측·검수·발행·실적은 공식 원본 폴더에 ID로 연결한다. 일일 종합 보고서는 10개 주제의 우선순위·카테고리·발행 권장 시점, 전체 시장 요약, 기회와 위험을 보여 준다. 개별 기획에는 다음을 담는다.

- 제작 목적, 선정 근거, Macro/Meso/Micro/Keyword/Solution 분석, 최신·시즌·과거 근거
- 핵심·연관·롱테일 키워드, 검색 의도, 기존 글 중복 및 경쟁 검토
- 제목, 목차, 본문, 무료 도구 이용 조건, 공식 출처, 제작할 자료와 주의사항
- 예상 성과의 지표·기간·범위·근거·불확실성 및 발행 권장 시점
- 이미지별 목적·삽입 위치·문구, 결과물 경로, 검수 항목 및 확인되지 않은 사항

본문은 기존 유형별 글쓰기 규격을 참고한다. 실무 문제→해결책→기능/조건→사용법→주의사항→공식 링크 및 키워드. 무료 이용 및 상업적 사용·재배포 권한을 구분한다. 제공할 무료 자료가 실제 제작·검증되지 않았다면 다운로드 가능하다고 단정하지 않는다.

### IMAGE_BRIEF 예시

```yaml
content_id: CNT-20261215-001
design_system_version: "1.0"
images:
  - id: IMG-001
    role: thumbnail
    purpose: 무료 예산 서식 안내
    headline: "부서별 예산계획서"
    subtext: "무료 엑셀 양식"
    size: {width: 1200, height: 1200}
    output: images/01_thumbnail.png
  - id: IMG-002
    role: asset_preview
    purpose: 실제 무료 자료 미리보기
    insert_after: section_02
    source: assets/budget.xlsx
    output: images/02_preview.png

```

크기와 파일명은 설계 예시이며 네이버 필수 규격이 아니다. 실제 프로그램 화면과 AI 생성 이미지를 구분한다. 기존 이미지 2장 기준은 보존하고 콘텐츠별 개수 확장은 추후 확정한다.

## 5. Chat-to-Codex 제작 및 사용자 발행

ChatGPT 원고·브리프·예측 기록 → GitHub 제작 요청 → Codex가 승인된 SHA의 파일을 읽고 로컬 제작 → 결과물 검증·영수증 → 사용자 검수·수정 → 직접 발행 → 실제 제목·URL·시각·변경사항을 콘텐츠 ID에 연결한다.

제작 요청은 job_id, content_id, input_commit_sha, input_paths, required_outputs, status, created_at, schema_version을 포함한다. 결과는 파일 경로·해시·도구 버전·소요 시간·검증 결과·실패 사유를 기록한다. 한글(HWP/HWPX)은 사용자 최신 의도이며 기존 Word 형식과의 변경은 실제 도구 검증 후 확정한다. 무료 다운로드 서식은 기존 사용자 직접 제작 원칙을 보존하며 Codex 지원은 선택지다. 사용자만 발행한다.

품질 확인: 사실·공식 URL·중복·검색 의도·라이선스·이미지와 본문 연결·문서 열림·수식 정확성·개인정보. 자동화 및 예약 환경은 미검증.

## 관련 모듈

- [DATA_FORCAST 통합 시스템 아키텍처](../%EC%9E%90%EB%8F%99%ED%99%94/DATA_FORCAST%20%ED%86%B5%ED%95%A9%20%EC%8B%9C%EC%8A%A4%ED%85%9C%20%EC%95%84%ED%82%A4%ED%85%8D%EC%B2%98.doc.md)
- [DATA_FORCAST 데이터 표준화 및 측정 체계](../%EC%9E%90%EB%8F%99%ED%99%94/DATA_FORCAST%20%EB%8D%B0%EC%9D%B4%ED%84%B0%20%ED%91%9C%EC%A4%80%ED%99%94%20%EB%B0%8F%20%EC%B8%A1%EC%A0%95%20%EC%B2%B4%EA%B3%84.doc.md)
- [DATA_FORCAST 네이버 블로그 통계 및 예측 개선 시스템](../%EC%9E%90%EB%8F%99%ED%99%94/DATA_FORCAST%20%EB%84%A4%EC%9D%B4%EB%B2%84%20%EB%B8%94%EB%A1%9C%EA%B7%B8%20%ED%86%B5%EA%B3%84%20%EB%B0%8F%20%EC%98%88%EC%B8%A1%20%EA%B0%9C%EC%84%A0%20%EC%8B%9C%EC%8A%A4%ED%85%9C.doc.md)
- [DATA_FORCAST 단계별 구축 매뉴얼](../%EC%8B%A4%ED%96%89%20%EB%A7%A4%EB%89%B4%EC%96%BC/DATA_FORCAST%20%EB%8B%A8%EA%B3%84%EB%B3%84%20%EA%B5%AC%EC%B6%95%20%EB%A7%A4%EB%89%B4%EC%96%BC.doc.md)
