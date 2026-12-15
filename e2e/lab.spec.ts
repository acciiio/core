import { expect, test } from "@playwright/test";

test("Accio! all Lab links render a page without browser exceptions", async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/lab");
  const urls = await page
    .locator('a[href^="/lab/"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
  expect(urls.length).toBeGreaterThanOrEqual(26);
  for (const url of urls) {
    if (!url) throw Error("Lab link has no target");
    const response = await page.goto(url);
    expect(response?.status(), url).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test("Accio! invalid submit focuses the first field, then saves trimmed values and resets", async ({
  page,
}) => {
  await page.goto("/lab/input");
  const form = page.locator("#form");
  const save = form.getByRole("button", { name: "Save" });
  await save.click();
  await expect(form.getByText("Enter your name.")).toBeVisible();
  await expect(form.getByText("Enter at least 8 characters.")).toBeVisible();
  await expect(form.locator("#name")).toBeFocused();
  await form.locator("#name").fill("  Hana Kim  ");
  await form.locator("#email").fill("kim@example.com");
  await form.locator("#password").fill("12345678");
  await expect(form.locator("form")).toHaveAttribute("method", "post");
  await expect(form.locator("#password")).not.toHaveAttribute("name");
  await form.locator("#memo").fill("  test  ");
  await save.click();
  await expect(form.locator("pre")).toContainText('"name": "Hana Kim"');
  await expect(form.locator("pre")).toContainText('"memo": "test"');
  await expect(form.locator("pre")).not.toContainText("password");
  await expect(form.locator("pre")).not.toContainText("12345678");
  await expect(form.locator("#password")).toHaveValue("");
  await form.getByRole("button", { name: "Reset" }).click();
  await expect(form.locator("#name")).toHaveValue("");
  await expect(form.locator("pre")).toHaveText("No submission yet");
});
test("Accio! searches by city name and removes a selection by keyboard", async ({ page }) => {
  await page.goto("/lab/autocomplete");
  const trigger = page.locator("#ac-state-description");
  await trigger.click();
  const search = page.getByPlaceholder("Search by region name");
  await search.fill("bus");
  await expect(page.getByRole("option", { name: "Busan" })).toBeVisible();
  await search.press("ArrowDown");
  await search.press("Enter");
  await expect(trigger).toContainText("Busan");
  await trigger.press("Delete");
  await expect(trigger).toContainText("Select a region");
});
test("Accio! an alert dialog keeps focus on Cancel and ignores outside clicks", async ({
  page,
}) => {
  await page.goto("/lab/modal");
  await page.getByRole("button", { name: "Delete order", exact: true }).first().click();
  const dialog = page.getByRole("alertdialog", { name: "Delete this order?" });
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByText("Delete: undefined")).toBeVisible();
});
test("Accio! a toast reaches the app-wide host", async ({ page }) => {
  await page.goto("/lab/toast");
  await page.locator("#types").getByRole("button", { name: "Success", exact: true }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeVisible();
});
test("Accio! mobile sidebar closes when following a link", async ({ page }) => {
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
