import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { pageMeta } from "@/site/meta"

export const meta = () =>
  pageMeta("Page not found", "This page does not exist.")

export default function NotFound() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="mx-auto flex min-h-[60dvh] max-w-7xl flex-col items-start justify-center gap-6 px-4 outline-none"
    >
      <h1 className="font-heading text-7xl leading-[0.9] font-medium text-title uppercase">
        Off the map
      </h1>
      <p>This page does not exist.</p>
      <Button nativeButton={false} render={<Link to="/docs" />}>
        To the documentation
      </Button>
    </main>
  )
}
