import { Objective } from "@/components/ui/objective"

const TEXTS = {
  en: "Go to *the port* before sunset.",
  it: "Vai *al porto* prima del tramonto.",
  de: "Fahr vor Sonnenuntergang *zum Hafen*.",
}

export default function ObjectiveText() {
  return (
    <div className="grid gap-4">
      {Object.entries(TEXTS).map(([language, text]) => (
        <Objective key={language} lang={language} tone="yellow" text={text} />
      ))}
    </div>
  )
}
