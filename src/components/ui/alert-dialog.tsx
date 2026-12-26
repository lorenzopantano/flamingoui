"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { dialogVariants, type DialogLook } from "@/components/ui/dialog"

/** Keeps the parts together, and whether the dialog is open. */
function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

/** Opens the dialog. Use `render` to make it one of our buttons. */
function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

/** Puts the dialog at the end of the page. The content has one inside. */
function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

/** Darkens the page behind. The content has one inside. */
function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/65 duration-150 motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

/** The dialog itself. A press outside does not close it. */
function AlertDialogContent({
  className,
  variant,
  tone,
  size = "default",
  ...props
}: AlertDialogPrimitive.Popup.Props &
  DialogLook & {
    /** `sm` is for a short question, with both buttons beside each other. */
    size?: "default" | "sm"
  }) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay className={cn(variant === "card" && "bg-black/45")} />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-variant={variant ?? "default"}
        data-tone={tone ?? "default"}
        data-size={size}
        className={cn(
          dialogVariants({ variant, tone }),
          "group/alert-dialog-content data-[size=sm]:max-w-sm data-[size=sm]:sm:px-5 data-[size=sm]:sm:pb-5",
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

/** The question and what happens next, beside an `AlertDialogMedia`. */
function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid gap-4 group-data-[variant=card]/alert-dialog-content:items-center has-data-[slot=alert-dialog-media]:grid-cols-[auto_minmax(0,1fr)]",
        className
      )}
      {...props}
    />
  )
}

/** The choices: the safe one first, the action at the bottom right. */
function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-3 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

/** A square with an icon, left of the title. Screen readers skip it. */
function AlertDialogMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="alert-dialog-media"
      className={cn(
        "row-span-2 grid size-12 place-items-center bg-(--dialog-color,var(--primary)) text-(--dialog-ink,var(--primary-foreground)) group-data-[variant=card]/alert-dialog-content:row-span-1 *:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

/** The question, with a thin line below it. A card has no line. */
function AlertDialogTitle({
  className,
  ...props
}: AlertDialogPrimitive.Title.Props) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "bg-[linear-gradient(90deg,var(--dialog-color,var(--primary)),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat pb-2 font-heading text-3xl leading-tight font-medium text-title uppercase group-data-[variant=card]/alert-dialog-content:bg-none group-data-[variant=card]/alert-dialog-content:pb-0",
        className
      )}
      {...props}
    />
  )
}

/** What happens after the action. Read by screen readers after the title. */
function AlertDialogDescription({
  className,
  ...props
}: AlertDialogPrimitive.Description.Props) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "leading-relaxed group-data-[variant=card]/alert-dialog-content:col-span-full *:[a]:underline *:[a]:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

/** The action. As in shadcn it does not close the dialog by itself. */
function AlertDialogAction({ ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="alert-dialog-action" {...props} />
}

/** Closes the dialog and changes nothing. */
function AlertDialogCancel({
  variant = "secondary",
  size = "default",
  ...props
}: AlertDialogPrimitive.Close.Props & {
  /** The look of the button. */
  variant?: React.ComponentProps<typeof Button>["variant"]
  /** The size of the button. */
  size?: React.ComponentProps<typeof Button>["size"]
}) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
