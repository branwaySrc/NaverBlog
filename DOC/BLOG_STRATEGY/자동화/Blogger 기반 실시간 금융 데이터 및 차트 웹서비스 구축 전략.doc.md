# Blogger 기반 실시간 금융 데이터 및 차트 웹서비스 구축 전략

- 기록일: 2026-12-21
- 상태: 기술 설계 제안, 구현 및 검증 전

## 1. 사용자 목적
- 기존 ChatGPT 예약 브리핑 → GitHub 업데이트 → Vercel 배포 구조에서 Vercel 의존도를 줄인다.
- Blogger에서 가격 변동, 실시간 데이터, 인터랙티브 차트와 일일 브리핑을 함께 제공한다.
- 기존 ChatGPT 구독료를 제외한 추가 월 운영비 0원을 목표로 한다.

## 2. 기술 구성 제안

| 계층 | 기술 |
|---|---|
| 호스팅·CMS | Blogger, Post 및 Page |
| 프론트엔드 | HTML, CSS, JavaScript |
| 데이터 저장 | GitHub JSON 및 날짜별 기록 |
| 자동화 | GitHub Actions |
| 인증 | GitHub Secrets, Google OAuth |
| 콘텐츠 발행 | Blogger API v3 |
| 수익화 | AdSense (승인 및 정책 준수 조건) |

## 3. 차트 후보

| 도구 | 활용 |
|---|---|
| [TradingView Widgets](https://www.tradingview.com/widget/) | 시세·금융 차트 삽입, 종목별 지연 가능 |
| [Lightweight Charts](https://tradingview.github.io/lightweight-charts/) | 캔들스틱·거래량, 별도 데이터 필요 |
| [Chart.js](https://www.chartjs.org/) | 일반 통계·경제지표 |
| [Apache ECharts](https://echarts.apache.org/) | 복합 차트·히트맵 |

## 4. 금융 데이터 API 후보

| API | 데이터 |
|---|---|
| [Binance](https://developers.binance.com/) | 암호화폐 시세 |
| [Coinbase](https://docs.cdp.coinbase.com/) | 암호화폐 시세 |
| [CoinGecko](https://www.coingecko.com/en/api) | 암호화폐 시장 정보 |
| [Frankfurter](https://frankfurter.dev/) | 일별 기준 환율, 실시간 아님 |
| [FRED](https://fred.stlouisfed.org/docs/api/fred/) | 미국 경제지표 |
| [한국은행 ECOS](https://ecos.bok.or.kr/) | 국내 경제통계 |
| [Alpha Vantage](https://www.alphavantage.co/) | 주식·환율 |

후보 목록이며 최신 무료 할당량, CORS, 시세 지연, 인증 방식, 상업적 이용 및 재배포 권한은 미검증이다.

## 5. 하이브리드 아키텍처

```mermaid
flowchart TD
    A[ChatGPT 예약 브리핑] --> B[GitHub 데이터 저장소]
    C[금융·경제 API] --> D[GitHub Actions 수집]
    D --> B
    B --> E[GitHub Actions 발행]
    E --> F[Blogger API]
    F --> G[Blogger 고정 페이지 및 날짜별 글]
    B --> H[공개 가능한 JSON]
    H --> I[Blogger JavaScript 차트]
    J[공개 실시간 API 또는 위젯] --> I
    G --> K[Blogger 금융 웹사이트]
    I --> K
```

- 직접 연결: 브라우저 요청이 허용되고 비밀 키가 필요 없는 API를 Fetch 또는 WebSocket으로 연결한다.
- 주기적 수집: 인증키는 GitHub Secrets에 보관하고 공개 허용 데이터만 JSON으로 제공한다. 비공개 저장소의 인증정보를 브라우저에 노출하지 않는다.
- GitHub Actions는 초 단위 상시 실시간 수집 서버를 대체하지 못한다.

## 6. 자동 배포 제안
1. 기존 예약 작업이 브리핑을 생성하고 GitHub에 커밋한다.
2. GitHub Actions가 데이터 변경을 감지하고 JSON 또는 Markdown을 HTML로 변환한다.
3. Google OAuth 갱신 토큰을 Secrets로 관리하여 Blogger API로 최신 고정 페이지를 갱신한다.
4. 날짜별 게시글을 신규 발행하거나 기존 글을 수정하여 중복을 방지한다.
5. 발행 결과와 실행 로그를 확인한다.

고정 페이지와 날짜별 게시글을 병행하는 방식은 AI의 제안이며 사용자 확정 구현안은 아니다.

## 7. 확장 후보
- 환율 및 금융 계산기, 암호화폐 모니터링
- 글로벌 경제지표 대시보드, 경제 캘린더
- 일일 금융시장 브리핑, 과거 금융 데이터 조회

## 8. 한계 및 검증 사항
- Blogger는 자체 서버 측 연산 및 비밀 키 보관 기능을 제공하지 않는다. Next.js 서버 기능이나 회원 인증 등이 필요하면 별도 설계가 필요하다.
- Blogger API는 콘텐츠 갱신에 활용하며 XML 테마는 최초 수동 설치하는 구조를 제안한다.
- 무료 운영은 API·GitHub Actions 할당량과 이용 정책을 준수하고 유료 서비스 및 별도 도메인을 사용하지 않는 조건이다. 영구 무료나 실시간 시세 재배포를 보장하지 않는다.
- 실제 Vercel 소스코드와 서버 의존성, 기존 예약 작업의 커밋 방식, API 최신 이용 조건은 확인하지 않았다. 이전 및 자동화는 아직 구현하지 않았다.

## 9. 기술 자료 및 관련 지식
- [Blogger API v3](https://developers.google.com/blogger/docs/3.0/reference)
- [GitHub Actions 요금 안내](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [Blogger 기반 멀티 웹서비스 구축 및 운영 전략](../검색%20노출/Blogger%20기반%20멀티%20웹서비스%20구축%20및%20운영%20전략.doc.md)
- [Blogger 기반 애드센스 수익형 웹사이트 구축 전략](../검색%20노출/Blogger%20기반%20애드센스%20수익형%20웹사이트%20구축%20전략.doc.md)
- [Google Drive 및 Codex 기반 Blogger 자동화 구축 가이드](Google%20Drive%20및%20Codex%20기반%20Blogger%20자동화%20구축%20가이드.doc.md)
