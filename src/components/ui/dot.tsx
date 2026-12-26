import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const dotVariants = cva(
  "inline-block shrink-0 rounded-full border-[1.5px] border-switch-line",
  {
    variants: {
      variant: {
        default: "bg-pink",
        aqua: "bg-aqua",
        destructive: "bg-destructive",
      },
      size: { sm: "size-2.5", default: "size-3.5", lg: "size-4.5" },
      pulse: {
        true: "animate-[dot-pulse_1.4s_ease-in-out_infinite_alternate] motion-reduce:animate-none",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "default", pulse: false },
  }
)

/** A small mark for something new, or a place on a map. */
function Dot({
  className,
  variant,
  size,
  pulse,
  label,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** The colour. */
  variant?: VariantProps<typeof dotVariants>["variant"]
  /** The size. */
  size?: VariantProps<typeof dotVariants>["size"]
  /** Grows and shrinks slowly. Still for people who asked for less movement. */
  pulse?: boolean
  /** What it means, for screen readers. Without it, they skip the dot. */
  label?: string
}) {
  return (
    <span
      data-slot="dot"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(dotVariants({ variant, size, pulse }), className)}
      {...props}
    />
  )
}

export { Dot, dotVariants }
