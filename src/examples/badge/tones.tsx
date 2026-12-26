import { Badge } from "@/components/ui/badge"

export default function BadgeTones() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="pink">Main</Badge>
      <Badge tone="violet">Side</Badge>
      <Badge tone="yellow">Heist</Badge>
      <Badge tone="green">Nature</Badge>
      <Badge tone="blue">Race</Badge>
      <Badge tone="aqua">Friend</Badge>
      <Badge tone="yellow" variant="outline">
        Outline
      </Badge>
    </div>
  )
}
