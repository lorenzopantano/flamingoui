import type { PartDocs } from "./types.ts"

export const list: PartDocs = {
  title: "List",
  summary:
    "Rows to go somewhere, do something or choose one, with an icon and a detail.",
  use: [
    "For the pages of a menu, at the side or on a screen of its own.",
    "For a few choices that need more than one word, or a detail.",
  ],
  avoid: [
    "For settings with a value. Use setting rows.",
    "For two or three views of the same thing. Use tabs.",
  ],
  examples: [
    {
      name: "default",
      title: "Links",
      note: "`render` makes a row a link. The row with `aria-current` is solid.",
    },
    {
      name: "actions",
      title: "Buttons",
      note: "Without `render` a row is a button.",
    },
    {
      name: "choose",
      title: "Choose one",
      note: "`ListRadioGroup` keeps one row chosen.",
    },
  ],
  keyboard: [
    { keys: ["Tab"], does: "Moves between links and buttons" },
    { keys: ["Enter"], does: "Follows the link or presses the button" },
    { keys: ["↑", "↓"], does: "Moves the choice in a `ListRadioGroup`" },
  ],
  attributes: [
    {
      on: "list-item",
      name: "aria-current",
      meaning: "Set it to `page` on the page you are on. The row turns solid",
    },
    {
      on: "list-radio-item",
      name: "data-checked",
      meaning: "Present on the chosen row",
    },
    {
      on: "list-radio-item",
      name: "data-disabled",
      meaning: "Present when disabled",
    },
  ],
  behaviours: [
    "Links of React Router and TanStack Router set `aria-current` by themselves.",
    "Give the list a name: an `aria-label`, or put links inside a `nav` that has one.",
    "It has the same line and solid row as the setting rows, from the theme styles `row-line` and `row-solid`.",
  ],
}
