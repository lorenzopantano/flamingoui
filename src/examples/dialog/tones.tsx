import { MapPinIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const PLACES = [
  { tone: "pink", name: "Pink", title: "Party" },
  { tone: "violet", name: "Violet", title: "Cinema" },
  { tone: "yellow", name: "Yellow", title: "Viewpoint" },
  { tone: "green", name: "Green", title: "Park" },
  { tone: "blue", name: "Blue", title: "Harbour" },
  { tone: "aqua", name: "Light blue", title: "Beach" },
] as const

export default function DialogTones() {
  return (
    <div className="flex flex-wrap gap-3">
      {PLACES.map(({ tone, name, title }) => (
        <Dialog key={tone}>
          <DialogTrigger render={<Button variant="secondary" size="sm" />}>
            {name}
          </DialogTrigger>
          <DialogContent variant="card" tone={tone}>
            <DialogHeader>
              <DialogMedia>
                <MapPinIcon />
              </DialogMedia>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>
                Ten minutes away. Open until midnight.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}
