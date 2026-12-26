import { CheckIcon, LockIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export default function BadgeIcon() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="green">
        <CheckIcon aria-hidden="true" />
        Done
      </Badge>
      <Badge variant="secondary">
        <LockIcon aria-hidden="true" />
        Level 12
      </Badge>
    </div>
  )
}
