// Writes the name from brand.json, the theme from src/index.css and the texts
// from src/docs/ into registry.json, package.json and the README, and the props
// of the components into src/docs/props.json. Run with `pnpm registry`.
//
// With --check nothing is written. It fails when a file is out of date, or when
// an item has no documentation, no examples or no stories. Part of `pnpm check`.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"

import { docs } from "../src/docs/index.ts"
import { readProps } from "./props.mjs"

const checking = process.argv.includes("--check")
const problems = []

const read = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const list = (path) => {
  try {
    return readdirSync(new URL(`../${path}`, import.meta.url))
  } catch {
    return []
  }
}
const write = (path, text) => {
  if (!checking) writeFileSync(new URL(`../${path}`, import.meta.url), text)
  else if (read(path) !== text)
    problems.push(`${path} is out of date. Run \`pnpm registry\``)
}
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

/** One of our own classes, written as `@utility` in src/index.css. */
function utility(name) {
  const body = css.match(new RegExp(`@utility ${name} \\{([^}]+)\\}`))
  if (!body) throw new Error(`@utility ${name} not found in src/index.css`)
  return {
    [`@utility ${name}`]: Object.fromEntries(
      [...body[1].matchAll(/([\w-]+):\s*([^;]+);/g)].map((m) => [
        m[1],
        m[2].replace(/\s+/g, " "),
      ])
    ),
  }
}
const rows = { ...base, ...utility("row-line"), ...utility("row-solid") }

const ui = (name, dependencies, uses = []) => ({
  name,
  type: "registry:ui",
  title: docs[name]?.title,
  description: docs[name]?.summary,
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
        '@import "@fontsource/barlow-condensed/500.css"': {},
        ...base,
      },
    },
    ui("button", ["@base-ui/react", "class-variance-authority"]),
    ui("hold-button", ["@base-ui/react", "lucide-react"]),
    ui("tabs", ["@base-ui/react", "class-variance-authority"]),
    ui("switch", ["@base-ui/react"]),
    ui("input", ["@base-ui/react"]),
    ui("label", []),
    ui("field", ["class-variance-authority"], ["label"]),
    {
      ...ui("setting-row", ["@base-ui/react", "lucide-react"], ["switch"]),
      css: rows,
    },
    { ...ui("list", ["@base-ui/react"]), css: rows },
    ui(
      "dialog",
      ["@base-ui/react", "class-variance-authority", "lucide-react"],
      ["button"]
    ),
    ui(
      "alert-dialog",
      ["@base-ui/react", "class-variance-authority", "lucide-react"],
      ["dialog", "button"]
    ),
    ui("tooltip", ["@base-ui/react"]),
    ui("card", ["class-variance-authority"]),
    ui("alert", ["class-variance-authority"]),
    {
      ...ui("dot", ["class-variance-authority"]),
      css: {
        ...base,
        "@keyframes dot-pulse": { from: { transform: "scale(0.6)" } },
      },
    },
    ui("badge", ["@base-ui/react", "class-variance-authority"]),
    {
      ...ui("progress", ["@base-ui/react", "class-variance-authority"]),
      css: {
        ...base,
        "@keyframes progress-wait": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(300%)" },
        },
      },
    },
    {
      ...ui("objective", ["class-variance-authority"]),
      css: {
        ...base,
        "@keyframes objective-in": {
          from: { opacity: "0" },
          "30%": { opacity: "1", filter: "drop-shadow(0 0 6px currentColor)" },
        },
      },
    },
  ],
}

const parts = registry.items
  .filter((item) => item.type === "registry:ui")
  .map((item) => item.name)

for (const name of parts) {
  if (!docs[name]) {
    problems.push(`${name} has no documentation in src/docs/`)
    continue
  }
  const listed = docs[name].examples.map((example) => example.name)
  const files = list(`src/examples/${name}`).map((f) => f.replace(".tsx", ""))
  if (listed.length === 0) problems.push(`${name} has no examples`)
  for (const example of listed.filter((e) => !files.includes(e)))
    problems.push(`src/examples/${name}/${example}.tsx does not exist`)
  for (const example of files.filter((e) => !listed.includes(e)))
    problems.push(`src/examples/${name}/${example}.tsx is not in src/docs/`)
  const path = `src/stories/${name}.stories.tsx`
  const stories = list("src/stories").includes(`${name}.stories.tsx`)
    ? read(path)
    : ""
  const shown = [...stories.matchAll(/\bexample\(\s*"([^"]+)",\s*"([^"]+)"/g)]
  if (
    shown.map((m) => `${m[1]}/${m[2]}`).join() !==
    listed.map((e) => `${name}/${e}`).join()
  )
    problems.push(
      `${path} does not have every example, in the order of src/docs/`
    )
  if (!stories.includes(`title: "${docs[name].title}"`))
    problems.push(`${path} does not have the title of src/docs/`)
}
for (const name of Object.keys(docs).filter((d) => !parts.includes(d)))
  problems.push(`${name} is in src/docs/ but not in scripts/sync.mjs`)
if (Object.keys(docs).join() !== parts.join() && problems.length === 0)
  problems.push("src/docs/index.ts and scripts/sync.mjs have another order")

if (problems.length > 0 && !checking) fail()

write("registry.json", json(registry))
write(
  "src/docs/props.json",
  json(Object.fromEntries(parts.map((name) => [name, readProps(name)])))
)
write(
  "package.json",
  json({ ...JSON.parse(read("package.json")), name: brand.slug })
)
write(
  "README.md",
  read("README.md").replace(/^# .*/, `# ${brand.name} (working name)`)
)
if (problems.length > 0) fail()
console.log(
  `${checking ? "Up to date" : "Synced"} as ${brand.name} (${brand.slug})`
)

function fail() {
  console.error(problems.map((problem) => `✖ ${problem}`).join("\n"))
  process.exit(1)
}
