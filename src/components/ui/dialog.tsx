"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const dialogVariants = cva(
  "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg flex-col gap-6 overflow-y-auto overscroll-contain border p-5 text-base text-foreground duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:animate-none! sm:p-6 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-bottom-3 data-closed:animate-out data-closed:fade-out-0",
  {
    variants: {
      variant: {
        default:
          "border-film-edge bg-linear-to-tr from-menu-from to-menu-middle",
        card: "border-film bg-[linear-gradient(90deg,var(--panel)_5%,var(--panel-fade))] backdrop-blur-md",
      },
      tone: {
        default: "",
        pink: "[--dialog-color:var(--pink)] [--dialog-ink:var(--ink)]",
        violet: "[--dialog-color:var(--violet)] [--dialog-ink:var(--ink)]",
        yellow: "[--dialog-color:var(--yellow)] [--dialog-ink:var(--ink)]",
        green: "[--dialog-color:var(--green)] [--dialog-ink:var(--ink)]",
        blue: "[--dialog-color:var(--blue)] [--dialog-ink:var(--ink)]",
        aqua: "[--dialog-color:var(--aqua)] [--dialog-ink:var(--ink)]",
      },
    },
    compoundVariants: [
      {
        variant: "card",
        tone: ["pink", "violet", "yellow", "green", "blue", "aqua"],
        // The line of a card. As a background it stays when the text scrolls.
        class:
          "border-t-0 bg-[linear-gradient(var(--dialog-color),var(--dialog-color)),linear-gradient(var(--panel-line),var(--panel-line)),linear-gradient(90deg,var(--panel)_5%,var(--panel-fade))] bg-size-[calc(100%-4px)_4px,100%_8px,100%_100%] bg-position-[2px_2px,0_0,0_0] bg-no-repeat bg-origin-border pt-7 sm:pt-8",
      },
    ],
    defaultVariants: { variant: "default", tone: "default" },
  }
)

type DialogLook = {
  /** `card` has the dark, slightly see-through panel of a card. */
  variant?: VariantProps<typeof dialogVariants>["variant"]
  /**
   * One of the main colours: for the line on top of a `card`, or below the
   * title otherwise, and for the square with the icon.
   */
  tone?: VariantProps<typeof dialogVariants>["tone"]
}

/** Keeps the parts together, and whether the dialog is open. */
function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

/** Opens the dialog. Use `render` to make it one of our buttons. */
function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

/** Puts the dialog at the end of the page. `DialogContent` has one inside. */
function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

/** Closes the dialog. Use `render` to make it one of our buttons. */
function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

/** Darkens the page behind. `DialogContent` has one inside. */
function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/65 duration-150 motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

/** The dialog itself, on the colours of a menu screen or like a card. */
function DialogContent({
  className,
  children,
  variant,
  tone,
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: DialogPrimitive.Popup.Props &
  DialogLook & {
    /** The cross at the top right. */
    showCloseButton?: boolean
    /** Name of the cross, for screen readers. */
    closeLabel?: string
  }) {
  return (
    <DialogPortal>
      <DialogOverlay className={cn(variant === "card" && "bg-black/45")} />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-variant={variant ?? "default"}
        data-tone={tone ?? "default"}
        data-close-button={showCloseButton ? "" : undefined}
        className={cn(
          dialogVariants({ variant, tone }),
          "group/dialog-content",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            aria-label={closeLabel}
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 focus-visible:-outline-offset-3"
              />
            }
          >
            <XIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

/** The title and the description, beside a `DialogMedia`. */
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "grid shrink-0 gap-4 group-data-[variant=card]/dialog-content:items-center has-data-[slot=dialog-media]:grid-cols-[auto_minmax(0,1fr)]",
        className
      )}
      {...props}
    />
  )
}

/** A square with an icon, left of the title. Screen readers skip it. */
function DialogMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="dialog-media"
      className={cn(
        "row-span-2 grid size-12 place-items-center bg-(--dialog-color,var(--primary)) text-(--dialog-ink,var(--primary-foreground)) group-data-[variant=card]/dialog-content:row-span-1 *:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

/**
 * What is between the title and the actions. It scrolls when it is too long,
 * so that both stay in view. With only text inside, add `tabIndex={0}`, a role
 * and a name, so that the keyboard can scroll it.
 */
function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(
        // The space at the edges keeps the outline of a control in view.
        "-mx-5 -my-2 min-h-24 flex-1 overflow-y-auto overscroll-contain px-5 py-2 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-foreground sm:-mx-6 sm:px-6",
        className
      )}
      {...props}
    />
  )
}

/** The actions, at the bottom right. Below each other on a phone. */
function DialogFooter({
  className,
  showCloseButton = false,
  closeLabel = "Close",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds a quiet button that closes the dialog, before the others. */
  showCloseButton?: boolean
  /** The text of that button. */
  closeLabel?: string
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex shrink-0 flex-col-reverse gap-3 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="secondary" />}>
          {closeLabel}
        </DialogPrimitive.Close>
      )}
      {children}
    </div>
  )
}

/** The name of the dialog, with a thin line below it. A card has no line. */
function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "bg-[linear-gradient(90deg,var(--dialog-color,var(--primary)),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat pb-2 font-heading text-3xl leading-tight font-medium text-title uppercase group-data-close-button/dialog-content:pr-10 group-data-[variant=card]/dialog-content:bg-none group-data-[variant=card]/dialog-content:pb-0",
        className
      )}
      {...props}
    />
  )
}

/** Read by screen readers after the title. */
function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "leading-relaxed group-data-[variant=card]/dialog-content:col-span-full *:[a]:underline *:[a]:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  dialogVariants,
  type DialogLook,
}
