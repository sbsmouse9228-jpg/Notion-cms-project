import { test, expect } from "@playwright/test"

test.describe("Header 컴포넌트", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/posts")
    await page.waitForLoadState("networkidle")
  })

  test("헤더가 렌더링된다", async ({ page }) => {
    await expect(page.locator("header")).toBeVisible()
  })

  test("로고 텍스트가 표시된다", async ({ page }) => {
    await expect(page.getByText("개발 블로그")).toBeVisible()
  })

  test("네비게이션 링크가 렌더링된다", async ({ page }) => {
    const nav = page.locator("nav")
    await expect(nav.getByRole("link", { name: "홈" })).toBeVisible()
    await expect(nav.getByRole("link", { name: "블로그" })).toBeVisible()
  })

  test("테마 전환 버튼이 존재한다", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "테마 전환" }).first()
    ).toBeVisible()
  })

  test("테마 전환 버튼 클릭 시 html 클래스가 변경된다", async ({ page }) => {
    const html = page.locator("html")
    const initialClass = await html.getAttribute("class")

    await page.getByRole("button", { name: "테마 전환" }).first().click()

    await page.waitForFunction(
      (prev) => document.documentElement.getAttribute("class") !== prev,
      initialClass,
      { timeout: 3000 }
    )

    expect(await html.getAttribute("class")).not.toBe(initialClass)
  })

  test("테마 전환을 두 번 하면 원래 테마로 돌아온다", async ({ page }) => {
    const html = page.locator("html")
    await page.waitForTimeout(300)
    const initialClass = await html.getAttribute("class")

    const btn = page.getByRole("button", { name: "테마 전환" }).first()
    await btn.click()
    await page.waitForTimeout(300)
    await btn.click()
    await page.waitForTimeout(300)

    expect(await html.getAttribute("class")).toBe(initialClass)
  })

  test("로고 클릭 시 /posts로 이동한다", async ({ page }) => {
    await page.goto("/")
    await page.waitForURL("/posts")
    await page.locator("header").getByRole("link", { name: "개발 블로그" }).click()
    await expect(page).toHaveURL("/posts")
  })
})

test.describe("Header 모바일 메뉴", () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test.beforeEach(async ({ page }) => {
    await page.goto("/posts")
    await page.waitForLoadState("networkidle")
  })

  test("모바일에서 햄버거 메뉴 버튼이 보인다", async ({ page }) => {
    await expect(page.getByRole("button", { name: "메뉴 열기" })).toBeVisible()
  })

  test("메뉴 버튼 클릭 시 내비게이션이 열린다", async ({ page }) => {
    await page.getByRole("button", { name: "메뉴 열기" }).click()
    await expect(page.getByRole("link", { name: "홈" })).toBeVisible()
    await expect(page.getByRole("link", { name: "블로그" })).toBeVisible()
  })

  test("메뉴 버튼을 다시 클릭하면 닫힌다", async ({ page }) => {
    await page.getByRole("button", { name: "메뉴 열기" }).click()
    await page.getByRole("button", { name: "메뉴 열기" }).click()
    await expect(page.getByRole("link", { name: "홈" }).first()).not.toBeVisible()
  })
})
