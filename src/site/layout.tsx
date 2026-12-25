import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { MenuIcon, MoonIcon, SearchIcon, SunIcon, XIcon } from "lucide-react"
import { Link, Outlet } from "react-router"

import { Button } from "@/components/ui/button"
import { Nav } from "@/site/nav"
import { Search } from "@/site/search"
import { toggleTheme } from "@/site/theme"
import brand from "../../brand.json"

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)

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
      <a
        href="#content"
        className="fixed top-2 left-2 z-50 -translate-y-20 bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-4">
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
              <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col gap-6 overflow-y-auto border-r bg-background p-4 outline-none">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-heading text-2xl font-bold uppercase">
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
            className="font-heading text-2xl font-bold whitespace-nowrap uppercase focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            {brand.name}
          </Link>
          <Link
            to="/docs"
            className="font-heading text-lg font-semibold uppercase hover:text-primary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground max-sm:hidden"
          >
            Docs
          </Link>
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
                Ctrl K
              </kbd>
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Switch between dark and light"
              onClick={toggleTheme}
            >
              <SunIcon className="not-dark:hidden" />
              <MoonIcon className="dark:hidden" />
            </Button>
          </div>
        </div>
      </header>
      <Search open={searchOpen} onOpenChange={setSearchOpen} />
      <Outlet />
      <footer className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-8 text-sm text-muted-foreground">
          An independent project. Not affiliated with, endorsed by or sponsored
          by any game, studio or publisher. MIT licence.
        </p>
      </footer>
    </>
  )
}
