import { defineConfig, devices } from "@playwright/test"

const PORT = 5201

/** The built website, the way visitors get it. */
export default defineConfig({
  testDir: "tests",
  outputDir: "node_modules/.tmp/playwright",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { ...devices["Desktop Chrome"], baseURL: `http://127.0.0.1:${PORT}` },
  webServer: {
    command: `pnpm build && pnpm preview --host 127.0.0.1 --port ${PORT} --strictPort`,
    url: `http://127.0.0.1:${PORT}`,
    timeout: 120_000,
  },
})
