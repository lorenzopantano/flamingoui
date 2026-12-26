import * as React from "react"

import { Button } from "@/components/ui/button"
import { Objective, type ObjectiveTone } from "@/components/ui/objective"

// One place decides the colour of each kind of task.
const TONES = {
  main: "pink",
  side: "violet",
  heist: "yellow",
} satisfies Record<string, ObjectiveTone>

const TASKS = [
  { kind: "main", name: "Main", text: "Go to *the port*." },
  { kind: "side", name: "Side", text: "Bring the boat back to *Marta*." },
  { kind: "heist", name: "Heist", text: "Get into *the vault*." },
] as const

export default function ObjectiveKinds() {
  const [task, setTask] = React.useState<(typeof TASKS)[number]>(TASKS[0])

  return (
    <div className="grid gap-4">
      <div className="flex min-h-56 items-end bg-[linear-gradient(115deg,#7c91af_35%,#c9ced6_35%_50%,#679a79_50%_70%,#c9ced6_70%)] pb-6 dark:bg-[linear-gradient(115deg,#22336b_35%,#3a4668_35%_50%,#1f4a4a_50%_70%,#3a4668_70%)]">
        <Objective tone={TONES[task.kind]} text={task.text} />
      </div>
      <div className="flex flex-wrap gap-3">
        {TASKS.map((other) => (
          <Button
            key={other.kind}
            variant="secondary"
            size="sm"
            onClick={() => setTask(other)}
          >
            {other.name}
          </Button>
        ))}
      </div>
    </div>
  )
}
