import { expect, screen, waitFor } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogLook,
} from "@/components/ui/dialog"
import { example, playground } from "./story"

export default { title: "Dialog", parameters: { part: "dialog" } }

const closed = () =>
  waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())

export const Default = example(
  "dialog",
  "default",
  async ({ canvas, step, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Show the route" })
    await step("The keyboard opens it, and focus stays inside", async () => {
      await userEvent.tab()
      await userEvent.keyboard("{Enter}")
      const dialog = await screen.findByRole("dialog", { name: "Coast road" })
      await expect(dialog).toHaveAccessibleDescription(/lighthouse/)
      for (let i = 0; i < 5; i++) {
        await waitFor(() =>
          expect(dialog).toContainElement(document.activeElement as HTMLElement)
        )
        await userEvent.tab()
      }
    })
    await step("Escape closes it, and focus goes back", async () => {
      await userEvent.keyboard("{Escape}")
      await closed()
      await waitFor(() => expect(trigger).toHaveFocus())
    })
    await step("The cross closes it", async () => {
      await userEvent.click(trigger)
      await screen.findByRole("dialog")
      await userEvent.click(
        document.querySelector("[data-slot=dialog-close][aria-label=Close]")!
      )
      await closed()
    })
  }
)
export const Card = example("dialog", "card", async ({ canvas, userEvent }) => {
  await userEvent.click(
    canvas.getByRole("button", { name: "Show the lighthouse" })
  )
  const dialog = await screen.findByRole("dialog", { name: "Old lighthouse" })
  const media = dialog.querySelector("[data-slot=dialog-media]")!
  // The line and the square with the icon have exactly the same colour.
  await expect(getComputedStyle(dialog).backgroundImage).toContain(
    getComputedStyle(media).backgroundColor
  )
})
export const Tones = example("dialog", "tones")
export const Form = example("dialog", "form", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Rename" }))
  const input = await screen.findByRole("textbox", { name: "Name" })
  await waitFor(() => expect(input).toHaveFocus())
  await userEvent.clear(input)
  await userEvent.type(input, "Lighthouse run{Enter}")
  await closed()
  await expect(canvas.getByText("Lighthouse run")).toBeVisible()
})
export const Long = example("dialog", "long", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Read the rules" }))
  const dialog = await screen.findByRole("dialog")
  const body = screen.getByRole("region", { name: "Rules" })
  await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight)
  // Only the text scrolls, so the action stays in view.
  await expect(dialog.scrollHeight).toBeLessThanOrEqual(dialog.clientHeight)
  await waitFor(() => expect(body).toHaveFocus())
  await userEvent.click(screen.getByRole("button", { name: "Got it" }))
  await closed()
})

export const Playground = playground(
  "dialog",
  ["DialogContent"],
  {
    variant: "card" as DialogLook["variant"],
    tone: "violet" as DialogLook["tone"],
    showCloseButton: true,
    closeLabel: "Close",
  },
  (args) => (
    <Dialog>
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Coast road</DialogTitle>
          <DialogDescription>Two hours along the water.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button />}>Start</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
)
