import * as React from "react"

import { HoldButton } from "@/components/ui/hold-button"

export default function HoldButtonDefault() {
  const [status, setStatus] = React.useState("Not saved yet")

  return (
    <div className="flex flex-col items-start gap-3">
      <HoldButton onConfirm={() => setStatus("Trip saved")}>
        Hold to save
      </HoldButton>
      <p role="status">{status}</p>
    </div>
  )
}
