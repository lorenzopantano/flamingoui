import * as React from "react"
import type { Decorator, Preview } from "@storybook/react-vite"

import { DocsPage, DocsTheme } from "./docs-page"
import "./preview.css"

type Look = { theme: string; surface: string }

/** Puts the choices of the toolbar on the page, before the story is drawn. */
function Surface(props: React.PropsWithChildren<Look>) {
  const { theme, surface, children } = props
  React.useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.style.colorScheme = theme
    root.dataset.surface = surface
  }, [theme, surface])
  return children
}

const withSurface: Decorator = (Story, { globals }) => (
  <Surface {...(globals as Look)}>
    <Story />
  </Surface>
)

export default {
  tags: ["autodocs"],
  decorators: [withSurface],
  initialGlobals: { theme: "dark", surface: "page" },
  globalTypes: {
    theme: {
      description: "Dark or light",
      toolbar: {
        dynamicTitle: true,
        items: [
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "light", title: "Light", icon: "sun" },
        ],
      },
    },
    surface: {
      description: "What is behind the component",
      toolbar: {
        dynamicTitle: true,
        items: [
          { value: "page", title: "Page", icon: "document" },
          { value: "menu", title: "Menu screen", icon: "photo" },
        ],
      },
    },
  },
  parameters: {
    a11y: { test: "error" },
    // The toolbar above does this with the colours of the theme.
    backgrounds: { disable: true },
    docs: { container: DocsTheme, page: DocsPage },
  },
} satisfies Preview
