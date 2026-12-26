import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldDefault() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="trip">Name of the trip</FieldLabel>
      <Input id="trip" aria-describedby="trip-help" />
      <FieldDescription id="trip-help">
        Everyone in the car can see it.
      </FieldDescription>
    </Field>
  )
}
