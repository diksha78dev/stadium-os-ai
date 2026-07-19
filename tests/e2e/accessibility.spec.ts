import { test, expect } from "@playwright/test";

test.describe("Accessibility preferences", () => {
  test("high contrast mode persists across navigation", async ({ page }) => {
    await page.goto("/accessibility");

    await page.getByRole("switch", { name: /toggle high contrast mode/i }).click();
    await expect(page.locator("html")).toHaveClass(/high-contrast/);

    await page.goto("/dashboard");
    await expect(page.locator("html")).toHaveClass(/high-contrast/);
  });

  test("skip link is the first focusable element", async ({ page }) => {
    await page.goto("/dashboard");
    await page.keyboard.press("Tab");
    await expect(page.getByText("Skip to main content")).toBeFocused();
  });
});
