import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { MenuIcon, MoonIcon, SearchIcon, SunIcon, XIcon } from "lucide-react"
import { Link, Outlet, useLocation } from "react-router"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Nav } from "@/site/nav"
import { Search } from "@/site/search"
import { partPath } from "@/site/pages"
import { toggleTheme } from "@/site/theme"
import { focusRing } from "@/site/title-line"
import brand from "../../brand.json"

const COMPONENTS = "/docs/components"
const SECTIONS = [
  {
    title: "Docs",
    to: "/docs",
    active: (path: string) =>
      path.startsWith("/docs") && !path.startsWith(COMPONENTS),
  },
  {
    title: "Components",
    to: partPath("button"),
    active: (path: string) => path.startsWith(COMPONENTS),
  },
]

const FOOTER = [
  ["Installation", "/docs/installation"],
  ["Theming", "/docs/theming"],
  ["Questions", "/docs/questions"],
]

/** The key next to K. Pages are built without knowing the computer. */
const useCommandKey = () =>
  React.useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "Ctrl"
  )

/** Whether the page is scrolled all the way up. */
const useAtTop = () =>
  React.useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true })
      return () => window.removeEventListener("scroll", onChange)
    },
    () => window.scrollY < 8,
    () => true
  )

export default function SiteLayout() {
  const { pathname } = useLocation()
  const commandKey = useCommandKey()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const seeThrough = useAtTop() && pathname === "/"

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey))
        return
      event.preventDefault()
      setMenuOpen(false)
      setSearchOpen((open) => !open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-linear-to-tr from-menu-from via-menu-middle to-menu-to"
      />
      <a
        href="#content"
        className="fixed top-2 left-2 z-50 -translate-y-20 bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "sticky top-0 z-30 border-b transition-colors duration-200 motion-reduce:transition-none",
          seeThrough
            ? "border-transparent [&_kbd]:opacity-100"
            : "bg-background"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-8">
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="-ml-2 lg:hidden"
                />
              }
              aria-label="Open the list of pages"
            >
              <MenuIcon />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/60" />
              <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col gap-6 overflow-y-auto overscroll-contain border-r bg-background p-4 outline-none">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-heading text-2xl font-medium uppercase">
                    Pages
                  </Dialog.Title>
                  <Dialog.Close
                    render={<Button variant="ghost" size="icon-sm" />}
                    aria-label="Close"
                  >
                    <XIcon />
                  </Dialog.Close>
                </div>
                <Nav onNavigate={() => setMenuOpen(false)} />
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
          <Link
            to="/"
            translate="no"
            className={cn(
              "mr-4 font-heading text-[28px] leading-none font-medium whitespace-nowrap text-title",
              focusRing
            )}
          >
            {brand.name}
          </Link>
          <nav aria-label="Main" className="flex self-stretch max-md:hidden">
            {SECTIONS.map(({ title, to, active }) => (
              <Link
                key={to}
                to={to}
                data-active={active(pathname) ? "" : undefined}
                className={cn(
                  "-mb-px flex items-center border-b-3 border-transparent px-4 pt-[3px] font-heading text-[21px] leading-none font-medium tracking-[0.02em] uppercase not-data-active:hover:border-film-edge data-active:border-primary data-active:text-primary",
                  focusRing
                )}
              >
                {title}
              </Link>
            ))}
            <a
              href={brand.repository}
              className={cn(
                "-mb-px flex items-center border-b-3 border-transparent px-4 pt-[3px] font-heading text-[21px] leading-none font-medium tracking-[0.02em] uppercase hover:border-film-edge",
                focusRing
              )}
            >
              GitHub
            </a>
          </nav>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              className="max-sm:w-9 max-sm:px-0"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
              <span className="max-sm:sr-only">Search</span>
              <kbd
                aria-hidden="true"
                className="font-sans text-xs font-normal normal-case opacity-80 max-sm:hidden"
              >
                {commandKey}&nbsp;K
              </kbd>
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Switch between dark and light"
              onClick={toggleTheme}
            >
              <SunIcon className="in-[html:not(.dark)]:hidden" />
              <MoonIcon className="in-[html.dark]:hidden" />
            </Button>
          </div>
        </div>
      </header>
      <Search open={searchOpen} onOpenChange={setSearchOpen} />
      <Outlet />
      <footer className="border-t bg-background">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-x-16 gap-y-6 px-4 py-10 sm:px-8">
          <p className="max-w-[60ch] text-sm text-muted-foreground">
            An independent project. Not affiliated with, endorsed by or
            sponsored by any game, studio or publisher. MIT licence.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
            {FOOTER.map(([title, to]) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "font-heading text-lg font-medium uppercase underline-offset-4 hover:underline",
                  focusRing
                )}
              >
                {title}
              </Link>
            ))}
            <a
              href={brand.repository}
              className={cn(
                "font-heading text-lg font-medium uppercase underline-offset-4 hover:underline",
                focusRing
              )}
            >
              GitHub
            </a>
          </nav>
        </div>
      </footer>
    </>
  )
}
