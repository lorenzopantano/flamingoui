import {
  SettingDescription,
  SettingList,
  SettingMenu,
  SettingSelect,
  SettingSwitch,
} from "@/components/ui/setting-row"

export default function SettingRowDescription() {
  return (
    <SettingMenu>
      <SettingList>
        <SettingSelect
          label="Route"
          options={["Fastest", "Scenic"]}
          description={
            <>
              <b>Fastest</b> takes the highway. <b>Scenic</b> follows the coast
              where it can.
            </>
          }
        />
        <SettingSwitch
          label="Avoid tolls"
          description="Leaves out roads and bridges you have to pay for."
        />
        <SettingSwitch
          label="Voice"
          description="Reads out every turn."
          defaultChecked
        />
      </SettingList>
      <SettingDescription className="min-h-32" />
    </SettingMenu>
  )
}
