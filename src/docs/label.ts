import type { PartDocs } from "./types.ts"

export const label: PartDocs = {
  title: "Label",
  summary: "The name of a control. A press on it goes to the control.",
  use: ["For every input and switch on its own."],
  avoid: [
    "In a field. Use `FieldLabel`, which fades with the field.",
    "As a title above several controls. Use a `FieldLegend`.",
  ],
  examples: [
    {
      name: "default",
      title: "Above an input",
      note: "`htmlFor` is the `id` of the input.",
    },
    {
      name: "around",
      title: "Around a switch",
      note: "Around the control it needs no `htmlFor`.",
    },
  ],
  keyboard: [],
  attributes: [],
  behaviours: ["The part names are the same as in shadcn."],
}
