import { expect } from "storybook/test"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { example, playground } from "./story"

export default { title: "Tabs", parameters: { part: "tabs" } }

export const Default = example(
  "tabs",
  "default",
  async ({ canvas, userEvent }) => {
    const look = canvas.getByRole("tab", { name: "Look" })
    await userEvent.tab()
    await expect(canvas.getByRole("tab", { name: "Trip" })).toHaveFocus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(look).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(look).toHaveAttribute("aria-selected", "true")
    const panel = await canvas.findByRole("tabpanel", { name: "Look" })
    await expect(panel).toHaveTextContent("Colours and text size.")
  }
)
export const Line = example("tabs", "line")
export const Disabled = example("tabs", "disabled", async ({ canvas }) => {
  await expect(canvas.getByRole("tab", { name: "Online" })).toHaveAttribute(
    "aria-disabled",
    "true"
  )
})

export const Playground = playground(
  "tabs",
  ["TabsList"],
  { variant: "default" as "default" | "line" },
  ({ variant }) => (
    <Tabs defaultValue="trip">
      <TabsList aria-label="Menu" variant={variant}>
        <TabsTrigger value="trip">Trip</TabsTrigger>
        <TabsTrigger value="look">Look</TabsTrigger>
        <TabsTrigger value="alerts">Alerts</TabsTrigger>
      </TabsList>
      <TabsContent value="trip">Three stops along the coast.</TabsContent>
      <TabsContent value="look">Colours and text size.</TabsContent>
      <TabsContent value="alerts">What you hear about on the way.</TabsContent>
    </Tabs>
  )
)
