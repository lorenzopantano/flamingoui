import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// The website's own config is for React Router, which Storybook cannot use.
export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: { alias: { "@": resolve(import.meta.dirname, "../src") } },
})
