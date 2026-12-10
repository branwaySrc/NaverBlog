# RSS 기반 블로그 자동화 전략

## 목적
- 네이버 블로그 신규 글의 링크를 Blogger에 자동 노출하여 구글의 원본 URL 발견을 유도.

## 자동화 구조

```mermaid
flowchart TD
    A[네이버 블로그 신규 글 발행] --> B[RSS Feed]
    B --> C[Blogger Feed 가젯]
    B --> D[IFTTT]
    C --> E[최신 글 목록 자동 갱신]
    D --> F[Blogger 신규 게시글 자동 발행]
    E --> G[Blogger]
    F --> G
    H[Search Console 사이트맵 제출] --> I[구글 크롤링]
    G --> I
    I --> J[네이버 원본 URL 발견 유도]
```

## 방식 비교

| 구분 | Feed 가젯 | IFTTT |
|---|---|---|
| 난이도 | 낮음 | 보통 |
| 자동 업데이트 | 가능 | 가능 |
| 과거 글 누적 | 미지원 | 가능 |
| 신규 게시글 생성 | 없음 | 글마다 자동 생성 |

## 실행 절차
- 공통: 네이버 RSS 공개 설정 확인. 주소 형식: `https://rss.blog.naver.com/블로그아이디.xml`.
- Feed 가젯: Blogger → 레이아웃 → 가젯 추가 → 피드 → RSS URL 입력 → 저장.
- IFTTT: RSS Feed의 New feed item → Blogger의 Create a post → 제목 `{{EntryTitle}}`, 본문 `<a href="{{EntryUrl}}">{{EntryTitle}}</a>` → 활성화.
- Search Console: Blogger의 `sitemap.xml` 제출.

## 검토 사항
- Feed 가젯의 최대 표시 개수(제안: 5개), IFTTT 무료 플랜 및 연동 지원 여부는 설정 시 확인.
- IFTTT의 글별 자동 발행은 기존 전략의 목록당 15~20개 링크 누적 방식과 다름. 누적 자동화는 Make 등 별도 검토.
- 원문에 제공된 URL 변환 JavaScript는 정상 변환이 확인되지 않아 제외.
- 사이트맵 제출은 URL 발견을 돕지만 색인 및 검색 노출을 보장하지 않음.

관련 문서: [구글 색인 및 검색 노출 전략](../검색%20노출/구글%20색인%20및%20검색%20노출%20전략.doc.md)

출처: 사용자가 전달한 Google AI 대화 내용.
