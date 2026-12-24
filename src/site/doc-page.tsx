import * as React from "react"

import { CopyButton } from "@/site/copy-button"

export type Heading = { id: string; title: string }

/** A page of the documentation: its title, the text and "On this page". */
export function DocPage(props: {
  title: string
  summary: string
  headings: Heading[]
  markdown: string
  children: React.ReactNode
}) {
  return (
    <>
      <main
        id="content"
        tabIndex={-1}
        className="min-w-0 flex-1 py-8 outline-none"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-12">
          <div className="bg-[linear-gradient(90deg,var(--primary),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat pb-5">
            <h1 className="font-heading text-5xl font-bold uppercase">
              {props.title}
            </h1>
            <p className="mt-2 mb-4 max-w-[60ch] text-lg text-muted-foreground">
              {props.summary}
            </p>
            <CopyButton text={props.markdown}>Copy as Markdown</CopyButton>
          </div>
          {props.children}
        </div>
      </main>
      <div className="sticky top-16 h-[calc(100dvh-4rem)] w-48 shrink-0 overflow-y-auto py-10 pl-1 max-xl:hidden">
        <nav aria-label="On this page">
          <h2 className="mb-2 font-heading text-lg font-bold uppercase">
            On this page
          </h2>
          <ul>
            {props.headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className="block py-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {heading.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
