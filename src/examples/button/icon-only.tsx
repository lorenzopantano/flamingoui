import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LocateFixedIcon,
  PlusIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonIconOnly() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button
        variant="accent"
        size="icon-lg"
        shape="round"
        aria-label="Previous"
      >
        <ChevronLeftIcon />
      </Button>
      <Button variant="accent" size="icon" shape="round" aria-label="Confirm">
        <CheckIcon />
      </Button>
      <Button variant="accent" size="icon" shape="round" aria-label="Close">
        <XIcon />
      </Button>
      <Button
        variant="accent"
        size="icon-sm"
        shape="round"
        aria-label="Find me"
      >
        <LocateFixedIcon />
      </Button>
      <Button variant="accent" size="icon-xs" shape="round" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button size="icon" shape="round" aria-label="Add in pink">
        <PlusIcon />
      </Button>
      <Button size="icon" aria-label="Add stop">
        <PlusIcon />
      </Button>
      <Button variant="accent" size="icon" aria-label="Next">
        <ChevronRightIcon />
      </Button>
    </div>
  )
}
