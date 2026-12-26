import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputTypes() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <Label htmlFor="day">Day</Label>
        <Input id="day" type="date" defaultValue="2027-06-21" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="seats">Seats</Label>
        <Input id="seats" type="number" min={1} max={8} defaultValue={2} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="photo">Photo</Label>
        <Input id="photo" type="file" />
      </div>
    </div>
  )
}
