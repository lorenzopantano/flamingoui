import { NavLink } from "react-router"

import { menu } from "@/site/pages"

/** The list of pages. Solid means "you are here", as in the menus. */
export function Nav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-7">
      {menu.map((group) => (
        <div key={group.title}>
          <h2 className="mb-2 px-3 font-heading text-lg font-bold uppercase">
            {group.title}
          </h2>
          <ul>
            {group.pages.map((page) => (
              <li key={page.path}>
                <NavLink
                  to={page.path}
                  end
                  onClick={onNavigate}
                  className="block px-3 py-2 text-muted-foreground not-aria-[current=page]:hover:bg-film not-aria-[current=page]:hover:text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-[current=page]:bg-selected aria-[current=page]:text-selected-foreground"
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
