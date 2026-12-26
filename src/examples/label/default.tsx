import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDefault() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="driver">Driver</Label>
      <Input id="driver" />
    </div>
  )
}
