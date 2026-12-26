import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

export default function ProgressLive() {
  const [found, setFound] = React.useState(3)

  return (
    <div className="grid w-full max-w-sm justify-items-start gap-5">
      <Progress
        tone="aqua"
        value={found}
        max={8}
        getAriaValueText={() => `${found} of 8`}
      >
        <ProgressLabel>Shells found</ProgressLabel>
        <ProgressValue>{() => `${found} / 8`}</ProgressValue>
      </Progress>
      <Button
        variant="secondary"
        onClick={() => setFound(found === 8 ? 0 : found + 1)}
      >
        {found === 8 ? "Start again" : "Find one"}
      </Button>
    </div>
  )
}
