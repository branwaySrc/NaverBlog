# FX Brief 1.1
매일 07:00 Asia/Seoul에 예약 에이전트가 시장 자료를 조사한다. 예약은 ChatGPT에서 관리하며 이 저장소 자체에는 수집 서비스가 없다. Node.js 22 이상, 의존 패키지 없음.
- ENGINE/fixtures/baseline.json은 변경 금지 기준 원고다. node ENGINE/build.mjs --baseline 으로 초기 HTML을 재현한다. DATA/2026-12-17.json은 초기 운영 원고이며 기준 해시 검증은 운영 DATA에 의존하지 않는다.
- 새 원고는 별도 임시 작업공간의 DATA/YYYY-MM-DD.json에 작성하고 node ENGINE/scripts/validate.mjs YYYY-MM-DD 를 실행한다. 통과한 ENGINE/dist/index.html만 날짜별 HTML로 복사한다. dist는 커밋하지 않는다.
- 내역은 DATA와 PUBLIC에 각각 누적한다. 당일 기존 한 쌍의 교체는 검수 및 별도 수동 최종 승인만으로 가능하며 예약은 신규 발행만 허용한다. 기존 버전은 Git에 보존한다. Vercel은 PUBLIC의 최신 날짜 HTML을 첫 화면으로 제공한다. 공개 페이지와 저장소에 인증 정보·개인정보를 넣지 않는다.
- 정상 진행은 수집 → 분석 → 렌더링 → 검수 → 별도 저장 모드 → 배포 확인 순서다. 실패하면 기존 게시물을 유지하고 원인과 누락 항목을 알린다.

## 관리 경로
terminal cd /forex → skill init forex → forex review. 저장은 skill init storage → forex publish. 경로는 이 문서 기준이다. DATA는 날짜별 원고, PUBLIC은 승인된 HTML 원본이다. Vercel은 Linux에서 PUBLIC의 날짜별 HTML만 소문자 public으로 복사한다. 대소문자를 구분하지 않는 환경에서 두 폴더를 함께 생성하지 않는다. ENGINE/dist는 임시 출력이다.
