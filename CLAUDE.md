# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 개발 명령어

```bash
npm run dev      # 개발 서버 (localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 검사
```

E2E 테스트는 개발 서버가 실행 중인 상태에서 별도 터미널로 실행한다:

```bash
npx playwright test              # 전체 E2E 테스트
npx playwright test tests/e2e/header.spec.ts  # 파일 단위 실행
```

## 환경변수

`.env.local`에 두 변수가 필요하다. `.env.example` 참고.

```
NOTION_API_KEY=
NOTION_DATABASE_ID=
```

## 아키텍처

**데이터 흐름:** Notion Database → `lib/notion.ts` → Next.js Server Component → Client Component

### Notion API 주의사항

이 프로젝트는 `@notionhq/client` v5의 **비표준 메서드**를 사용한다. 훈련 데이터의 Notion API와 다르다:

- `notion.dataSources.query({ data_source_id, filter, sorts })` — 데이터베이스 쿼리 (일반 `notion.databases.query`가 아님)
- `notion.pages.retrieveMarkdown({ page_id })` — 페이지 본문을 마크다운으로 반환 (일반 API에 없음)

`lib/notion.ts`의 기존 패턴을 그대로 따라야 한다.

### 글 노출 조건

Notion 데이터베이스의 `Status` 필드가 `"발행됨"`인 글만 목록에 표시된다. 개발 중 글이 보이지 않으면 Status 값을 확인한다.

### 페이지 캐싱

모든 페이지는 `export const revalidate = 60`으로 ISR 60초 캐시를 사용한다. 글 수정 후 즉시 반영되지 않는 것은 정상이다.

### 컴포넌트 분류

- `app/` — Server Component (Notion API 직접 호출)
- `components/blog/blog-list.tsx` — Client Component (`"use client"`, 검색·필터 상태 관리)
- `components/layout/` — Header(Client, 테마/메뉴 상태), Footer(Server)
- `lib/notion.ts` — Notion API 래퍼 및 타입 정의 (`Post`, `PostDetail`)

### Notion 데이터베이스 필드

| 필드 | Notion 타입 | 비고 |
|------|------------|------|
| Title | title | |
| Category | select | |
| Tags | multi_select | |
| Published | date | |
| Status | select | `초안` / `발행됨` |

## 알려진 이슈

- 헤더 nav에 `/posts` 링크가 있으나 `app/posts/page.tsx`가 없어 404 발생
- E2E 테스트(`tests/e2e/`)가 구 템플릿 기준("Next Starter", "대시보드")으로 작성되어 현재 앱과 맞지 않음
- `app/dashboard/` 하위 페이지들은 스타터 템플릿 잔재로 블로그와 무관
