import {
  useLoaderData,
  type LoaderFunctionArgs,
  type MetaArgs,
} from "react-router"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { docs } from "@/docs"
import { renderExample } from "@/examples"
import { Code } from "@/site/code"
import { loadPart, type ComponentProps } from "@/site/content.server"
import { DocPage } from "@/site/doc-page"
import { Install } from "@/site/install"
import { pageMeta } from "@/site/meta"
import { Text } from "@/site/text"

export function loader({ params }: LoaderFunctionArgs) {
  return loadPart(params.part!)
}

export function meta({ params, location }: MetaArgs) {
  const doc = docs[params.part!]
  return doc
    ? pageMeta(
        `${doc.title} for React and shadcn`,
        `${doc.summary} A free shadcn component in the style of an open-world game menu.`,
        location.pathname
      )
    : []
}

const HEADINGS = [
  ["installation", "Installation"],
  ["usage", "When to use it"],
  ["examples", "Examples"],
  ["behaviour", "Keyboard and behaviour"],
  ["props", "Props"],
  ["styling", "Styling"],
].map(([id, title]) => ({ id, title }))

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <h2
        id={id}
        className="scroll-mt-24 font-heading text-4xl leading-none font-medium text-title uppercase"
      >
        {HEADINGS.find((heading) => heading.id === id)!.title}
      </h2>
      {children}
    </section>
  )
}

function Example(props: { part: string; name: string; html: string }) {
  return (
    <Tabs defaultValue="preview" className="gap-3">
      <TabsList variant="line" aria-label="Preview or code">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent
        value="preview"
        keepMounted
        className="stage grid min-h-52 grid-cols-[minmax(0,1fr)] items-center p-5 sm:p-10"
      >
        {renderExample(props.part, props.name)}
      </TabsContent>
      <TabsContent value="code" keepMounted>
        <Code html={props.html} label="Code of the example" />
      </TabsContent>
    </Tabs>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-[65ch] list-disc flex-col gap-2 pl-5 marker:text-primary">
      {items.map((item) => (
        <li key={item}>
          <Text>{item}</Text>
        </li>
      ))}
    </ul>
  )
}

function Table(props: {
  label: string
  head: string[]
  rows: React.ReactNode[][]
}) {
  return (
    <div
      role="region"
      aria-label={props.label}
      tabIndex={0}
      className="overflow-x-auto focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            {props.head.map((title) => (
              <th
                key={title}
                scope="col"
                className="py-2 pr-4 font-heading text-base font-medium uppercase"
              >
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.rows.map((row, i) => (
            <tr key={i} className="border-b align-top">
              {row.map((content, j) => (
                <td key={j} className="py-3 pr-4">
                  {content}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PropsTable(props: { label: string; props: ComponentProps["props"] }) {
  return (
    <Table
      label={props.label}
      head={["Prop", "Type", "Description"]}
      rows={props.props.map((prop) => [
        <>
          <code className="font-bold whitespace-nowrap">{prop.name}</code>
          {prop.required && (
            <span className="block text-muted-foreground">Required</span>
          )}
        </>,
        <>
          <code className="block min-w-40 break-words">{prop.type}</code>
          {prop.default && (
            <span className="mt-1 block text-muted-foreground">
              Default <code>{prop.default}</code>
            </span>
          )}
        </>,
        <span className="block min-w-52">
          <Text>{prop.description}</Text>
        </span>,
      ])}
    />
  )
}

const summaryClass =
  "w-fit cursor-pointer text-muted-foreground hover:text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground"

export default function Part() {
  const data = useLoaderData<typeof loader>()
  const doc = docs[data.part]
  const [main, ...others] = doc.examples
  const withProps = data.components.filter((c) => c.props.length > 0)
  const plain = data.components.filter((c) => c.props.length === 0)

  return (
    // The key puts tabs and examples back to the start on every page.
    <DocPage
      key={data.part}
      title={doc.title}
      summary={doc.summary}
      headings={HEADINGS}
      markdown={data.markdown}
    >
      <Example
        part={data.part}
        name={main.name}
        html={data.examples[main.name]}
      />

      <Section id="installation">
        <Install commands={data.commands} />
        <details>
          <summary className={summaryClass}>Or add it by hand</summary>
          <div className="mt-4 flex flex-col gap-4">
            <p>
              You need a shadcn project with{" "}
              <Text>{"`cn` in `@/lib/utils`"}</Text>, and our colours from the
              installation page.
            </p>
            <Code html={data.packages} label="Packages" />
            {data.files.map((file) => (
              <div key={file.path} className="flex flex-col gap-2">
                <code>{file.path}</code>
                <Code html={file.html} label={file.path} />
              </div>
            ))}
          </div>
        </details>
      </Section>

      <Section id="usage">
        <List items={doc.use} />
        <h3 className="mt-2 font-heading text-2xl leading-tight font-medium uppercase">
          When not to
        </h3>
        <List items={doc.avoid} />
      </Section>

      <Section id="examples">
        {others.map((example) => (
          <div key={example.name} className="mb-6 flex flex-col gap-3">
            <h3
              id={example.name}
              className="scroll-mt-24 font-heading text-2xl leading-tight font-medium uppercase"
            >
              {example.title}
            </h3>
            {example.note && (
              <p className="max-w-[65ch]">
                <Text>{example.note}</Text>
              </p>
            )}
            <Example
              part={data.part}
              name={example.name}
              html={data.examples[example.name]}
            />
          </div>
        ))}
      </Section>

      <Section id="behaviour">
        {doc.keyboard.length > 0 && (
          <Table
            label="Keyboard"
            head={["Key", "What it does"]}
            rows={doc.keyboard.map(({ keys, does }) => [
              <span className="flex gap-1.5">
                {keys.map((key) => (
                  <kbd
                    key={key}
                    className="border border-film-edge bg-film px-2 py-0.5 font-sans"
                  >
                    {key}
                  </kbd>
                ))}
              </span>,
              <Text>{does}</Text>,
            ])}
          />
        )}
        <List items={doc.behaviours} />
      </Section>

      <Section id="props">
        {withProps.map(({ name, description, props }) => {
          const own = props.filter((prop) => prop.from === "own")
          const others = props.filter((prop) => prop.from !== "own")
          return (
            <div key={name} className="mb-4 flex flex-col gap-3">
              <h3>
                <code className="text-lg font-bold">{name}</code>
              </h3>
              {description && (
                <p className="max-w-[65ch]">
                  <Text>{description}</Text>
                </p>
              )}
              {own.length > 0 && (
                <PropsTable label={`Props of ${name}`} props={own} />
              )}
              {others.length > 0 && (
                <details>
                  <summary className={summaryClass}>
                    {others.length} props from Base UI
                  </summary>
                  <PropsTable
                    label={`Base UI props of ${name}`}
                    props={others}
                  />
                </details>
              )}
            </div>
          )
        })}
        {plain.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="font-heading text-2xl leading-tight font-medium uppercase">
              Without props of their own
            </h3>
            <p className="max-w-[65ch]">
              These take the props of the HTML element they draw.
            </p>
            <Table
              label="Components without props of their own"
              head={["Component", "What it is"]}
              rows={plain.map(({ name, description }) => [
                <code className="font-bold whitespace-nowrap">{name}</code>,
                <Text>{description}</Text>,
              ])}
            />
          </div>
        )}
      </Section>

      <Section id="styling">
        <p className="max-w-[65ch]">
          Every element has a <Text>{"`data-slot`"}</Text>, and attributes for
          its state. Use them in your CSS or Tailwind classes.
        </p>
        <Table
          label="Attributes for styling"
          head={["data-slot", "Attribute", "Meaning"]}
          rows={doc.attributes.map(({ on, name, meaning }) => [
            <code>{on}</code>,
            <code className="whitespace-nowrap">{name}</code>,
            <Text>{meaning}</Text>,
          ])}
        />
      </Section>
    </DocPage>
  )
}
