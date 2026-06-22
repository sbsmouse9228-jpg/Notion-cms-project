import { test, expect } from "@playwright/test"

test.describe("블로그 목록 페이지", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/posts")
    await page.waitForLoadState("networkidle")
  })

  test("페이지 제목이 표시된다", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "블로그" })).toBeVisible()
  })

  test("검색 인풋이 렌더링된다", async ({ page }) => {
    await expect(
      page.getByPlaceholder("글 제목 또는 태그 검색...")
    ).toBeVisible()
  })

  test("검색어 입력 시 결과가 필터링된다", async ({ page }) => {
    const input = page.getByPlaceholder("글 제목 또는 태그 검색...")

    // 존재하지 않는 검색어 입력
    await input.fill("xyzabcdef12345notexist")

    await expect(page.getByText("검색 결과가 없습니다.")).toBeVisible()
  })

  test("검색어를 지우면 전체 목록이 복원된다", async ({ page }) => {
    const input = page.getByPlaceholder("글 제목 또는 태그 검색...")

    await input.fill("xyzabcdef12345notexist")
    await expect(page.getByText("검색 결과가 없습니다.")).toBeVisible()

    await input.clear()
    await expect(page.getByText("검색 결과가 없습니다.")).not.toBeVisible()
  })
})

test.describe("홈(/) 리다이렉트", () => {
  test("/ 접근 시 /posts로 리다이렉트된다", async ({ page }) => {
    await page.goto("/")
    await expect(page).toHaveURL("/posts")
  })
})
