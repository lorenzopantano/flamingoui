import { InfoIcon, NavigationIcon, TriangleAlertIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertVariants() {
  return (
    <div className="flex flex-col gap-4">
      <Alert>
        <InfoIcon />
        <AlertTitle>Offline</AlertTitle>
        <AlertDescription>
          You see the map as it was this morning.
        </AlertDescription>
      </Alert>
      <Alert variant="notice">
        <NavigationIcon />
        <AlertTitle>New route</AlertTitle>
        <AlertDescription>The coast road is open again.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Bridge closed</AlertTitle>
        <AlertDescription>
          Take the ferry, or go round by the north.
        </AlertDescription>
      </Alert>
    </div>
  )
}
