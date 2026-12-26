import { expect } from "storybook/test"

import { Objective, type ObjectiveTone } from "@/components/ui/objective"
import { example, playground, settled } from "./story"

export default { title: "Objective", parameters: { part: "objective" } }

export const Default = example("objective", "default", async ({ canvas }) => {
  await expect(canvas.getByRole("status")).toHaveTextContent("Go to the port.")
  await expect(canvas.getByText("the port").tagName).toBe("STRONG")
})
export const Kinds = example(
  "objective",
  "kinds",
  async ({ canvas, userEvent }) => {
    const status = canvas.getByRole("status")
    const before = getComputedStyle(canvas.getByText("the port")).color
    await userEvent.click(canvas.getByRole("button", { name: "Heist" }))
    // The same element, so that screen readers notice the new text.
    await expect(canvas.getByRole("status")).toBe(status)
    await expect(status).toHaveTextContent("Get into the vault.")
    await expect(
      getComputedStyle(canvas.getByText("the vault")).color
    ).not.toBe(before)
    await settled()
  }
)
export const Background = example(
  "objective",
  "background",
  async ({ canvas }) => {
    await expect(
      getComputedStyle(canvas.getByRole("status")).backgroundImage
    ).toMatch(/gradient/)
  }
)
export const Two = example("objective", "two", async ({ canvas }) => {
  const colour = (text: string) =>
    getComputedStyle(canvas.getByText(text)).color
  await expect(colour("your friend")).not.toBe(colour("the lighthouse"))
})
export const Text = example("objective", "text", async ({ canvas }) => {
  await expect(canvas.getByText("zum Hafen").tagName).toBe("STRONG")
  await expect(canvas.queryByText(/\*/)).toBeNull()
})

export const Playground = playground(
  "objective",
  ["Objective"],
  {
    tone: "pink" as ObjectiveTone,
    text: "Go to *the port*.",
    background: false,
  },
  (args) => <Objective {...args} />
)
