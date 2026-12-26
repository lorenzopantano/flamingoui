import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldDisabled() {
  return (
    <Field data-disabled="true" className="max-w-sm">
      <FieldLabel htmlFor="plate">Number plate</FieldLabel>
      <Input
        id="plate"
        disabled
        defaultValue="PALM 27"
        aria-describedby="plate-help"
      />
      <FieldDescription id="plate-help">
        Comes from the car you chose.
      </FieldDescription>
    </Field>
  )
}
