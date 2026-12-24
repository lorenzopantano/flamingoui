import type { PartDocs } from "./types.ts"

export const button: PartDocs = {
  title: "Button",
  summary: "Straight, flat buttons, with an optional icon block.",
  use: [
    "To do something: start, save, delete, close.",
    "`primary` once per screen, for the main action.",
  ],
  avoid: [
    "For choosing between views. Use tabs, which are slanted.",
    "An `accent` button right next to an active tab. Both are white, and only the slant tells them apart.",
    "For deleting something for good. Use a hold button.",
  ],
  examples: [
    { name: "default", title: "Default" },
    {
      name: "variants",
      title: "Variants",
      note: "`primary` is the main action, `accent` stands out without pink, `secondary` is for everything else and `destructive` is for deleting. `outline`, `ghost` and `link` are as in shadcn.",
    },
    {
      name: "icon-block",
      title: "Icon block",
      note: "Any button can carry an icon. `fill` decides how much of the button is coloured.",
    },
    {
      name: "plain-icon",
      title: "Plain icon",
      note: '`fill="plain"` keeps the button in one flat colour, with the icon at the end. It works with every variant.',
    },
    { name: "sizes", title: "Sizes", note: "Same size names as shadcn." },
    {
      name: "inline-icon",
      title: "Icon beside the label",
      note: "Put the icon inside the button, as in shadcn.",
    },
    {
      name: "icon-only",
      title: "Icon only",
      note: "Round and white, like the prompts of a controller. Always give an `aria-label`.",
    },
    {
      name: "prompts",
      title: "Controller prompts",
      note: '`fill="disc"` drops the box. The icon can also be a letter.',
    },
    { name: "disabled", title: "Disabled" },
  ],
  keyboard: [
    { keys: ["Enter"], does: "Presses the button" },
    { keys: ["Space"], does: "Presses the button" },
  ],
  attributes: [
    { on: "button", name: "data-variant", meaning: "The variant" },
    {
      on: "button",
      name: "data-fill",
      meaning: "The fill in use. Only with an icon block",
    },
    { on: "button", name: "data-disabled", meaning: "Present when disabled" },
    { on: "button-icon", name: "data-slot", meaning: "The icon block" },
  ],
  behaviours: [
    "Variant and size names are the same as in shadcn, so existing code keeps working.",
    "Without `fill`, an icon block is coloured on the strong variants and quiet on `secondary`, `outline`, `ghost` and `link`.",
    "The icon in `icon` is hidden from screen readers. The label has to say it all.",
  ],
}
