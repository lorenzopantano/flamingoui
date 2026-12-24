import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDefault() {
  return (
    <Tabs defaultValue="trip">
      <TabsList aria-label="Menu">
        <TabsTrigger value="trip">Trip</TabsTrigger>
        <TabsTrigger value="look">Look</TabsTrigger>
        <TabsTrigger value="alerts">Alerts</TabsTrigger>
      </TabsList>
      <TabsContent value="trip">Three stops along the coast.</TabsContent>
      <TabsContent value="look">Colours and text size.</TabsContent>
      <TabsContent value="alerts">What you hear about on the way.</TabsContent>
    </Tabs>
  )
}
