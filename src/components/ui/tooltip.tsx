"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/** Shares the waiting time between tooltips that are close together. */
function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

/** Keeps the parts together, and whether the tooltip is open. */
function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

/** What the tooltip is about. Use `render` to make it one of our buttons. */
function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

/** The strip with the text. A `kbd` inside looks like a key. */
function TooltipContent({
  className,
  side = "top",
  sideOffset = 6,
  align = "center",
  alignOffset = 0,
  size = "default",
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    /** The default is small. `lg` has the size of normal text. */
    size?: "default" | "lg"
  }) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          data-size={size}
          className={cn(
            "flex w-fit max-w-[min(20rem,calc(100vw-1rem))] items-center gap-2 border border-film-edge bg-[linear-gradient(90deg,var(--panel)_5%,var(--panel-fade))] px-2 py-1 text-[13px] leading-snug text-foreground backdrop-blur-md duration-100 data-instant:animate-none! data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 data-[size=lg]:gap-2.5 data-[size=lg]:px-3 data-[size=lg]:py-1.5 data-[size=lg]:text-base motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 [&_kbd]:shrink-0 [&_kbd]:bg-film-hover [&_kbd]:px-1.5 [&_kbd]:font-heading [&_kbd]:font-medium [&_kbd]:uppercase",
            className
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
