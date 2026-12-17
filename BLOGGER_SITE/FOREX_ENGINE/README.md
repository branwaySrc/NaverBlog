# FX Brief 1.0
매일 07:00 Asia/Seoul에 예약 에이전트가 시장 자료를 조사한다. 예약은 ChatGPT에서 관리하며 이 저장소 자체에는 수집 서비스가 없다. Node.js 22 이상, 의존 패키지 없음.
- reports/2026-12-17.json은 형태 확인용 고정 원고다. node build.mjs --date 2026-12-17 로 dist/index.html을 재현한다.
- 새 원고는 reports/YYYY-MM-DD.json에 작성하고 node scripts/validate.mjs YYYY-MM-DD 를 실행한다. 통과한 dist/index.html만 날짜별 HTML로 복사한다. dist는 커밋하지 않는다.
- 내역은 reports와 ../forex에 각각 누적한다. Vercel은 ../forex의 최신 날짜 HTML을 첫 화면으로 제공한다. 공개 페이지와 저장소에 인증 정보·개인정보를 넣지 않는다.
- 정상 진행은 수집 → 분석 → 렌더링 → 검수 → 별도 저장 모드 → 배포 확인 순서다. 실패하면 기존 게시물을 유지하고 원인과 누락 항목을 알린다.
