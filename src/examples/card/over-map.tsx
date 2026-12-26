import { AnchorIcon } from "lucide-react"

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardTitle,
} from "@/components/ui/card"

export default function CardOverMap() {
  return (
    <div className="bg-[linear-gradient(115deg,#7c91af_35%,#c9ced6_35%_50%,#679a79_50%_70%,#c9ced6_70%)] p-4 sm:p-10">
      <Card variant="pink" className="mx-auto max-w-sm">
        <CardHeader>
          <CardIcon>
            <AnchorIcon />
          </CardIcon>
          <CardTitle>Meet at the pier</CardTitle>
          <CardDescription>
            Ask for Marta at the boat office before the last ferry leaves.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <span>Story</span>
          <span>1.2 km</span>
        </CardFooter>
      </Card>
    </div>
  )
}
