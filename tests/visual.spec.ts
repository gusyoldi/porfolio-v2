import { expect, test } from "@playwright/test";

test("homepage visual test", async ({ page }) => {
  await page.goto("/");

  // Verify title
  await expect(page).toHaveTitle(/Portfolio Gustavo Yoldi/);

  // Wait for some content to ensure hydration/loading if applicable (Astro is static mostly)
  await expect(page.getByText("Bienvenido a mi porfolio")).toBeVisible();

  // Full page screenshot
  await expect(page).toHaveScreenshot("homepage.png", { fullPage: true });
});
