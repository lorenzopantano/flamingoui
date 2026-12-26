"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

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

/** The dialog itself, on the colours of a menu screen. */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: DialogPrimitive.Popup.Props & {
  /** The cross at the top right. */
  showCloseButton?: boolean
  /** Name of the cross, for screen readers. */
  closeLabel?: string
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-close-button={showCloseButton ? "" : undefined}
        className={cn(
          "group/dialog-content fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg flex-col gap-6 overflow-y-auto overscroll-contain border border-film-edge bg-linear-to-tr from-menu-from to-menu-middle p-5 text-base text-foreground duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:animate-none! sm:p-6 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-bottom-3 data-closed:animate-out data-closed:fade-out-0",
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

/** The title and the description. */
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex shrink-0 flex-col gap-4", className)}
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

/** The name of the dialog, with a thin pink line below it. */
function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "bg-[linear-gradient(90deg,var(--primary),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat pb-2 font-heading text-3xl leading-tight font-medium text-title uppercase group-data-close-button/dialog-content:pr-10",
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
        "leading-relaxed *:[a]:underline *:[a]:underline-offset-4",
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
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
