# Blogger 기반 글로벌 소프트웨어 디렉터리 콘텐츠 및 이미지 자동화 전략

- 기록일: 2026-12-27
- 상태: 개발 전략 초안, 구현 및 테스트 전
- 대상 프로젝트: /BLOGGER_SITE/site

## 1. 목적과 사용자 요구사항
- 글로벌 영어 소프트웨어 디렉터리에서 솔루션별 소개, 로고, 실제 제품 스크린샷 및 공식 링크 제공.
- GitHub 중심의 온라인 작업만 사용하며 사용자 컴퓨터 접근 권한이나 로컬 Work 실행에 의존하지 않음.
- 무료 운영을 지향하고 이미지 수집, 저장, 공개 URL 확보, HTML 삽입을 연결.
- 향후 개발을 위한 전략을 별도 기록. 아래 기술 선택은 검토안이며 확정 구현이 아님.

## 2. 시스템 아키텍처
```mermaid
flowchart TD
 A[ChatGPT 솔루션 조사 및 영어 콘텐츠] --> B[GitHub 수집 요청 JSON]
 B --> C[GitHub Actions 이미지 수집 및 검증]
 C --> D[SVG 검증 및 WebP 변환]
 D --> E[이미지 저장소 및 CDN]
 E --> F[GitHub metadata.json URL 기록]
 A --> G[HTML 생성기]
 F --> G
 G --> H[Blogger 임시 저장 및 검토]
 H --> I[발행]
```
ChatGPT는 출처 조사와 콘텐츠 작성, Actions는 실제 파일 다운로드·변환·저장, Blogger는 배포를 담당하는 설계. 로컬 권한 없이 실행 가능하도록 구성하되 실제 연동 검증 필요.

## 3. 로고 수집
- 공식 브랜드 페이지 및 미디어 키트의 원본 SVG 우선.
- 보조 후보: [Simple Icons](https://simpleicons.org/), [SVGL](https://svgl.app/), [Wikimedia Commons](https://commons.wikimedia.org/).
- 원본이 없으면 허용 범위 내 벡터 재현 또는 PNG 사용. 복잡한 곡선과 그라데이션은 원본 우선.
- 정사각형 표시 영역, 투명 배경, 원본 비율 유지. SVG 재현은 상표권·저작권을 제거하지 않음.

## 4. 스크린샷 및 대체 정책
| 우선순위 | 수집 방식 | 조건 |
|---|---|---|
| 1 | 공식 제품 이미지·Press Kit | 사용 조건 확인 |
| 2 | 공식 도움말·앱스토어 이미지 | 재사용 조건 확인 |
| 3 | Playwright 공개 데모·실제 웹 화면 캡처 | 접근 및 사용 허용 범위 |
| 4 | 공식 홈페이지 캡처 | Official Website Preview로 명시 |
| 5 | 이미지 영역 생략 | 확보 불가 시 게시글 전체 중단 방지 |

GitHub Actions의 원격 브라우저로 캡처하고 PNG를 WebP로 변환하는 후보안. 로그인 필요 시 허용된 테스트 계정 또는 검토 대기, 유료·비공개 화면은 공식 자료로 대체. 가상 AI 제품 화면을 실제 화면처럼 제공하지 않음. 추후 공식 이미지가 생기면 교체 가능하도록 설계.

## 5. 이미지 최적화
- 제안 규격: 캡처 1440×810, 16:9, WebP 품질 80%, 목표 100~250KB, 서비스당 1~4장. 공식 이미지 원본 비율 유지, 강제 크롭 금지.
- 로고 SVG 우선, 필요 시 PNG. Sharp 및 Playwright 후보.
- 파일 형식·다운로드 성공 여부·출처·권한 검증 후 게시. 실패 또는 권한 미확인 이미지는 검토 대기.

## 6. 저장소 및 CDN 후보
| 후보 | 장점 | 검토 사항 |
|---|---|---|
| GitHub 공개 이미지 저장소 + jsDelivr | 경로 기반 URL, 버전 관리 | 공개 조건, CDN 캐시, 저장소 크기 및 정책 |
| Cloudinary | 원격 URL 업로드, 이미지 변환 및 CDN | 저장·트래픽·변환 공유 크레딧 |
| ImageKit | 이미지 저장 및 최적화, CDN | 저장·트래픽 무료 한도 |
| Cloudflare R2 | 객체 저장, 인터넷 전송료 무료 구조 | 작업 요청 한도, 공개 도메인 및 CDN 설정, 초과 과금 |

공식 사이트: [Cloudinary](https://cloudinary.com/), [ImageKit](https://imagekit.io/), [R2](https://www.cloudflare.com/developer-platform/products/r2/), [jsDelivr](https://www.jsdelivr.com/).
대화 중 제시된 무료 한도 후보 수치(Cloudinary 월 25크레딧, ImageKit 3GB/월 20GB 트래픽, R2 10GB 및 월 Class A 100만/Class B 1,000만)는 독립적으로 검증되지 않았으며 개발 시 공식 요금표 재확인 필요. Cloudinary 크레딧은 고정 무료 저장 용량과 동일하지 않음. 무제한 무료 보장 없음. 외부 이미지 저장소 선택 시 GitHub에는 텍스트·JSON만 보관 가능.

## 7. URL 및 버전 관리
예시: https://cdn.jsdelivr.net/gh/USER/REPO@main/assets/figma/logo.svg
- main: 최신 브랜치 참조, 캐시로 갱신 지연 가능.
- 커밋 SHA: 특정 커밋 식별 해시, 전체 SHA로 버전 고정 권장.
- 태그: v1.0.0 등 관리용 버전명, 태그를 이동하지 않는 조건에서 고정.
- 초기 main 운영과 고정 버전 방식 모두 후보. 이미지 교체 정책과 캐시 검증 후 결정.
- 외부 저장소는 업로드 API 반환 URL을 메타데이터에 기록.

## 8. 데이터 아키텍처
솔루션별 폴더 예시: figma/ 아래 metadata.json, content.md, logo.svg, screenshot-01.webp, screenshot-02.webp, post.html. 이미지 외부 저장 시 실제 파일 대신 URL 관리.
metadata.json은 ChatGPT·Actions·HTML 생성기가 공유하는 원본 데이터이며 Blogger에 JSON 자체를 삽입할 필요 없음.
```json
{
  "name": "Figma",
  "slug": "figma",
  "website": "https://www.figma.com/",
  "language": "en",
  "logo": {"file": "logo.svg", "source": "원본 URL"},
  "screenshots": [
    {"file": "screenshot-01.webp", "type": "official", "caption": "Design Editor", "source": "원본 URL"}
  ],
  "status": "pending"
}
```
예시 데이터이며 실제 수집 결과 아님. 실제 스키마에는 카테고리, 개발사, 가격, 공개 URL, 수집 날짜, 사용 권한 상태, 이미지 설명 및 검증 상태 포함 검토. 수집 요청 JSON과 처리 결과의 역할을 구분. 콘텐츠 원본은 content.md, 생성 결과는 post.html. GitHub 원본 관리와 Blogger 배포 분리로 플랫폼 이전 가능성 확보.

## 9. 콘텐츠 및 Blogger 연동
솔루션 조사 → 영어 소개·기능 작성 → 이미지 출처 요청 저장 → Actions 다운로드·검증·업로드 → CDN URL 기록 → 기존 게시글 규격에 맞춘 HTML 생성 → 검토 → 수동 게시 또는 Blogger API 발행.
```html
<img class="app-icon" src="PUBLIC_LOGO_URL" alt="Figma" />
<div class="app-screenshots">
  <img src="PUBLIC_SCREENSHOT_URL" alt="Design editor" />
</div>
```
실제 테마 및 편집기 호환성, SVG 표시, API 인증·할당량, 자동 게시 권한 검증 필요. 이미지 미확보 시 영역 생략 가능.

## 10. 비용 및 확장성
가정: 로고 10KB, 스크린샷 3장 각 150KB, 솔루션당 460KB. 십진 단위, Git 이력 제외.
| 솔루션 수 | 예상 이미지 용량 |
|---:|---:|
| 100 | 46MB |
| 1,000 | 460MB |
| 3,000 | 1.38GB |
| 5,000 | 2.3GB |
| 10,000 | 4.6GB |
| 20,000 | 9.2GB |

저장 용량뿐 아니라 방문자 트래픽·요청 횟수·변환·실행 한도 검토. 공개 저장소 표준 Actions 러너, Blogger 및 무료 도구 활용 후보. 무료 조건과 초과 과금 가능성 확인 후 선정.

## 11. 운영 정책
- 출처 URL, 수집일, 사용 권한 상태 기록. 공식 제휴 오인 방지.
- 접근 제한 우회 금지, 허용된 화면만 캡처. 실제 화면과 홈페이지 미리보기 구분.
- 다운로드 실패·형식 오류·권한 미확인 시 검토 대기. 이미지 부족 자체는 게시글 전체 중단 사유가 아님.
- 원본 데이터와 배포 결과 분리, 변경 및 교체 가능하도록 관리.

## 12. 개발 로드맵
| 단계 | 개발 및 검증 |
|---|---|
| 01 | 저장소·CDN 선정: 무료 한도, API, 비용, 정책 |
| 02 | 공식 로고 수집 및 저장 |
| 03 | 스크린샷 수집·Playwright·대체 정책 |
| 04 | JSON 스키마 및 콘텐츠 관리 |
| 05 | 기존 Blogger 테마 연동 HTML 생성 |
| 06 | Blogger API 및 검토·발행 |
| 07 | 통합 오류 처리, 성능·비용·대량 등록 검증 |

모든 단계 개발 예정. 저장소 선정, JSON 스키마, 이미지 규격, SHA 적용, Blogger API는 미확정.

## 13. 전략 관리 제안
향후 /BLOGGER_SITE/site/STRATEGY/ 아래 README.md, 01_CONTENT_AUTOMATION.md, 02_IMAGE_PIPELINE.md, 03_DATA_ARCHITECTURE.md, 04_STORAGE_AND_CDN.md, 05_BLOGGER_PUBLISHING.md, 06_DEVELOPMENT_ROADMAP.md로 분리하는 후보안. 전략과 실제 구현(src, 테스트, 배포 결과)을 구분. 현재는 DOC 통합 기록만 승인되었으며 프로젝트 폴더 신설·소스 변경은 별도 권한 확인 및 승인 필요.
