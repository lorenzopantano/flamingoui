import { ArrowRightIcon, MapPinIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button disabled>Start route</Button>
      <Button icon={<ArrowRightIcon />} disabled>
        Start route
      </Button>
      <Button variant="accent" fill="disc" icon={<MapPinIcon />} disabled>
        Add marker
      </Button>
      <Button
        variant="accent"
        size="icon"
        shape="round"
        aria-label="Add"
        disabled
      >
        <PlusIcon />
      </Button>
    </div>
  )
}
