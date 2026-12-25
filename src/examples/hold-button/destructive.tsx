import * as React from "react"
import { Trash2Icon } from "lucide-react"

import { HoldButton } from "@/components/ui/hold-button"

export default function HoldButtonDestructive() {
  const [status, setStatus] = React.useState("Nothing deleted yet")

  return (
    <div className="flex flex-col items-start gap-3">
      <HoldButton
        variant="destructive"
        icon={<Trash2Icon />}
        onConfirm={() => setStatus("Trip deleted")}
      >
        Hold to delete
      </HoldButton>
      <p role="status">{status}</p>
    </div>
  )
}
