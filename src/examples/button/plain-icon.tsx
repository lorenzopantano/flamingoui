import { ArrowRightIcon, MapPinIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonPlainIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button icon={<ArrowRightIcon />} fill="plain">
        Start route
      </Button>
      <Button variant="accent" icon={<MapPinIcon />} fill="plain">
        Add marker
      </Button>
      <Button variant="secondary" icon={<PlusIcon />} fill="plain">
        Add stop
      </Button>
      <Button variant="outline" icon={<PlusIcon />} fill="plain">
        Add stop
      </Button>
      <Button variant="destructive" icon={<Trash2Icon />} fill="plain">
        Delete
      </Button>
    </div>
  )
}
