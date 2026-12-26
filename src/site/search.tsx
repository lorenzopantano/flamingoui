import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { useNavigate } from "react-router"

import { docs } from "@/docs"
import { guides, partPath } from "@/site/pages"
import { hereRow } from "@/site/title-line"
import { cn } from "@/lib/utils"

type Entry = { title: string; group: string; to: string; words: string }

const ENTRIES: Entry[] = [
  ...guides.map(({ title, path }) => ({
    title,
    group: "Page",
    to: path,
    words: {
      "/docs": "about what is this",
      "/docs/installation": "install shadcn cli start setup",
      "/docs/theming": "colours colors fonts dark mode light variables css",
      "/docs/questions": "faq free licence affiliated",
    }[path]!,
  })),
  ...Object.entries(docs).flatMap(([part, { title, summary, examples }]) => [
    { title, group: "Component", to: partPath(part), words: summary },
    ...examples.slice(1).map((example) => ({
      title: example.title,
      group: title,
      to: `${partPath(part)}#${example.name}`,
      words: example.note ?? "",
    })),
  ]),
]

function find(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0)
    return ENTRIES.filter((e) => ["Page", "Component"].includes(e.group))
  const inTitle = (e: Entry) => e.title.toLowerCase().includes(words[0])
  return ENTRIES.filter((entry) => {
    const text = `${entry.title} ${entry.group} ${entry.words}`.toLowerCase()
    return words.every((word) => text.includes(word))
  }).sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)))
}

export function Search(props: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog.Root open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/60" />
        <Dialog.Popup className="fixed top-[10dvh] left-1/2 z-50 flex max-h-[70dvh] w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 flex-col border bg-popover text-popover-foreground outline-none">
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <SearchBox close={() => props.onOpenChange(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function SearchBox({ close }: { close: () => void }) {
  const navigate = useNavigate()
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [index, setIndex] = React.useState(0)
  const results = find(query)

  function go(entry: Entry | undefined) {
    if (!entry) return
    close()
    navigate(entry.to)
  }

  return (
    <>
      <input
        autoFocus
        role="combobox"
        aria-label="Search the documentation"
        aria-expanded={results.length > 0}
        aria-controls={`${id}-list`}
        aria-activedescendant={results[index] ? `${id}-${index}` : undefined}
        name="search"
        autoComplete="off"
        spellCheck={false}
        placeholder="Search pages and parts…"
        value={query}
        className="h-14 shrink-0 border-b bg-transparent px-4 text-lg placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-foreground"
        onChange={(event) => {
          setQuery(event.target.value)
          setIndex(0)
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault()
            go(results[index])
          }
          const step = { ArrowUp: -1, ArrowDown: 1 }[event.key]
          if (!step || results.length === 0) return
          event.preventDefault()
          const next = (index + step + results.length) % results.length
          setIndex(next)
          document
            .getElementById(`${id}-${next}`)
            ?.scrollIntoView({ block: "nearest" })
        }}
      />
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label="Results"
        className="overflow-y-auto overscroll-contain"
      >
        {results.map((entry, i) => (
          <li
            key={entry.to}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === index}
            className={cn(
              "flex min-h-12 cursor-pointer items-center justify-between gap-4 bg-[linear-gradient(90deg,var(--film-edge),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat px-4 py-3",
              i === index && cn(hereRow, "bg-size-[100%_100%]")
            )}
            onPointerMove={() => setIndex(i)}
            onClick={() => go(entry)}
          >
            {entry.title}
            <span className="text-sm">{entry.group}</span>
          </li>
        ))}
      </ul>
      <p role="status" className={results.length ? "sr-only" : "p-4"}>
        {results.length ? `${results.length} results` : "Nothing found"}
      </p>
    </>
  )
}
