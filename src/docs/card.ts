import type { PartDocs } from "./types.ts"

export const card: PartDocs = {
  title: "Card",
  summary:
    "A see-through panel with a coloured line on top, for a place, a task or an event.",
  use: [
    "For one thing at a time: a place on a map, a task, a trip.",
    "With one colour for each kind of thing, the same everywhere.",
  ],
  avoid: [
    "For a choice in a list. Use setting rows.",
    "Colours as decoration. If every card has another colour, they mean nothing.",
  ],
  examples: [
    { name: "default", title: "With facts" },
    {
      name: "colours",
      title: "Colours",
      note: "Say in words what kind of thing it is: colour alone is not enough.",
    },
    {
      name: "over-map",
      title: "Over a map",
      note: "The panel lets a little of the background through at the right. The text stays readable on any background.",
    },
    { name: "strip", title: "With a strip" },
    { name: "plain", title: "Without a colour, small, with a button" },
  ],
  keyboard: [],
  attributes: [
    { on: "card", name: "data-variant", meaning: "The colour" },
    { on: "card", name: "data-size", meaning: "`default` or `sm`" },
    {
      on: "card-stat",
      name: "data-tone",
      meaning: "`default`, `positive` or `negative`",
    },
  ],
  behaviours: [
    "Part names are the same as in shadcn. `CardStrip`, `CardIcon`, `CardStats` and `CardStat` are added.",
    "The title is a `div`, as in shadcn. Put a heading inside it if the card belongs in the outline of the page.",
    "For your own colour, set `--card-color` on a card with a `variant`.",
    "Screen readers skip the icon.",
  ],
}
