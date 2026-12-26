import { Progress } from "@/components/ui/progress"

export default function ProgressTones() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Progress tone="pink" value={80} aria-label="Health" />
      <Progress tone="violet" value={35} aria-label="Focus" />
      <Progress tone="yellow" value={60} aria-label="Money" />
      <Progress tone="green" value={45} aria-label="Nature" />
      <Progress tone="blue" value={70} aria-label="Energy" />
      <Progress tone="aqua" value={55} aria-label="Air" />
    </div>
  )
}
