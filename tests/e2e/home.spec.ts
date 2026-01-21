import { expect, test } from "@playwright/test";

test.describe("home", () => {
  test("centers the Notes heading", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Notes" })).toBeVisible();
  });
});
