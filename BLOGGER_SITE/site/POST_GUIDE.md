# Solution Post Guide v1.0

Blogger Simple 기반 솔루션 디렉터리의 게시글 작성 규격. 한 게시글은 한 솔루션을 소개한다.

## 작성 방법
- Blogger 제목: 솔루션 이름. 라벨: 실제 카테고리(예: Design, Development). 게시 상태: 게시 완료.
- 본문은 HTML 보기에서 아래 구조로 작성한다. 실제 이미지 URL, 설명, 가격 유형 및 공식 사이트로 교체한다.
- 첫 이미지는 정사각형 앱 로고를 사용한다. Blogger가 제공하는 firstImageUrl/thumbnailUrl을 카드의 대표 이미지로 사용하며 없으면 APP 대체 표시가 나타난다.
- app-summary 뒤에는 Blogger Jump Break(더보기)를 삽입한다. HTML 보기의 `<!--more-->` 또는 편집기 더보기 삽입 기능을 사용하고 저장 후 구분선이 유지되는지 확인한다.
- 가격은 확인된 실제 유형(Free, Freemium, Paid 등)만 적는다. 확인되지 않은 경우 app-pricing 요소를 생략한다. 카테고리 탐색은 Blogger 라벨을 기준으로 한다.

## 본문 예시
```html
<div class="app-summary">
  <img class="app-icon" src="https://example.com/icon.png" alt="솔루션 이름" />
  <p class="app-description">솔루션의 핵심 기능을 한두 문장으로 소개합니다.</p>
  <span class="app-category">Design</span>
  <span class="app-pricing">Freemium</span>
</div>
<!--more-->
<div class="app-detail">
  <h2>소개</h2>
  <p>솔루션에 대한 실제 상세 설명을 작성합니다.</p>
  <h2>주요 기능</h2>
  <ul><li>확인된 기능을 작성합니다.</li></ul>
  <h2>사용 화면</h2>
  <img src="https://example.com/screenshot.png" alt="사용 화면" />
  <p><a class="app-visit" href="https://example.com/">공식 사이트 방문</a></p>
</div>
```
예시 URL과 정보는 게시 전에 실제 값으로 교체한다. 게시글에 별도 JavaScript나 인라인 CSS를 넣지 않는다.

## 표시 정책
- PC 목록/검색/라벨/보관함: Blog1의 원래 반복문을 사용한다. 카드 제목·URL·첫 이미지·라벨은 Blogger 데이터에서 가져온다. Jump Break가 있으면 목록용 본문을 사용하며 app-icon·app-category 중복 및 app-detail은 카드에서만 숨긴다. 가격·소개는 본문에 있는 경우 표시한다.
- Jump Break 없는 기존 글: Blogger가 snippet을 제공하면 요약을 표시하며, 없는 경우 제목·이미지·라벨·상세 링크를 유지한다. 전체 본문을 목록에 추가 로딩하지 않는다.
- 상세 및 정적 페이지: 원래 Blog1 본문·댓글 렌더링을 그대로 사용한다. app-summary와 app-detail은 모두 표시한다.
- Blogger 네이티브 모바일 모드: 기존 mobile-index-post 및 상세 렌더링을 보존한다. 모바일 요약 데이터와 가격 표시 여부는 Blogger 제공 범위에 따른다.
- 추천 위젯은 원본 그대로 유지한다. 추천글과 일반 목록의 중복을 강제 제거하지 않는다.
- 실제 Blogger에서 글 1개/복수, Jump Break/일반 글, 이미지·라벨 없음, 상세, 검색, 라벨, 모바일, 페이지 이동을 확인한다.
