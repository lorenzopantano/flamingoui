import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldErrorExample() {
  const [error, setError] = React.useState("Enter a whole number from 1 to 8.")

  return (
    <form
      noValidate
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault()
        const input = event.currentTarget.elements.namedItem("passengers")
        if (!(input instanceof HTMLInputElement)) return
        const right = /^[1-8]$/.test(input.value)
        setError(right ? "" : "Enter a whole number from 1 to 8.")
        if (!right) input.focus()
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!error}>
          <FieldLabel htmlFor="passengers">Passengers</FieldLabel>
          <Input
            id="passengers"
            name="passengers"
            inputMode="numeric"
            defaultValue="12"
            aria-invalid={!!error}
            aria-describedby={error ? "passengers-error" : undefined}
          />
          <FieldError id="passengers-error">{error}</FieldError>
        </Field>
        <Button type="submit" className="self-start">
          Save
        </Button>
      </FieldGroup>
    </form>
  )
}
