import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const objectiveTones = cva("", {
  variants: {
    tone: {
      pink: "[--objective-color:var(--pink)]",
      violet: "[--objective-color:var(--violet)]",
      yellow: "[--objective-color:var(--yellow)]",
      green: "[--objective-color:var(--green)]",
      blue: "[--objective-color:var(--blue)]",
      aqua: "[--objective-color:var(--aqua)]",
    },
  },
})

type ObjectiveTone = NonNullable<VariantProps<typeof objectiveTones>["tone"]>

/** The words inside, to notice when the objective becomes another one. */
function wordsOf(node: React.ReactNode): string {
  return React.Children.toArray(node)
    .map((child) =>
      React.isValidElement<{ children?: React.ReactNode }>(child)
        ? wordsOf(child.props.children)
        : String(child)
    )
    .join("")
}

/**
 * One line that says what to do, over a map or a picture. Another text fades
 * in with a short glow, and screen readers read it out.
 */
function Objective({
  className,
  tone = "pink",
  text,
  background = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The colour of the goal: one for each kind of task. */
  tone?: ObjectiveTone
  /**
   * The whole sentence, with the goal between stars: `Go to *the port*`. In
   * place of children, for texts that are translated.
   */
  text?: string
  /** A dark fade behind the text, for a busy picture or video. */
  background?: boolean
}) {
  const content =
    text === undefined
      ? children
      : text
          .split(/\*([^*]+)\*/)
          .map((part, index) =>
            index % 2 ? (
              <ObjectiveTarget key={index}>{part}</ObjectiveTarget>
            ) : (
              part
            )
          )
  return (
    <div
      role="status"
      data-slot="objective"
      data-tone={tone}
      data-background={background ? "" : undefined}
      className={cn(
        objectiveTones({ tone }),
        "group/objective mx-auto w-fit max-w-full text-center text-xl leading-snug font-medium text-balance text-foreground",
        background
          ? "bg-[linear-gradient(90deg,transparent,var(--objective-shade)_2.5rem_calc(100%-2.5rem),transparent)] px-10 py-2 text-white [--objective-shade:color-mix(in_srgb,var(--ink)_86%,transparent)]"
          : // A halo in the colour of the page, so it stands out on a map.
            "[text-shadow:0_0_2px_var(--background),0_0_5px_var(--background),0_0_12px_var(--background)]",
        className
      )}
      {...props}
    >
      <span
        key={wordsOf(content)}
        data-slot="objective-text"
        className="block animate-[objective-in_900ms_ease-out] motion-reduce:animate-none"
      >
        {content}
      </span>
    </div>
  )
}

/** The goal: the words in colour, a deeper one in light mode. */
function ObjectiveTarget({
  className,
  tone,
  ...props
}: React.ComponentProps<"strong"> & {
  /** Another colour than the rest, for a second goal in the same line. */
  tone?: ObjectiveTone
}) {
  return (
    <strong
      data-slot="objective-target"
      className={cn(
        tone && objectiveTones({ tone }),
        "font-medium text-[oklch(from_var(--objective-color)_0.45_c_h)] group-data-background/objective:text-(--objective-color) dark:text-(--objective-color)",
        className
      )}
      {...props}
    />
  )
}

export { Objective, ObjectiveTarget, type ObjectiveTone }
