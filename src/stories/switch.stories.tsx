import { Switch } from "@/components/ui/switch"
import { example, playground } from "./story"

export default { title: "Switch", parameters: { part: "switch" } }

export const Default = example("switch", "default")
export const Sizes = example("switch", "sizes")
export const Disabled = example("switch", "disabled")

export const Playground = playground(
  "switch",
  ["Switch"],
  { size: "default" as "default" | "sm", disabled: false },
  (args) => <Switch aria-label="Traffic" {...args} />
)
