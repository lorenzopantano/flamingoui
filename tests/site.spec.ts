import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Locator, type Page } from "@playwright/test"

import brand from "../brand.json" with { type: "json" }
import { allPaths, partPath } from "../src/site/pages.ts"

const pages = [...allPaths.filter((path) => !path.includes(".")), "/nowhere"]

/** Errors in the page fail the test, once it has finished. */
let errors: string[]
test.beforeEach(({ page }) => {
  errors = []
  page.on("pageerror", (error) => errors.push(error.message))
})
test.afterEach(() => expect(errors).toEqual([]))

const choose = (page: Page, theme: "dark" | "light") =>
  page.addInitScript((value) => localStorage.setItem("theme", value), theme)

/** The outline a person sees for the element with focus, if there is one. */
const readFocus = () => {
  const element = document.activeElement
  if (!element || element === document.body) return null
  // A row can carry the outline of the control inside it.
  const row = element.closest("[data-slot=setting-row]")
  const visible = [element, ...(row ? [row] : [])].some((candidate) => {
    const { outlineStyle, outlineWidth, outlineColor } =
      getComputedStyle(candidate)
    return (
      outlineStyle === "solid" &&
      parseFloat(outlineWidth) >= 2 &&
      !/, 0\)|\/ 0\)|transparent/.test(outlineColor)
    )
  })
  const known = (window as unknown as { seen?: Set<Element> }).seen
  const seen = known ?? new Set<Element>()
  ;(window as unknown as { seen: Set<Element> }).seen = seen
  const again = seen.has(element)
  seen.add(element)
  return { again, visible, html: element.outerHTML.slice(0, 160) }
}

for (const path of pages) {
  test.describe(path, () => {
    for (const theme of ["dark", "light"] as const)
      test(`accessible in ${theme}`, async ({ page }) => {
        await choose(page, theme)
        await page.emulateMedia({ reducedMotion: "reduce" })
        await page.goto(path)
        await expect(page.locator("html")).toHaveClass(
          theme === "dark" ? /dark/ : /^(?!.*dark)/
        )
        const { violations } = await new AxeBuilder({ page }).analyze()
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([])
      })

    test("does not scroll sideways on a phone", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 })
      await page.goto(path)
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      )
      expect(extra).toBeLessThanOrEqual(0)
    })

    test("every Tab stop shows a focus outline", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" })
      await page.goto(path, { waitUntil: "networkidle" })
      const hidden: string[] = []
      let stops = 0
      for (; stops < 400; stops++) {
        await page.keyboard.press("Tab")
        const focus = await page.evaluate(readFocus)
        if (!focus || focus.again) break
        if (!focus.visible) hidden.push(focus.html)
      }
      expect(stops).toBeGreaterThan(5)
      expect(stops).toBeLessThan(400)
      expect(hidden).toEqual([])
    })
  })
}

test("opens in dark on a light system, and remembers light", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" })
  await page.goto("/")
  const html = page.locator("html")
  await expect(html).toHaveClass(/dark/)
  await page.getByRole("button", { name: /dark and light/ }).click()
  await expect(html).not.toHaveClass(/dark/)
  await page.goto("/docs")
  await expect(html).not.toHaveClass(/dark/)
})

test("the active tab keeps its look under the pointer", async ({ page }) => {
  await page.goto(partPath("tabs"))
  const look = (tab: Locator) =>
    tab.evaluate((element) => {
      const { color, borderBottomColor } = getComputedStyle(element)
      const shape = getComputedStyle(element, "::before").backgroundColor
      return [color, borderBottomColor, shape].join(" ")
    })
  // One slanted row and one with a line under the active tab.
  for (const [active, other] of [
    ["Trip", "Look"],
    ["Food", "Sights"],
  ]) {
    const tab = page.getByRole("tab", { name: active, exact: true }).first()
    const quiet = page.getByRole("tab", { name: other, exact: true }).first()
    await expect(tab).toHaveAttribute("aria-selected", "true")
    const [activeBefore, quietBefore] = [await look(tab), await look(quiet)]
    await tab.hover()
    expect(await look(tab)).toBe(activeBefore)
    // Proof that this test would see a change.
    await quiet.hover()
    expect(await look(quiet)).not.toBe(quietBefore)
  }
})

/** Contrast of the text on the see-through background, on each surface. */
const readContrast = (element: Element, layer: string | null) => {
  const canvas = document.createElement("canvas").getContext("2d", {
    willReadFrequently: true,
  })!
  const root = getComputedStyle(document.documentElement)
  const light = (...colours: string[]) => {
    for (const colour of colours) {
      canvas.fillStyle = colour
      canvas.fillRect(0, 0, 1, 1)
    }
    const [r, g, b] = [...canvas.getImageData(0, 0, 1, 1).data].map((byte) => {
      const v = byte / 255
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const { color } = getComputedStyle(element)
  const { backgroundColor } = getComputedStyle(element, layer)
  return ["--background", "--menu-from", "--menu-middle"].map((name) => {
    const surface = root.getPropertyValue(name)
    const [low, high] = [
      light(surface, backgroundColor),
      light(surface, backgroundColor, color),
    ].sort((a, b) => a - b)
    return (high + 0.05) / (low + 0.05)
  })
}

for (const theme of ["dark", "light"] as const)
  test(`quiet controls stay readable under the pointer in ${theme}`, async ({
    page,
  }) => {
    await choose(page, theme)
    await page.emulateMedia({ reducedMotion: "reduce" })
    for (const [part, control, layer] of [
      ["dialog", page.getByRole("button", { name: "Rename" }), null],
      ["tabs", page.getByRole("tab", { name: "Look" }), "::before"],
    ] as const) {
      await page.goto(partPath(part), { waitUntil: "networkidle" })
      const background = () =>
        control
          .first()
          .evaluate((e, l) => getComputedStyle(e, l).backgroundColor, layer)
      const before = await background()
      await control.first().hover()
      expect(await background()).not.toBe(before)
      const contrast = await control.first().evaluate(readContrast, layer)
      expect(Math.min(...contrast)).toBeGreaterThanOrEqual(4.5)
    }
  })

test("a real pointer can hold the hold button", async ({ page }) => {
  await page.goto(partPath("hold-button"))
  const button = page.getByRole("button", { name: "Hold to save" }).first()
  await button.hover()
  await page.mouse.down()
  await expect(page.getByText("Trip saved", { exact: true })).toBeVisible()
  await page.mouse.up()
})

for (const theme of ["dark", "light"] as const)
  test(`open dialogs are accessible and fit a phone in ${theme}`, async ({
    page,
  }) => {
    await choose(page, theme)
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.setViewportSize({ width: 375, height: 560 })
    for (const [part, name] of [
      ["dialog", "Show the route"],
      ["dialog", "Show the lighthouse"],
      ["dialog", "Green"],
      ["dialog", "Rename"],
      ["dialog", "Read the rules"],
      ["alert-dialog", "Stop the route"],
      ["alert-dialog", "Skip the stop"],
      ["alert-dialog", "Delete all trips"],
      ["alert-dialog", "Sign out"],
    ]) {
      await page.goto(partPath(part), { waitUntil: "networkidle" })
      await page.getByRole("button", { name, exact: true }).focus()
      await page.keyboard.press("Enter")
      const dialog = page.getByRole(
        part === "dialog" ? "dialog" : "alertdialog"
      )
      await expect(dialog).toBeVisible()
      await expect(dialog.locator(":focus")).toBeVisible()
      expect((await page.evaluate(readFocus))?.visible).toBe(true)
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([])
      const box = (await dialog.boundingBox())!
      expect(box.x).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width).toBeLessThanOrEqual(375)
      expect(box.y).toBeGreaterThanOrEqual(0)
      expect(box.y + box.height).toBeLessThanOrEqual(560)
    }
  })

test("tooltips open under the pointer and fit a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 })
  await page.goto(partPath("tooltip"), { waitUntil: "networkidle" })
  for (const side of ["top", "right", "bottom", "left"]) {
    await page.getByRole("button", { name: side, exact: true }).hover()
    const tip = page.getByText(`Opens at the ${side}`, { exact: true })
    await expect(tip).toBeVisible()
    const box = (await tip.boundingBox())!
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(375)
  }
  await page.keyboard.press("Escape")
  await expect(page.locator("[data-slot=tooltip-content]")).toHaveCount(0)
})

test("search opens with the keyboard and goes to a page", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" })
  await page.keyboard.press("ControlOrMeta+k")
  await page
    .getByRole("dialog")
    .getByRole("textbox")
    .or(page.getByRole("dialog").getByRole("combobox"))
    .fill("switch")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/docs\/components\/switch/)
})

test("search engines get a title, a description and an address for every page", async ({
  request,
}) => {
  const site = brand.url
  const listed = await (await request.get("/sitemap.xml")).text()
  expect(await (await request.get("/robots.txt")).text()).toContain(
    `Sitemap: ${site}/sitemap.xml`
  )
  const titles = new Set<string>()
  const known = pages.filter((path) => path !== "/nowhere")
  for (const path of known) {
    const html = await (await request.get(path)).text()
    const find = (pattern: RegExp) => html.match(pattern)?.[1] ?? ""
    titles.add(find(/<title>([^<]+)/))
    expect(find(/name="description" content="([^"]+)/).length).toBeGreaterThan(
      60
    )
    expect(find(/rel="canonical" href="([^"]+)/)).toBe(site + path)
    expect(html).not.toContain("noindex")
    expect(listed).toContain(`<loc>${site}${path}</loc>`)
  }
  expect(titles.size).toBe(known.length)
  expect(listed.match(/<loc>/g)).toHaveLength(known.length)
  const image = await request.get("/share.png")
  expect(image.headers()["content-type"]).toBe("image/png")
})
