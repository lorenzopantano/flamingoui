import { MusicIcon } from "lucide-react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardIcon,
  CardStrip,
  CardTitle,
} from "@/components/ui/card"

export default function CardWithStrip() {
  return (
    <Card variant="violet" className="mx-auto max-w-sm">
      <CardStrip>Tips from Nico</CardStrip>
      <CardHeader>
        <CardIcon>
          <MusicIcon />
        </CardIcon>
        <CardTitle>Night market</CardTitle>
        <CardDescription>
          Lanterns, records and noodles. Only on Fridays.
        </CardDescription>
      </CardHeader>
    </Card>
  )
}
