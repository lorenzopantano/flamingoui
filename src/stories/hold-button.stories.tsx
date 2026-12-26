import { expect, fireEvent, fn, waitFor } from "storybook/test"

import { HoldButton, type HoldButtonProps } from "@/components/ui/hold-button"
import { example, playground } from "./story"

export default { title: "Hold Button", parameters: { part: "hold-button" } }

export const Default = example("hold-button", "default")
export const Destructive = example("hold-button", "destructive")
export const Disabled = example(
  "hold-button",
  "disabled",
  async ({ canvas }) => {
    const button = canvas.getByRole("button")
    await expect(button).toBeDisabled()
    await fireEvent.pointerDown(button, { button: 0 })
    await expect(button).not.toHaveAttribute("data-holding")
  }
)

export const Playground = playground(
  "hold-button",
  ["HoldButton"],
  {
    children: "Hold to save",
    onConfirm: fn(),
    variant: "default",
    holdMs: 750,
    confirmMs: 5000,
    confirmLabel: "Press again to confirm",
    hint: "Hold, or press twice",
    disabled: false,
  } as HoldButtonProps,
  (args) => <HoldButton {...args} />,
  async ({ args, canvas, canvasElement, step, userEvent }) => {
    const { onConfirm } = args as { onConfirm: ReturnType<typeof fn> }
    const button = canvas.getByRole("button")
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
    const confirmed = (times: number) =>
      waitFor(() => expect(onConfirm).toHaveBeenCalledTimes(times), {
        timeout: 2000,
      })
    const armed = () => expect(button).toHaveAttribute("data-armed")
    const calm = async () => {
      await expect(button).not.toHaveAttribute("data-armed")
      await expect(button).not.toHaveAttribute("data-holding")
    }

    await step("Holding with a pointer confirms once", async () => {
      await userEvent.pointer({ keys: "[MouseLeft>]", target: button })
      await expect(button).toHaveAttribute("data-holding")
      await expect(onConfirm).not.toHaveBeenCalled()
      await confirmed(1)
      await userEvent.pointer({ keys: "[/MouseLeft]", target: button })
      await calm()
    })

    await step("Sliding off the button cancels", async () => {
      await userEvent.pointer({ keys: "[MouseLeft>]", target: button })
      await userEvent.pointer({ target: canvasElement })
      await calm()
      await wait(900)
      await userEvent.pointer({ keys: "[/MouseLeft]", target: canvasElement })
      await expect(onConfirm).toHaveBeenCalledTimes(1)
    })

    await step("A double click does nothing by itself", async () => {
      await userEvent.dblClick(button)
      await armed()
      await expect(onConfirm).toHaveBeenCalledTimes(1)
    })

    await step("Escape goes back", async () => {
      await userEvent.keyboard("{Escape}")
      await calm()
    })

    await step("Pressing twice confirms", async () => {
      await userEvent.click(button)
      await expect(button).toHaveTextContent("Press again to confirm")
      await wait(600)
      await userEvent.click(button)
      await confirmed(2)
      await calm()
    })

    await step("Holding a key confirms, and Escape cancels", async () => {
      button.focus()
      await userEvent.keyboard("{Enter>}")
      await confirmed(3)
      await userEvent.keyboard("{/Enter}")
      await userEvent.keyboard("[Space>]")
      await userEvent.keyboard("{Escape}")
      await wait(900)
      await userEvent.keyboard("[/Space]")
      await expect(onConfirm).toHaveBeenCalledTimes(3)
    })

    await step("Pressing a key twice confirms", async () => {
      await userEvent.keyboard("[Space]")
      await armed()
      await wait(600)
      await userEvent.keyboard("[Space]")
      await confirmed(4)
    })

    await step("Leaving the button goes back", async () => {
      await userEvent.click(button)
      await armed()
      await userEvent.tab()
      await calm()
    })
  }
)
