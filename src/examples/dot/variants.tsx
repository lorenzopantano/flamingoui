import { Dot } from "@/components/ui/dot"

export default function DotVariants() {
  return (
    <div className="flex items-center gap-4">
      <Dot size="lg" />
      <Dot size="lg" variant="aqua" />
      <Dot size="lg" variant="destructive" />
    </div>
  )
}
