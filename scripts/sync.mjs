// Writes the name from brand.json and the theme from src/index.css into
// registry.json, package.json and the README. Run with `pnpm registry`.
import { readFileSync, writeFileSync } from "node:fs"

const read = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const write = (path, text) =>
  writeFileSync(new URL(`../${path}`, import.meta.url), text)
const json = (value) => JSON.stringify(value, null, 2) + "\n"

const brand = JSON.parse(read("brand.json"))
const css = read("src/index.css")

/** The variables declared in the first block that starts with `selector`. */
function block(selector) {
  const start = css.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`${selector} not found in src/index.css`)
  const body = css.slice(start, css.indexOf("\n}", start))
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].replace(/\s+/g, " "),
    ])
  )
}

// Charts and the sidebar are not restyled, so projects keep their own.
const ours = ([name]) => !/^(color-)?(chart|sidebar)|^radius-/.test(name)
const pick = (vars) => Object.fromEntries(Object.entries(vars).filter(ours))

const buttonVars = Object.fromEntries(
  [...css.matchAll(/^ {4}(--button-[\w-]+):\s*([^;]+);/gm)].map((m) => [
    m[1],
    m[2],
  ])
)
const cssVars = {
  theme: pick(block("@theme inline")),
  light: pick(block(":root")),
  dark: pick(block(".dark")),
}
const base = { "@layer base": { ":root": buttonVars } }

const ui = (name, title, description, dependencies, uses = []) => ({
  name,
  type: "registry:ui",
  title,
  description,
  dependencies,
  files: [name, ...uses].map((file) => ({
    path: `src/components/ui/${file}.tsx`,
    type: "registry:ui",
  })),
  cssVars,
  css: base,
})

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: brand.slug,
  homepage: brand.url,
  items: [
    {
      name: "theme",
      type: "registry:theme",
      title: "Theme",
      description:
        "Colours, fonts and square corners. Replaces the theme of the project.",
      dependencies: [
        "@fontsource/barlow-condensed",
        "@fontsource-variable/outfit",
      ],
      files: [],
      cssVars,
      css: {
        '@import "@fontsource-variable/outfit"': {},
        '@import "@fontsource/barlow-condensed/600.css"': {},
        '@import "@fontsource/barlow-condensed/700.css"': {},
        ...base,
      },
    },
    ui(
      "button",
      "Button",
      "Straight, flat buttons, with an optional icon block.",
      ["@base-ui/react", "class-variance-authority"]
    ),
    ui(
      "hold-button",
      "Hold Button",
      "Hold to confirm, or press twice. For actions that cannot be undone.",
      ["@base-ui/react", "lucide-react"]
    ),
    ui("tabs", "Tabs", "Slanted tabs, or a pink line for screens with a map.", [
      "@base-ui/react",
      "class-variance-authority",
    ]),
    ui("switch", "Switch", "A round on and off switch.", ["@base-ui/react"]),
    ui(
      "setting-row",
      "Setting Row",
      "Rows of settings, moved through with the arrow keys, with a panel that explains the selected one.",
      ["@base-ui/react", "lucide-react"],
      ["switch"]
    ),
  ],
}

write("registry.json", json(registry))
write(
  "package.json",
  json({ ...JSON.parse(read("package.json")), name: brand.slug })
)
write(
  "README.md",
  read("README.md").replace(/^# .*/, `# ${brand.name} (working name)`)
)
console.log(`Synced as ${brand.name} (${brand.slug})`)
