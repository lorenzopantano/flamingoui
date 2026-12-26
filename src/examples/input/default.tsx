import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputDefault() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="place">Place</Label>
      <Input id="place" placeholder="Lighthouse, beach, café" />
    </div>
  )
}
