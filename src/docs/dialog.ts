import type { PartDocs } from "./types.ts"

export const dialog: PartDocs = {
  title: "Dialog",
  summary: "A window over the page, for one short task or some extra detail.",
  use: [
    "For a short task that does not need its own page, such as a new name.",
    "For detail people ask for, such as rules.",
  ],
  avoid: [
    "To ask if someone is sure. Use an alert dialog, which does not close by accident.",
    "For long forms, or something people want to keep open. Use a page.",
  ],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "card",
      title: "Like a card",
      note: '`variant="card"` has the panel of a card. `tone` is the colour of the line and of the icon.',
    },
    {
      name: "tones",
      title: "Tones",
      note: "The same colours as the card. Use one for each kind of thing, and say in words what it is.",
    },
    {
      name: "form",
      title: "With a form",
      note: "Keep `open` yourself, and close it once the form is saved.",
    },
    {
      name: "long",
      title: "Long text",
      note: "A `DialogBody` scrolls, so the title and the actions stay in view.",
    },
  ],
  keyboard: [
    { keys: ["Escape"], does: "Closes the dialog" },
    { keys: ["Tab"], does: "Moves through the dialog, and stays inside" },
  ],
  attributes: [
    {
      on: "dialog-content",
      name: "data-variant",
      meaning: "`default` or `card`",
    },
    { on: "dialog-content", name: "data-tone", meaning: "The colour" },
    { on: "dialog-content", name: "data-open", meaning: "Present when open" },
    {
      on: "dialog-content",
      name: "data-closed",
      meaning: "Present while it closes",
    },
    {
      on: "dialog-content",
      name: "data-close-button",
      meaning: "Present when it has a cross",
    },
  ],
  behaviours: [
    "Focus goes to the first control inside, and back to where it was after closing.",
    "A press outside closes it. The page behind does not scroll.",
    "Part names are the same as in shadcn. `DialogBody` and `DialogMedia` are added.",
    "`closeLabel` is the name of the cross and the text of the close button, for translation.",
    'Without `variant="card"`, a `tone` colours the line below the title.',
    "It always needs a `DialogTitle`. Screen readers read it first.",
  ],
}
