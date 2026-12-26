import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { example, playground } from "./story"

export default { title: "Badge", parameters: { part: "badge" } }

export const Default = example("badge", "default")
export const Variants = example("badge", "variants")
export const Tones = example("badge", "tones")
export const Icon = example("badge", "icon")

type BadgeProps = React.ComponentProps<typeof Badge>

export const Playground = playground(
  "badge",
  ["Badge"],
  {
    variant: "default" as BadgeProps["variant"],
    tone: "pink" as BadgeProps["tone"],
    children: "New",
  },
  (args) => <Badge {...args} />
)
