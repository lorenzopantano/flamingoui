import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { docs } from "@/docs"
import { getExample } from "@/examples"
import { PauseMenu } from "@/site/pause-menu"
import brand from "../brand.json"

function Section(props: {
  title: string
  about?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-3xl font-bold uppercase">
          {props.title}
        </h2>
        {props.about && (
          <p className="max-w-[60ch] text-muted-foreground">{props.about}</p>
        )}
      </div>
      {props.children}
    </section>
  )
}

/** Shows `code` in a text as code. */
function Text({ children }: { children: string }) {
  return children
    .split("`")
    .map((piece, i) => (i % 2 ? <code key={i}>{piece}</code> : piece))
}

function Example(props: {
  part: string
  name: string
  title: string
  note?: string
}) {
  const { Component, source } = getExample(props.part, props.name)
  return (
    <div className="flex flex-col gap-3">
      <div>
        <h3 className="font-heading text-xl font-bold uppercase">
          {props.title}
        </h3>
        {props.note && (
          <p className="max-w-[60ch] text-muted-foreground">
            <Text>{props.note}</Text>
          </p>
        )}
      </div>
      {/* A plain block, so that an example is not stretched. */}
      <div>
        <Component />
      </div>
      <details>
        <summary className="w-fit cursor-pointer text-sm text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-foreground">
          Code
        </summary>
        <pre
          tabIndex={0}
          className="mt-2 overflow-x-auto border bg-card p-4 text-sm focus-visible:outline-3 focus-visible:outline-foreground"
        >
          <code>{source}</code>
        </pre>
      </details>
    </div>
  )
}

const FAQ = [
  [
    "Is this from GTA?",
    "No. This is an independent project, inspired by the menus of open-world games. It is not affiliated with, endorsed by or sponsored by any game, studio or publisher.",
  ],
  ["Is it free?", "Yes, free and open source."],
  [
    "Does it work with my shadcn project?",
    "Yes. Variant and size names are the same, so existing buttons, tabs and switches keep working. Install the theme too, to get the colours and fonts.",
  ],
]

export function App() {
  const { theme, setTheme } = useTheme()
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-14 px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-5xl font-bold uppercase">
            {brand.name}
          </h1>
          <p className="text-lg">{brand.tagline}</p>
          <p className="text-muted-foreground">{brand.description}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme(dark ? "light" : "dark")}
        >
          {dark ? "Light" : "Dark"}
        </Button>
      </header>

      <PauseMenu />

      {Object.entries(docs).map(([part, { title, summary, examples }]) => (
        <Section key={part} title={title} about={summary}>
          {examples.map((example) => (
            <Example key={example.name} part={part} {...example} />
          ))}
        </Section>
      ))}

      <Section title="Questions">
        <dl className="flex max-w-[65ch] flex-col gap-5">
          {FAQ.map(([question, answer]) => (
            <div key={question}>
              <dt className="font-heading text-xl font-bold uppercase">
                {question}
              </dt>
              <dd className="text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </main>
  )
}

export default App
