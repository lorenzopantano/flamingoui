import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

import brand from "./brand.json" with { type: "json" }

/** Fills %BRAND_NAME% and the like in index.html from brand.json. */
const brandInHtml: Plugin = {
  name: "brand-in-html",
  transformIndexHtml: (html) =>
    html.replace(/%BRAND_(\w+)%/g, (all, key: string) => {
      const value = (brand as Record<string, string>)[key.toLowerCase()]
      return value ?? all
    }),
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), brandInHtml],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
