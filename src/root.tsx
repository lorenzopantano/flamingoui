import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router"

import "./index.css"
import "./site/site.css"
import { themeScript } from "@/site/theme"

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The script below sets the theme before React starts.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  return <Outlet />
}
