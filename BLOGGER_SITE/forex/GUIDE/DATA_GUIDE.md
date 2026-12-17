# 입력 규격
DATA/2026-12-17.json과 같은 렌더링 필드에 audit을 추가한다. ENGINE/schema/briefing.schema.json 참조. date와 asOf는 KST 실행일과 실제 자료 마감 HH:MM이다. 기준 시각 이후 정보는 사용하지 않는다.
- audit.sources는 market, calendar, rates, yields, fx, ecb, positioning, news별 원문 배열이다. 각 원문은 url(HTTPS), asOf(실제 자료 기준일 YYYY-MM-DD), fields(뒷받침하는 필드·사실 목록)를 포함한다. audit.warnings에 지연·비거래일·결측 사유 기록. 출처 링크를 본문에도 반영한다.
- market은 DXY, CNH, US2Y, US10Y, SPX, IXIC, VIX, WTI, BRENT, GOLD, COPPER, CVOL, FED. 현지 종가·변화·단위를 명시한다. FedWatch는 회의·결정 방향·직전 비교일을 적는다. 선택 자료 미확보는 N/A로 표시하고 series 생략. 가짜 0 금지.
- 각국 중앙은행과 통계청 원문 우선. 8개 정책금리·직전 결정·향후 30일 발표·예상 및 국가별 2년물과 미국 차이(bp), 전일·전주 변화. 지난 24시간 결과와 다음 24시간 일정, 7일 주요 이벤트를 조사한다. events는 KST 당일만 사용하고 자정 밖은 날짜를 붙여 themes 또는 next에 넣는다. 예정 key/plan, 확인 중 wait, 완료 done, 시각 미정 tba. 이전·예상·실제와 단위를 구분한다.
- referenceRates는 ECB EUR 기준 동일한 8개 통화의 최근 공통 고시일과 1·5·20 고시일 전 자료다. EUR=1. 환율 강도는 build.mjs에서 28개 조합의 방향별 수익률을 상대 7개에 동일 가중한다.
- audit.bars는 각 페어별 일봉 배열이다. 동일 제공처·일봉 경계 사용. 오래된 순으로 마감봉 30개 이상과 관찰봉 1개, 각 행은 [YYYY-MM-DD,open,high,low,close]. 휴장 시 마지막 마감봉을 관찰봉으로 삼고 날짜 명시. ENGINE/scripts/calculate.mjs 결과를 volatility 표에 사용한다.
- CFTC TFF Futures Only 최신 공개 및 직전 보고서의 기준일·공개일 확인. Leveraged Funds와 Asset Manager/Institutional 구분. 순매수=매수−매도, 증감=현재−직전, 비율=순매수/미결제약정×100. USD 선행 페어의 방향에 주의한다.
