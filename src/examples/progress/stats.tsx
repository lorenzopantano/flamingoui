import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

const stats = [
  { name: "Speed", value: 7.2, mark: 5 },
  { name: "Acceleration", value: 7.6, mark: 5.5 },
  { name: "Grip", value: 1.9, mark: 4.3 },
  { name: "Strength", value: 3, mark: 3 },
]

export default function ProgressStats() {
  return (
    <div className="grid w-full max-w-sm gap-4 bg-film p-4">
      {stats.map(({ name, value, mark }) => (
        <Progress
          key={name}
          value={value}
          max={10}
          mark={mark}
          format={{ minimumFractionDigits: 1 }}
        >
          <ProgressLabel>{name}</ProgressLabel>
          <ProgressValue />
        </Progress>
      ))}
    </div>
  )
}
