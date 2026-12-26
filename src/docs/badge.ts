import type { PartDocs } from "./types.ts"

export const badge: PartDocs = {
  title: "Badge",
  summary: "A word or a number in a small box, about the thing next to it.",
  use: [
    "For a state or a kind: new, done, main task.",
    "For a number, such as a level or how many are left.",
  ],
  avoid: [
    "For something to press. Use a small button.",
    "For whole sentences. Use an alert.",
  ],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "variants",
      title: "Variants",
      note: "The names are the same as in shadcn. `default` is a dark box, because pink is for the main action.",
    },
    {
      name: "tones",
      title: "Tones",
      note: "The same colours as the card and the objective. Use one for each kind of thing.",
    },
    { name: "icon", title: "With an icon" },
  ],
  keyboard: [],
  attributes: [
    { on: "badge", name: "data-variant", meaning: "The variant" },
    { on: "badge", name: "data-tone", meaning: "The colour" },
  ],
  behaviours: [
    "It does not change under the pointer. Only a badge that is a link, with `render`, gets a line.",
    "It always has a word or a number, because colour alone is not enough. For only a mark, use a dot.",
  ],
}
