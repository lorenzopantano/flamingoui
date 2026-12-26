import * as React from "react"

import { CopyButton } from "@/site/copy-button"

/** Code that was coloured while building, with a copy button. */
export function Code({ html, label }: { html: string; label: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  return (
    <div className="relative border bg-card">
      <div
        ref={box}
        role="group"
        aria-label={label}
        className="code max-h-96 overflow-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className="absolute top-0 right-0 bg-card p-1.5">
        <CopyButton text={() => box.current?.textContent ?? ""} />
      </div>
    </div>
  )
}
