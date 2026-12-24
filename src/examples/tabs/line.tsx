import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsLine() {
  return (
    <Tabs defaultValue="food">
      <TabsList variant="line" aria-label="Places on the map">
        <TabsTrigger value="sights">Sights</TabsTrigger>
        <TabsTrigger value="food">Food</TabsTrigger>
        <TabsTrigger value="stays">Stays</TabsTrigger>
      </TabsList>
      <TabsContent value="sights">Lighthouse, pier and old town.</TabsContent>
      <TabsContent value="food">Six places to eat nearby.</TabsContent>
      <TabsContent value="stays">Two motels with a free room.</TabsContent>
    </Tabs>
  )
}
