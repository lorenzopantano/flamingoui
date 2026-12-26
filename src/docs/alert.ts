import type { PartDocs } from "./types.ts"

export const alert: PartDocs = {
  title: "Alert",
  summary: "A flat banner for warnings and news, in capitals.",
  use: [
    "For something people need to know now: a warning, a lost connection, a change.",
    "With only a title, as a short banner.",
  ],
  avoid: [
    "For a question that needs an answer first. Use a dialog.",
    "For several messages at once. They stop being noticed.",
  ],
  examples: [
    { name: "default", title: "Banner" },
    {
      name: "variants",
      title: "Variants",
      note: "`destructive` is for warnings, `notice` for calm news. Say in words what it is about: colour alone is not enough.",
    },
    {
      name: "border",
      title: "Border",
      note: "Black or white, whichever suits the variant, and a little see-through. `border={false}` takes it away.",
    },
    { name: "action", title: "With a button" },
  ],
  keyboard: [],
  attributes: [
    { on: "alert", name: "data-variant", meaning: "The variant" },
    { on: "alert-title", name: "data-slot", meaning: "The message" },
    {
      on: "alert-description",
      name: "data-slot",
      meaning: "The text below it",
    },
    {
      on: "alert-action",
      name: "data-slot",
      meaning: "The place for a button",
    },
  ],
  behaviours: [
    "Screen readers read it out when it appears. If it is always on the page, set `role` to `note`.",
    "Part names are the same as in shadcn.",
  ],
}
