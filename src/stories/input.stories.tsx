import { expect, fn } from "storybook/test"

import { Input } from "@/components/ui/input"
import { example, playground } from "./story"

export default { title: "Input", parameters: { part: "input" } }

export const Default = example(
  "input",
  "default",
  async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Place" })
    const quiet = getComputedStyle(input).color
    await userEvent.click(canvas.getByText("Place"))
    await expect(input).toHaveFocus()
    await expect(getComputedStyle(input).color).not.toBe(quiet)
    await expect(getComputedStyle(input).backgroundImage).toMatch(/gradient/)
    await userEvent.keyboard("Pier")
    await expect(input).toHaveValue("Pier")
    await expect(parseFloat(getComputedStyle(input).fontSize)).toBeGreaterThan(
      15.9
    )
  }
)
export const States = example(
  "input",
  "states",
  async ({ canvas, userEvent }) => {
    const line = (name: string) =>
      getComputedStyle(canvas.getByRole("textbox", { name })).borderBottomColor
    await expect(line("Wrong")).not.toBe(line("Filled"))
    await expect(
      getComputedStyle(canvas.getByRole("textbox", { name: "Wrong" }))
        .borderTopWidth
    ).toBe("2px")
    await expect(
      canvas.getByRole("textbox", { name: "Disabled" })
    ).toBeDisabled()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole("textbox", { name: "Wrong" })).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole("textbox", { name: "Disabled" })
    ).not.toHaveFocus()
  }
)
export const Types = example("input", "types")

export const Playground = playground(
  "input",
  ["Input"],
  {
    type: "text",
    placeholder: "Place or address",
    disabled: false,
    "aria-invalid": false,
    onChange: fn(),
  },
  (args) => <Input aria-label="Place" className="max-w-sm" {...args} />
)
