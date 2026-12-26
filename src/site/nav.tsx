import { NavLink } from "react-router"

import { cn } from "@/lib/utils"
import { menu } from "@/site/pages"
import { focusRing } from "@/site/title-line"

/** The list of pages. Solid means "you are here", as in the menus. */
export function Nav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-8">
      {menu.map((group) => (
        <div key={group.title}>
          <h2 className="mb-1 px-3 font-heading text-xl font-medium text-title uppercase">
            {group.title}
          </h2>
          <ul>
            {group.pages.map((page) => (
              <li key={page.path}>
                <NavLink
                  to={page.path}
                  end
                  onClick={onNavigate}
                  className={cn(
                    "flex min-h-11 items-center bg-[linear-gradient(90deg,var(--film-edge),transparent)] bg-size-[100%_1px] bg-bottom bg-no-repeat px-3 not-aria-[current=page]:hover:bg-film focus-visible:relative focus-visible:z-10 aria-[current=page]:bg-[linear-gradient(100deg,var(--selected)_45%,var(--selected-fade))] aria-[current=page]:bg-size-[100%_100%] aria-[current=page]:text-selected-foreground",
                    focusRing
                  )}
                >
                  {page.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
