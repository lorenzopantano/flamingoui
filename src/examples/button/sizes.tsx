import { MapPinIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="xs" icon={<MapPinIcon />}>
        Extra small
      </Button>
      <Button size="sm" icon={<MapPinIcon />}>
        Small
      </Button>
      <Button icon={<MapPinIcon />}>Default</Button>
      <Button size="lg" icon={<MapPinIcon />}>
        Large
      </Button>
    </div>
  )
}
