import { expect } from "storybook/test"

import { Switch } from "@/components/ui/switch"
import { example, playground } from "./story"

export default { title: "Switch", parameters: { part: "switch" } }

export const Default = example(
  "switch",
  "default",
  async ({ canvas, userEvent }) => {
    const control = canvas.getByRole("switch", { name: "Show traffic" })
    await expect(control).toBeChecked()
    await userEvent.tab()
    await userEvent.keyboard(" ")
    await expect(control).not.toBeChecked()
    await userEvent.click(canvas.getByText("Show traffic"))
    await expect(control).toBeChecked()
  }
)
export const Sizes = example("switch", "sizes")
export const Disabled = example("switch", "disabled")

export const Playground = playground(
  "switch",
  ["Switch"],
  { size: "default" as "default" | "sm", disabled: false },
  (args) => <Switch aria-label="Traffic" {...args} />
)
