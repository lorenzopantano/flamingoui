import { fn } from "storybook/test"

import {
  SettingDescription,
  SettingList,
  SettingMenu,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"
import { example, playground } from "./story"

export default { title: "Setting Row", parameters: { part: "setting-row" } }

export const Default = example("setting-row", "default")
export const Description = example("setting-row", "description")
export const KeepSelected = example("setting-row", "keep-selected")
export const Disabled = example("setting-row", "disabled")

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
