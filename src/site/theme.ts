const KEY = "theme"

/** Runs before the page is drawn, so that it never flashes in the wrong theme. */
export const themeScript = `(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)")
  const apply = () => {
    let chosen = null
    try { chosen = localStorage.getItem("${KEY}") } catch {}
    const isDark = chosen === "dark" || (chosen !== "light" && dark.matches)
    document.documentElement.classList.toggle("dark", isDark)
    document.documentElement.style.colorScheme = isDark ? "dark" : "light"
  }
  apply()
  dark.addEventListener("change", apply)
  addEventListener("storage", apply)
})()`

export function toggleTheme() {
  const root = document.documentElement
  const dark = root.classList.toggle("dark")
  root.style.colorScheme = dark ? "dark" : "light"
  try {
    localStorage.setItem(KEY, dark ? "dark" : "light")
  } catch {
    // Storage can be blocked. The choice then lasts until the page is reloaded.
  }
}
