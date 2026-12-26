import { CarIcon, MapIcon, RouteIcon, UserIcon } from "lucide-react"

import { List, ListItem } from "@/components/ui/list"

export default function ListDefault() {
  return (
    <nav aria-label="Trip" className="w-full max-w-sm">
      <List>
        <ListItem
          render={<a href="#map" />}
          icon={<MapIcon />}
          aria-current="page"
        >
          Map
        </ListItem>
        <ListItem render={<a href="#trips" />} icon={<RouteIcon />} detail="3">
          Trips
        </ListItem>
        <ListItem render={<a href="#garage" />} icon={<CarIcon />}>
          Garage
        </ListItem>
        <ListItem render={<a href="#profile" />} icon={<UserIcon />}>
          Profile
        </ListItem>
      </List>
    </nav>
  )
}
