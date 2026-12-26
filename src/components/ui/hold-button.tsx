"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type HoldButtonProps = Omit<ButtonPrimitive.Props, "children" | "onClick"> & {
  children: React.ReactNode
  /** Runs once the hold is complete, or on the second press. */
  onConfirm: () => void
  /** How long to hold, in milliseconds. */
  holdMs?: number
  /** How long the second press stays available, in milliseconds. */
  confirmMs?: number
  /** Replaces the label after a short press. */
  confirmLabel?: string
  /** Read by screen readers after the label. */
  hint?: string
  /** Shown inside the ring. */
  icon?: React.ReactNode
  /** `destructive` is red, for deleting. */
  variant?: "default" | "destructive"
}

/** Presses closer together than this count as one, so a double click is safe. */
const DOUBLE_PRESS_MS = 500

/**
 * For actions that cannot be undone. Keep it pressed until the ring is full,
 * or press once and then again to confirm. Both work with a pointer, the
 * keyboard and assistive technology.
 */
function HoldButton({
  children,
  onConfirm,
  holdMs = 750,
  confirmMs = 5000,
  confirmLabel = "Press again to confirm",
  hint = "Hold, or press twice",
  icon = <CheckIcon />,
  variant = "default",
  disabled,
  className,
  ...props
}: HoldButtonProps) {
  const hintId = React.useId()
  const [holding, setHolding] = React.useState(false)
  const [armed, setArmed] = React.useState(false)
  const holdTimer = React.useRef<number | undefined>(undefined)
  const armTimer = React.useRef<number | undefined>(undefined)
  const armedAt = React.useRef(0)
  const fromPointer = React.useRef(false)

  React.useEffect(
    () => () => {
      window.clearTimeout(holdTimer.current)
      window.clearTimeout(armTimer.current)
    },
    []
  )

  function cancelHold() {
    window.clearTimeout(holdTimer.current)
    holdTimer.current = undefined
    setHolding(false)
  }

  function disarm() {
    window.clearTimeout(armTimer.current)
    armedAt.current = 0
    setArmed(false)
  }

  function confirm() {
    cancelHold()
    disarm()
    onConfirm()
  }

  function startHold() {
    if (disabled || holdTimer.current !== undefined) return
    setHolding(true)
    holdTimer.current = window.setTimeout(confirm, holdMs)
  }

  function shortPress() {
    if (disabled) return
    if (armedAt.current) {
      if (Date.now() - armedAt.current >= DOUBLE_PRESS_MS) confirm()
      return
    }
    armedAt.current = Date.now()
    setArmed(true)
    armTimer.current = window.setTimeout(disarm, confirmMs)
  }

  function endHold() {
    if (holdTimer.current === undefined) return
    cancelHold()
    shortPress()
  }

  return (
    <>
      <ButtonPrimitive
        aria-describedby={hintId}
        {...props}
        disabled={disabled}
        data-slot="hold-button"
        data-holding={holding || undefined}
        data-armed={armed || undefined}
        className={(state) =>
          cn(
            "group/hold inline-flex h-12 shrink-0 cursor-pointer touch-manipulation items-center gap-3 pr-1 font-heading text-[22px] leading-none font-medium tracking-[0.03em] whitespace-nowrap text-foreground uppercase select-none [-webkit-touch-callout:none] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-40",
            variant === "destructive" &&
              "[--button-key:var(--destructive)] [--button-on-key:var(--destructive-foreground)]",
            typeof className === "function" ? className(state) : className
          )
        }
        onPointerDown={(event) => {
          if (event.button !== 0) return
          fromPointer.current = true
          // Lets a finger that slides off the button cancel the hold.
          const target = event.target as Element
          if (target.hasPointerCapture?.(event.pointerId))
            target.releasePointerCapture(event.pointerId)
          startHold()
        }}
        onPointerUp={endHold}
        onPointerLeave={() => {
          fromPointer.current = false
          cancelHold()
        }}
        onPointerCancel={() => {
          fromPointer.current = false
          cancelHold()
        }}
        onContextMenu={(event) => {
          if (holding) event.preventDefault()
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            cancelHold()
            disarm()
          }
          if (event.key !== " " && event.key !== "Enter") return
          event.preventDefault()
          if (!event.repeat) startHold()
        }}
        onKeyUp={(event) => {
          if (event.key !== " " && event.key !== "Enter") return
          event.preventDefault()
          endHold()
        }}
        onBlur={() => {
          cancelHold()
          disarm()
        }}
        onClick={() => {
          // Pointer and keyboard are handled above. What is left comes from
          // assistive technology, which cannot hold.
          if (fromPointer.current) fromPointer.current = false
          else shortPress()
        }}
      >
        <span
          aria-hidden="true"
          className="relative grid size-11 shrink-0 place-items-center"
        >
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
            <circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              strokeWidth="3.5"
              className="stroke-film-edge"
            />
            <circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              strokeWidth="3.5"
              pathLength="100"
              strokeDasharray="100"
              className="stroke-(--button-key)"
              style={{
                strokeDashoffset: holding ? 0 : 100,
                transition: holding
                  ? `stroke-dashoffset ${holdMs}ms linear`
                  : "stroke-dashoffset 150ms ease-out",
              }}
            />
          </svg>
          <span className="grid size-[31px] place-items-center rounded-full bg-(--button-key) text-(--button-on-key) [&_svg]:size-4.5 [&_svg]:stroke-3">
            {icon}
          </span>
        </span>
        <span>{armed ? confirmLabel : children}</span>
      </ButtonPrimitive>
      <span id={hintId} hidden>
        {hint}
      </span>
      <span role="status" className="sr-only">
        {armed ? confirmLabel : ""}
      </span>
    </>
  )
}

export { HoldButton, type HoldButtonProps }
