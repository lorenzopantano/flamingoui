import { Objective, ObjectiveTarget } from "@/components/ui/objective"

export default function ObjectiveTwo() {
  return (
    <Objective tone="pink">
      Take <ObjectiveTarget tone="aqua">your friend</ObjectiveTarget> to{" "}
      <ObjectiveTarget>the lighthouse</ObjectiveTarget>.
    </Objective>
  )
}
