import type { PartDocs } from "./types.ts"

export const dot: PartDocs = {
  title: "Dot",
  summary: "A small round mark for something new, or a place on a map.",
  use: [
    "Next to a name, to say that something is new.",
    "On a map, for a place without its own icon.",
  ],
  avoid: [
    "For a number or a word. Use a badge.",
    "As the only sign that something is wrong.",
  ],
  examples: [
    { name: "default", title: "Default" },
    { name: "sizes", title: "Sizes" },
    { name: "variants", title: "Colours" },
    {
      name: "pulse",
      title: "Pulse",
      note: "Grows and shrinks slowly, and stands still for people who asked for less movement.",
    },
  ],
  keyboard: [],
  attributes: [{ on: "dot", name: "data-slot", meaning: "The dot" }],
  behaviours: [
    "Give it a `label` when it means something. Without one, screen readers skip it.",
  ],
}
