import { Switch } from "@/components/ui/switch"

export default function SwitchDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex items-center gap-3">
        <Switch disabled /> Off
      </label>
      <label className="flex items-center gap-3">
        <Switch disabled defaultChecked /> On
      </label>
    </div>
  )
}
