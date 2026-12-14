import { expect, test } from "@playwright/test";

test("all Lab links render a page without browser exceptions", async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/lab");
  const urls = await page
    .locator('a[href^="/lab/"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
  expect(urls.length).toBeGreaterThanOrEqual(13);
  for (const url of urls) {
    if (!url) throw Error("Lab link has no target");
    const response = await page.goto(url);
    expect(response?.status(), url).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test("invalid submit focuses the first field, then saves trimmed values and resets", async ({
  page,
}) => {
  await page.goto("/lab/input");
  const form = page.locator("#form");
  const save = form.getByRole("button", { name: "저장" });
  await save.click();
  await expect(form.getByText("이름을 입력하세요.")).toBeVisible();
  await expect(form.locator("#name")).toBeFocused();
  await form.locator("#name").fill("  김하나  ");
  await form.locator("#email").fill("kim@example.com");
  await form.locator("#password").fill("12345678");
  await form.locator("#memo").fill("  test  ");
  await save.click();
  await expect(form.locator("pre")).toContainText('"name": "김하나"');
  await expect(form.locator("pre")).toContainText('"memo": "test"');
  await form.getByRole("button", { name: "초기화" }).click();
  await expect(form.locator("#name")).toHaveValue("");
  await expect(form.locator("pre")).toHaveText("저장 전");
});
test("searches in Korean and removes a selection by keyboard", async ({ page }) => {
  await page.goto("/lab/autocomplete");
  const trigger = page.locator("#ac-state-description");
  await trigger.click();
  const search = page.getByPlaceholder("지역명 검색");
  await search.fill("부산");
  await expect(page.getByRole("option", { name: "부산광역시" })).toBeVisible();
  await search.press("ArrowDown");
  await search.press("Enter");
  await expect(trigger).toContainText("부산광역시");
  await trigger.press("Delete");
  await expect(trigger).toContainText("지역 선택");
});
test("an alert dialog keeps focus on Cancel and ignores outside clicks", async ({ page }) => {
  await page.goto("/lab/modal");
  await page.getByRole("button", { name: "주문 삭제", exact: true }).first().click();
  const dialog = page.getByRole("alertdialog", { name: "주문을 삭제할까요?" });
  await expect(dialog.getByRole("button", { name: "취소" })).toBeFocused();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByText("삭제: undefined")).toBeVisible();
});
test("a toast reaches the app-wide host", async ({ page }) => {
  await page.goto("/lab/toast");
  await page.locator("#types").getByRole("button", { name: "성공", exact: true }).click();
  await expect(page.getByText("저장했습니다", { exact: true })).toBeVisible();
});
test("mobile sidebar closes when following a link", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/lab");
  // The server renders the desktop shell until useIsMobile reads the viewport.
  await expect(page.locator('[data-slot="sidebar-container"]')).toHaveCount(0);
  await page.getByRole("button", { name: "Toggle Sidebar" }).click();
  const sidebar = page.getByRole("dialog", { name: "Sidebar" });
  await expect(sidebar).toBeVisible();
  await sidebar.getByRole("link", { name: "Input", exact: true }).click();
  await expect(page).toHaveURL(/\/lab\/input$/);
  await expect(sidebar).toBeHidden();
  await expect(page.locator("h1")).toHaveText("Input");
});
