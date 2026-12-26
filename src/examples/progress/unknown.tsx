import { Progress, ProgressLabel } from "@/components/ui/progress"

export default function ProgressUnknown() {
  return (
    <Progress value={null} className="max-w-sm">
      <ProgressLabel>Loading the map</ProgressLabel>
    </Progress>
  )
}
