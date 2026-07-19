import { test, expect } from "@playwright/test";

test.describe("AI Assistant", () => {
  test("renders all seven structured AI modules, not a chat interface", async ({ page }) => {
    await page.goto("/ai-assistant");

    await expect(page.getByRole("heading", { name: "AI Assistant", level: 1 })).toBeVisible();

    for (const title of [
      "Operational Brief",
      "Volunteer Planner",
      "Sustainability Advisor",
      "Incident Analyzer",
      "Route Optimizer",
      "Transportation Advisor",
      "Multilingual Assistant",
    ]) {
      await expect(page.getByText(title, { exact: true })).toBeVisible();
    }

    // No chat input / send button anywhere on the page — this is a structured
    // module grid, not a conversational chatbot.
    await expect(page.getByPlaceholder(/type a message/i)).toHaveCount(0);
  });

  test("operational brief resolves to a rendered insight (live or graceful fallback)", async ({
    page,
  }) => {
    await page.goto("/ai-assistant");

    const briefCard = page.locator("text=Operational Brief").locator("..").locator("..");
    await expect(briefCard.getByText(/AI-assisted decision support/i).first()).toBeVisible({
      timeout: 15_000,
    });
  });

  test("route optimizer requires input before generating", async ({ page }) => {
    await page.goto("/ai-assistant");

    await expect(page.getByText(/fill in the details above and generate/i).first()).toBeVisible();

    await page.getByRole("button", { name: /generate route/i }).click();
    await expect(page.getByText(/AI-assisted decision support/i).first()).toBeVisible({
      timeout: 15_000,
    });
  });
});
