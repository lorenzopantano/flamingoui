import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/** A line of text. It turns solid while you are in it, like a setting row. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        // Smaller text than 16 px makes a phone zoom in.
        "h-12 w-full min-w-0 rounded-none border-0 border-b-2 border-foreground/60 bg-film px-4 text-base text-foreground selection:bg-primary selection:text-primary-foreground placeholder:text-foreground/75 not-focus:hover:border-foreground",
        "focus:border-transparent focus:bg-[linear-gradient(100deg,var(--selected)_45%,var(--selected-fade))] focus:bg-origin-border focus:text-selected-foreground focus:placeholder:text-selected-foreground/75 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        // The icons of the browser, such as the calendar, follow the fill.
        "scheme-light focus:scheme-dark dark:scheme-dark dark:focus:scheme-light",
        // A line all around, so that it does not depend on the colour alone.
        "aria-invalid:border-2 aria-invalid:border-negative aria-invalid:px-3.5 aria-invalid:not-focus:hover:border-negative",
        "disabled:pointer-events-none disabled:opacity-40",
        "file:mr-4 file:h-full file:cursor-pointer file:border-0 file:bg-transparent file:font-heading file:text-lg file:font-medium file:text-current file:uppercase",
        className
      )}
      {...props}
    />
  )
}

export { Input }
