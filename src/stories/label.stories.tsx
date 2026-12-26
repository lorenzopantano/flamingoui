import { expect } from "storybook/test"

import { Label } from "@/components/ui/label"
import { example, playground } from "./story"

export default { title: "Label", parameters: { part: "label" } }

export const Default = example(
  "label",
  "default",
  async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Driver"))
    await expect(canvas.getByRole("textbox", { name: "Driver" })).toHaveFocus()
  }
)
export const Around = example(
  "label",
  "around",
  async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Avoid tolls"))
    await expect(
      canvas.getByRole("switch", { name: "Avoid tolls" })
    ).toBeChecked()
  }
)

export const Playground = playground(
  "label",
  ["Label"],
  { children: "Driver" },
  (args) => <Label {...args} />
)
