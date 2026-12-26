import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { Link, useLocation } from "react-router"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/site/copy-button"
import { placeOf } from "@/site/pages"
import { focusRing } from "@/site/title-line"

export type Heading = { id: string; title: string }

/** A page of the documentation: its title, the text and "On this page". */
export function DocPage(props: {
  title: string
  summary: string
  headings: Heading[]
  markdown: string
  children: React.ReactNode
}) {
  const { here, previous, next } = placeOf(useLocation().pathname)
  return (
    <>
      <main
        id="content"
        tabIndex={-1}
        className="min-w-0 flex-1 py-10 outline-none"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <div>
            <p className="mb-3 font-heading text-lg font-medium uppercase">
              Docs
              <Slash />
              {here?.group}
            </p>
            <h1 className="font-heading text-6xl leading-[0.9] font-medium text-balance text-title uppercase sm:text-7xl">
              {props.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
              <p className="max-w-[52ch] text-lg sm:text-xl">{props.summary}</p>
              <CopyButton text={props.markdown}>Copy as Markdown</CopyButton>
            </div>
          </div>
          {/* Text sits on a dark panel: the gradient is too bright for it. */}
          <div className="flex flex-col gap-14 bg-background/92 px-4 py-8 max-sm:-mx-4 sm:p-8">
            {props.children}
          </div>
          <nav
            aria-label="Previous and next page"
            className="grid gap-4 sm:grid-cols-2"
          >
            {previous && (
              <Step to={previous.path} label="Previous" title={previous.title}>
                <ArrowLeftIcon aria-hidden="true" className="-order-1" />
              </Step>
            )}
            {next && (
              <Step
                to={next.path}
                label="Next"
                title={next.title}
                className="sm:col-start-2 sm:text-right"
              >
                <ArrowRightIcon aria-hidden="true" />
              </Step>
            )}
          </nav>
        </div>
      </main>
      <div className="sticky top-16 h-[calc(100dvh-4rem)] w-48 shrink-0 overflow-y-auto overscroll-contain py-10 pl-1 max-xl:hidden">
        <OnThisPage headings={props.headings} />
      </div>
    </>
  )
}

function Slash() {
  return (
    <span aria-hidden="true" className="mx-2.5 inline-block -skew-x-12">
      /
    </span>
  )
}

function Step(props: {
  to: string
  label: string
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Link
      to={props.to}
      className={cn(
        "flex items-center gap-4 bg-background/92 px-5 py-4 hover:bg-selected hover:text-selected-foreground [&>svg]:size-6 [&>svg]:shrink-0",
        focusRing,
        props.className
      )}
    >
      <span className="min-w-0 flex-1">
        <span className="block text-sm">{props.label}</span>
        <span className="block font-heading text-2xl leading-tight font-medium uppercase">
          {props.title}
        </span>
      </span>
      {props.children}
    </Link>
  )
}

/** Marks the heading that is being read. */
function OnThisPage({ headings }: { headings: Heading[] }) {
  const [current, setCurrent] = React.useState(headings[0]?.id)
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((entry) => entry.isIntersecting)
        if (entry) setCurrent(entry.target.id)
      },
      { rootMargin: "-80px 0px -65% 0px" }
    )
    for (const { id } of headings) {
      const heading = document.getElementById(id)
      if (heading) observer.observe(heading)
    }
    return () => observer.disconnect()
  }, [headings])

  return (
    <nav aria-label="On this page">
      <h2 className="mb-2 pl-4 font-heading text-xl font-medium text-title uppercase">
        On this page
      </h2>
      <ul className="border-l border-film-edge">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={heading.id === current ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-3 border-transparent py-1.5 pl-3.5 hover:text-title aria-[current=location]:border-title aria-[current=location]:text-title",
                focusRing
              )}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
