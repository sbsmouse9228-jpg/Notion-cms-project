# 개인 기술 블로그 — Notion CMS

Notion을 CMS로 활용한 개인 기술 블로그입니다. Notion에서 글을 작성하면 자동으로 블로그에 반영됩니다.

## 기술 스택

| 분류 | 기술 |
|------|------|
| Frontend | Next.js 16, TypeScript |
| CMS | Notion API (`@notionhq/client`) |
| Styling | Tailwind CSS v4, shadcn/ui |
| Icons | Lucide React |
| Deployment | Vercel |

## 주요 기능

- Notion 데이터베이스에서 블로그 글 목록 자동 동기화
- 개별 글 상세 페이지 (Notion 마크다운 렌더링)
- 카테고리별 필터링 및 제목/태그 검색
- 반응형 디자인 및 다크 모드 지원
- ISR(60초)로 빌드 없이 글 갱신
- 글 상세 페이지 OG 메타데이터 자동 생성

## Notion 데이터베이스 구조

| 필드명 | 타입 | 설명 |
|--------|------|------|
| Title | title | 글 제목 |
| Category | select | 카테고리 |
| Tags | multi_select | 태그 |
| Published | date | 발행일 |
| Status | select | `초안` / `발행됨` |

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경변수 설정

`.env.example`을 복사하여 `.env.local`을 생성하고 값을 입력합니다.

```bash
cp .env.example .env.local
```

```env
NOTION_API_KEY=your_notion_api_key_here
NOTION_DATABASE_ID=your_notion_database_id_here
```

- **NOTION_API_KEY** — [notion.so/my-integrations](https://www.notion.so/my-integrations)에서 Integration 생성 후 발급
- **NOTION_DATABASE_ID** — Notion 데이터베이스 페이지 URL에서 추출

### 3. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다.

## 배포 (Vercel)

1. Vercel에 저장소 연결
2. Environment Variables에 `NOTION_API_KEY`, `NOTION_DATABASE_ID` 추가
3. 배포 완료

## 프로젝트 구조

```
app/
├── page.tsx              # 블로그 홈 (글 목록)
├── posts/[id]/page.tsx   # 글 상세
├── loading.tsx           # 로딩 스켈레톤
├── not-found.tsx         # 404 페이지
└── error.tsx             # 에러 페이지

components/blog/
├── blog-list.tsx         # 검색 + 카테고리 필터
├── post-card.tsx         # 글 카드
└── markdown-content.tsx  # Notion 마크다운 렌더러

lib/
└── notion.ts             # Notion API 클라이언트 및 데이터 함수

docs/
└── PRD.md                # 프로젝트 기획서
```
