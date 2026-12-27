# Blogger Site Style Guide

Version: 1.4 — Industrial Editorial Blue
Scope: /BLOGGER_SITE/site/**
Reference: [App Store Web](https://apps.apple.com/) · [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)

이 문서는 Industrial Editorial Blue를 독자적인 디자인 정체성으로 정의한다. App Store의 정보 구조와 탐색 편의성은 참고하되 시각적 표현을 그대로 복제하지 않는다. 실제 Apple CSS에서 추출한 수치가 아니며 Apple의 브랜드·독점 디자인 자산을 사용하지 않는다. UI/UX 변경 시 이 문서를 단일 기준으로 사용하고, 규격 변경은 사용자 승인을 받는다.

## 1. Design Principles
- Content First: 솔루션의 이름, 설명, 로고 및 콘텐츠를 중심으로 구성한다.
- Neutral Dark: 채도가 낮은 무채색 UI를 유지한다. Accent는 클릭 가능한 요소와 활성 상태에 제한한다.
- High Density: 효율적인 정보 배열을 우선하며 불필요하게 큰 카드와 여백을 피한다.
- Visual Hierarchy: 크기·굵기·명도로 정보의 중요도를 구분한다.
- Minimal Decoration: 불필요한 테두리, 그림자, 장식 및 애니메이션을 최소화한다.

### Brand Identity
- 정밀한 개발 도구 인터페이스와 디지털 매거진의 편집 디자인을 결합한다.
- 단일 브랜드 Accent는 #0064FF이며 상태별 파생 색상만 UI에 사용한다.
- 직선적인 그리드, 작은 모서리, 얇은 구분선, 좌측 활성 인디케이터를 특징으로 한다.
- Sans-serif 본문과 Monospace 메타데이터를 결합한다.
- 일반 블로그가 아닌 독립적인 솔루션 탐색 플랫폼으로 구성한다.

## 2. Color Tokens
모든 UI 색상은 CSS 변수로 관리한다. 컴포넌트에서 임의의 HEX 색상이나 중복 토큰을 선언하지 않는다. 브랜드 이미지 및 에디토리얼 대표 이미지는 예외다.

```css
:root {
  color-scheme: dark;
  --color-background: #111113;
  --color-sidebar: #19191c;
  --color-surface: #27272b;
  --color-hover: #2c2c2e;
  --color-border: #38383e;

  --text-primary: #f5f5f7;
  --text-secondary: #a1a1a6;
  --text-tertiary: #8e8e93;
  --text-disabled: #636366;

  --color-accent: #0064ff;
  --color-accent-hover: #0055dd;
  --color-accent-active: #0048bb;
  --color-accent-subtle: #10223d;
  --color-accent-text: #7daeff;
  --color-accent-foreground: #ffffff;
  --color-success: #30d158;
  --color-warning: #ffd60a;
  --color-error: #ff453a;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Malgun Gothic", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
  --radius-button: 4px;
  --radius-card: 6px;
  --radius-icon: 8px;
}
```

- Background: 페이지 전체. Sidebar: 고정 탐색 영역. Surface: 입력·보조 영역. Hover: 상호작용 상태.
- Primary: 제목 및 주요 본문. Secondary: 설명. Tertiary: 메타데이터. Disabled: 비활성 요소에만 사용.
- Accent: 브랜드 및 주요 버튼 배경, 선택 표시. Hover/Active: 버튼의 상태별 배경. Subtle: 선택 상태의 은은한 배경.
- Accent Text: 다크 배경 위 링크, 작은 텍스트, 방향 아이콘 및 포커스 표시. 작은 텍스트에 --color-accent를 직접 사용하지 않는다.
- Accent Foreground: 주요 Accent 버튼과 선택된 칩 위의 흰색 전경. 상태별 배경과 대비를 확인한다.
- Semantic 색상은 실제 의미가 있는 상태에만 사용한다. 브랜드 색상으로 혼용하지 않는다.

## 3. Typography
시스템 Sans-serif 폰트 스택(--font-family)을 제목·본문·탐색에 사용한다. 인덱스, 분류, 짧은 영문 메타데이터에는 --font-mono를 사용한다. 한글은 가독성을 위해 Sans-serif 폴백을 허용한다. 외부 폰트 및 외부 리소스 사용을 허용한다. 프로젝트 목적과 디자인에 따라 선택하며 라이선스, 보안, 성능, 비용 및 호환성을 검토한다. 외부 폰트 사용 시 시스템 폰트 폴백을 유지한다.

| Role | Size | Weight | Line height |
|---|---:|---:|---:|
| Page title | 32px | 700 | 1.2 |
| Hero title | 28px | 700 | 1.2 |
| Section title | 22px | 650 | 1.3 |
| Card title | 16px | 600 | 1.4 |
| Navigation | 17px | 500 | 1.4 |
| Sidebar brand | 20px | 700 | 1.4 |
| Sidebar category heading | 14px | 600 | 1.4 |
| Sidebar search | 16px | 400 | 1.4 |
| Body | 14px | 400 | 1.6 |
| Caption | 12px | 400 | 1.4 |
| Metadata | 11px | 500 | 1.4 |

위 유형을 재사용한다. 제목은 계층적으로 구성하고 색상만으로 의미를 전달하지 않는다. 시스템 폰트가 특정 굵기를 지원하지 않으면 브라우저의 폴백을 허용한다.

## 4. Layout & Spacing
| Element | Specification |
|---|---|
| Sidebar width | 260px |
| Sidebar padding | 16px |
| Main content padding | 32px |
| Main content max width | 1440px |
| Section gap | 32px |
| Grid gap | 24px |
| Navigation height | 최소 48px |
| Navigation icon | 22 × 22px |
| Sidebar brand mark | 40 × 40px |
| Search height | 최소 44px (모바일 검색 버튼도 최소 44px) |

- 기본 여백 단위는 4px이며 4, 8, 12, 16, 24, 32, 48, 64px를 사용한다. 규정된 요소 치수와 1px 구분선 등은 여백 규칙과 별개다.
- 탐색 영역은 왼쪽, 주요 콘텐츠는 오른쪽에 배치한다. 추천 영역과 일반 솔루션 목록을 구분한다.
- 추천 영역은 비대칭 에디토리얼 그리드(넓은 메인 콘텐츠와 좁은 보조 콘텐츠)를 사용하고, 좁은 화면에서는 단일 열로 전환한다. 실제 콘텐츠가 없으면 빈 카드나 허위 추천을 만들지 않는다.
- 가로 스크롤을 유발하지 않도록 컨테이너와 그리드가 유연하게 축소되어야 한다.

| Viewport | Sidebar | Solution grid |
|---|---|---|
| 1440px 이상 | Fixed | 3열 |
| 1024–1439px | Fixed | 2열 |
| 768–1023px | Drawer | 2열 |
| 768px 미만 | Drawer | 1열 |

## 5. Components

### Solution Card
| Element | Specification |
|---|---|
| Icon | 64 × 64px |
| Icon radius | 8px, --radius-icon |
| Card radius | 6px, --radius-card |
| Text gap | 4px |
| Icon/text gap | 12px |
| Row padding | 12px 0 |
| Background | --color-sidebar (compact card) 또는 Transparent (list row) |
| Border / divider | 1px, --color-border |
| Shadow | None |
| CTA | 4px radius 버튼 또는 방향 아이콘이 포함된 상세보기 링크 |

- 아이콘, 제목, 짧은 설명, 실제 가격 유형/분류 등 메타데이터, 상세보기 CTA의 순서로 구성한다.
- 로고가 없으면 중립적인 대체 아이콘을 사용한다. 솔루션 그리드에는 얇은 테두리와 6px 모서리의 컴팩트 카드를 허용하고, 목록형에서는 투명 배경과 구분선을 사용한다. 모든 콘텐츠를 불필요한 카드로 감싸지 않는다.
- 텍스트 영역은 길이에 맞게 줄바꿈하거나 적절히 제한하되 상세보기에서 전체 정보를 확인할 수 있도록 한다.
- 일반 솔루션 목록과 추천·에디토리얼 콘텐츠를 시각적으로 구분한다. 에디토리얼에는 짧은 Monospace 인덱스(예: 01 / EDITORIAL), 제목, 설명, 명확한 CTA를 사용한다. 필요 시 상단에 얇은 Accent 선을 적용한다. 에디토리얼 대표 이미지와 실제 솔루션 브랜드 이미지에는 색상 및 그라데이션을 허용한다.

### Home Visual Polish — 홈 목록 전용 예외
- 홈(`.ms-home`)의 솔루션 아이콘, 추천 아이콘, 네이티브 모바일 썸네일은 기존 64px 크기를 유지하고 14px 모서리와 1px 대각선 그라데이션 테두리를 적용한다. 좌상단은 밝고 우하단은 어둡게 마감하며 기존 색상 토큰을 혼합한다. 그림자 및 광택 효과는 추가하지 않는다. `--radius-home-icon`, `--home-icon-edge-light`, `--home-icon-edge-dark`는 홈 전용 토큰이다.
- 홈 목록의 상세보기 CTA만 흰색(`--color-accent-foreground`) 배경과 브랜드 블루(`--color-accent`) 전경, pill(`--radius-home-cta: 999px`), 굵기 650, 좌우 여백 16px을 사용한다. 기본 높이는 최소 36px, 모바일은 최소 44px. Hover/Active는 `--text-primary` 배경과 Accent 상태별 전경을 사용한다.
- 이 예외는 홈 목록의 해당 요소에만 적용한다. 검색·카테고리·상세페이지 및 기타 버튼/이미지의 기존 규격은 유지한다. Native 모바일 목록에 독립적인 CTA가 없는 경우 기존 링크를 보존한다.

### Buttons
- Primary: --color-accent 배경, --color-accent-foreground 전경. Hover/Active는 대응하는 Accent 토큰을 사용한다. 예: Visit Website.
- Secondary: --color-hover 배경, --color-accent-text 전경. 예: View Details.
- Neutral: --color-hover 배경, --text-primary 전경. 예: Compare.
- Disabled: --color-surface 배경, --text-disabled 전경. 동작하지 않도록 실제 disabled 상태를 적용한다.
- 모서리는 4px(--radius-button), 데스크톱 기본 시각 높이 36px. 모바일 주요 조작 영역은 최소 44px를 확보한다. Pill 형태는 기본 사용하지 않는다. Home Visual Polish의 홈 목록 CTA만 예외다.
- CTA에는 Explore, Detail, Visit Website 등 목적을 분명히 알 수 있는 텍스트를 사용한다. 방향 아이콘은 의미에 맞게 사용하고 아이콘 단독 링크에는 접근 가능한 이름을 제공한다.

### Navigation / Search / Category Chips
- Sidebar: 브랜드, 검색, 주요 탐색, 카테고리 순서. 현재 위치는 좌측 수직 --color-accent 인디케이터, --color-accent-subtle 배경 및 --color-accent-text 전경으로 표현한다. 현재 위치를 의미 속성으로도 표시한다.
- 사이드바의 일반 메뉴는 --text-primary, 선택된 메뉴는 --color-accent-text를 사용한다. 검색·메뉴 사이 간격은 16px, 카테고리 헤더 상단 간격은 24px로 한다. 중복된 영어 그룹 제목은 제거하고 Blogger Label1의 기존 카테고리 제목을 한 번만 표시한다. 실제 위젯과 라벨 데이터는 보존한다.
- Search: --color-surface 배경, 1px --color-border, 4px 모서리, 검색 아이콘 및 명확한 입력 라벨.
- Category chips: 4px 모서리와 --color-surface 기본 배경, 선택 시 --color-accent 배경 및 --color-accent-foreground 전경을 사용한다.
- 아이콘은 일관된 단일 스타일을 사용하며 장식용 이모지를 사용하지 않는다. 사이드바·검색·모바일 메뉴는 기존 Lucide UI 아이콘을 22px로 사용한다. 앱 로고는 실제 등록 이미지이며 기존 대체 표시는 유지한다.
- 모바일 Drawer는 메뉴 버튼과 닫기 동작을 제공한다.

## 6. Interaction & Motion
| Interaction | Duration |
|---|---:|
| Hover | 150ms |
| Button | 150ms |
| Drawer | 250ms |
| Modal | 200ms |

- Easing: ease-out. Hover는 배경 또는 텍스트 명도 변경을 기본으로 한다.
- Focus: 2px --color-accent-text outline. 키보드 탐색 및 포커스 표시를 유지한다.
- Scale 효과와 스크롤 애니메이션은 기본 금지한다.
- prefers-reduced-motion 환경에서는 불필요한 애니메이션을 제거한다.
- 일반 텍스트는 WCAG AA 대비 4.5:1 이상을 목표로 한다. 주요 모바일 터치 영역은 최소 44px로 유지한다.
- 표시상 비활성 상태와 실제 비활성 동작이 일치해야 한다.

## 7. Negative Constraints
- 임의의 HEX 색상, 정의되지 않은 폰트 크기 및 여백 사용 금지.
- 모든 콘텐츠를 Card Container로 감싸는 방식 및 불필요한 Pill 버튼 금지. 정의된 컴팩트 솔루션 카드와 에디토리얼 카드는 허용한다.
- 기본 box-shadow 사용, glow, 장식용 UI 그라데이션, 불필요한 glassmorphism 금지. Home Visual Polish의 홈 아이콘 테두리는 제한된 예외다.
- 아이콘 스타일 혼용 및 장식용 이모지 금지.
- 실제 데이터 없는 평점, 인기도, 가격 정보의 표시 금지.
- Apple 로고 및 독점 브랜드 요소 복제 금지.
- 사용자 승인 없는 디자인 시스템 변경 금지.
- 예외: 실제 솔루션 브랜드 이미지와 에디토리얼 대표 이미지의 색상 및 그라데이션.

## 8. Implementation & Review
- UI/UX 작업 시 이 문서와 관련 src 파일만 조회하고, 기존 디자인 토큰과 컴포넌트를 우선 재사용한다.
- 규격과 현재 소스가 충돌하면 해당 차이를 명시하고 승인된 작업 범위에서 수정한다. 가이드 자체를 임의로 변경하지 않는다.
- 빌드 전 색상 토큰, 타이포그래피, 여백, 반응형 레이아웃, 카드/CTA 상태, 접근성 및 실제 데이터 표시를 확인한다.
- 변경된 소스는 AGENTS.md에 따라 빌드 및 검증하며 실제 Blogger 렌더링과 로컬 검증을 구분한다.
- 이 문서의 저장만으로 기존 테마가 규격을 충족한다고 간주하지 않는다. 실제 적용 및 검증은 별도 작업이다.
