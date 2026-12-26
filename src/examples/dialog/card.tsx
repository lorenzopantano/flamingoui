import { LandmarkIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CardStat, CardStats } from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function DialogCard() {
  return (
    <Dialog>
      <DialogTrigger render={<Button className="w-fit" />}>
        Show the lighthouse
      </DialogTrigger>
      <DialogContent variant="card" tone="yellow">
        <DialogHeader>
          <DialogMedia>
            <LandmarkIcon />
          </DialogMedia>
          <DialogTitle>Old lighthouse</DialogTitle>
          <DialogDescription>
            Three viewpoints and a café. The stairs are open until sunset.
          </DialogDescription>
        </DialogHeader>
        <CardStats className="m-0 p-0">
          <CardStat label="Distance">12 km</CardStat>
          <CardStat label="Traffic" tone="positive">
            Quiet
          </CardStat>
        </CardStats>
        <DialogFooter showCloseButton>
          <DialogClose render={<Button />}>Go there</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
