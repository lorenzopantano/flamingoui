import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonInlineIcon() {
  return (
    <Button>
      <PlusIcon data-icon="inline-start" /> Add stop
    </Button>
  )
}
