import { expect, fn } from "storybook/test"

import {
  SettingDescription,
  SettingList,
  SettingMenu,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"
import { example, playground } from "./story"

export default { title: "Setting Row", parameters: { part: "setting-row" } }

export const Default = example(
  "setting-row",
  "default",
  async ({ canvas, step, userEvent }) => {
    const icons = canvas.getByRole("slider", { name: "Map icons" })
    const traffic = canvas.getByRole("switch", { name: "Traffic" })
    await step("Left and Right change the value, and wrap", async () => {
      await userEvent.tab()
      await expect(icons).toHaveFocus()
      await userEvent.keyboard("{ArrowRight}")
      await expect(icons).toHaveAttribute("aria-valuetext", "Large")
      await userEvent.keyboard("{ArrowLeft}{ArrowLeft}")
      await expect(icons).toHaveAttribute("aria-valuetext", "Hidden")
      await userEvent.keyboard("{Home}")
      await expect(icons).toHaveAttribute("aria-valuetext", "Standard")
      await userEvent.keyboard("{End}")
      await expect(icons).toHaveAttribute("aria-valuetext", "Hidden")
    })
    await step("Up and Down move between rows, and wrap", async () => {
      await userEvent.keyboard("{ArrowDown}")
      await expect(traffic).toHaveFocus()
      await userEvent.keyboard(" ")
      await expect(traffic).not.toBeChecked()
      await userEvent.keyboard("{ArrowDown}")
      await expect(icons).toHaveFocus()
      await userEvent.keyboard("{ArrowUp}")
      await expect(traffic).toHaveFocus()
    })
    await step("The arrows on the row work with a pointer", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Next" }))
      await expect(icons).toHaveAttribute("aria-valuetext", "Standard")
      await expect(icons).toHaveFocus()
    })
  }
)
export const Description = example(
  "setting-row",
  "description",
  async ({ canvas, canvasElement, userEvent }) => {
    const panel = canvasElement.querySelector("[data-slot=setting-description]")
    await expect(panel).toHaveTextContent("takes the highway")
    await userEvent.tab()
    await userEvent.keyboard("{ArrowDown}")
    await expect(panel).toHaveTextContent("Leaves out roads")
    await expect(
      canvas.getByRole("switch", { name: "Avoid tolls" })
    ).toHaveAccessibleDescription(/Leaves out roads/)
  }
)
export const KeepSelected = example(
  "setting-row",
  "keep-selected",
  async ({ canvas, canvasElement, userEvent }) => {
    const current = () =>
      canvasElement.querySelectorAll("[data-slot=setting-row][data-current]")
    await expect(current()).toHaveLength(1)
    await expect(current()[0]).toHaveTextContent("Units")
    await userEvent.click(canvas.getByRole("switch", { name: "Night colours" }))
    ;(document.activeElement as HTMLElement).blur()
    await expect(current()).toHaveLength(1)
    await expect(current()[0]).toHaveTextContent("Night colours")
  }
)
export const Disabled = example(
  "setting-row",
  "disabled",
  async ({ canvas, userEvent }) => {
    const offline = canvas.getByRole("switch", { name: "Offline maps" })
    const voice = canvas.getByRole("slider", { name: "Voice" })
    await userEvent.tab()
    await expect(offline).toHaveFocus()
    // Both other rows are disabled, so the arrows come back to this one.
    await userEvent.keyboard("{ArrowDown}")
    await expect(offline).toHaveFocus()
    await userEvent.keyboard("{ArrowUp}")
    await expect(offline).toHaveFocus()
    await expect(voice).toHaveAttribute("aria-disabled", "true")
    await expect(voice).toHaveAttribute("tabindex", "-1")
  }
)

export const Playground = playground(
  "setting-row",
  ["SettingList", "SettingSelect"],
  {
    keepSelected: true,
    label: "Route",
    description: "Scenic follows the coast where it can.",
    options: ["Fastest", "Scenic", "Shortest"],
    disabled: false,
    previousLabel: "Previous",
    nextLabel: "Next",
    onValueChange: fn(),
  },
  ({ keepSelected, ...args }) => (
    <SettingMenu>
      <SettingList keepSelected={keepSelected}>
        <SettingSelect {...args} />
      </SettingList>
      <SettingDescription className="min-h-32" />
    </SettingMenu>
  )
)

export const SwitchPlayground = playground(
  "setting-row",
  ["SettingSwitch"],
  {
    label: "Traffic",
    description: "Shows how busy the roads are.",
    size: "default" as "default" | "sm",
    disabled: false,
  },
  (args) => (
    <SettingMenu>
      <SettingList>
        <SettingSwitch {...args} />
      </SettingList>
      <SettingDescription className="min-h-32" />
    </SettingMenu>
  )
)
