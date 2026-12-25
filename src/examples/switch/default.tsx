import { Switch } from "@/components/ui/switch"

export default function SwitchDefault() {
  return (
    <label className="flex items-center gap-3">
      <Switch defaultChecked />
      Show traffic
    </label>
  )
}
