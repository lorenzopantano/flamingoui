import * as React from "react"
import { BikeIcon, CarIcon, FootprintsIcon } from "lucide-react"

import { ListRadioGroup, ListRadioItem } from "@/components/ui/list"

export default function ListChoose() {
  const [way, setWay] = React.useState("car")

  return (
    <ListRadioGroup
      aria-label="How to get there"
      value={way}
      onValueChange={(value) => setWay(String(value))}
      className="w-full max-w-sm"
    >
      <ListRadioItem value="car" icon={<CarIcon />} detail="12 min">
        Car
      </ListRadioItem>
      <ListRadioItem value="bike" icon={<BikeIcon />} detail="35 min">
        Bike
      </ListRadioItem>
      <ListRadioItem value="walk" icon={<FootprintsIcon />} detail="2 h">
        On foot
      </ListRadioItem>
    </ListRadioGroup>
  )
}
