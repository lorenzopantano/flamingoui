import type { PartDocs } from "./types.ts"

export const switchDocs: PartDocs = {
  title: "Switch",
  summary: "A round on and off switch.",
  use: ["For a setting that changes at once."],
  avoid: [
    "In a form that is sent later. Use a checkbox.",
    "In a list of settings. Use a setting row, which has a switch inside.",
  ],
  examples: [
    { name: "default", title: "Default" },
    { name: "sizes", title: "Sizes" },
    { name: "disabled", title: "Disabled" },
  ],
  keyboard: [
    { keys: ["Space"], does: "Turns it on or off" },
    { keys: ["Enter"], does: "Turns it on or off" },
  ],
  attributes: [
    { on: "switch", name: "data-checked", meaning: "Present when on" },
    { on: "switch", name: "data-unchecked", meaning: "Present when off" },
    { on: "switch", name: "data-disabled", meaning: "Present when disabled" },
    { on: "switch", name: "data-size", meaning: "`default` or `sm`" },
  ],
  behaviours: [
    "The knob is white with a dark outline, on and off, so it shows on any background.",
    "Put it inside a `label`, or give it an `aria-label`.",
  ],
}
