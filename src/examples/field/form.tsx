import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export default function FieldForm() {
  return (
    <form
      className="w-full max-w-xl"
      onSubmit={(event) => event.preventDefault()}
    >
      <FieldSet>
        <FieldLegend>Plan a trip</FieldLegend>
        <FieldGroup>
          <Field orientation="responsive">
            <FieldLabel htmlFor="from">From</FieldLabel>
            <Input id="from" defaultValue="Harbour" />
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="to">To</FieldLabel>
            <Input id="to" placeholder="Place or address" />
          </Field>
          <FieldSeparator />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="scenic">Scenic route</FieldLabel>
              <FieldDescription id="scenic-help">
                Follows the coast where it can.
              </FieldDescription>
            </FieldContent>
            <Switch id="scenic" aria-describedby="scenic-help" />
          </Field>
          <Button type="submit" className="self-end">
            Start
          </Button>
        </FieldGroup>
      </FieldSet>
    </form>
  )
}
