import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const RULES = [
  "Meet at the harbour before sunrise. The group leaves on time.",
  "Fill the tank the evening before. The first station opens at eight.",
  "Keep to the coast road. The highway is closed for the rally.",
  "Stay behind the car in front of you, also at the lights.",
  "Stop at the lighthouse for a break of twenty minutes.",
  "Headlights stay on in the tunnel and on the long bridge.",
  "Wait at the next car park when you lose the others.",
  "Take your rubbish with you. The beach has no bins.",
  "The road back is your own choice, and so is the time.",
]

export default function DialogLong() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" className="w-fit" />}>
        Read the rules
      </DialogTrigger>
      <DialogContent className="sm:max-h-[28rem]">
        <DialogHeader>
          <DialogTitle>Rules of the drive</DialogTitle>
        </DialogHeader>
        <DialogBody tabIndex={0} role="region" aria-label="Rules">
          <ol className="grid list-decimal gap-4 pl-6">
            {RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
