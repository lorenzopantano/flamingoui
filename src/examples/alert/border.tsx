import { Alert, AlertTitle } from "@/components/ui/alert"

export default function AlertBorder() {
  return (
    <div className="flex flex-wrap gap-4">
      <Alert variant="destructive" className="w-fit">
        <AlertTitle>With a border</AlertTitle>
      </Alert>
      <Alert variant="destructive" border={false} className="w-fit">
        <AlertTitle>Without</AlertTitle>
      </Alert>
    </div>
  )
}
