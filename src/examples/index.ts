import * as React from "react"

const components = import.meta.glob<React.ComponentType>("./*/*.tsx", {
  eager: true,
  import: "default",
})

/** Shows an example. Its code is in `sources.ts`. */
export function renderExample(part: string, name: string) {
  const path = `./${part}/${name}.tsx`
  if (!(path in components)) throw new Error(`No example at ${path}`)
  return React.createElement(components[path])
}
