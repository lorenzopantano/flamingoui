import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function DialogDefault() {
  return (
    <Dialog>
      <DialogTrigger render={<Button className="w-fit" />}>
        Show the route
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Coast road</DialogTitle>
          <DialogDescription>
            Two hours along the water, with a stop at the lighthouse. The last
            part has no petrol station.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <DialogClose render={<Button />}>Start</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
