import type { PartDocs } from "./types.ts"

export const field: PartDocs = {
  title: "Field",
  summary: "A control with its label, help and error, and groups of them.",
  use: [
    "For forms that are sent, with any control inside.",
    "For help or an error below an input.",
  ],
  avoid: ["For settings that change at once. Use setting rows."],
  examples: [
    { name: "default", title: "With help" },
    {
      name: "error",
      title: "With an error",
      note: "Say what is wrong and how to solve it. The example goes back to the field when it is still wrong.",
    },
    {
      name: "form",
      title: "A form",
      note: "`responsive` puts the label beside the input when there is room.",
    },
    { name: "disabled", title: "Disabled" },
  ],
  keyboard: [],
  attributes: [
    {
      on: "field",
      name: "data-invalid",
      meaning: "Set it yourself, for your own styles. The text stays readable",
    },
    {
      on: "field",
      name: "data-disabled",
      meaning:
        "Set it yourself to `true`. Fades the label. The help stays readable",
    },
    {
      on: "field",
      name: "data-orientation",
      meaning: "`vertical`, `horizontal` or `responsive`",
    },
  ],
  behaviours: [
    "The part names are the same as in shadcn.",
    "Connect the parts yourself: `htmlFor` for the label, and `aria-describedby` for the help and the error.",
    "Screen readers read a `FieldError` aloud when it appears.",
    "`errors` takes the list of a form library, and shows the same message once.",
  ],
}
