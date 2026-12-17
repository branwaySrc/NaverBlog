# FOREX Daily v1.0
MODE: EXECUTION
DIR: /BLOGGER_SITE/forex
SCOPE: /BLOGGER_SITE/FOREX_ENGINE 읽기, 당일 임시 산출물 제작·검수
기준 경로는 BLOGGER_SITE/FOREX_ENGINE이다. README.md, TEMPLATE.md와 필요한 가이드만 읽는다. main 원본과 기준 해시 불일치 시 중단한다.
forex today 및 forex update는 workers/collect.worker.md → analyze.worker.md → render.worker.md → validate.worker.md 순서로 실행한다. update도 기존 파일을 변경하지 않는다. forex review는 validate만 호출한다. 검수 후 임시 JSON과 HTML, 출처, 검수 기록을 반환한다. GitHub 쓰기·배포 금지.
