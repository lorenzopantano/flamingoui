import { Outlet } from "react-router"

import { Nav } from "@/site/nav"

export default function DocsLayout() {
  return (
    <div className="mx-auto flex max-w-7xl gap-10 px-4">
      <div className="sticky top-16 h-[calc(100dvh-4rem)] w-56 shrink-0 overflow-y-auto py-8 pr-1 pl-1 max-lg:hidden">
        <Nav />
      </div>
      <Outlet />
    </div>
  )
}
