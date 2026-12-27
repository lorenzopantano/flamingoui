// Reads and colours the texts of the pages. Only runs while building.
import { Marked } from "marked"
import { createHighlighter } from "shiki"

import { docs } from "@/docs"
import allProps from "@/docs/props.json"
import { getSource } from "@/examples/sources"
import { guides, pages, parts } from "@/site/pages"
import type { Heading } from "@/site/doc-page"
import brand from "../../brand.json"
import registry from "../../registry.json"

const texts = import.meta.glob<string>("../docs/pages/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
})
const components = import.meta.glob<string>("../components/ui/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
})

const highlighter = createHighlighter({
  themes: ["github-light-high-contrast", "github-dark-high-contrast"],
  langs: ["tsx", "css", "sh"],
})

export async function highlight(code: string, lang: string) {
  return (await highlighter).codeToHtml(code.trimEnd(), {
    lang,
    themes: {
      light: "github-light-high-contrast",
      dark: "github-dark-high-contrast",
    },
    defaultColor: false,
  })
}

const RUNNERS = {
  pnpm: "pnpm dlx shadcn@latest",
  npm: "npx shadcn@latest",
  yarn: "yarn dlx shadcn@latest",
  bun: "bunx --bun shadcn@latest",
}
const itemUrl = (item: string) => `${brand.url}/r/${item}.json`

export function installCommands(...items: string[]) {
  return Promise.all(
    Object.entries(RUNNERS).map(async ([manager, run]) => ({
      manager,
      html: await highlight(`${run} add ${items.map(itemUrl).join(" ")}`, "sh"),
    }))
  )
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

/** The Markdown of a guide, with the name and the commands filled in. */
export function guideMarkdown(file: string) {
  const text = texts[`../docs/pages/${file}.md`]
  if (!text) throw new Error(`src/docs/pages/${file}.md does not exist`)
  return text
    .replaceAll("{name}", brand.name)
    .replace(
      /\{add ([\w -]+)\}/g,
      (_, items: string) =>
        `${RUNNERS.pnpm} add ${items.split(" ").map(itemUrl).join(" ")}`
    )
}

const colours = registry.items[0].cssVars.light as Record<string, string>

/** Shows a colour in front of its name. */
const withSwatches = (html: string) =>
  html
    .replaceAll("</code>, ", "</code> ")
    .replace(/<code>([\w-]+)<\/code>/g, (code, name: string) =>
      name in colours
        ? `<span class="swatch"><i style="background:var(--${name})"></i>${code}</span>`
        : code
    )

/** A guide starts with `# Title` and one paragraph, which is its summary. */
export async function loadGuide(file: string) {
  const markdown = guideMarkdown(file)
  const [first, summary, ...rest] = markdown.split("\n\n")
  const headings: Heading[] = []
  const marked = new Marked({
    async: true,
    async walkTokens(token) {
      if (token.type === "code")
        (token as { html?: string }).html = await highlight(
          token.text,
          token.lang || "sh"
        )
    },
    renderer: {
      heading({ tokens, depth, text }) {
        const id = slug(text)
        if (depth === 2) headings.push({ id, title: text })
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>`
      },
      code: (token) =>
        `<div class="code">${(token as unknown as { html: string }).html}</div>`,
      table(token) {
        const cells = (row: typeof token.header, tag: string) =>
          `<tr>${row.map((c, i) => `<${tag}>${i === 0 ? withSwatches(this.parser.parseInline(c.tokens)) : this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`
        return `<div class="table" tabindex="0" role="region" aria-label="Table"><table><thead>${cells(token.header, "th")}</thead><tbody>${token.rows.map((r) => cells(r, "td")).join("")}</tbody></table></div>`
      },
    },
  })
  const html = await marked.parse(rest.join("\n\n"))
  return {
    title: first.replace(/^# /, ""),
    summary,
    markdown,
    headings,
    html,
  }
}

type Prop = {
  name: string
  type: string
  default?: string
  required: boolean
  description: string
  from: string
}
export type ComponentProps = {
  name: string
  description: string
  props: Prop[]
}

const propsOf = (part: string) =>
  (allProps as Record<string, ComponentProps[]>)[part]

function installByHand(part: string) {
  const item = registry.items.find((item) => item.name === part)!
  return {
    packages: item.dependencies,
    files: item.files.map(({ path }) => ({
      path,
      source: components[path.replace("src/", "../")],
    })),
  }
}

/** Everything on the page of a component. */
export async function loadPart(part: string) {
  if (!(part in docs)) throw new Response("Not found", { status: 404 })
  const { packages, files } = installByHand(part)
  return {
    part,
    markdown: partMarkdown(part),
    commands: await installCommands(part),
    packages: await highlight(`pnpm add ${packages.join(" ")}`, "sh"),
    files: await Promise.all(
      files.map(async ({ path, source }) => ({
        path,
        html: await highlight(source, "tsx"),
      }))
    ),
    examples: Object.fromEntries(
      await Promise.all(
        docs[part].examples.map(async ({ name }) => [
          name,
          await highlight(getSource(part, name), "tsx"),
        ])
      )
    ) as Record<string, string>,
    components: propsOf(part),
  }
}

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n")
const cell = (text: string) => text.replaceAll("|", "\\|")
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows]
    .map((row) => `| ${row.map(cell).join(" | ")} |`)
    .join("\n")

/** The page of a component as Markdown. */
export function partMarkdown(part: string) {
  const doc = docs[part]
  return (
    [
      `# ${doc.title}`,
      doc.summary,
      "## Installation",
      `\`\`\`sh\n${RUNNERS.pnpm} add ${itemUrl(part)}\n\`\`\``,
      "## When to use it",
      list(doc.use),
      "## When not to",
      list(doc.avoid),
      "## Examples",
      ...doc.examples.flatMap(({ name, title, note }) => [
        `### ${title}`,
        ...(note ? [note] : []),
        `\`\`\`tsx\n${getSource(part, name).trimEnd()}\n\`\`\``,
      ]),
      "## Behaviour",
      list(doc.behaviours),
      ...(doc.keyboard.length > 0
        ? [
            "## Keyboard",
            table(
              ["Key", "What it does"],
              doc.keyboard.map((k) => [k.keys.join(" "), k.does])
            ),
          ]
        : []),
      "## Props",
      ...propsOf(part).flatMap(({ name, props }) => [
        `### ${name}`,
        props.length === 0
          ? "Takes the props of a `div`."
          : table(
              ["Prop", "Type", "Default", "Description"],
              props.map((p) => [
                `\`${p.name}\`${p.required ? " (required)" : ""}`,
                `\`${p.type}\``,
                p.default ? `\`${p.default}\`` : "",
                p.description,
              ])
            ),
      ]),
      "## Styling",
      table(
        ["Element", "Attribute", "Meaning"],
        doc.attributes.map((a) => [
          `\`data-slot="${a.on}"\``,
          `\`${a.name}\``,
          a.meaning,
        ])
      ),
    ].join("\n\n") + "\n"
  )
}

/** The files that are only text: one per page, and the list of them. */
export function textFile(path: string) {
  if (path === "/robots.txt")
    return `User-agent: *\nAllow: /\n\nSitemap: ${brand.url}/sitemap.xml\n`
  if (path === "/sitemap.xml")
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...["/", ...pages].map((p) => `  <url><loc>${brand.url}${p}</loc></url>`),
      "</urlset>\n",
    ].join("\n")
  const guide = guides.find((g) => `${g.path}.md` === path)
  if (guide) return guideMarkdown(guide.file)
  const part = parts.find((p) => `${p.path}.md` === path)
  if (part) return partMarkdown(part.name)
  if (path !== "/llms.txt") throw new Response("Not found", { status: 404 })
  const link = (p: { path: string; title: string }, about: string) =>
    `- [${p.title}](${brand.url}${p.path}.md): ${about}`
  return (
    [
      `# ${brand.name}`,
      `> ${brand.description}`,
      "## Guides",
      guides
        .map((g) => link(g, guideMarkdown(g.file).split("\n\n")[1]))
        .join("\n"),
      "## Components",
      parts.map((p) => link(p, p.summary)).join("\n"),
    ].join("\n\n") + "\n"
  )
}
