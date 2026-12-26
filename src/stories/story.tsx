import * as React from "react"
import type { ArgTypes, StoryObj } from "@storybook/react-vite"
import { ArrowRightIcon, MapPinIcon, Trash2Icon } from "lucide-react"

import allProps from "@/docs/props.json"
import { docs } from "@/docs"
import { renderExample } from "@/examples"
import { getSource } from "@/examples/sources"

type Story = StoryObj<Record<string, unknown>>

/** Waits until everything has faded in or out, before looking at it. */
export const settled = () =>
  Promise.allSettled(document.getAnimations().map((a) => a.finished))

/** An example of the website as a story, with what to test about it. */
export function example(part: string, name: string, play?: Story["play"]) {
  const note = docs[part].examples.find((e) => e.name === name)?.note
  return {
    render: () => renderExample(part, name),
    parameters: {
      example: name,
      controls: { disable: true },
      docs: {
        source: { code: getSource(part, name), language: "tsx" },
        description: { story: note },
      },
    },
    play,
  } satisfies Story
}

const ICONS = {
  None: undefined,
  Arrow: <ArrowRightIcon />,
  Pin: <MapPinIcon />,
  Bin: <Trash2Icon />,
}

type Prop = { name: string; type: string; description: string; from: string }

function controlOf({ name, type }: Prop) {
  // `icon` takes an element, which cannot be typed into a field.
  if (name === "icon")
    return { options: Object.keys(ICONS), mapping: ICONS, control: "select" }
  if (type.includes("=>")) return { action: name, control: false }
  if (type.startsWith("readonly")) return { control: "object" }
  if (type.startsWith('"'))
    return {
      options: [...type.matchAll(/"([^"]+)"/g)].map((match) => match[1]),
      control: "select",
    }
  return { control: type === "boolean" || type === "number" ? type : "text" }
}

/** A story with a control for every prop of our own, and what to test. */
export function playground<Args extends Record<string, unknown>>(
  part: string,
  components: string[],
  args: Args,
  render: (args: Args) => React.ReactElement,
  play?: Story["play"]
) {
  const props = (allProps as Record<string, { name: string; props: Prop[] }[]>)[
    part
  ]
    .filter((component) => components.includes(component.name))
    .flatMap((component) => component.props)
  const own = props.filter((prop) => prop.from === "own")
  const base = props.filter((prop) => prop.from !== "own" && prop.name in args)
  return {
    args,
    argTypes: Object.fromEntries(
      [...own, ...base].map((prop) => [
        prop.name,
        {
          description: prop.description,
          table: { type: { summary: prop.type } },
          ...controlOf(prop),
        },
      ])
    ) as ArgTypes,
    parameters: { playground: true },
    render: (args: Record<string, unknown>) => render(args as Args),
    play,
  } satisfies Story
}
