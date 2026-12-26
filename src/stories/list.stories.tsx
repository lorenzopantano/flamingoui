import { MapIcon } from "lucide-react"
import { expect } from "storybook/test"

import { List, ListItem } from "@/components/ui/list"
import { example, playground } from "./story"

export default { title: "List", parameters: { part: "list" } }

const image = (element: Element) => getComputedStyle(element).backgroundImage

export const Default = example("list", "default", async ({ canvas }) => {
  const map = canvas.getByRole("link", { name: "Map" })
  const trips = canvas.getByRole("link", { name: "Trips 3" })
  await expect(map).toHaveAttribute("aria-current", "page")
  await expect(image(map)).not.toBe(image(trips))
  await expect(canvas.getAllByRole("listitem")).toHaveLength(4)
})
export const Actions = example(
  "list",
  "actions",
  async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "Night drive loaded"
    )
    await expect(canvas.getByRole("button", { name: /Third/ })).toBeDisabled()
  }
)
export const Choose = example(
  "list",
  "choose",
  async ({ canvas, userEvent }) => {
    const row = (name: RegExp) => canvas.getByRole("radio", { name })
    await userEvent.tab()
    await expect(row(/Car/)).toHaveFocus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(row(/Bike/)).toBeChecked()
    await userEvent.click(canvas.getByText("On foot"))
    await expect(row(/On foot/)).toBeChecked()
    await expect(row(/Bike/)).not.toBeChecked()
    await expect(image(row(/On foot/))).not.toBe(image(row(/Bike/)))
  }
)

export const Playground = playground(
  "list",
  ["ListItem"],
  { icon: "Pin", detail: "12 km", children: "Lighthouse", disabled: false },
  ({ icon, ...args }) => (
    <List aria-label="Places" className="max-w-sm">
      <ListItem icon={icon} {...args} />
      <ListItem icon={<MapIcon />} aria-current="true">
        You are here
      </ListItem>
    </List>
  )
)
