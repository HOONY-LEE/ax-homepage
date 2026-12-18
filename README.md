# AX경영전략연구소(지속가능연구소) 홈페이지

- 운영 주소: https://ax-homepage-nine.vercel.app (Vercel 프로젝트 `ax-homepage`)
- 스택: Next.js 16(App Router) · Tailwind CSS 4 · Postgres(Neon, Vercel 연동) · Vercel Blob(파일 업로드)

## 로컬 실행

```bash
npm install
npm run seed   # 스키마 생성 + 관리자 계정 + 기존 홈페이지 이관 데이터 등록 (재실행 안전)
npm run dev
```

환경 변수는 `.env.example` 참고. 로컬 개발 값은 `.env.development.local`, 운영 관리자 계정은 `.env.admin.local`(git 제외)에 있습니다.

## 권한

| 권한 | 가능한 일 |
|---|---|
| 관리자 | 전체 + 회원 승인, 연구진 등록/삭제/분과 설정, 문의 내역 확인 (`/admin`) |
| 연구소 구성원 | 커뮤니티 열람, 게시글·댓글 작성(논문/학술대회/칼럼/소식/공지 포함) |
| 일반 방문자 | 공개 페이지 열람. 회원가입 후 관리자가 승인하면 구성원 권한 부여 |

## 구조

- `app/[section]/[board]` : 게시판 공통(논문·학술대회·칼럼·커뮤니티 6종·소식·공지). 게시판 정의는 `lib/boards.ts`
- `lib/actions.ts` : 로그인/게시글/댓글/문의/관리자 서버 액션, `lib/db.ts` : 스키마
- `seed-data/` : 기존 홈페이지(jlab.imweb.me)에서 수집한 원본 데이터와 수집 리포트(`REPORT.md`)

## 배포

```bash
vercel deploy --prod
```

네이버 지도: NCP 콘솔에서 Maps(Web Dynamic Map) Client ID 발급 후 `NEXT_PUBLIC_NAVER_MAP_CLIENT_ID` 환경 변수로 등록하고 재배포하면 네이버 지도로 전환됩니다(미등록 시 대체 지도 표시).
