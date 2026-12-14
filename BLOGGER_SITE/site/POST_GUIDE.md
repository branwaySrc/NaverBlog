# Solution Post Guide v1.6

Blogger Simple 기반 솔루션 디렉터리의 게시글 작성 규격. 한 게시글은 한 솔루션을 소개한다.

## 작성 방법
- Blogger 제목: 솔루션 이름. 라벨: 실제 카테고리(예: Design, Development). 게시 상태: 게시 완료.
- 본문은 HTML 보기에서 아래 구조로 작성한다. 실제 이미지 URL, 설명, 가격 유형 및 공식 사이트로 교체한다.
- 앱 로고는 Blogger에 직접 업로드한 정사각형 이미지(권장 256×256px)를 사용한다. HTML 보기에서 해당 img에 class="app-icon"을 지정하고 app-summary 내부에, Jump Break 앞에 배치한다. 명시한 app-icon을 목록 로고로 우선 사용한다. 클래스가 없으면 Blogger firstImageUrl/thumbnailUrl을 사용한다(스크린샷도 첫 이미지일 경우 선택될 수 있음). 이미지가 없거나 실패하면 APP 대체 표시가 나타난다.
- app-summary 뒤에는 Blogger Jump Break(더보기)를 삽입한다. HTML 보기의 `<!--more-->` 또는 편집기 더보기 삽입 기능을 사용하고 저장 후 구분선이 유지되는지 확인한다.
- 선택 사항: app-summary 내부에 `<span class="app-developer">실제 개발사명</span>`을 추가하면 상세 프로필에 표시된다. 개발사를 모르면 생략한다. 목록의 짧은 소개는 app-description에 별도로 지정한다.
- 선택 사항: app-summary 내부에 `<span class="app-platform">Web, Windows, macOS</span>`을 추가한다. 실제 지원 환경만 작성하고 모르면 생략한다. app-pricing, app-category, app-platform은 app-summary의 직접 자식 요소로 작성한다.
- 선택 사항: app-summary의 직접 자식에 `<span class="app-language">한국어, 영어</span>`을 작성한다. 실제 지원 언어만 적는다. 추가 정보는 app-detail 안의 `<dl class="app-info">`에 dt/dd 쌍으로 직접 작성할 수 있다.
- 스크린샷과 상세 이미지는 Jump Break 뒤의 app-detail에만 배치한다. app-description에는 짧은 소개 문장만 적는다. 가격은 확인된 실제 유형(Free, Freemium, Paid 등)만 적는다. 확인되지 않은 경우 app-pricing 요소를 생략한다. 카테고리 탐색은 Blogger 라벨을 기준으로 한다.

## 본문 예시
```html
<div class="app-summary">
  <img class="app-icon" src="https://example.com/icon.png" alt="솔루션 이름" />
  <p class="app-description">솔루션의 핵심 기능을 한두 문장으로 소개합니다.</p>
  <span class="app-developer">실제 개발사명</span>
  <span class="app-category">Design</span>
  <span class="app-pricing">Freemium</span>
  <span class="app-platform">Web, Windows, macOS</span>
  <span class="app-language">한국어, 영어</span>
</div>
<!--more-->
<div class="app-detail">
  <section>
    <h2>스크린샷</h2>
    <div class="app-screenshots">
      <figure>
        <img src="https://example.com/screenshot.png" alt="사용 화면" />
        <figcaption>사용 화면 설명</figcaption>
      </figure>
      <img src="https://example.com/screenshot-2.png" alt="두 번째 사용 화면" />
    </div>
  </section>
  <section>
    <h2>소개</h2>
    <p>솔루션에 대한 실제 상세 설명을 작성합니다.</p>
  </section>
  <section>
    <h2>주요 기능</h2>
    <ul><li>확인된 기능을 작성합니다.</li></ul>
  </section>
  <section>
    <h2>추가 정보</h2>
    <dl class="app-info">
      <dt>기타 정보</dt><dd>확인된 실제 정보</dd>
    </dl>
  </section>
  <p><a class="app-visit" href="https://example.com/">공식 사이트 방문</a></p>
</div>
```
예시 URL과 정보는 게시 전에 실제 값으로 교체한다. 게시글에 별도 JavaScript나 인라인 CSS를 넣지 않는다.

## 표시 정책
- PC 목록/검색/라벨/보관함: Blog1의 원래 반복문을 사용한다. 카드 제목·URL은 Blogger 데이터에서 가져온다. Jump Break가 있으면 목록용 본문을 숨겨 둔 상태에서 app-icon·app-description·app-pricing을 추출하고 카드에는 로고 1개와 텍스트만 표시한다. 클래스 없는 글은 이미지·메타데이터·상세 영역을 제외한 본문 텍스트를 요약한다. 추출은 목록 전용이며 상세 본문을 수정하지 않는다. JavaScript가 비활성화된 경우 Blogger 첫 이미지와 제공된 snippet을 표시한다. 숨긴 본문의 이미지가 브라우저에서 다운로드될 수 있으므로 스크린샷은 반드시 Jump Break 뒤에 배치한다.
- Jump Break 없는 기존 글: Blogger가 snippet을 제공하면 요약을 표시하며, 없는 경우 제목·이미지·상세 링크를 유지한다. 전체 본문을 목록에 추가 로딩하지 않는다.
- 상세 및 정적 페이지: 원래 Blog1 본문·댓글 렌더링을 그대로 사용한다. app-summary가 있는 글에 한해 기존 제목·로고·요약·가격·공식 사이트 링크를 앱 프로필로 재배치한다. 실제 로고가 없거나 실패하면 로고 공간을 생략한다. 유효한 절대 HTTP(S) 주소의 app-visit 링크만 상단으로 이동하며 없는 항목은 생성하지 않는다. PC에서는 우측, 768px 미만에서는 프로필 아래 전체 너비로 배치한다. app-developer가 있으면 간략한 소개 아래에 표시한다. JavaScript 없이도 기존 제목과 본문은 표시된다. 일반 글은 프로필로 변환하지 않는다.
- 제품 정보(Detail 02): 프로필 아래 가격 유형, 카테고리, 지원 환경 순으로 실제 등록된 항목만 표시한다. 기존 app-pricing, app-category와 신규 app-platform을 이동해 중복 표시하지 않는다. 명시적인 카테고리 값이 없으면 현재 게시글의 기본 footer에 표시된 rel=tag 라벨명을 사용하고, 라벨이 표시되지 않으면 카테고리를 생략한다. 라벨 링크와 댓글은 원래 위치에 유지한다. 모든 값이 없으면 정보 영역도 생성하지 않는다. JavaScript가 없으면 작성한 원문이 그대로 표시된다.
- 스크린샷(Detail 03): app-detail 내부 section에 app-screenshots를 배치하고, 각 직접 자식에 이미지 한 장씩 작성한다(img, figure와 선택적 figcaption, 이미지 링크 또는 Blogger separator 허용). 이미지가 한 장이면 일반 이미지로, 여러 장이면 PC 최대 2장씩 보이는 가로 목록과 모바일 좌우 스와이프로 표시한다. 화면에 모두 들어가면 이동 버튼을 숨긴다. 이미지 또는 별도 확대 버튼으로 네이티브 dialog를 열고, 화살표·Escape·닫기 버튼으로 조작할 수 있다. 기존 이미지 링크는 유지하며 링크가 있는 이미지에는 별도 확대 버튼을 제공한다. 원본 비율, 캡션 및 alt를 유지한다. 이미지가 없는 전용 섹션은 숨기되 다른 본문이 있는 섹션은 보존한다. 복잡한 다중 이미지 래퍼나 JavaScript 비활성화 환경은 기존 그리드/본문을 유지한다. 실제 이미지 주소를 사용하고 외부 라이브러리를 넣지 않는다.
- 본문 및 추가 정보(Detail 04): app-detail의 기존 section, 제목, 문단, 기능 목록을 읽기 쉽게 정리하며 기존 댓글 엔진과 본문 링크를 유지한다. 제품 프로필·정보에서 실제 개발사, 카테고리, 가격 유형, 지원 플랫폼, 선택적 app-language(직접 자식의 평문), 유효한 공식 사이트 링크를 하단 추가 정보로 표시한다. 기존 dl.app-info가 있으면 직접 작성한 dt/dd 항목을 우선하고 같은 이름을 추가하지 않는다. 복잡하거나 여러 개의 app-info 구조는 원문을 보존한다. 값이 없는 항목과 생성할 정보가 없는 자동 섹션은 생략한다. JavaScript 없이 작성한 정보는 원문 그대로 표시된다.
- Blogger 네이티브 모바일 모드: 기존 mobile-index-post 및 상세 렌더링을 보존한다. 모바일 요약 데이터와 가격 표시 여부는 Blogger 제공 범위에 따른다.
- 추천 위젯은 원본 그대로 유지한다. 추천글과 일반 목록의 중복을 강제 제거하지 않는다.
- 실제 Blogger에서 글 1개/복수, Jump Break/일반 글, 이미지·라벨 없음, 상세, 검색, 라벨, 모바일, 페이지 이동을 확인한다.
