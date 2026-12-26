import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipShortcut() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="secondary" className="w-fit" aria-keyshortcuts="M" />
        }
      >
        Map
      </TooltipTrigger>
      <TooltipContent>
        Opens the map <kbd>M</kbd>
      </TooltipContent>
    </Tooltip>
  )
}
