import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

/** Copies `text`, and says so. Without a label it is only an icon. */
export function CopyButton({
  text,
  children,
}: {
  text: string | (() => string)
  children?: string
}) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        typeof text === "string" ? text : text()
      )
      setState("copied")
    } catch {
      setState("failed")
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState("idle"), 2000)
  }

  const message = { idle: "", copied: "Copied", failed: "Could not copy" }[
    state
  ]
  return (
    <>
      <Button
        variant={children ? "outline" : "ghost"}
        size={children ? "sm" : "icon-sm"}
        aria-label={children ?? "Copy"}
        onClick={copy}
      >
        {state === "copied" ? <CheckIcon /> : <CopyIcon />}
        {children && (message || children)}
      </Button>
      <span role="status" className="sr-only">
        {message}
      </span>
    </>
  )
}
