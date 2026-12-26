import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

/** Fields that belong together, under a `FieldLegend`. */
function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex min-w-0 flex-col gap-6", className)}
      {...props}
    />
  )
}

/** The title of a `FieldSet`, with a thin pink line below it. */
function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & {
  /** `label` is small and has no line, for a set inside another one. */
  variant?: "legend" | "label"
}) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-4 w-full data-[variant=label]:mb-3 data-[variant=label]:text-base data-[variant=legend]:bg-[linear-gradient(90deg,var(--primary),transparent)] data-[variant=legend]:bg-size-[100%_1px] data-[variant=legend]:bg-bottom data-[variant=legend]:bg-no-repeat data-[variant=legend]:pb-2 data-[variant=legend]:font-heading data-[variant=legend]:text-2xl data-[variant=legend]:font-medium data-[variant=legend]:uppercase",
        className
      )}
      {...props}
    />
  )
}

/** Puts fields below each other. `responsive` fields follow its width. */
function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-6",
        className
      )}
      {...props}
    />
  )
}

const fieldVariants = cva("group/field flex w-full gap-2", {
  variants: {
    orientation: {
      vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
      horizontal:
        "flex-row items-center gap-4 *:data-[slot=field-label]:flex-auto",
      responsive:
        "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-4 @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:*:data-[slot=input]:w-1/2 [&>.sr-only]:w-auto",
    },
  },
  defaultVariants: { orientation: "vertical" },
})

/**
 * One control with its label, description and error. Set `data-invalid` or
 * `data-disabled` on it together with the state of the control.
 */
function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & {
  /**
   * `horizontal` puts the control beside the label. `responsive` does so when
   * the `FieldGroup` is wide enough.
   */
  orientation?: VariantProps<typeof fieldVariants>["orientation"]
}) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  )
}

/** Keeps a label and its description together, beside the control. */
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex min-w-0 flex-1 flex-col gap-1",
        className
      )}
      {...props}
    />
  )
}

/** The name of the control. Around a whole `Field` it is a box to press. */
function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label w-fit group-data-[disabled=true]/field:pointer-events-none group-data-[disabled=true]/field:opacity-40",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:cursor-pointer has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:bg-film has-[>[data-slot=field]]:p-4 has-[>[data-slot=field]]:hover:bg-film-hover",
        className
      )}
      {...props}
    />
  )
}

/** Looks like a label, for a control that already has a name. */
function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-3 text-base leading-snug group-data-[disabled=true]/field:opacity-40",
        className
      )}
      {...props}
    />
  )
}

/** Help that stays visible. Point `aria-describedby` of the control at it. */
function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-left text-sm leading-normal text-foreground/80 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** A thin line between fields, with or without a word in it. */
function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "flex items-center gap-4 text-sm before:h-px before:flex-1 before:bg-film-edge after:h-px after:flex-1 after:bg-film-edge data-[content=false]:gap-0",
        className
      )}
      {...props}
    >
      {children && <span data-slot="field-separator-content">{children}</span>}
    </div>
  )
}

/** What is wrong and how to solve it. Shows nothing when nothing is wrong. */
function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  /** Errors from a form library. The same message is shown once. */
  errors?: Array<{ message?: string } | undefined>
}) {
  const messages = [
    ...new Set(errors?.map((error) => error?.message).filter(Boolean)),
  ]
  const content =
    children ||
    (messages.length > 1 ? (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    ))
  if (!content) return null

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-sm leading-normal text-negative", className)}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}
