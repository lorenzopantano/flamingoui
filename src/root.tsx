import { Analytics } from "@vercel/analytics/react"
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router"

import headingFont from "@fontsource/barlow-condensed/files/barlow-condensed-latin-500-normal.woff2?url"
import textFont from "@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2?url"

import "./index.css"
import "./site/site.css"
import "./site/home.css"
import { themeScript } from "@/site/theme"

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The script below sets the theme before React starts.
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <meta name="theme-color" content="#20212c" suppressHydrationWarning />
        {[headingFont, textFont].map((font) => (
          <link
            key={font}
            rel="preload"
            as="font"
            type="font/woff2"
            href={font}
            crossOrigin="anonymous"
          />
        ))}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
        {import.meta.env.ON_VERCEL && <Analytics />}
      </body>
    </html>
  )
}

export default function Root() {
  return <Outlet />
}
