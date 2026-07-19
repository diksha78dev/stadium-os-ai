import { test, expect } from "@playwright/test";

test.describe("Smart Navigation", () => {
  test("renders the venue map, legend, and facility directory", async ({ page }) => {
    await page.goto("/navigation");

    await expect(page.getByRole("heading", { name: "Smart Navigation", level: 1 })).toBeVisible();
    await expect(page.getByLabel(/interactive stadium facility map/i)).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText("All Facilities")).toBeVisible();
  });
});

test.describe("Command Palette", () => {
  test("opens with Ctrl+K and navigates to a page", async ({ page }) => {
    await page.goto("/dashboard");

    await page.keyboard.press("Control+k");
    await expect(page.getByPlaceholder("Search pages, actions...")).toBeVisible();

    await page.getByText("Sustainability", { exact: true }).click();
    await expect(page).toHaveURL(/sustainability/);
  });

  test("closes with Escape", async ({ page }) => {
    await page.goto("/dashboard");
    await page.keyboard.press("Control+k");
    await expect(page.getByPlaceholder("Search pages, actions...")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByPlaceholder("Search pages, actions...")).not.toBeVisible();
  });
});
