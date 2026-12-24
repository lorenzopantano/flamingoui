import { Switch } from "@/components/ui/switch"

export default function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex items-center gap-3">
        <Switch defaultChecked /> Default
      </label>
      <label className="flex items-center gap-3">
        <Switch size="sm" defaultChecked /> Small
      </label>
    </div>
  )
}
