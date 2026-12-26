import * as React from "react"
import {
  Canvas,
  Controls,
  DocsContainer,
  Heading,
  Markdown,
  Subheading,
  Subtitle,
  Title,
  useOf,
  type DocsContainerProps,
} from "@storybook/addon-docs/blocks"
import { create } from "storybook/theming"

import { docs } from "@/docs"
import allProps from "@/docs/props.json"
import { useTheme } from "@/site/theme"

/** The colours and fonts of `src/index.css`, for the pages with documentation. */
export function DocsTheme(props: React.PropsWithChildren<DocsContainerProps>) {
  const base = useTheme()
  const theme = React.useMemo(() => {
    const style = getComputedStyle(document.documentElement)
    const colour = (name: string) => style.getPropertyValue(`--${name}`).trim()
    return create({
      base,
      fontBase: '"Outfit Variable", sans-serif',
      appBg: colour("background"),
      appContentBg: colour("background"),
      appPreviewBg: colour("background"),
      appBorderColor: colour("border"),
      appBorderRadius: 0,
      barBg: colour("card"),
      barTextColor: colour("muted-foreground"),
      barSelectedColor: colour("primary"),
      barHoverColor: colour("primary"),
      colorPrimary: colour("primary"),
      colorSecondary: colour("primary"),
      textColor: colour("foreground"),
      textMutedColor: colour("muted-foreground"),
      inputBg: colour("card"),
      inputBorder: colour("input"),
      inputTextColor: colour("foreground"),
      inputBorderRadius: 0,
    })
  }, [base])
  return <DocsContainer {...props} theme={theme} />
}

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n")
const cell = (text: string) => text.replaceAll("|", "\\|")
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows]
    .map((row) => `| ${row.map(cell).join(" | ")} |`)
    .join("\n")

type Component = (typeof allProps)["button"][number]

function Props({ name, description, props }: Component) {
  const rows = props.map((prop) => [
    `\`${prop.name}\`${prop.required ? " (required)" : ""}`,
    `\`${prop.type}\``,
    "default" in prop && prop.default ? `\`${prop.default}\`` : "",
    prop.description,
  ])
  const own = rows.filter((_, i) => props[i].from === "own")
  const others = rows.filter((_, i) => props[i].from !== "own")
  const head = ["Prop", "Type", "Default", "Description"]
  return (
    <>
      <Subheading>{name}</Subheading>
      <Markdown>
        {[description, own.length > 0 ? table(head, own) : ""].join("\n\n")}
      </Markdown>
      {others.length > 0 && (
        <details>
          <summary>{others.length} props from Base UI</summary>
          <Markdown>{table(head, others)}</Markdown>
        </details>
      )}
      {rows.length === 0 && (
        <Markdown>Takes the props of the HTML element it draws.</Markdown>
      )}
    </>
  )
}

/** The page of a component on the website, made with Storybook's own blocks. */
export function DocsPage() {
  const { csfFile, preparedMeta } = useOf("meta", ["meta"])
  const stories = Object.values(csfFile.stories)
  const part: string = preparedMeta.parameters.part
  const doc = docs[part]
  const storyOf = (example: string) => {
    const story = stories.find((s) => s.parameters?.example === example)
    if (!story) throw new Error(`No story for ${part}/${example}`)
    return story.moduleExport
  }
  const [main, ...others] = doc.examples
  const playgrounds = stories.filter((s) => s.parameters?.playground)
  return (
    <>
      <Title>{doc.title}</Title>
      <Subtitle>{doc.summary}</Subtitle>
      <Canvas of={storyOf(main.name)} />

      <Heading>Try the props</Heading>
      {playgrounds.map((story) => (
        <React.Fragment key={story.id}>
          <Canvas of={story.moduleExport} sourceState="none" />
          <Controls of={story.moduleExport} />
        </React.Fragment>
      ))}

      <Heading>When to use it</Heading>
      <Markdown>{list(doc.use)}</Markdown>
      <Subheading>When not to</Subheading>
      <Markdown>{list(doc.avoid)}</Markdown>

      <Heading>Examples</Heading>
      {others.map(({ name, title, note }) => (
        <React.Fragment key={name}>
          <Subheading>{title}</Subheading>
          {note && <Markdown>{note}</Markdown>}
          <Canvas of={storyOf(name)} />
        </React.Fragment>
      ))}

      <Heading>Keyboard and behaviour</Heading>
      {doc.keyboard.length > 0 && (
        <Markdown>
          {table(
            ["Key", "What it does"],
            doc.keyboard.map(({ keys, does }) => [keys.join(" "), does])
          )}
        </Markdown>
      )}
      <Markdown>{list(doc.behaviours)}</Markdown>

      <Heading>Props</Heading>
      {(allProps as unknown as Record<string, Component[]>)[part].map(
        (component) => (
          <Props key={component.name} {...component} />
        )
      )}

      <Heading>Styling</Heading>
      <Markdown>
        {table(
          ["Element", "Attribute", "Meaning"],
          doc.attributes.map(({ on, name, meaning }) => [
            `\`data-slot="${on}"\``,
            `\`${name}\``,
            meaning,
          ])
        )}
      </Markdown>
    </>
  )
}
