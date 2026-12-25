import { HoldButton } from "@/components/ui/hold-button"

export default function HoldButtonDisabled() {
  return (
    <HoldButton disabled onConfirm={() => {}}>
      Hold to save
    </HoldButton>
  )
}
