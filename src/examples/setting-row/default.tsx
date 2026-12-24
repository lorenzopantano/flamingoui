import {
  SettingList,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"

export default function SettingRowDefault() {
  return (
    <SettingList>
      <SettingSelect
        label="Map icons"
        options={["Standard", "Large", "Hidden"]}
      />
      <SettingSwitch label="Traffic" defaultChecked />
    </SettingList>
  )
}
