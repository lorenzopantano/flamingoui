import {
  SettingList,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"

export default function SettingRowDisabled() {
  return (
    <SettingList>
      <SettingSwitch label="Offline maps" />
      <SettingSelect label="Voice" options={["Calm", "Bright"]} disabled />
      <SettingSwitch label="Live traffic (no connection)" disabled />
    </SettingList>
  )
}
