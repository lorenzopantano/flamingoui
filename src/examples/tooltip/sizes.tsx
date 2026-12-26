import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipSizes() {
  return (
    <div className="flex flex-wrap gap-3">
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="sm" />}>
          Small
        </TooltipTrigger>
        <TooltipContent>Closed until noon</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="sm" />}>
          Large
        </TooltipTrigger>
        <TooltipContent size="lg">Closed until noon</TooltipContent>
      </Tooltip>
    </div>
  )
}
