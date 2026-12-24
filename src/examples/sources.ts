const sources = import.meta.glob<string>("./*/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
})

/** The code of an example, which is what people copy. */
export function getSource(part: string, name: string) {
  const path = `./${part}/${name}.tsx`
  if (!(path in sources)) throw new Error(`No example at ${path}`)
  return sources[path]
}
