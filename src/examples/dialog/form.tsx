import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function DialogForm() {
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("Weekend trip")

  return (
    <div className="flex flex-wrap items-center gap-4">
      <p>{name}</p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="secondary" />}>
          Rename
        </DialogTrigger>
        <DialogContent>
          <form
            className="grid gap-6"
            onSubmit={(event) => {
              event.preventDefault()
              setName(String(new FormData(event.currentTarget).get("name")))
              setOpen(false)
            }}
          >
            <DialogHeader>
              <DialogTitle>Rename the trip</DialogTitle>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="trip-name">Name</FieldLabel>
              <Input id="trip-name" name="name" defaultValue={name} required />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" />}>
                Cancel
              </DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
