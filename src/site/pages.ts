import { docs } from "../docs/index.ts"

export type Page = { path: string; title: string }

/** The pages written in Markdown, in `src/docs/pages/`. */
export const guides = [
  { path: "/docs", file: "introduction", title: "Introduction" },
  { path: "/docs/installation", file: "installation", title: "Installation" },
  { path: "/docs/theming", file: "theming", title: "Theming" },
  { path: "/docs/questions", file: "questions", title: "Questions" },
]

export const partPath = (part: string) => `/docs/components/${part}`

export const parts = Object.entries(docs).map(([name, part]) => ({
  name,
  path: partPath(name),
  title: part.title,
  summary: part.summary,
}))

/** The list on the left. */
export const menu: { title: string; pages: Page[] }[] = [
  { title: "Get started", pages: guides.slice(0, 3) },
  { title: "Components", pages: parts },
  { title: "More", pages: guides.slice(3) },
]

const ordered = menu.flatMap((group) =>
  group.pages.map((page) => ({ ...page, group: group.title }))
)

/** Where a page is in the list, and the pages before and after it. */
export function placeOf(path: string) {
  const i = ordered.findIndex((page) => page.path === path.replace(/\/$/, ""))
  return { here: ordered[i], previous: ordered[i - 1], next: ordered[i + 1] }
}

const pages = [...guides, ...parts].map((page) => page.path)
export const markdownPaths = pages.map((path) => `${path}.md`)
export const allPaths = ["/", ...pages, ...markdownPaths, "/llms.txt"]
