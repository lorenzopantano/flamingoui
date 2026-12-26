import { LocateFixedIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipDefault() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="accent"
            size="icon"
            shape="round"
            aria-label="Show where I am"
          />
        }
      >
        <LocateFixedIcon />
      </TooltipTrigger>
      <TooltipContent side="right">Show where I am</TooltipContent>
    </Tooltip>
  )
}
