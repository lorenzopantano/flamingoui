/** The texts about one part. Used by the website, Storybook and the registry. */
export type PartDocs = {
  title: string
  /** One sentence. Also the description in the registry. */
  summary: string
  use: string[]
  avoid: string[]
  /** In the order they are shown. The first one is the main example. */
  examples: {
    /** The file in `src/examples/<part>/`, without `.tsx`. */
    name: string
    title: string
    note?: string
  }[]
  keyboard: { keys: string[]; does: string }[]
  /** For styling. `on` is the `data-slot` of the element. */
  attributes: { on: string; name: string; meaning: string }[]
  /** What it does that you cannot see in an example. */
  behaviours: string[]
}
