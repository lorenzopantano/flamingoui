import { Outlet } from "react-router"

import { Nav } from "@/site/nav"
import flamingo from "./art/flamingo.svg"

export default function DocsLayout() {
  return (
    <div className="mx-auto flex max-w-7xl gap-10 px-4 sm:px-8">
      <div aria-hidden="true" className="docs-art">
        <span className="docs-palm" />
        <span className="docs-palm docs-palm-left" />
        <img src={flamingo} alt="" />
      </div>
      <div className="sticky top-16 h-[calc(100dvh-4rem)] w-60 shrink-0 overflow-y-auto overscroll-contain py-10 pr-1 pl-1 max-lg:hidden">
        <Nav />
      </div>
      <Outlet />
    </div>
  )
}
