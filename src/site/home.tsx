import { ArrowRightIcon } from "lucide-react"
import { Link, useLoaderData } from "react-router"

import { Button } from "@/components/ui/button"
import { installCommands } from "@/site/content.server"
import { Install } from "@/site/install"
import { pageMeta } from "@/site/meta"
import { parts } from "@/site/pages"
import { PauseMenu } from "@/site/pause-menu"
import brand from "../../brand.json"

export async function loader() {
  return { commands: await installCommands("theme", "button") }
}

export const meta = () => pageMeta(null, brand.description)

export default function Home() {
  const { commands } = useLoaderData<typeof loader>()
  return (
    <main
      id="content"
      tabIndex={-1}
      className="mx-auto flex max-w-5xl flex-col gap-16 px-4 py-8 outline-none"
    >
      <div className="-mb-8 flex flex-col gap-3">
        <h1 className="font-heading text-4xl leading-none font-bold text-balance uppercase sm:text-5xl">
          {brand.tagline}
        </h1>
        <p className="max-w-[55ch] text-lg text-muted-foreground">
          {brand.description} Works with the keyboard, in dark and light, and on
          a phone.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <PauseMenu />
        <Button
          size="lg"
          icon={<ArrowRightIcon />}
          className="self-start"
          nativeButton={false}
          render={<Link to="/docs/installation" />}
        >
          Get started
        </Button>
      </div>

      <section aria-labelledby="install" className="flex flex-col gap-5">
        <h2 id="install" className="font-heading text-3xl font-bold uppercase">
          Add it to your project
        </h2>
        <p className="max-w-[60ch] text-muted-foreground">
          The code lands in your own project, and you can change all of it. You
          need a shadcn project.
        </p>
        <Install commands={commands} />
      </section>

      <section aria-labelledby="components" className="flex flex-col gap-5">
        <h2
          id="components"
          className="font-heading text-3xl font-bold uppercase"
        >
          Components
        </h2>
        <ul>
          {parts.map((part) => (
            <li key={part.name}>
              <Link
                to={part.path}
                className="flex min-h-14 flex-col justify-center gap-x-6 bg-[linear-gradient(90deg,var(--film-edge),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat px-4 py-3 hover:bg-film focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:flex-row sm:items-center sm:justify-start"
              >
                <span className="font-heading text-xl font-bold uppercase sm:w-44 sm:shrink-0">
                  {part.title}
                </span>
                <span className="text-muted-foreground">{part.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
