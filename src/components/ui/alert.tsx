import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "grid w-full items-center gap-x-3 border px-4 py-2.5 has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto] [&>svg]:size-5.5 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-film-edge bg-card text-card-foreground",
        destructive: "border-alarm-line bg-alarm text-alarm-foreground",
        notice: "border-transparent bg-aqua text-aqua-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** A message in the page. Screen readers read it out when it appears. */
function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & {
  /** `destructive` is red, for warnings. `notice` is light blue, for calm news. */
  variant?: VariantProps<typeof alertVariants>["variant"]
}) {
  return (
    <div
      role="alert"
      data-slot="alert"
      data-variant={variant ?? "default"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

/** The message, in capitals. */
function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-heading text-[22px] leading-none font-medium tracking-[0.03em] uppercase",
        className
      )}
      {...props}
    />
  )
}

/** More about it, below the title. */
function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-1 mt-1.5 [[data-slot=alert]:has(>svg)>&]:col-start-2",
        className
      )}
      {...props}
    />
  )
}

/** A button at the end. */
function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("-col-start-2 row-span-2 row-start-1", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
