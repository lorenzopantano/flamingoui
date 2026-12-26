import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertWithAction() {
  return (
    <Alert>
      <AlertTitle>Trip not saved</AlertTitle>
      <AlertDescription>The connection was lost.</AlertDescription>
      <AlertAction>
        <Button size="sm">Try again</Button>
      </AlertAction>
    </Alert>
  )
}
