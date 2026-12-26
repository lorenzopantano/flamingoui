import { globSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const src = resolve(import.meta.dirname, "../src")

// Without this list, the first test run after a component uses a new part of
// Base UI fails: Vite finds the part halfway and reloads the page.
const baseUi = globSync(`${src}/components/ui/*.tsx`).flatMap(
  (file) => readFileSync(file, "utf8").match(/@base-ui\/react\/[\w-]+/g) ?? []
)

// The website's own config is for React Router, which Storybook cannot use.
export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: { alias: { "@": src } },
  optimizeDeps: { include: [...new Set(baseUi)].sort() },
})
