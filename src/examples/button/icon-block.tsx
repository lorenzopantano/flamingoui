import { ArrowRightIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonIconBlock() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button icon={<ArrowRightIcon />} fill="icon">
        Start route
      </Button>
      <Button icon={<ArrowRightIcon />} fill="full">
        Start route
      </Button>
      <Button icon={<ArrowRightIcon />} fill="none">
        Start route
      </Button>
      <Button variant="destructive" icon={<Trash2Icon />}>
        Delete
      </Button>
    </div>
  )
}
