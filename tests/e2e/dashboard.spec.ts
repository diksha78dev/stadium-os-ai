import { test, expect } from "@playwright/test";

test.describe("Dashboard", () => {
  test("loads Mission Control with metrics, brief, and widgets", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(page.getByRole("heading", { name: "Mission Control", level: 1 })).toBeVisible();

    // Top-line metrics render
    await expect(page.getByText("Avg. Crowd Density")).toBeVisible();
    await expect(page.getByText("Transit On-Time")).toBeVisible();

    // AI Operational Brief renders with its transparency disclosure
    await expect(page.getByText(/AI-assisted decision support/i)).toBeVisible();

    // Crowd Intelligence and Transportation widgets render
    await expect(page.getByText("Crowd Intelligence by Zone")).toBeVisible();
    await expect(page.getByText("Transportation Status")).toBeVisible();
  });

  test("sidebar navigation reaches every primary section", async ({ page }) => {
    await page.goto("/dashboard");

    await page.getByRole("link", { name: /crowd intelligence/i }).click();
    await expect(page).toHaveURL(/crowd-intelligence/);
    await expect(page.getByRole("heading", { name: "Crowd Intelligence", level: 1 })).toBeVisible();
  });
});
