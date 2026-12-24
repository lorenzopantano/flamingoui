import type { PartDocs } from "./types.ts"

export const holdButton: PartDocs = {
  title: "Hold Button",
  summary:
    "Hold to confirm, or press twice. For actions that cannot be undone.",
  use: [
    "Before something that cannot be undone, in place of a question in a dialog.",
  ],
  avoid: [
    "For everyday actions. Waiting gets annoying quickly.",
    "When people need to read about the consequences first. Use a dialog.",
  ],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "destructive",
      title: "Destructive",
      note: "Red, with an icon of your own.",
    },
    { name: "disabled", title: "Disabled" },
  ],
  keyboard: [
    { keys: ["Enter"], does: "Hold to confirm, or press twice" },
    { keys: ["Space"], does: "Hold to confirm, or press twice" },
    { keys: ["Escape"], does: "Cancels" },
  ],
  attributes: [
    {
      on: "hold-button",
      name: "data-holding",
      meaning: "Present while it is held",
    },
    {
      on: "hold-button",
      name: "data-armed",
      meaning: "Present after a short press, while it waits for the second one",
    },
    {
      on: "hold-button",
      name: "data-disabled",
      meaning: "Present when disabled",
    },
  ],
  behaviours: [
    "A double click does not confirm: the second press only counts after half a second.",
    "Sliding off the button cancels the hold.",
    "Leaving the button with the keyboard cancels too.",
    "The second press is announced to screen readers, which cannot hold a button.",
  ],
}
