import { expect, screen, waitFor } from "storybook/test"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import type { DialogLook } from "@/components/ui/dialog"
import { example, playground, settled } from "./story"

export default { title: "Alert Dialog", parameters: { part: "alert-dialog" } }

const closed = () =>
  waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull())

export const Default = example(
  "alert-dialog",
  "default",
  async ({ canvas, step, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Stop the route" })
    await step("The safe choice has the focus", async () => {
      await userEvent.click(trigger)
      const dialog = await screen.findByRole("alertdialog", {
        name: "Stop the route?",
      })
      await expect(dialog).toHaveAccessibleDescription(/12 km/)
      await waitFor(() =>
        expect(
          screen.getByRole("button", { name: "Keep driving" })
        ).toHaveFocus()
      )
    })
    await step("A press outside does not close it", async () => {
      await userEvent.click(
        document.querySelector("[data-slot=alert-dialog-overlay]")!
      )
      await settled()
      await expect(screen.getByRole("alertdialog")).toBeVisible()
    })
    await step("Escape closes it, and focus goes back", async () => {
      await userEvent.keyboard("{Escape}")
      await closed()
      await waitFor(() => expect(trigger).toHaveFocus())
    })
  }
)
export const Card = example("alert-dialog", "card")
export const Hold = example(
  "alert-dialog",
  "hold",
  async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Delete all trips" })
    )
    const hold = await screen.findByRole("button", { name: "Hold to delete" })
    await userEvent.click(hold)
    await settled()
    // One quick press only asks for a second one.
    await expect(screen.getByRole("alertdialog")).toBeVisible()
    await userEvent.pointer({ keys: "[MouseLeft>]", target: hold })
    await closed()
    await expect(canvas.getByText("No trips saved")).toBeVisible()
  }
)
export const Small = example("alert-dialog", "small")

export const Playground = playground(
  "alert-dialog",
  ["AlertDialogContent"],
  {
    variant: "card" as DialogLook["variant"],
    tone: "pink" as DialogLook["tone"],
    size: "default" as "default" | "sm",
  },
  (args) => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button />}>Open</AlertDialogTrigger>
      <AlertDialogContent {...args}>
        <AlertDialogHeader>
          <AlertDialogTitle>Stop the route?</AlertDialogTitle>
          <AlertDialogDescription>
            You can start again from the map.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Stop</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
)
