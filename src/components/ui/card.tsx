import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const line =
  "before:-mx-px before:-mt-px before:h-2 before:shrink-0 before:border-2 before:border-panel-line before:bg-(--card-color)"

const cardVariants = cva(
  "group/card flex flex-col border border-film bg-[linear-gradient(90deg,var(--panel)_5%,var(--panel-fade))] pb-4 text-foreground data-[size=sm]:pb-3",
  {
    variants: {
      variant: {
        default: "",
        pink: [line, "[--card-color:var(--pink)]"],
        violet: [line, "[--card-color:var(--violet)]"],
        yellow: [line, "[--card-color:var(--yellow)]"],
        green: [line, "[--card-color:var(--green)]"],
        blue: [line, "[--card-color:var(--blue)]"],
        aqua: [line, "[--card-color:var(--aqua)]"],
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** A dark panel that lets a little of the map or picture behind it through. */
function Card({
  className,
  variant,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  /** The colour of the line on top and of the icon: one for each kind of thing. */
  variant?: VariantProps<typeof cardVariants>["variant"]
  /** `sm` has less space inside. */
  size?: "default" | "sm"
}) {
  return (
    <div
      data-slot="card"
      data-variant={variant ?? "default"}
      data-size={size}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  )
}

/** A solid strip above the header, for who or where it comes from. */
function CardStrip({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-strip"
      className={cn(
        "border-b border-film bg-panel px-4 py-2 font-heading text-lg leading-tight font-medium tracking-[0.02em] text-title uppercase group-data-[size=sm]/card:px-3",
        className
      )}
      {...props}
    />
  )
}

/** Holds the icon, title, description and action. */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid items-center gap-x-3 px-4 pt-4 group-data-[size=sm]/card:px-3 group-data-[size=sm]/card:pt-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-icon]:grid-cols-[auto_1fr] has-data-[slot=card-icon]:has-data-[slot=card-action]:grid-cols-[auto_1fr_auto]",
        className
      )}
      {...props}
    />
  )
}

/** A square in the colour of the card, with an icon. */
function CardIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-icon"
      aria-hidden
      className={cn(
        "grid size-10.5 place-items-center bg-(--card-color,var(--film)) text-ink group-data-[size=sm]/card:size-8 group-data-[variant=default]/card:text-foreground [&>svg]:size-6.5 group-data-[size=sm]/card:[&>svg]:size-5",
        className
      )}
      {...props}
    />
  )
}

/** The title, in capitals. */
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "min-w-0 font-heading text-[26px] leading-none font-medium tracking-[0.02em] wrap-break-word text-title uppercase group-data-[size=sm]/card:text-[22px]",
        className
      )}
      {...props}
    />
  )
}

/** The text below the title. */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("col-span-full mt-2.5", className)}
      {...props}
    />
  )
}

/** A button at the end of the title. */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("-col-start-2 row-start-1", className)}
      {...props}
    />
  )
}

/** Anything else. */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-4 pt-3 group-data-[size=sm]/card:px-3", className)}
      {...props}
    />
  )
}

/** A list of facts, with thin lines in between. */
function CardStats({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="card-stats"
      className={cn(
        "mx-4 -mb-2 divide-y divide-film-edge pt-1.5 group-data-[size=sm]/card:mx-3",
        className
      )}
      {...props}
    />
  )
}

/** One fact: a label at the left, its value at the right. */
function CardStat({
  className,
  label,
  tone = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** What the value is about. */
  label: React.ReactNode
  /** `positive` is green, for a gain. `negative` is red, for a risk. */
  tone?: "default" | "positive" | "negative"
}) {
  return (
    <div
      data-slot="card-stat"
      data-tone={tone}
      className={cn(
        "flex justify-between gap-4 py-2 font-heading text-lg leading-tight font-medium tracking-[0.02em] uppercase",
        className
      )}
      {...props}
    >
      <dt>{label}</dt>
      <dd
        className={cn(
          "text-right",
          tone === "positive" && "text-positive",
          tone === "negative" && "text-negative"
        )}
      >
        {children}
      </dd>
    </div>
  )
}

/** Small capitals at the bottom, one at each side. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 pt-4 font-heading text-base leading-tight font-medium tracking-[0.02em] uppercase group-data-[size=sm]/card:px-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardStrip,
  CardHeader,
  CardIcon,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardStats,
  CardStat,
  CardFooter,
  cardVariants,
}
