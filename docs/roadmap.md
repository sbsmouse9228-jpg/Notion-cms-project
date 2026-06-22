# Notion CMS 블로그 개발 로드맵

> 기준일: 2026-06-22  
> 기반 문서: [PRD.md](./PRD.md)

---

## 현재 구현 상태

| 기능 | 상태 | 비고 |
|------|------|------|
| Notion API 연동 | ✅ 완료 | `lib/notion.ts` |
| 글 목록 페이지 | ✅ 완료 | `app/page.tsx` |
| 글 상세 페이지 | ✅ 완료 | `app/posts/[id]/page.tsx` |
| 카테고리 필터링 | ✅ 완료 | `BlogList` 클라이언트 상태 |
| 제목/태그 검색 | ✅ 완료 | `BlogList` 클라이언트 상태 |
| 다크모드 | ✅ 완료 | `next-themes` |
| 반응형 디자인 | ✅ 완료 | Tailwind CSS |
| SEO 메타데이터 | ✅ 완료 | `generateMetadata` |
| ISR | ✅ 완료 | `revalidate = 60` |

---

## Phase 1 — 버그 수정 (즉시)

| 우선순위 | 작업 | 상세 |
|---------|------|------|
| 🔴 High | `/posts` 페이지 404 수정 | 헤더 nav에 `/posts` 링크가 있으나 `app/posts/page.tsx` 없음 |
| 🔴 High | E2E 테스트 현행화 | 구 템플릿 기준("Next Starter", "대시보드")으로 작성됨, 현재 앱과 불일치 |
| 🟡 Mid | `app/dashboard/` 정리 | 스타터 템플릿 잔재, 블로그와 무관한 페이지들 |

---

## Phase 2 — 기능 개선

| 우선순위 | 작업 | 상세 |
|---------|------|------|
| 🟡 Mid | 코드 하이라이팅 | `MarkdownContent`에서 plain `<pre>`만 사용 중, `shiki` 또는 `react-syntax-highlighter` 적용 |
| 🟡 Mid | 읽기 시간 표시 | 본문 글자 수 기반 예상 읽기 시간 (분) `PostCard`에 추가 |
| 🟡 Mid | About 페이지 | `app/about/page.tsx` 추가 |
| 🟢 Low | 사이트맵 / robots.txt | `app/sitemap.ts`, `app/robots.ts` 추가 (SEO) |
| 🟢 Low | OG 이미지 동적 생성 | `app/posts/[id]/opengraph-image.tsx` |
| 🟢 Low | RSS 피드 | `app/feed.xml/route.ts` |

---

## Phase 3 — 배포 & 운영

| 우선순위 | 작업 | 상세 |
|---------|------|------|
| 🟡 Mid | Vercel 배포 확인 | 환경변수 설정, Preview/Production 분기 |
| 🟢 Low | 페이지네이션 | 글이 많아지면 목록 성능 저하 가능, cursor-based pagination |

---

## 기술 제약

- Notion API `dataSources.query` / `pages.retrieveMarkdown` 은 `@notionhq/client` v5 비표준 메서드 — 업그레이드 시 주의
- E2E 테스트는 개발 서버(`npm run dev`)가 실행 중인 상태에서만 실행 가능
