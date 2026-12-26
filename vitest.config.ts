import { join } from "node:path"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

/** Every story in a real browser: it draws, its test passes, axe is happy. */
const stories = (theme: "dark" | "light") => ({
  extends: "./.storybook/vite.config.ts",
  plugins: [
    storybookTest({
      configDir: join(import.meta.dirname, ".storybook"),
      initialGlobals: { theme },
    }),
  ],
  test: {
    name: theme,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: "chromium" as const }],
    },
  },
})

export default defineConfig({
  test: { projects: [stories("dark"), stories("light")] },
})
