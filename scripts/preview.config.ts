import { existsSync } from "node:fs"
import { join } from "node:path"
import { defineConfig } from "vite"

// Shows the built website the way a host for static files does: /docs is
// docs/index.html, and an unknown address gets the page that says so.
export default defineConfig({
  build: { outDir: "dist/client" },
  plugins: [
    {
      name: "static-pages",
      configurePreviewServer(server) {
        const { root, build } = server.config
        const isFile = (path: string) =>
          existsSync(join(root, build.outDir, path)) ||
          existsSync(join(build.outDir, path))
        server.middlewares.use((request, _response, next) => {
          const path = decodeURIComponent(request.url!.split("?")[0])
          const page = `${path.replace(/\/$/, "")}/index.html`
          if (isFile(page)) request.url = page
          else if (!isFile(path)) request.url = "/__spa-fallback.html"
          next()
        })
      },
    },
  ],
})
