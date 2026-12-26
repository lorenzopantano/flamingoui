import { LandmarkIcon } from "lucide-react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardIcon,
  CardStat,
  CardStats,
  CardTitle,
} from "@/components/ui/card"

export default function CardDefault() {
  return (
    <Card variant="yellow" className="mx-auto max-w-sm">
      <CardHeader>
        <CardIcon>
          <LandmarkIcon />
        </CardIcon>
        <CardTitle>Old lighthouse</CardTitle>
        <CardDescription>
          All three viewpoints found. The stairs are open until{" "}
          <strong>sunset</strong>.
        </CardDescription>
      </CardHeader>
      <CardStats>
        <CardStat label="Difficulty" tone="negative">
          High
        </CardStat>
        <CardStat label="Reward" tone="positive">
          2,400 – 4,100
        </CardStat>
      </CardStats>
    </Card>
  )
}
