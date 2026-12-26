import * as React from "react"
import { FuelIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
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

export default function AlertDialogCard() {
  const [open, setOpen] = React.useState(false)

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={<Button variant="secondary" className="w-fit" />}
      >
        Skip the stop
      </AlertDialogTrigger>
      <AlertDialogContent variant="card" tone="pink">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <FuelIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Skip the last station?</AlertDialogTitle>
          <AlertDialogDescription>
            The next one is 90 km away, and you have fuel for 60.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Stop there</AlertDialogCancel>
          <AlertDialogAction onClick={() => setOpen(false)}>
            Skip it
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
