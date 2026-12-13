import { test, expect } from "../playwright-fixture";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/MenuAR/);
  await expect(page.locator("#root")).not.toBeEmpty();
});
