import * as React from "react"
import { Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { HoldButton } from "@/components/ui/hold-button"

export default function AlertDialogHold() {
  const [open, setOpen] = React.useState(false)
  const [status, setStatus] = React.useState("3 trips saved")

  return (
    <div className="flex flex-col items-start gap-3">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger render={<Button variant="destructive" />}>
          Delete all trips
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive text-destructive-foreground">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete all trips?</AlertDialogTitle>
            <AlertDialogDescription>
              Your 3 trips and their photos are gone for good.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep them</AlertDialogCancel>
            <HoldButton
              variant="destructive"
              icon={<Trash2Icon />}
              onConfirm={() => {
                setStatus("No trips saved")
                setOpen(false)
              }}
            >
              Hold to delete
            </HoldButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p role="status">{status}</p>
    </div>
  )
}
