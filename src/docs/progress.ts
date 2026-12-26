import type { PartDocs } from "./types.ts"

export const progress: PartDocs = {
  title: "Progress bar",
  summary: "How far something is, or how much there is of it.",
  use: [
    "For something that takes a while, such as a download.",
    "For a part of a whole: a story, a collection, the speed of a car.",
  ],
  avoid: ["For a value that people can change. Use a slider."],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "unknown",
      title: "Unknown",
      note: "`value={null}` when you do not know how long it takes.",
    },
    {
      name: "stats",
      title: "Several values",
      note: "`max` sets the full length and `format` how the number is written. `mark` puts a line at a second point, for anything you like.",
    },
    {
      name: "tones",
      title: "Tones",
      note: "The same colours as the card. Without a visible label, set an `aria-label`.",
    },
    {
      name: "live",
      title: "A value that changes",
      note: "`ProgressValue` can write its own text. Set `getAriaValueText` too, so that screen readers say the same.",
    },
  ],
  keyboard: [],
  attributes: [
    { on: "progress", name: "data-tone", meaning: "The colour" },
    {
      on: "progress",
      name: "data-indeterminate",
      meaning: "Present when the value is unknown",
    },
    { on: "progress", name: "data-complete", meaning: "Present when full" },
  ],
  behaviours: [
    "Screen readers skip the mark. If people need it, say it in text too, for example with `getAriaValueText`.",
    "Give it a name: a `ProgressLabel` or an `aria-label`.",
    "For people who asked for less movement, the unknown bar shows slanted stripes that stand still.",
  ],
}
