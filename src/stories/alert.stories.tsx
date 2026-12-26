import * as React from "react"
import { NavigationIcon } from "lucide-react"
import { expect } from "storybook/test"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { example, playground } from "./story"

export default { title: "Alert", parameters: { part: "alert" } }

export const Default = example("alert", "default")
export const Variants = example("alert", "variants")
export const Border = example("alert", "border", async ({ canvas }) => {
  const line = (text: string) =>
    getComputedStyle(canvas.getByText(text).closest("[data-slot=alert]")!)
      .borderTopColor
  await expect(line("Without")).toBe("rgba(0, 0, 0, 0)")
  await expect(line("With a border")).not.toBe("rgba(0, 0, 0, 0)")
})
export const Action = example("alert", "action")

export const Playground = playground(
  "alert",
  ["Alert"],
  {
    variant: "notice" as React.ComponentProps<typeof Alert>["variant"],
    border: true,
  },
  (args) => (
    <Alert {...args}>
      <NavigationIcon />
      <AlertTitle>New route</AlertTitle>
      <AlertDescription>The coast road is open again.</AlertDescription>
    </Alert>
  )
)
