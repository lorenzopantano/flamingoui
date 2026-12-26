import type { PartDocs } from "./types.ts"

export const objective: PartDocs = {
  title: "Objective",
  summary: "One line that says what to do next, with the goal in colour.",
  use: [
    "Over a map, a picture or a video, for the next step.",
    "With one colour for each kind of task, the same as on its card.",
  ],
  avoid: [
    "For warnings and news. Use an alert.",
    "For more than one step at a time. Show the next one after this one.",
  ],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "kinds",
      title: "A colour for each kind",
      note: "Decide the colours in one place, and give the same ones to the card and the dialog. A new objective fades in with a glow.",
    },
    {
      name: "background",
      title: "With a background",
      note: "`background` puts a dark fade behind the text. Use it over a photo, a video, or a map that does not follow dark and light.",
    },
    {
      name: "two",
      title: "Two goals",
      note: "An `ObjectiveTarget` can have its own `tone`.",
    },
    {
      name: "text",
      title: "Translations",
      note: "With `text` the goal is between stars, so each language can put it where it belongs.",
    },
  ],
  keyboard: [],
  attributes: [
    { on: "objective", name: "data-tone", meaning: "The colour" },
    {
      on: "objective",
      name: "data-background",
      meaning: "Present with a background",
    },
    {
      on: "objective-target",
      name: "data-slot",
      meaning: "The words in colour",
    },
  ],
  behaviours: [
    "In light mode the text is dark and the colours are deeper, so both stay readable. A soft halo helps over a map.",
    "Keep one `Objective` on the page and change what is inside. Then screen readers read out the new one.",
    "The sentence has to be clear without the colour, for people who do not see it.",
    "Without motion, a new objective is just there.",
  ],
}
