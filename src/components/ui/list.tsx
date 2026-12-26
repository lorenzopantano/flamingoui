"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

const rowClass =
  "row-line relative flex min-h-12 w-full cursor-pointer items-center gap-3 px-4 py-2 text-left text-base leading-snug select-none hover:bg-film focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40"

type RowProps = {
  /** Shown before the text. Screen readers skip it. */
  icon?: React.ReactNode
  /** Something short at the right, such as a number or a distance. */
  detail?: React.ReactNode
}

function RowContent({
  icon,
  detail,
  children,
}: React.PropsWithChildren<RowProps>) {
  return (
    <>
      {icon && (
        <span
          aria-hidden="true"
          data-slot="list-icon"
          className="grid shrink-0 place-items-center [&_svg:not([class*='size-'])]:size-5"
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 wrap-break-word">{children}</span>
      {detail && (
        <span data-slot="list-detail" className="shrink-0 tabular-nums">
          {detail}
        </span>
      )}
    </>
  )
}

/** Rows to choose from: pages to go to, or things to do. */
function List({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      // Safari forgets that it is a list when it has no bullets.
      role="list"
      data-slot="list"
      className={cn("flex flex-col", className)}
      {...props}
    />
  )
}

/**
 * One row. A button, or a link with `render`. The row with `aria-current` is
 * solid, which the links of most routers set by themselves.
 */
function ListItem({
  className,
  icon,
  detail,
  render,
  children,
  ...props
}: useRender.ComponentProps<"button"> & RowProps) {
  const row = useRender({
    defaultTagName: "button",
    render: render ?? <button type="button" />,
    props: {
      ...props,
      "data-slot": "list-item",
      className: cn(
        rowClass,
        "[&[aria-current]:not([aria-current=false])]:row-solid",
        className
      ),
      children: (
        <RowContent icon={icon} detail={detail}>
          {children}
        </RowContent>
      ),
    } as Record<string, unknown>,
  })
  return <li className="flex">{row}</li>
}

/** Rows of which one is chosen. The arrow keys move the choice. */
function ListRadioGroup({ className, ...props }: RadioGroup.Props) {
  return (
    <RadioGroup
      data-slot="list-radio-group"
      className={cn("flex flex-col", className as string)}
      {...props}
    />
  )
}

/** One of the choices. The chosen one is solid. */
function ListRadioItem({
  className,
  icon,
  detail,
  children,
  ...props
}: Radio.Root.Props & RowProps) {
  return (
    <Radio.Root
      data-slot="list-radio-item"
      className={cn(rowClass, "data-checked:row-solid", className as string)}
      {...props}
    >
      <RowContent icon={icon} detail={detail}>
        {children}
      </RowContent>
    </Radio.Root>
  )
}

export { List, ListItem, ListRadioGroup, ListRadioItem }
