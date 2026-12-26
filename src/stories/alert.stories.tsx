import * as React from "react"
import { NavigationIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { example, playground } from "./story"

export default { title: "Alert", parameters: { part: "alert" } }

export const Default = example("alert", "default")
export const Variants = example("alert", "variants")
export const Action = example("alert", "action")

export const Playground = playground(
  "alert",
  ["Alert"],
  { variant: "notice" as React.ComponentProps<typeof Alert>["variant"] },
  ({ variant }) => (
    <Alert variant={variant}>
      <NavigationIcon />
      <AlertTitle>New route</AlertTitle>
      <AlertDescription>The coast road is open again.</AlertDescription>
    </Alert>
  )
)
