import { test, expect } from "@playwright/test"

test.describe("글 상세 페이지 레이아웃", () => {
  test.beforeEach(async ({ page }) => {
    // /posts 목록에서 첫 번째 카드를 클릭해 진입
    await page.goto("/posts")
    await page.waitForLoadState("networkidle")

    const firstCard = page.locator("a[href^='/posts/']").first()
    const hasPost = await firstCard.count() > 0
    test.skip(!hasPost, "Notion에 발행된 글이 없어 상세 페이지 테스트를 건너뜁니다.")

    await firstCard.click()
    await page.waitForLoadState("networkidle")
  })

  test("뒤로가기 링크가 표시된다", async ({ page }) => {
    await expect(page.getByRole("link", { name: /블로그 목록/ })).toBeVisible()
  })

  test("글 제목(h1)이 렌더링된다", async ({ page }) => {
    const heading = page.locator("article h1")
    await expect(heading).toBeVisible()
    await expect(heading).not.toBeEmpty()
  })

  test("본문 콘텐츠 영역이 렌더링된다", async ({ page }) => {
    // MarkdownContent 래퍼 div
    await expect(page.locator("article .prose")).toBeVisible()
  })

  test("뒤로가기 클릭 시 /posts로 이동한다", async ({ page }) => {
    await page.getByRole("link", { name: /블로그 목록/ }).click()
    await expect(page).toHaveURL("/posts")
  })
})

test.describe("글 상세 페이지 — 존재하지 않는 글", () => {
  test("없는 글 ID로 접근 시 404 페이지를 표시한다", async ({ page }) => {
    await page.goto("/posts/nonexistent-page-id-000000000000")
    await expect(page.getByRole("heading", { name: /찾을 수 없/ })).toBeVisible()
  })
})
