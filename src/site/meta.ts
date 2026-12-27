import brand from "../../brand.json"

/**
 * The title and description of a page, for the browser tab, search engines and
 * shared links. A page without a `path` stays out of search results.
 */
export function pageMeta(
  title: string | null,
  description: string,
  path?: string
) {
  const full = title
    ? `${title} | ${brand.name}`
    : `${brand.name}: ${brand.tagline}`
  const url =
    path && brand.url + (path === "/" ? path : path.replace(/\/$/, ""))
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:site_name", content: brand.name },
    { property: "og:type", content: "website" },
    { property: "og:image", content: `${brand.url}/share.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    {
      property: "og:image:alt",
      content: `The name ${brand.name} and a flamingo between palms`,
    },
    { name: "twitter:card", content: "summary_large_image" },
    ...(url
      ? [
          { property: "og:url", content: url },
          { tagName: "link", rel: "canonical", href: url },
        ]
      : [{ name: "robots", content: "noindex" }]),
  ]
}
