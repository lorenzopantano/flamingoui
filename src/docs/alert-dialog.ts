import type { PartDocs } from "./types.ts"

export const alertDialog: PartDocs = {
  title: "Alert Dialog",
  summary: "A question that needs an answer before going on.",
  use: [
    "Before something that loses work or cannot be undone.",
    "With a hold button for the worst cases, such as deleting everything.",
  ],
  avoid: [
    "For news. Use an alert, which does not stop people.",
    "When undoing is possible. Do it, and offer to undo.",
  ],
  examples: [
    {
      name: "default",
      title: "Default",
      note: "Name the action on the button, not “OK” or “Yes”.",
    },
    {
      name: "card",
      title: "Like a card",
      note: "`variant` and `tone` are the same as those of the dialog.",
    },
    {
      name: "hold",
      title: "Cannot be undone",
      note: "A `HoldButton` as the action, so that a quick press does nothing.",
    },
    { name: "small", title: "Small" },
  ],
  keyboard: [
    { keys: ["Escape"], does: "Closes the dialog and changes nothing" },
    { keys: ["Tab"], does: "Moves through the dialog, and stays inside" },
  ],
  attributes: [
    {
      on: "alert-dialog-content",
      name: "data-variant",
      meaning: "`default` or `card`",
    },
    { on: "alert-dialog-content", name: "data-tone", meaning: "The colour" },
    {
      on: "alert-dialog-content",
      name: "data-open",
      meaning: "Present when open",
    },
    {
      on: "alert-dialog-content",
      name: "data-size",
      meaning: "`default` or `sm`",
    },
  ],
  behaviours: [
    "A press outside does not close it.",
    "Put the safe choice first: it gets the focus. After closing, focus goes back to where it was.",
    "`AlertDialogAction` does not close the dialog, as in shadcn. Keep `open` yourself, so it can stay open while you save.",
    "Part names are the same as in shadcn.",
  ],
}
