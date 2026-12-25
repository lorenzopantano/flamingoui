import brand from "../../brand.json"

/** The title and description of a page, for the browser tab and search engines. */
export function pageMeta(title: string | null, description: string) {
  const full = title
    ? `${title} | ${brand.name}`
    : `${brand.name}: ${brand.tagline}`
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
  ]
}
