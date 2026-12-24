import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code } from "@/site/code"

export type Command = { manager: string; html: string }

/** The same command for every package manager. */
export function Install({ commands }: { commands: Command[] }) {
  return (
    <Tabs defaultValue={commands[0].manager} className="gap-3">
      <TabsList variant="line" aria-label="Package manager">
        {commands.map(({ manager }) => (
          <TabsTrigger key={manager} value={manager}>
            {manager}
          </TabsTrigger>
        ))}
      </TabsList>
      {commands.map(({ manager, html }) => (
        <TabsContent key={manager} value={manager} keepMounted>
          <Code html={html} label={`Command for ${manager}`} />
        </TabsContent>
      ))}
    </Tabs>
  )
}
