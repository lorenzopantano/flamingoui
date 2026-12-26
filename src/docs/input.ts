import type { PartDocs } from "./types.ts"

export const input: PartDocs = {
  title: "Input",
  summary: "A field for a line of text, a number, a date or a file.",
  use: [
    "For something people type themselves.",
    "With a visible label. Use a field to add help or an error.",
  ],
  avoid: [
    "For a few fixed values. Use a setting row.",
    "A placeholder in place of a label. It is gone as soon as you type.",
  ],
  examples: [
    {
      name: "default",
      title: "Default",
      note: "The field turns solid while you are in it.",
    },
    { name: "states", title: "States" },
    {
      name: "types",
      title: "Types",
      note: "The browser draws the calendar, the arrows and the file button.",
    },
  ],
  keyboard: [],
  attributes: [
    {
      on: "input",
      name: "aria-invalid",
      meaning:
        "Set it yourself when the value is wrong. It gets a red line all around",
    },
    { on: "input", name: "data-disabled", meaning: "Present when disabled" },
  ],
  behaviours: [
    "The text is 16 px, so phones do not zoom in.",
    "Takes everything an HTML `input` takes, such as `type`, `autoComplete` and `inputMode`.",
    "The red line is not enough on its own. Say in words what is wrong, with a `FieldError`.",
  ],
}
