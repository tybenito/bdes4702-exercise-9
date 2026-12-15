import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  reporter: [["list"], ["html", { open: "never" }]],
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } } },
    { name: "tablet", use: { ...devices["iPad (gen 7)"] } },
    { name: "phone", use: { ...devices["iPhone 13"] } },
  ],
});
