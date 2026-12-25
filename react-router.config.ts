import type { Config } from "@react-router/dev/config"

import { allPaths } from "./src/site/pages.ts"

export default {
  appDirectory: "src",
  buildDirectory: "dist",
  // Every page is written to a file when building. There is no server.
  ssr: false,
  prerender: allPaths,
} satisfies Config
