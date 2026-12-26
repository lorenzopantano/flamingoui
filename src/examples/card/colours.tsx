import {
  AnchorIcon,
  LandmarkIcon,
  MusicIcon,
  TrophyIcon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardIcon,
  CardTitle,
} from "@/components/ui/card"

const cards = [
  ["pink", AnchorIcon, "Meet at the pier", "Story"],
  ["violet", MusicIcon, "Night market", "Event"],
  ["yellow", LandmarkIcon, "Old lighthouse", "Place"],
  ["green", WrenchIcon, "Harbour garage", "Shop"],
  ["blue", TrophyIcon, "Coast rally", "Race"],
  ["aqua", UsersIcon, "Ride together", "Friends"],
] as const

export default function CardColours() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map(([variant, Icon, title, kind]) => (
        <Card key={variant} variant={variant}>
          <CardHeader>
            <CardIcon>
              <Icon />
            </CardIcon>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{kind}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
