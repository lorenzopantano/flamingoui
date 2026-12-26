// Installs every item of the registry in a new shadcn project, the way people
// do, adds all our examples and builds it. Run with `pnpm test:install`.
import { execFileSync } from "node:child_process"
import {
  cpSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const { items } = JSON.parse(readFileSync(join(root, "registry.json"), "utf8"))
const parts = items.filter((item) => item.type === "registry:ui")

const folder = mkdtempSync(join(tmpdir(), "install-"))
const app = join(folder, "app")
const shadcn = join(root, "node_modules/.bin/shadcn")
const run = (cwd, command, ...args) =>
  execFileSync(command, args, { cwd, stdio: ["ignore", "inherit", "inherit"] })

try {
  run(
    folder,
    shadcn,
    ...["init", "--name", "app", "--preset", "nova"],
    ...["--base", "base", "--template", "vite"]
  )
  // The theme goes first, as the website says.
  const files = items.map(({ name }) => join(root, `public/r/${name}.json`))
  run(app, shadcn, "add", ...files, "--overwrite", "--yes")

  for (const { name } of parts)
    cpSync(join(root, "src/examples", name), join(app, "src/examples", name), {
      recursive: true,
    })
  writeFileSync(
    join(app, "src/App.tsx"),
    `import type { ComponentType } from "react"

const examples = import.meta.glob<ComponentType>("./examples/*/*.tsx", {
  eager: true,
  import: "default",
})

export function App() {
  return Object.entries(examples).map(([path, Example]) => <Example key={path} />)
}

export default App
`
  )
  run(app, "pnpm", "build")

  // A class that shadcn did not install would be missing without an error.
  const assets = join(app, "dist/assets")
  const built = readdirSync(assets)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(join(assets, file), "utf8"))
    .join("")
  const own = items.flatMap((item) => Object.keys(item.css ?? {}))
  for (const rule of new Set(
    own.filter((key) => /@(utility|keyf)/.test(key))
  )) {
    const [kind, name] = rule.split(" ")
    const found =
      kind === "@utility"
        ? new RegExp(`\\.[^{},]*${name}[^{}]*\\{[^}]`).test(built)
        : built.includes(`@keyframes ${name}`)
    if (!found) throw new Error(`${rule} is missing after installing`)
    console.log(`Found ${rule}`)
  }
  console.log(`Installed and built ${files.length} items`)
} finally {
  rmSync(folder, { recursive: true, force: true })
}
