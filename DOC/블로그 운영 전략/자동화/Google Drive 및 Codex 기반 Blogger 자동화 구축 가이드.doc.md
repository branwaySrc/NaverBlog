# Google Drive 및 Codex 기반 Blogger 자동화 구축 가이드

출처: 사용자가 전달한 자동화 구축 가이드. 아래 절차와 API 동작은 원문 제안이며 실제 구현·테스트 결과가 아니다.

## 1. 목적 및 전체 아키텍처

- Google Drive에 업로드한 비즈니스/IT 양식 및 썸네일을 기반으로 SEO용 콘텐츠를 생성하고 Blogger에 예약 발행하는 Python 자동화 프로젝트 구축.
- 원문 목표: 약 1시간 내 초기 구축 및 테스트. 실제 소요 시간은 미검증.

```mermaid
flowchart TD
    A[Google Drive 양식 및 썸네일 업로드] --> B[Python 파일 조회 및 내용 추출]
    B --> C[다운로드 링크 생성]
    B --> D[ImgBB 이미지 호스팅]
    C --> E[HTML 및 SEO 메타데이터 생성]
    D --> E
    E --> F[로컬 HTML 백업]
    E --> G[Blogger API 게시물 등록 및 예약 발행]
    G --> H[처리 완료 파일 이동]
    X[Codex 프로젝트 코드 구축] -.-> B
```

## 2. Google Cloud API 및 OAuth 설정 (예상 15분)

1. [Google Cloud Console](https://console.cloud.google.com/)에 Blogger와 같은 Google 계정으로 로그인한다.
2. 프로젝트 선택 → 새 프로젝트 → `Blogger-Auto` 생성 및 선택.
3. API 및 서비스 → 라이브러리 → Google Drive API 및 Blogger API v3 각각 사용 설정.
4. OAuth 동의 화면 → 외부 앱 → 앱 이름 `BloggerAuto`, 사용자 지원 이메일, 개발자 연락처 입력. 범위 설정을 진행하고 테스트 사용자에 본인 Google 이메일 추가.
5. 사용자 인증 정보 → OAuth 클라이언트 ID 만들기 → 데스크톱 앱 → JSON 다운로드. `credentials.json`으로 이름을 바꾸고 작업 폴더에 배치.

## 3. Google Drive 및 Blogger ID 설정 (예상 5분)

| 변수 | 확인 방법 |
|---|---|
| `DRIVE_UPLOAD_FOLDER_ID` | Drive에 `블로거_양식업로드` 폴더 생성 후 URL의 `folders/` 뒤 문자열 |
| `DRIVE_DONE_FOLDER_ID` | Drive에 `블로거_발행완료` 폴더 생성 후 동일 방식으로 ID 확인 |
| `BLOG_ID` | Blogger 대시보드 게시물 페이지 URL의 `posts/` 뒤 숫자 확인 |

## 4. ImgBB 이미지 호스팅 (예상 5분)

- [ImgBB API](https://api.imgbb.com/) 회원가입 또는 로그인 → Get API Key → `IMGBB_API_KEY` 확보.
- 양식과 같은 이름의 PNG/JPG 썸네일을 업로드하여 직접 이미지 URL을 확보하는 방식. Drive 이미지 링크 대신 외부 호스팅을 사용하는 원문 제안이며 실제 접근성은 테스트 필요.

## 5. Codex 마스터 프롬프트 전문 (예상 25분)

작업 폴더(예: `~/Desktop/blogger_bot`)에 `credentials.json`을 배치하고 해당 폴더에서 Codex를 실행한 뒤 다음 프롬프트를 입력한다. 아래 블록은 실행 지시가 아닌 보관 원문이다.

```text
현재 폴더에 있는 credentials.json을 사용하여, 구글 드라이브에 업로드된 비즈니스/IT 양식 파일을 감지하고 SEO 최적화된 블로그 포스팅 HTML 문서를 생성한 뒤 구글 블로거에 예약 발행하는 Python 자동화 프로젝트를 구축해줘.

[필수 환경 및 설정]
1. 사용할 패키지 목록이 담긴 requirements.txt를 생성해줘 (google-api-python-client, google-auth-httplib2, google-auth-oauthlib, openpyxl, python-docx, requests 등).
2. .env 파일을 생성해서 아래 변수들을 관리할 수 있게 해줘:
   - DRIVE_UPLOAD_FOLDER_ID="여기에_업로드폴더_ID"
   - DRIVE_DONE_FOLDER_ID="여기에_완료폴더_ID"
   - BLOG_ID="여기에_블로그_ID"
   - IMGBB_API_KEY="여기에_IMGBB_키"
   - SCHEDULE_START_DATE="2026-12-11T09:00:00+09:00" (첫 예약 발행 시간)
   - SCHEDULE_INTERVAL_HOURS=24 (파일이 여러 개일 경우 예약 간격)

[핵심 동작 파이프라인 (main.py)]
1. 구글 인증: Google Drive API(v3)와 Blogger API(v3) 스코프를 동시에 요청하는 OAuth 2.0 인증 모듈을 구현해줘. 최초 1회 브라우저 로그인 후 token.json으로 저장해 재사용하게 해줘.
2. 파일 감지 및 링크 생성:
   - DRIVE_UPLOAD_FOLDER_ID 내의 모든 파일을 조회해.
   - 파일 권한을 'anyone with the link (reader)'로 자동 변경하고, 직접 다운로드 링크(https://drive.google.com/uc?export=download&id={file_id})를 생성해.
3. 양식 내용 추출 및 이미지 처리:
   - 파일 확장자(.xlsx, .docx, .pdf, .txt 등)에 맞춰 내부 시트명, 제목, 핵심 텍스트 구조를 추출해.
   - 만약 같은 폴더에 양식 파일과 이름이 같은 이미지 파일(.png, .jpg)이 함께 올라와 있다면, ImgBB API로 업로드해서 다이렉트 이미지 URL을 받아와.
4. 배포용 HTML 문서 및 SEO 메타데이터 생성:
   - 추출한 양식 정보, 이미지 URL, 다운로드 링크를 조합해 깔끔한 CSS 인라인 스타일이 적용된 배포 전용 HTML 본문(서론 - 양식 주요 구성 - 실무 활용 팁 - 다운로드 버튼 박스)과 제목, 라벨(태그 리스트), 140자 이내의 검색 설명(customMetaData)을 생성하는 모듈을 작성해줘. (가운뎃점 '·' 같은 특수문자는 검색 설명에서 제외할 것)
   - 생성된 완성본 HTML은 로컬의 ./output_html/ 폴더에도 백업 저장해줘.
5. 블로거 예약 발행 및 폴더 이동:
   - Blogger API의 posts().insert()를 호출해 body에 title, content(HTML), labels, customMetaData, published(미래 예약 시간)를 넣고 isDraft=False로 호출해 예약 발행 상태로 등록해줘.
   - 발행이 완료된 드라이브 파일은 중복 처리를 막기 위해 DRIVE_DONE_FOLDER_ID 폴더로 이동시켜줘.

전체 코드와 실행 방법을 단계별로 안내해줘.
```

## 6. 환경변수 및 실행

- `.env`에 업로드/완료 폴더 ID, 블로그 ID, ImgBB API 키 및 예약 발행 시작 시간·간격을 입력한다. 위 날짜는 원문의 예시이며 실행 시 미래 시각으로 설정한다.

```bash
pip install -r requirements.txt
python main.py
```

- macOS 환경에서는 `pip3`, `python3`가 필요할 수 있다.

## 7. 최초 인증 및 테스트 (예상 10분)

1. 최초 실행 시 브라우저에서 OAuth 로그인 및 Drive/Blogger 권한 허용. 미검증 앱 경고가 표시되면 본인이 만든 앱과 요청 권한을 확인하고 승인 여부를 판단한다. `token.json` 재사용 방식은 원문 제안.
2. 업로드 폴더에 `표준_용역계약서.xlsx`와 `표준_용역계약서.png`를 배치하고 `python main.py` 실행.
3. Blogger 게시물 탭에서 예약됨 상태, 예약 시간, 다운로드 버튼과 이미지 정상 작동 여부를 확인.
4. HTML 로컬 백업 및 완료 폴더 이동 여부 확인.
5. Blogger 설정 → 메타태그 → 검색 설명 사용 활성화 여부 확인. API 메타데이터 반영은 별도 테스트 필요.

## 8. 운영 및 보안 주의사항

- `credentials.json`, `token.json`, `.env` 및 API 키는 저장소에 커밋하거나 공개하지 않는다.
- 공개 링크 생성은 배포 권한이 확인된 양식에 한정한다. 외부 이미지 호스팅에도 동일한 공개 범위를 적용한다.
- 원문의 단계별 시간은 예상치이며 실제 성공 시간은 보장하지 않는다.

## 9. 추가 기술 검증 필요 사항

| 항목 | 검증 대상 |
|---|---|
| 예약 발행 | `posts().insert()`와 `published`, `isDraft=False` 조합으로 실제 예약 상태가 되는지, 별도 publish 호출이 필요한지 |
| SEO | `customMetaData`가 개별 게시물 검색 설명에 실제 반영되는지 |
| OAuth | 테스트 사용자 상태에서 장기간 무인 실행 및 토큰 갱신이 가능한지 |
| Codex | 초기 코드 구축 역할과 반복적인 AI 콘텐츠 생성 역할 구분. 원문에는 런타임 AI 호출 방식이 명시되지 않음 |
| 파일 감지 | `main.py` 반복 실행을 위한 스케줄러 및 파일 감지 방식 |
| 보안 | 인증 파일과 API 키 보호 및 공개 공유 권한 범위 |
| 중복 방지 | 게시 성공 후 폴더 이동 실패 시 재실행에 따른 중복 게시 방지 |

위 검증 사항은 저장 전 검토에서 제안된 항목이며 실제 API 검증 또는 구현은 수행하지 않았다.

관련 문서: [RSS 기반 블로그 자동화 전략](./RSS%20기반%20블로그%20자동화%20전략.doc.md) (기존 네이버 게시글의 외부 노출 자동화로, 본 문서의 신규 콘텐츠 생성 방식과 구분).
