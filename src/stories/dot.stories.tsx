import * as React from "react"

import { Dot } from "@/components/ui/dot"
import { example, playground } from "./story"

export default { title: "Dot", parameters: { part: "dot" } }

export const Default = example("dot", "default")
export const Sizes = example("dot", "sizes")
export const Variants = example("dot", "variants")
export const Pulse = example("dot", "pulse")

export const Playground = playground(
  "dot",
  ["Dot"],
  {
    variant: "default",
    size: "default",
    pulse: false,
    label: "New",
  } as React.ComponentProps<typeof Dot>,
  (args) => <Dot {...args} />
)
