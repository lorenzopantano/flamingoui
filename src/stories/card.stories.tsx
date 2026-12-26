import * as React from "react"
import { TrophyIcon } from "lucide-react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardIcon,
  CardStat,
  CardStats,
  CardTitle,
} from "@/components/ui/card"
import { example, playground } from "./story"

export default { title: "Card", parameters: { part: "card" } }

export const Default = example("card", "default")
export const Colours = example("card", "colours")
export const OverMap = example("card", "over-map")
export const Strip = example("card", "strip")
export const Plain = example("card", "plain")

export const Playground = playground(
  "card",
  ["Card", "CardStat"],
  {
    variant: "pink" as React.ComponentProps<typeof Card>["variant"],
    size: "default" as "default" | "sm",
    label: "Difficulty",
    tone: "negative" as React.ComponentProps<typeof CardStat>["tone"],
  },
  ({ variant, size, label, tone }) => (
    <Card variant={variant} size={size} className="max-w-sm">
      <CardHeader>
        <CardIcon>
          <TrophyIcon />
        </CardIcon>
        <CardTitle>Coast rally</CardTitle>
        <CardDescription>Two laps along the beach road.</CardDescription>
      </CardHeader>
      <CardStats>
        <CardStat label={label} tone={tone}>
          High
        </CardStat>
      </CardStats>
    </Card>
  )
)
