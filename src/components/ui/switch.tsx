"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  /** `sm` is for tight places. */
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        // Off is hollow and follows the text colour, so it shows on any row.
        "group/switch relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border-[1.5px] border-current bg-film transition-colors duration-150 after:absolute after:-inset-2 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-foreground aria-invalid:outline-3 aria-invalid:outline-offset-3 aria-invalid:outline-destructive data-[size=sm]:h-5.5 data-[size=sm]:w-10 motion-reduce:transition-none data-checked:border-switch-line data-checked:bg-switch-on data-disabled:cursor-default data-disabled:opacity-40",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="block aspect-square h-full scale-80 rounded-full bg-current transition-[translate,scale,background-color] duration-150 motion-reduce:transition-none data-checked:translate-x-6 data-checked:scale-100 data-checked:bg-white data-checked:ring-[1.5px] data-checked:ring-switch-line group-data-[size=sm]/switch:data-checked:translate-x-4.5"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
