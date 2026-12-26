import * as React from "react"

import { cn } from "@/lib/utils"

/** The name of a control. A press on it goes to the control. */
function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-3 text-base leading-snug select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-40 peer-disabled:pointer-events-none peer-disabled:opacity-40 has-disabled:pointer-events-none has-data-disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

export { Label }
