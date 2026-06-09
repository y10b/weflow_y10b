# WEFLOW WEB

> 위플로우 과제 — Next.js 16 · TypeScript · Tailwind v4 · Google Sheets DB

## 한눈에

- 메뉴얼 요구사항 전체를 한 프로젝트에 구현
- DB는 **Google Sheets** (서버리스 운영, 추가 인프라 없음)
- 관리자 페이지 비밀번호 1개로 보호
- 모바일 4개 1열 고정 액션바 + 반응형 UI
- AI 느낌 X — SI 회사 톤 (직각 보더, 그림자 최소, 그라데이션 X, 이모지 X)
- 로고에서 추출한 5색 브랜드 컬러만 사용

## 페이지 맵

| 경로 | 페이지 |
| --- | --- |
| `/` | 홈 — 메인 배너 / 6칸 혜택 / 성공사례 / 4·6단계 / 무료진단 박스 / 후기 |
| `/service` | 서비스 — 6단계 카드 + 광고운영 시스템 |
| `/pricing` | 제작플랜 & 가격안내 — 제작/케어/광고 + VAT 안내 |
| `/cases` | 성공사례 — 30개 업종 카드 |
| `/diagnosis` | 무료진단 폼 |
| `/reserve` | 상담 예약 (달력 + 시간대 + 폼) |
| `/landing` | 랜딩페이지 — 고정 폼 사이드바 + 8칸 장점 + 가격 펼치기 |
| `/admin` | 관리자 대시보드 — 예약/문의 관리, 상태 변경, 엑셀 다운로드 |

API

| 경로 | 메서드 | 설명 |
| --- | --- | --- |
| `/api/diagnosis` | POST | 무료진단 신청 저장 |
| `/api/reserve` | POST | 상담 예약 저장 |
| `/api/admin/list?kind=reserve|diagnosis` | GET | 시트 목록 조회 (관리자) |
| `/api/admin/update` | POST | 상태 변경 / 행 삭제 (관리자) |
| `/api/admin/export` | GET | 예약·문의 시트 통합 엑셀 다운로드 (관리자) |
| `/api/admin/cases` | GET / POST | 사례 시트 CRUD (관리자, append/update/visible/delete/ensure-header) |

## 운영·전환 부가 기능

- **카카오톡 채널 플로팅 버튼** — 모든 페이지 우하단 고정. 모바일에서는 하단 4개 1열 고정바 위쪽에 자리한다.
- **UTM 트래킹** — 사용자가 `?utm_source=naver&utm_medium=cpc&utm_campaign=spring` 등으로 진입하면 `sessionStorage` 에 자동 저장되고, 폼 제출 시 시트의 "유입" 컬럼에 한 줄 요약 (`source=naver / medium=cpc / campaign=spring`) 으로 기록된다. UTM 이 없으면 referrer 와 landing path 만 기록된다.
- **Slack Webhook 알림** — `SLACK_WEBHOOK_URL` 환경변수 등록 시, 신청 접수 즉시 슬랙 채널에 이름·연락처·제작종류·업종·유입 등이 카드형 메시지로 전송된다. 비등록 시 알림은 비활성.
- **개인정보처리방침 / 이용약관** — `/privacy` , `/terms` 페이지 제공. 푸터에서 링크 노출. **실 운영 전 변호사 검토 권장.**
- **사용자 토스트 알림** — 무료진단·예약 폼 제출 성공 시 화면 우상단(모바일은 상단 가운데)에 4.5초간 토스트가 슬라이드 표시.
- **관리자 실시간 알림 5종** (`/admin`):
  - 20초마다 자동 폴링 (백그라운드 탭에서는 폴링 중단)
  - 새 신청 감지 시 사운드(딩-동) + 데스크탑 알림(권한 받은 경우)
  - 예약/문의 탭 옆 미확인 건수 빨간 배지
  - 브라우저 탭 제목에도 `(3) 관리자 대시보드 | WEFLOW` 형태로 카운트 표시
  - 헤더 우측 [N건 모두 확인] 버튼으로 NEW 배지·탭 카운트 일괄 제거 (`lastSeenAt` LocalStorage)
  - 헤더 우측 사운드 토글 / 데스크탑 알림 권한 요청 버튼

## 브랜드 5색

```
#0EA5E9  Primary Blue   — 메인 버튼, 강조, 링크
#1E40AF  Dark Blue      — 버튼 hover, 보조
#0F172A  Charcoal       — 헤더 배경, 본문 텍스트
#E2E8F0  Border Gray    — 보더, 구분선
#DC2626  Sale Red       — 할인 라인스루, 정상가 표시
```

## 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정
cp .env.example .env.local
# .env.local 을 열어 값을 채우세요. (아래 Google Sheets 세팅 참고)

# 3. 개발 서버
npm run dev
# http://localhost:3000

# 4. 프로덕션 빌드
npm run build
npm run start
```

## Google Sheets 세팅 가이드

### 1) 시트 만들기

새 Google Sheet 를 만들고 시트 3개의 이름을 정확히 다음과 같이 변경하세요.

- `예약`
- `문의`
- `사례`

각 시트의 1행에 다음 헤더를 입력합니다. (사례 시트는 관리자 페이지의 [헤더 자동 입력] 버튼으로 한 번에 채울 수도 있습니다.)

**예약 시트 1행**

| A | B | C | D | E | F | G | H | I | J |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 접수일시 | 이름 | 연락처 | 제작종류 | 업종 | 추가요청 | 희망날짜 | 희망시간 | 상태 | 유입 |

**문의 시트 1행**

| A | B | C | D | E | F | G | H |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 접수일시 | 이름 | 연락처 | 제작종류 | 업종 | 추가요청 | 상태 | 유입 |

**사례 시트 1행**

| A | B | C | D | E | F | G | H | I | J |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 슬러그 | 업종 | 카테고리 | 페이지유형 | 슬로건 | 기능1 | 기능2 | 기능3 | 노출 | 등록일시 |

> 사례 시트가 비어 있으면 홈페이지에는 코드 안의 기본 30개 업종 사례가 표시됩니다.
> 관리자 페이지에서 사례를 한 건이라도 등록하면 시트 데이터가 우선합니다.
> "노출" 컬럼은 `true` / `false` 값으로 카드의 표시 여부를 토글합니다.

브라우저 주소창에서 `https://docs.google.com/spreadsheets/d/{이 부분}/edit` 의
가운데 ID 를 `.env.local` 의 `GOOGLE_SHEET_ID` 에 넣습니다.

### 2) Service Account 발급 (Google Cloud Console)

1. Google Cloud Console 에서 새 프로젝트 생성 (또는 기존 프로젝트 사용)
2. "APIs & Services" → "Library" 에서 **Google Sheets API** 활성화
3. "APIs & Services" → "Credentials" → "Create Credentials" → **Service Account**
4. Service account 가 만들어지면, 그 계정의 "Keys" 탭에서 **JSON 키 발급**
5. 다운로드된 JSON 의 `client_email` 값 → `.env.local` 의 `GOOGLE_SERVICE_ACCOUNT_EMAIL`
6. JSON 의 `private_key` 값 → `.env.local` 의 `GOOGLE_SERVICE_ACCOUNT_KEY`
   (그대로 따옴표 포함해서 한 줄로 넣고, 줄바꿈은 `\n` 으로 이스케이프되어 있어야 합니다.)

### 3) 시트 공유 권한 부여

1단계에서 만든 Google Sheet 를 열고 우측 상단 "공유" → Service Account 의 이메일
(`...iam.gserviceaccount.com`) 을 **편집자** 권한으로 추가합니다.

### 4) 로컬 테스트

```bash
npm run dev
```

- `/diagnosis`, `/reserve` 폼 제출 → 시트에 한 줄 추가되는지 확인
- `/admin` 접속 → `.env.local` 의 `ADMIN_PASSWORD` 입력 → 행 목록 표시
- 행 상태 변경, 삭제, 엑셀 다운로드 동작 확인

## Vercel 배포

1. 이 프로젝트를 GitHub 에 푸시
2. Vercel 대시보드에서 "New Project" → 해당 레포 선택
3. Environment Variables 에 `.env.example` 의 4개 키를 동일하게 입력
4. Deploy

> 주의: `GOOGLE_SERVICE_ACCOUNT_KEY` 는 줄바꿈을 그대로 입력하면 Vercel 이 한 줄로 만들지 못합니다.
> 로컬에서 한 줄짜리 (줄바꿈을 `\n` 으로 이스케이프한) 형태로 변환한 뒤 그 값을 그대로 입력해주세요.

## 관리자 페이지 사용법

1. `/admin` 접속
2. `ADMIN_PASSWORD` 입력 → 비밀번호는 브라우저 LocalStorage 에 저장됨 (재진입 시 자동 로그인)
3. 상단 탭에서 "예약 관리" / "문의 관리" / "사례 관리" 전환
4. **예약·문의 탭** — 행마다 [진행중] [완료] [삭제] 버튼으로 상태 변경 (실시간 시트 반영). 화살표 클릭 시 제작종류·업종·추가요청 상세 펼침
5. **사례 관리 탭** — 성공사례 시트를 직접 편집. [+ 사례 추가] 로 새 카드 등록, [ON/OFF] 토글로 노출 여부 변경, [수정] / [삭제] 버튼. 첫 진입 시 [헤더 자동 입력] 한 번 누르면 시트 1행 헤더가 자동 채워짐
6. 상단 [전체 엑셀 다운로드] 버튼 → 예약 + 문의 시트가 묶인 `.xlsx` 파일

## 디렉토리 구조

```
src/
├─ app/
│  ├─ admin/             # /admin (관리자 대시보드)
│  ├─ api/
│  │  ├─ admin/          # list / update / export
│  │  ├─ diagnosis/      # POST: 무료진단 저장
│  │  └─ reserve/        # POST: 예약 저장
│  ├─ cases/             # 성공사례
│  ├─ diagnosis/         # 무료진단
│  ├─ landing/           # 랜딩페이지 (고정 사이드바 폼)
│  ├─ pricing/           # 제작플랜 & 가격
│  ├─ reserve/           # 예약 (달력)
│  ├─ service/           # 서비스
│  ├─ layout.tsx         # 글로벌 레이아웃
│  ├─ globals.css        # 디자인 시스템 + 5색 토큰
│  └─ page.tsx           # 홈
├─ components/
│  ├─ Navbar.tsx
│  ├─ Footer.tsx
│  ├─ BottomQuickBar.tsx # 모바일 4개 1열 고정바
│  └─ InquiryForm.tsx    # 진단/예약 공용 폼
└─ lib/
   ├─ constants.ts       # 카피 데이터 (가격/후기/업종/단계)
   ├─ sheets.ts          # Google Sheets API 래퍼
   └─ types.ts           # 공용 타입
```

## 기술 결정

- **Tailwind v4** + 직접 정의한 5색 토큰 (`globals.css` 의 `@theme inline`)
- **Pretendard** (CDN) — SI 회사 톤 한국어 가독성
- **Google Sheets API** + Service Account — 별도 DB 없이 운영팀이 시트로 직접 보정 가능
- **xlsx** 라이브러리로 엑셀 다운로드 생성
- 관리자 인증은 단순 비밀번호 + LocalStorage — 메뉴얼 예시 수준의 보안 모델

## 알려진 한계 / 다음 단계

- 관리자 비밀번호는 환경변수 단일값. 다중 사용자 / 권한 분리 필요 시 NextAuth 등으로 확장 권장.
- Google Sheets 는 동시 요청이 많아지면 API quota (분당 60 read / write) 에 걸릴 수 있음. 본격 운영 시 Supabase / Postgres 등 마이그레이션 권장.
- 성공사례 카드 이미지는 모두 회색 placeholder. 실 이미지로 교체 시 `public/cases/<slug>.webp` 형태로 추가 후 `cases/page.tsx` 수정.
- `/cases/[slug]` 상세 페이지는 현재 미구현. 필요 시 각 업종 별 사례 페이지 작성.
- 다국어 (ko/en) 분기 없음. 필요 시 next-intl 도입.
