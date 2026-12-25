import type { PartDocs } from "./types.ts"

export const tabs: PartDocs = {
  title: "Tabs",
  summary: "Slanted tabs, or a pink line for screens with a map.",
  use: [
    "To switch between views of the same screen.",
    "`line` on screens with a map or a busy background.",
  ],
  avoid: [
    "For going to another page. Use links.",
    "For steps that have to be done in order.",
  ],
  examples: [
    { name: "default", title: "Slanted" },
    { name: "line", title: "Line" },
    { name: "disabled", title: "Disabled tab" },
  ],
  keyboard: [
    {
      keys: ["←", "→"],
      does: "Moves between tabs, and starts again at the end",
    },
    { keys: ["Home"], does: "Goes to the first tab" },
    { keys: ["End"], does: "Goes to the last tab" },
    { keys: ["Enter"], does: "Opens the tab" },
    { keys: ["Space"], does: "Opens the tab" },
  ],
  attributes: [
    { on: "tabs-list", name: "data-variant", meaning: "`default` or `line`" },
    {
      on: "tabs-trigger",
      name: "data-active",
      meaning: "Present on the open tab",
    },
    {
      on: "tabs-trigger",
      name: "data-disabled",
      meaning: "Present when disabled",
    },
    {
      on: "tabs-content",
      name: "data-hidden",
      meaning: "Present while hidden, with `keepMounted`",
    },
  ],
  behaviours: [
    "The arrow keys only move. To open a tab at once, set `activateOnFocus` on `TabsList`.",
    "Tabs that do not fit scroll sideways.",
    "Give `TabsList` an `aria-label`.",
  ],
}
