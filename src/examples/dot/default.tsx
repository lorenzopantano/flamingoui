import { Dot } from "@/components/ui/dot"

export default function DotDefault() {
  return (
    <span className="flex items-center gap-2">
      Messages <Dot label="New" />
    </span>
  )
}
