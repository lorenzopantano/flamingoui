import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardPlain() {
  return (
    <Card size="sm" className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle>Ferry times</CardTitle>
        <CardAction>
          <Button size="sm">Book</Button>
        </CardAction>
      </CardHeader>
      <CardContent>Every hour from 7:00 to 21:00.</CardContent>
    </Card>
  )
}
