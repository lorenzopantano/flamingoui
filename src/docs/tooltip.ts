import type { PartDocs } from "./types.ts"

export const tooltip: PartDocs = {
  title: "Tooltip",
  summary: "A small strip with a few words about a control.",
  use: [
    "For the name of a button with only an icon.",
    "For a shortcut, or a few words people can do without.",
  ],
  avoid: [
    "For anything people need. Phones do not show it.",
    "For links or buttons. The tooltip closes before you reach them. Use a dialog.",
    "On a disabled button, which cannot get the focus. Write the reason beside it.",
  ],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "sides",
      title: "Sides",
      note: "It goes to the other side when there is no room. Inside a `TooltipProvider` it opens at once.",
    },
    {
      name: "shortcut",
      title: "With a shortcut",
      note: "A `kbd` inside looks like a key.",
    },
    {
      name: "sizes",
      title: "Sizes",
      note: "Small is the default. `lg` is for a screen seen from further away.",
    },
  ],
  keyboard: [
    { keys: ["Tab"], does: "Shows it when its control gets the focus" },
    { keys: ["Escape"], does: "Hides it" },
  ],
  attributes: [
    {
      on: "tooltip-content",
      name: "data-size",
      meaning: "`default` or `lg`",
    },
    { on: "tooltip-content", name: "data-open", meaning: "Present when open" },
    {
      on: "tooltip-content",
      name: "data-side",
      meaning: "Where it is: `top`, `right`, `bottom` or `left`",
    },
  ],
  behaviours: [
    "Screen readers do not read it. Give a button with only an icon an `aria-label` too.",
    "It waits a moment before it opens. Change that with `delay`.",
    "Part names are the same as in shadcn. There is no arrow.",
  ],
}
