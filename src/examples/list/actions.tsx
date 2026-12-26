import * as React from "react"

import { List, ListItem } from "@/components/ui/list"

export default function ListActions() {
  const [status, setStatus] = React.useState("Nothing chosen yet")

  return (
    <div className="grid w-full max-w-sm gap-4">
      <List aria-label="Start from">
        <ListItem detail="Today" onClick={() => setStatus("Coast road loaded")}>
          Coast road
        </ListItem>
        <ListItem
          detail="2 days ago"
          onClick={() => setStatus("Night drive loaded")}
        >
          Night drive
        </ListItem>
        <ListItem disabled detail="Empty">
          Third trip
        </ListItem>
      </List>
      <p role="status">{status}</p>
    </div>
  )
}
