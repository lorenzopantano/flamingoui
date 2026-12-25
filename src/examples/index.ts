import type * as React from "react"

const components = import.meta.glob<React.ComponentType>("./*/*.tsx", {
  eager: true,
  import: "default",
})
const sources = import.meta.glob<string>("./*/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
})

/** One example: what to show, and the code people copy. */
export function getExample(part: string, name: string) {
  const path = `./${part}/${name}.tsx`
  if (!(path in components)) throw new Error(`No example at ${path}`)
  return { Component: components[path], source: sources[path] }
}
