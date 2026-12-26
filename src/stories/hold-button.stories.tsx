import { fn } from "storybook/test"

import { HoldButton, type HoldButtonProps } from "@/components/ui/hold-button"
import { example, playground } from "./story"

export default { title: "Hold Button", parameters: { part: "hold-button" } }

export const Default = example("hold-button", "default")
export const Destructive = example("hold-button", "destructive")
export const Disabled = example("hold-button", "disabled")

export const Playground = playground(
  "hold-button",
  ["HoldButton"],
  {
    children: "Hold to save",
    onConfirm: fn(),
    variant: "default",
    holdMs: 750,
    confirmMs: 5000,
    confirmLabel: "Press again to confirm",
    hint: "Hold, or press twice",
    disabled: false,
  } as HoldButtonProps,
  (args) => <HoldButton {...args} />
)
