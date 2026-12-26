import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { example, playground } from "./story"

export default { title: "Tabs", parameters: { part: "tabs" } }

export const Default = example("tabs", "default")
export const Line = example("tabs", "line")
export const Disabled = example("tabs", "disabled")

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
