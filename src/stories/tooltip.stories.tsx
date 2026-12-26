import { expect, screen, waitFor } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { example, playground, settled } from "./story"

export default { title: "Tooltip", parameters: { part: "tooltip" } }

export const Default = example(
  "tooltip",
  "default",
  async ({ canvas, step, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Show where I am" })
    await step("Shows on focus", async () => {
      await userEvent.tab()
      await expect(button).toHaveFocus()
      await expect(await screen.findByText("Show where I am")).toBeVisible()
      await settled()
    })
    await step("Escape hides it, and focus stays", async () => {
      await userEvent.keyboard("{Escape}")
      await waitFor(() =>
        expect(screen.queryByText("Show where I am")).toBeNull()
      )
      await expect(button).toHaveFocus()
    })
  }
)
export const Sides = example("tooltip", "sides")
export const Shortcut = example(
  "tooltip",
  "shortcut",
  async ({ userEvent }) => {
    await userEvent.tab()
    await screen.findByText(/Opens the map/)
    await settled()
  }
)

export const Sizes = example("tooltip", "sizes")

export const Playground = playground(
  "tooltip",
  ["TooltipContent"],
  {
    side: "top" as "top" | "right" | "bottom" | "left",
    sideOffset: 6,
    size: "default" as "default" | "lg",
    children: "Opens the map",
  },
  (args) => (
    <TooltipProvider>
      <div className="grid min-h-40 place-items-center">
        <Tooltip>
          <TooltipTrigger render={<Button />}>Map</TooltipTrigger>
          <TooltipContent {...args} />
        </Tooltip>
      </div>
    </TooltipProvider>
  )
)
