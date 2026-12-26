"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const progressVariants = cva(
  [
    "flex w-full flex-wrap items-end gap-x-4",
    // Light mode: a deep fill on a pale track. Dark mode: bright on dark.
    "[--progress-color:oklch(from_var(--progress-tone)_0.5_c_h)] [--progress-track:color-mix(in_srgb,var(--progress-tone)_45%,transparent)]",
    "dark:[--progress-color:var(--progress-tone)] dark:[--progress-track:color-mix(in_srgb,var(--progress-tone)_30%,var(--ink))]",
  ],
  {
    variants: {
      tone: {
        default:
          "[--progress-color:var(--foreground)] [--progress-track:color-mix(in_srgb,var(--foreground)_40%,transparent)] dark:[--progress-color:var(--foreground)] dark:[--progress-track:color-mix(in_srgb,var(--foreground)_40%,transparent)]",
        pink: "[--progress-tone:var(--pink)]",
        violet: "[--progress-tone:var(--violet)]",
        yellow: "[--progress-tone:var(--yellow)]",
        green: "[--progress-tone:var(--green)]",
        blue: "[--progress-tone:var(--blue)]",
        aqua: "[--progress-tone:var(--aqua)]",
      },
    },
    defaultVariants: { tone: "default" },
  }
)

/** How far something is, or how much there is. `value={null}` when unknown. */
function Progress({
  className,
  children,
  tone = "default",
  mark,
  min = 0,
  max = 100,
  ...props
}: ProgressPrimitive.Root.Props & {
  /** `default` is the colour of the text. */
  tone?: VariantProps<typeof progressVariants>["tone"]
  /** A point to compare with, such as the average. The same unit as `value`. */
  mark?: number
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-tone={tone}
      min={min}
      max={max}
      className={cn(progressVariants({ tone }), className as string)}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
        {mark !== undefined && (
          <ProgressMark at={((mark - min) / (max - min)) * 100} />
        )}
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

/** The whole length. `Progress` adds it by itself. */
function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn(
        "relative h-2 w-full bg-(--progress-track) outline-1 outline-ink/70 data-indeterminate:overflow-hidden",
        className as string
      )}
      {...props}
    />
  )
}

/** White with a dark outline, so that it shows on the filled part and beside it. */
function ProgressMark({ at }: { at: number }) {
  return (
    <span
      aria-hidden="true"
      data-slot="progress-mark"
      style={{ insetInlineStart: `${Math.min(100, Math.max(0, at))}%` }}
      className="absolute -inset-y-1 -ms-0.5 w-1 border border-ink bg-white"
    />
  )
}

/** The filled part. `Progress` adds it by itself. */
function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "relative h-full bg-(--progress-color) transition-[width] duration-300 ease-out motion-reduce:transition-none",
        "data-indeterminate:w-1/3 data-indeterminate:animate-[progress-wait_1.4s_ease-in-out_infinite]",
        // Without movement: slanted stripes over the whole length.
        "motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-none motion-reduce:data-indeterminate:bg-transparent motion-reduce:data-indeterminate:bg-[repeating-linear-gradient(115deg,var(--progress-color)_0_0.5rem,transparent_0.5rem_1rem)]",
        className as string
      )}
      {...props}
    />
  )
}

/** The name, for screen readers too. */
function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn(
        "min-w-0 pb-1.5 font-heading text-lg leading-none font-medium tracking-[0.02em] uppercase",
        className as string
      )}
      {...props}
    />
  )
}

/** The value in a box on the bar. A percentage unless `format` is set. */
function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "ml-auto bg-box px-1.5 py-1 font-heading text-lg leading-none font-medium text-box-foreground tabular-nums",
        className as string
      )}
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
