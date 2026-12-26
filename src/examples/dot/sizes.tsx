import { Dot } from "@/components/ui/dot"

export default function DotSizes() {
  return (
    <div className="flex items-center gap-4">
      <Dot size="sm" />
      <Dot />
      <Dot size="lg" />
    </div>
  )
}
