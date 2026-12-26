import * as React from "react"

const KEY = "theme"
const COLOURS = { dark: "#20212c", light: "#f1eef3" }

/**
 * Runs before the page is drawn, so that it never flashes in the wrong theme.
 * Dark is the main version of the design, so it is the one people see first.
 */
export const themeScript = `(() => {
  const apply = () => {
    let chosen = null
    try { chosen = localStorage.getItem("${KEY}") } catch {}
    const theme = chosen === "light" ? "light" : "dark"
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.style.colorScheme = theme
    document.querySelector("meta[name=theme-color]")
      ?.setAttribute("content", ${JSON.stringify(COLOURS)}[theme])
  }
  apply()
  addEventListener("storage", apply)
})()`

const isDark = () => document.documentElement.classList.contains("dark")

export function setTheme(theme: "dark" | "light") {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
  document
    .querySelector("meta[name=theme-color]")
    ?.setAttribute("content", COLOURS[theme])
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Storage can be blocked. The choice then lasts until the page is reloaded.
  }
}

export const toggleTheme = () => setTheme(isDark() ? "light" : "dark")

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["class"] })
  return () => observer.disconnect()
}

/** The theme of the page, whoever changes it. */
export const useTheme = () =>
  React.useSyncExternalStore(
    subscribe,
    () => (isDark() ? "dark" : "light"),
    () => "dark" as const
  )
