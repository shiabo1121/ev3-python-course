import { resolve } from "node:path";
import { defineConfig, devices } from "@playwright/test";

const testDesktopLauncher = process.env.EV3_TEST_DESKTOP_LAUNCHER === "1";
const baseURL = testDesktopLauncher ? "http://localhost:3000/" : "http://127.0.0.1:4173/";
const desktopLauncher = process.platform === "win32" ? "call start.bat" : "sh start.sh";

export default defineConfig({
  testDir: "./tests/e2e",
  testIgnore: "**/._*",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel: "chromium" } },
  ],
  webServer: {
    command: testDesktopLauncher ? desktopLauncher : "pnpm build && pnpm preview --host 127.0.0.1 --port 4173",
    cwd: testDesktopLauncher ? resolve(import.meta.dirname, "..") : undefined,
    env: testDesktopLauncher ? { BROWSER: "none" } : undefined,
    url: baseURL,
    reuseExistingServer: !process.env.CI && !testDesktopLauncher,
    timeout: 120_000,
  },
});
