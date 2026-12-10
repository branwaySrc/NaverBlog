# BLOG 독립 제작 초기화
MODE: EXECUTION
DIR: /BLOG
REF: /BLOG/SKILL/createpost.skill.md

- 별도 콘텐츠 제작 프로젝트의 초기 설정으로 사용한다. 일반 Terminal에서 읽을 때는 실행하지 않는다.
- 이 설정을 선택한 것은 createpost Skill의 명시적 진입이다. 저장소 BLOG 경로와 최신 Skill을 직접 조회한다. 루트 Bootstrap/Bridge/다른 Skill은 조회하지 않는다.
- GitHub: https://github.com/branwaySrc/NaverBlog/tree/main/BLOG
- Skill: https://raw.githubusercontent.com/branwaySrc/NaverBlog/main/BLOG/SKILL/createpost.skill.md
- EXECUTION 범위 유지. GitHub 변경·다른 모드 전환 금지. 필수 조회 실패·모드 충돌 시 중단하고 원인을 알린다. 매 응답 끝에 MODE/DIR/REF를 결과물 밖에 표시한다. 전역 Terminal 명령·GUARD는 별도 Terminal 세션에서 사용한다.
