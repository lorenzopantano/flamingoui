"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-5", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  // The padding keeps the focus outline inside the scroll area.
  "group/tabs-list -m-1.5 flex [scrollbar-width:none] overflow-x-auto p-1.5",
  {
    variants: {
      variant: {
        default: "gap-1.5",
        line: "gap-6",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** `default` is slanted. `line` is for screens with a map. */
function TabsList({
  className,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & {
  /** `default` is slanted. `line` is for screens with a map. */
  variant?: VariantProps<typeof tabsListVariants>["variant"]
}) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative isolate inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 font-heading text-[21px] leading-none font-medium tracking-[0.02em] whitespace-nowrap uppercase select-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        // Only the shape is slanted, so the letters stay upright.
        "group-data-[variant=default]/tabs-list:flex-1 group-data-[variant=default]/tabs-list:px-4 group-data-[variant=default]/tabs-list:before:absolute group-data-[variant=default]/tabs-list:before:inset-0 group-data-[variant=default]/tabs-list:before:-z-10 group-data-[variant=default]/tabs-list:before:-skew-x-6 group-data-[variant=default]/tabs-list:before:border group-data-[variant=default]/tabs-list:before:border-film-edge group-data-[variant=default]/tabs-list:before:bg-film group-data-[variant=default]/tabs-list:not-data-active:hover:text-title group-data-[variant=default]/tabs-list:not-data-active:hover:before:bg-film-hover",
        // The outer ends of the row are straight. The shape is made longer, and
        // cut along a line that is upright once the shape is slanted.
        "group-data-[variant=default]/tabs-list:first:before:-left-2.5 group-data-[variant=default]/tabs-list:first:before:[clip-path:polygon(7.7px_0,100%_0,100%_100%,12.3px_100%)] group-data-[variant=default]/tabs-list:last:before:-right-2.5 group-data-[variant=default]/tabs-list:last:before:[clip-path:polygon(0_0,calc(100%-12.3px)_0,calc(100%-7.7px)_100%,0_100%)]",
        "group-data-[variant=default]/tabs-list:first:after:absolute group-data-[variant=default]/tabs-list:first:after:inset-y-0 group-data-[variant=default]/tabs-list:first:after:left-0 group-data-[variant=default]/tabs-list:first:after:w-px group-data-[variant=default]/tabs-list:first:after:bg-film-edge group-data-[variant=default]/tabs-list:last:after:absolute group-data-[variant=default]/tabs-list:last:after:inset-y-0 group-data-[variant=default]/tabs-list:last:after:right-0 group-data-[variant=default]/tabs-list:last:after:w-px group-data-[variant=default]/tabs-list:last:after:bg-film-edge group-data-[variant=default]/tabs-list:data-active:after:bg-selected",
        "group-data-[variant=default]/tabs-list:data-active:text-selected-foreground group-data-[variant=default]/tabs-list:data-active:before:border-selected group-data-[variant=default]/tabs-list:data-active:before:bg-selected",
        "group-data-[variant=line]/tabs-list:border-b-3 group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:not-data-active:hover:border-film-edge group-data-[variant=line]/tabs-list:data-active:border-primary group-data-[variant=line]/tabs-list:data-active:text-primary",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
