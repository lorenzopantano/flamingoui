import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

const stats = [
  { name: "Speed", value: 7.2, average: 5 },
  { name: "Acceleration", value: 7.6, average: 5.5 },
  { name: "Grip", value: 1.9, average: 4.3 },
  { name: "Strength", value: 3, average: 3 },
]

export default function ProgressStats() {
  return (
    <div className="grid w-full max-w-sm gap-4 bg-film p-4">
      {stats.map(({ name, value, average }) => (
        <Progress
          key={name}
          value={value}
          max={10}
          mark={average}
          format={{ minimumFractionDigits: 1 }}
        >
          <ProgressLabel>{name}</ProgressLabel>
          <ProgressValue />
        </Progress>
      ))}
      <p>The line is the average car.</p>
    </div>
  )
}
