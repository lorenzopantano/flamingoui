import { Button, type ButtonProps } from "@/components/ui/button"
import { example, playground } from "./story"

export default { title: "Button", parameters: { part: "button" } }

export const Default = example("button", "default")
export const Variants = example("button", "variants")
export const IconBlock = example("button", "icon-block")
export const PlainIcon = example("button", "plain-icon")
export const Sizes = example("button", "sizes")
export const InlineIcon = example("button", "inline-icon")
export const IconOnly = example("button", "icon-only")
export const Prompts = example("button", "prompts")
export const Disabled = example("button", "disabled")

export const Playground = playground(
  "button",
  ["Button"],
  {
    children: "Start route",
    variant: "default",
    size: "default",
    icon: "None",
    disabled: false,
  },
  (args) => <Button {...(args as ButtonProps)} />
)
