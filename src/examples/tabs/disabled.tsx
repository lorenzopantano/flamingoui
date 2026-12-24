import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="trip">
      <TabsList aria-label="Menu with a tab that is off">
        <TabsTrigger value="trip">Trip</TabsTrigger>
        <TabsTrigger value="look">Look</TabsTrigger>
        <TabsTrigger value="online" disabled>
          Online
        </TabsTrigger>
      </TabsList>
      <TabsContent value="trip">Three stops along the coast.</TabsContent>
      <TabsContent value="look">Colours and text size.</TabsContent>
    </Tabs>
  )
}
