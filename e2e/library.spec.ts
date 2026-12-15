import { expect, type Page, test } from "@playwright/test";

const openLab = async (page: Page, path: string) => {
  await page.goto(path);
  // The sticky navigation calculates its active section once React has mounted.
  await expect(
    page.locator('nav[aria-label="Jump to section"] [aria-current="location"]'),
  ).toBeVisible();
};

test("Accio! shows click, disabled and pending cursors on buttons", async ({ page }) => {
  await openLab(page, "/lab/button");
  await expect(page.locator("#variants button").first()).toHaveCSS("cursor", "pointer");
  const states = page.locator("#states");
  await expect(states.getByRole("button", { name: "Disabled" }).first()).toHaveCSS(
    "cursor",
    "not-allowed",
  );
  const saving = states.getByRole("button", { name: "Saving" });
  await expect(saving).toBeDisabled();
  await expect(saving).toHaveCSS("cursor", "progress");
});

test("Accio! shows the running badge source and changes status colors in dark mode", async ({
  page,
}) => {
  await openLab(page, "/lab/notices");
  const paid = page.getByText("Paid", { exact: true });
  const color = () => paid.evaluate((node) => getComputedStyle(node).backgroundColor);
  const light = await color();
  expect(light).not.toBe("rgba(0, 0, 0, 0)");
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect.poll(color).not.toBe(light);
  await page.locator("#badge summary").click();
  await expect(page.locator("#badge pre")).toContainText("@acciiio/ui/badge");
  await page.locator("#alert").getByLabel("Dismiss").click();
  await expect(page.getByText("Storage almost full", { exact: true })).toHaveCount(0);
});
test("Accio! only truncated text opens a tooltip and copying keeps the full value", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await openLab(page, "/lab/utilities");
  await page.getByText("Fits", { exact: true }).hover();
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  const email = "shipping-operations@international.example.com";
  const clipped = page.locator('[data-slot="truncated-text"]').filter({ hasText: email });
  await expect(clipped).toHaveCSS("cursor", "help");
  await clipped.focus();
  await expect(page.getByRole("tooltip")).toHaveText(email);
  await page.getByLabel("Copy email").click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
});
test("Accio! opens a submenu by pointer and runs a command by keyboard", async ({ page }) => {
  await openLab(page, "/lab/menus");
  await page.getByRole("button", { name: "Actions", exact: true }).click();
  const submenu = page.getByRole("menuitem", { name: "Export" });
  await expect(submenu).toHaveCSS("cursor", "pointer");
  await submenu.hover();
  await expect(page.getByRole("menuitem", { name: "PDF" })).toHaveCSS("cursor", "not-allowed");
  await page.getByRole("menuitem", { name: "CSV" }).click();
  await expect(page.getByText("CSV selected", { exact: true })).toBeVisible();
  const search = page.getByPlaceholder("Search commands");
  await expect(page.getByText("Project brief", { exact: true })).toHaveCSS(
    "cursor",
    "context-menu",
  );
  await expect(search).toHaveCSS("cursor", "text");
  const disabled = page.getByRole("option", { name: "Archive" });
  await expect(disabled).toHaveCSS("cursor", "not-allowed");
  await disabled.click({ force: true });
  await expect(page.getByText("Command: archive", { exact: true })).toHaveCount(0);
  await search.fill("unmatched-query");
  await expect(page.getByText("No matches", { exact: true })).toBeVisible();
  await search.fill("open");
  await expect(page.getByText("No matches", { exact: true })).toHaveCount(0);
  await search.press("Enter");
  await expect(page.getByText("Command: open", { exact: true })).toBeVisible();
});
test("Accio! shows a grab cursor on the slider thumb and grabbing during a drag", async ({
  page,
}) => {
  await openLab(page, "/lab/controls");
  const thumb = page.locator('#slider [data-index="0"]').first();
  await expect(thumb).toHaveCSS("cursor", "grab");
  await thumb.hover();
  await page.mouse.down();
  await expect(thumb).toHaveCSS("cursor", "grabbing");
  await page.mouse.up();
  await expect(thumb).toHaveCSS("cursor", "grab");
});

test("Accio! switches tree selection and restores focus on close", async ({ page }) => {
  await openLab(page, "/lab/hierarchy");
  const trigger = page.getByRole("button", { name: "Destination: Archive" });
  await trigger.click();
  const tree = page.getByRole("tree", { name: "Destination" });
  const archive = tree.getByRole("treeitem", { name: "Archive" });
  await expect(archive).toHaveCSS("cursor", "pointer");
  await archive.press("End");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Destination: Shared" })).toBeFocused();
});
test("Accio! formats rich text and handles asynchronous matches and errors", async ({ page }) => {
  await openLab(page, "/lab/editing");
  const editor = page.getByRole("textbox", { name: "Project notes" });
  await editor.fill("Order received");
  await editor.selectText();
  await page.getByLabel("Bold", { exact: true }).click();
  await expect(editor.locator("strong")).toHaveText("Order received");
  await page.getByLabel("Airport", { exact: true }).click();
  const search = page.getByPlaceholder("Search", { exact: true });
  await search.fill("error");
  await expect(page.getByText("Unable to load airports", { exact: true })).toBeVisible();
  await search.fill("PUS");
  await page.getByRole("option", { name: "Busan" }).click();
  await expect(page.getByLabel("Airport", { exact: true })).toContainText("Busan");
});
test("Accio! checks files, previews and removes a local selection", async ({ page }) => {
  await openLab(page, "/lab/files");
  const picker = page.locator('input[type="file"]');
  await picker.setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Notes"),
  });
  await expect(page.locator("#upload").getByRole("alert")).toContainText("unsupported type");
  await picker.setInputFiles({
    name: "shape.svg",
    mimeType: "image/svg+xml",
    buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"/>'),
  });
  await expect(page.locator("#upload img")).toBeVisible();
  await page.getByLabel("Remove shape.svg").click();
  await expect(page.locator("#upload img")).toHaveCount(0);
  await page.getByText("Preview collection", { exact: true }).click();
  await page.getByLabel("Zoom in").click();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByAltText("Dusk")).toBeVisible();
});
test("Accio! resizes panels and uses a bounded scrolling modal on phones", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await openLab(page, "/lab/layout");
  const handle = page.locator('[data-slot="resizable-handle"]');
  const before = await handle.boundingBox();
  await handle.press("ArrowRight");
  await expect.poll(async () => (await handle.boundingBox())?.x).not.toBe(before?.x);
  await page.getByRole("button", { name: "Mobile only" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveCSS("height", "800px");
  await expect(dialog).toHaveCSS("width", "375px");
  await expect(dialog.getByText("Done")).toBeInViewport();
  await expect(dialog.getByText("Delivery 50")).not.toBeInViewport();
  await dialog.getByText("Done").click();
  await expect(dialog).toHaveCount(0);
});
test("Accio! keeps new example pages within phone width", async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 360, height: 800 });
  const overflow: string[] = [];
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text().slice(0, 140));
  });
  for (const slug of [
    "foundations",
    "notices",
    "utilities",
    "states",
    "records",
    "menus",
    "navigation",
    "entry",
    "controls",
    "editing",
    "files",
    "layout",
    "hierarchy",
  ]) {
    await openLab(page, `/lab/${slug}`);
    await expect(page.locator("h1")).toBeVisible();
    const examples = page.locator("section pre");
    expect(await examples.count()).toBeGreaterThan(0);
    for (const source of await examples.allTextContents())
      expect(source).toContain("export const LabExample");
    if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth))
      overflow.push(slug);
  }
  expect(overflow).toEqual([]);
  expect(errors).toEqual([]);
});

test("Accio! opens a real pagination link and preserves the button-based picker", async ({
  page,
}) => {
  await openLab(page, "/lab/navigation");
  const picker = page.getByRole("navigation", { name: "Pagination", exact: true });
  await picker.getByRole("button", { name: "Next page" }).click();
  await expect(picker.getByRole("button", { name: "Page 5", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page
    .getByRole("navigation", { name: "Example sections" })
    .getByRole("link", { name: "Previous page" })
    .click();
  await expect(page).toHaveURL(/#steps$/);
});

test("Accio! keeps toast previews isolated and updates asynchronous errors in place", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await openLab(page, "/lab/toast");
  const app = page.locator('[data-slot="toast-viewport"][data-position="top-center"]');
  const preview = page.locator('[data-slot="toast-viewport"][data-position="bottom-right"]');
  const recipes = page.locator("#recipes");
  await recipes.getByRole("button", { name: "Connection failed" }).click();
  const persistent = app.getByText("Unable to connect to the server");
  await expect(persistent).toBeVisible();
  await page.locator("#playground").getByRole("button", { name: "Preview", exact: true }).click();
  await expect(preview.getByText("Saved", { exact: true })).toBeVisible();
  await page.locator("#playground").getByRole("button", { name: "Dismiss all" }).click();
  await expect(preview.locator('[data-slot="toast"]')).toHaveCount(0);
  await expect(persistent).toBeVisible();
  await persistent.hover();
  await app.getByRole("button", { name: "Close toast" }).click();
  await expect(persistent).toHaveCount(0);
  await recipes.getByRole("button", { name: "Failure", exact: true }).click();
  await expect(app.getByText("Saving…")).toBeVisible();
  await expect(app.getByText("Save failed")).toBeVisible();
  await expect(app.locator('[data-slot="toast"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});
