import type { StorybookConfig } from "@storybook/react-vite"

import { docs } from "../src/docs/index.ts"

export default {
  stories: ["../src/stories/*.stories.tsx"],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {
      builder: { viteConfigPath: ".storybook/vite.config.ts" },
    },
  },
  staticDirs: ["../public"],
  // The props come from `src/docs/props.json`, the same as on the website.
  typescript: { reactDocgen: false },
  features: { docgenServer: false },
  storySorts: [{ order: Object.values(docs).map(({ title }) => title) }],
  // Nothing about this project is sent anywhere.
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
} satisfies StorybookConfig
