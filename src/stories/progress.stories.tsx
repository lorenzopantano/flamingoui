import * as React from "react"
import { expect } from "storybook/test"

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { example, playground } from "./story"

export default { title: "Progress bar", parameters: { part: "progress" } }

export const Default = example("progress", "default", async ({ canvas }) => {
  const bar = canvas.getByRole("progressbar", { name: "Story" })
  await expect(bar).toHaveAttribute("aria-valuenow", "68")
  await expect(canvas.getByText("68%")).toBeVisible()
})
export const Unknown = example("progress", "unknown", async ({ canvas }) => {
  const bar = canvas.getByRole("progressbar", { name: "Loading the map" })
  await expect(bar).not.toHaveAttribute("aria-valuenow")
})
export const Stats = example("progress", "stats", async ({ canvas }) => {
  await expect(canvas.getByText("3.0")).toBeVisible()
  await expect(
    canvas.getByRole("progressbar", { name: "Speed" })
  ).toHaveAttribute("aria-valuemax", "10")
  const bar = canvas.getByRole("progressbar", { name: "Speed" })
  const track = bar.querySelector("[data-slot=progress-track]")!
  const mark = bar.querySelector("[data-slot=progress-mark]")!
  const whole = track.getBoundingClientRect()
  const line = mark.getBoundingClientRect()
  await expect((line.x + line.width / 2 - whole.x) / whole.width).toBeCloseTo(
    0.5,
    2
  )
})
export const Tones = example("progress", "tones")
export const Live = example(
  "progress",
  "live",
  async ({ canvas, userEvent }) => {
    const bar = canvas.getByRole("progressbar", { name: "Shells found" })
    await expect(bar).toHaveAttribute("aria-valuetext", "3 of 8")
    await userEvent.click(canvas.getByRole("button", { name: "Find one" }))
    await expect(bar).toHaveAttribute("aria-valuetext", "4 of 8")
    await expect(canvas.getByText("4 / 8")).toBeVisible()
  }
)

type ProgressProps = React.ComponentProps<typeof Progress>

export const Playground = playground(
  "progress",
  ["Progress"],
  { value: 40, max: 100, mark: 55, tone: "pink" as ProgressProps["tone"] },
  (args) => (
    <Progress {...args} className="max-w-sm">
      <ProgressLabel>Story</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
)
