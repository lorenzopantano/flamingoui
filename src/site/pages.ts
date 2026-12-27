import { docs } from "../docs/index.ts"

export type Page = { path: string; title: string }

/**
 * The pages written in Markdown, in `src/docs/pages/`. `found` and `about` are
 * the title and the description in search results, where "Introduction" alone
 * says too little.
 */
export const guides = [
  {
    path: "/docs",
    file: "introduction",
    title: "Introduction",
    found: "Game menu components for React",
    about:
      "A free set of React components that look like the pause menu of an open-world game. Add them to a shadcn project and change everything.",
  },
  {
    path: "/docs/installation",
    file: "installation",
    title: "Installation",
    found: "Install with shadcn",
    about:
      "How to add the game menu theme and components to a React project with the shadcn command and Tailwind CSS 4.",
  },
  {
    path: "/docs/theming",
    file: "theming",
    title: "Theming",
    found: "Colours and theme for shadcn",
    about:
      "The pink, violet and turquoise colours of the game menu theme for shadcn and Tailwind CSS, in dark and light, and how to change them.",
  },
  {
    path: "/docs/questions",
    file: "questions",
    title: "Questions",
    found: "Questions and answers",
    about:
      "Is it free, does it work with an existing shadcn project, and is it from a game? Short answers about these React components.",
  },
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

export const pages = [...guides, ...parts].map((page) => page.path)
export const markdownPaths = pages.map((path) => `${path}.md`)
export const textPaths = [
  ...markdownPaths,
  "/llms.txt",
  "/robots.txt",
  "/sitemap.xml",
]
export const allPaths = ["/", ...pages, ...textPaths]
