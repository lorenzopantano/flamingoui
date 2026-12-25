import {
  SettingList,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"

export default function SettingRowKeepSelected() {
  return (
    <SettingList keepSelected>
      <SettingSelect label="Units" options={["Kilometres", "Miles"]} />
      <SettingSwitch label="Night colours" />
    </SettingList>
  )
}
