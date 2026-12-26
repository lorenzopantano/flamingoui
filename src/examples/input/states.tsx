import { Input } from "@/components/ui/input"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Input aria-label="Empty" placeholder="Empty" />
      <Input aria-label="Filled" defaultValue="Harbour road 12" />
      <Input aria-label="Wrong" aria-invalid defaultValue="Harbour road -1" />
      <Input aria-label="Disabled" disabled defaultValue="Cannot be changed" />
    </div>
  )
}
