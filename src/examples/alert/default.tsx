import { Alert, AlertTitle } from "@/components/ui/alert"

export default function AlertDefault() {
  return (
    <Alert variant="destructive" className="mx-auto w-fit">
      <AlertTitle>Turn missed</AlertTitle>
    </Alert>
  )
}
