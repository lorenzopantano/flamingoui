import * as React from "react"
import { expect } from "storybook/test"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { example, playground } from "./story"

export default { title: "Field", parameters: { part: "field" } }

export const Default = example("field", "default", async ({ canvas }) => {
  await expect(
    canvas.getByRole("textbox", { name: "Name of the trip" })
  ).toHaveAccessibleDescription("Everyone in the car can see it.")
})
export const WithError = example(
  "field",
  "error",
  async ({ canvas, step, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Passengers" })
    const save = canvas.getByRole("button", { name: "Save" })
    await step("Still wrong: back to the field", async () => {
      await userEvent.click(save)
      await expect(input).toHaveFocus()
      await expect(input).toBeInvalid()
      await expect(input).toHaveAccessibleDescription(/from 1 to 8/)
    })
    await step("Right: the error goes away", async () => {
      await userEvent.clear(input)
      await userEvent.type(input, "4{Enter}")
      await expect(canvas.queryByRole("alert")).toBeNull()
      await expect(input).toBeValid()
    })
  }
)
export const Form = example("field", "form", async ({ canvas, userEvent }) => {
  await expect(
    canvas.getByRole("group", { name: "Plan a trip" })
  ).toBeInTheDocument()
  await userEvent.click(canvas.getByText("Scenic route"))
  const scenic = canvas.getByRole("switch", { name: "Scenic route" })
  await expect(scenic).toBeChecked()
  await expect(scenic).toHaveAccessibleDescription(/coast/)
})
export const Disabled = example("field", "disabled", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox")).toBeDisabled()
})

export const Playground = playground(
  "field",
  ["Field", "FieldError"],
  {
    orientation: "vertical" as React.ComponentProps<
      typeof Field
    >["orientation"],
    errors: [
      { message: "Enter a place." },
      { message: "Enter a place." },
      { message: "Use at least 3 letters." },
    ],
  },
  ({ orientation, errors }) => (
    <FieldGroup className="max-w-xl">
      <Field orientation={orientation}>
        <FieldLabel htmlFor="playground">Place</FieldLabel>
        <Input
          id="playground"
          aria-invalid={errors.length > 0}
          aria-describedby="playground-help playground-error"
        />
      </Field>
      <FieldDescription id="playground-help">
        A town, a beach or an address.
      </FieldDescription>
      <FieldError id="playground-error" errors={errors} />
    </FieldGroup>
  ),
  async ({ canvas }) => {
    // The message that is there twice is shown once.
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2)
  }
)
