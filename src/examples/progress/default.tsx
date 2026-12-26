import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

export default function ProgressDefault() {
  return (
    <Progress value={68} className="max-w-sm">
      <ProgressLabel>Story</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
