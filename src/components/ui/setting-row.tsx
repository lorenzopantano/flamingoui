"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Switch } from "@/components/ui/switch"

const CONTROL = "[data-setting-control]:not([data-disabled])"

/** The row used last, for lists that always show a selected row. */
const SelectionContext = React.createContext<{
  selected: string | null
  select: (id: string) => void
} | null>(null)

/**
 * Up and Down move between the rows inside. Tab still works too.
 * With `keepSelected` one row always looks selected, as in a game menu.
 */
function SettingList({
  className,
  onKeyDown,
  keepSelected = false,
  ...props
}: React.ComponentProps<"div"> & { keepSelected?: boolean }) {
  const [selected, select] = React.useState<string | null>(null)
  const selection = React.useMemo(() => ({ selected, select }), [selected])

  return (
    <SelectionContext.Provider value={keepSelected ? selection : null}>
      <div
        data-slot="setting-list"
        data-untouched={keepSelected && selected === null ? "" : undefined}
        className={cn("group/setting-list flex flex-col", className)}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.defaultPrevented) return
          const step = { ArrowUp: -1, ArrowDown: 1 }[event.key]
          const current = (event.target as Element).closest(CONTROL)
          if (!step || !current) return
          const controls = [
            ...event.currentTarget.querySelectorAll<HTMLElement>(CONTROL),
          ]
          event.preventDefault()
          controls[
            (controls.indexOf(current as HTMLElement) +
              step +
              controls.length) %
              controls.length
          ]?.focus()
        }}
        {...props}
      />
    </SelectionContext.Provider>
  )
}

/** Marks a row as the selected one while, and after, it has focus. */
function useRowSelection(id: string) {
  const list = React.useContext(SelectionContext)
  return {
    "data-current": list?.selected === id ? "" : undefined,
    onFocus: () => list?.select(id),
  }
}

const line =
  "bg-[linear-gradient(90deg,var(--film-edge),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat not-focus-within:not-data-current:hover:bg-film"
const solid = [
  "focus-within:bg-[linear-gradient(100deg,var(--selected)_45%,var(--selected-fade))] focus-within:bg-size-[100%_100%] focus-within:text-selected-foreground",
  "data-current:bg-[linear-gradient(100deg,var(--selected)_45%,var(--selected-fade))] data-current:bg-size-[100%_100%] data-current:text-selected-foreground",
  "group-data-untouched/setting-list:first:bg-[linear-gradient(100deg,var(--selected)_45%,var(--selected-fade))] group-data-untouched/setting-list:first:bg-size-[100%_100%] group-data-untouched/setting-list:first:text-selected-foreground",
]
const rowClass = cn(
  "relative flex min-h-14 items-center gap-3 pr-1 pl-4 has-focus-visible:z-10 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground has-data-disabled:opacity-40",
  line,
  solid
)

type SettingSwitchProps = Omit<
  React.ComponentProps<typeof Switch>,
  "children"
> & { label: React.ReactNode }

/** A setting that is on or off. A press anywhere on the row changes it. */
function SettingSwitch({ label, className, ...props }: SettingSwitchProps) {
  const labelId = React.useId()
  return (
    <label
      {...useRowSelection(labelId)}
      data-slot="setting-row"
      className={cn(rowClass, "cursor-pointer pr-4", className as string)}
    >
      <span id={labelId} className="flex-1">
        {label}
      </span>
      <Switch
        aria-labelledby={labelId}
        data-setting-control=""
        className="focus-visible:outline-none"
        {...props}
      />
    </label>
  )
}

type SettingSelectProps = Omit<
  React.ComponentProps<"div">,
  "onChange" | "defaultValue"
> & {
  label: React.ReactNode
  options: readonly string[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  previousLabel?: string
  nextLabel?: string
}

/** A setting with a few values. Left and Right change it, and it wraps. */
function SettingSelect({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  previousLabel = "Previous",
  nextLabel = "Next",
  className,
  ...props
}: SettingSelectProps) {
  const labelId = React.useId()
  const control = React.useRef<HTMLSpanElement>(null)
  const selection = useRowSelection(labelId)
  const [inner, setInner] = React.useState(defaultValue ?? options[0])
  const current = value ?? inner
  const index = Math.max(0, options.indexOf(current))

  function pick(next: number) {
    if (disabled || options.length === 0) return
    const option = options[(next + options.length) % options.length]
    setInner(option)
    if (option !== current) onValueChange?.(option)
  }

  const arrow = (step: number, name: string, icon: React.ReactNode) => (
    <button
      type="button"
      // The keyboard changes the value on the row itself.
      tabIndex={-1}
      disabled={disabled}
      aria-label={name}
      aria-describedby={labelId}
      className="grid h-12 w-11 cursor-pointer touch-manipulation place-items-center outline-none hover:bg-current/15 disabled:pointer-events-none [&_svg]:size-5.5 [&_svg]:stroke-3"
      onClick={() => {
        control.current?.focus()
        pick(index + step)
      }}
    >
      {icon}
    </button>
  )

  return (
    <div
      role="group"
      {...selection}
      aria-labelledby={labelId}
      data-slot="setting-row"
      className={cn(rowClass, className)}
      {...props}
    >
      <span id={labelId} className="flex-1">
        {label}
      </span>
      <span
        ref={control}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-labelledby={labelId}
        aria-valuemin={1}
        aria-valuemax={options.length}
        aria-valuenow={index + 1}
        aria-valuetext={current}
        aria-disabled={disabled || undefined}
        data-setting-control=""
        data-disabled={disabled ? "" : undefined}
        className="flex items-center gap-3 outline-none"
        onKeyDown={(event) => {
          const next = {
            ArrowLeft: index - 1,
            ArrowRight: index + 1,
            Home: 0,
            End: options.length - 1,
          }[event.key]
          if (next === undefined) return
          event.preventDefault()
          event.stopPropagation()
          pick(next)
        }}
      >
        <span className="text-right">{current}</span>
        <span className="flex gap-2 tabular-nums max-sm:hidden">
          <span className="min-w-5 text-right">{index + 1}</span>
          <span className="opacity-60">/</span>
          <span className="min-w-5">{options.length}</span>
        </span>
      </span>
      <span className="flex">
        {arrow(-1, previousLabel, <ChevronLeftIcon />)}
        {arrow(1, nextLabel, <ChevronRightIcon />)}
      </span>
    </div>
  )
}

export {
  SettingList,
  SettingSwitch,
  SettingSelect,
  type SettingSwitchProps,
  type SettingSelectProps,
}
