import { CheckIcon, LocateFixedIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonPrompts() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="accent" fill="disc" icon={<LocateFixedIcon />}>
        Find me
      </Button>
      <Button variant="accent" fill="disc" icon="B">
        Exit
      </Button>
      <Button variant="accent" fill="disc" size="sm" icon={<XIcon />}>
        Small
      </Button>
      <Button fill="disc" icon={<CheckIcon />}>
        In pink
      </Button>
    </div>
  )
}
