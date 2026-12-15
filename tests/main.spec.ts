import { test, expect } from "@playwright/test";
import fs from "fs";

const pages = [
  { name: "home", url: "https://htmlcats.com/" },
  { name: "terms", url: "https://htmlcats.com/terms" },
  { name: "privacy", url: "https://htmlcats.com/privacy" },
];

for (const { name, url } of pages) {
  test(`review ${name} page`, async ({ page }, testInfo) => {
    const device = testInfo.project.name;
    const response = await page.goto(url);
    expect(response?.ok()).toBeTruthy();
    // Wait for the loading message on the home page to go away
    await page.waitForLoadState("networkidle");
    await expect(page.getByText("Checking your session")).toBeHidden({ timeout: 30_000 });

    // Full-page screenshot, one folder per device
    await page.screenshot({ path: `screenshots/${device}/${name}.png`, fullPage: true, scale: "css" });

    const text = await page.locator("body").innerText();
    expect(text.trim().length).toBeGreaterThan(0);

    // Text is the same on every device, so save it once
    if (device === "desktop") {
      fs.mkdirSync("text", { recursive: true });
      fs.writeFileSync(`text/${name}.txt`, text, "utf8");
    }
  });
}
