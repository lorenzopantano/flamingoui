// Reads the props of the components from their TypeScript types and comments.
// react-docgen-typescript is also one of the readers Storybook accepts.
import { relative } from "node:path"
import { fileURLToPath } from "node:url"
import docgen from "react-docgen-typescript"

const root = fileURLToPath(new URL("..", import.meta.url))

// The hundreds of props every HTML element has are left out.
const parser = docgen.withCustomConfig(`${root}/tsconfig.app.json`, {
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  savePropValueAsString: true,
  propFilter: (prop) =>
    !(prop.parent ?? prop.declarations?.[0])?.fileName.includes("@types/react"),
})

/** Our own props first, then those of Base UI. */
const isOurs = (prop) =>
  !(prop.parent ?? prop.declarations?.[0])?.fileName.includes("node_modules")

const clean = (text) => text.replace(/\s+/g, " ").trim()

/** The components of one file, each with its props. */
export function readProps(name) {
  const file = `${root}/src/components/ui/${name}.tsx`
  const components = parser.parse(file).map((component) => ({
    name: component.displayName,
    description: clean(component.description),
    props: Object.values(component.props)
      .map((prop) => ({
        name: prop.name,
        type: clean(prop.type.raw ?? prop.type.name),
        ...(prop.defaultValue?.value != null && {
          default: String(prop.defaultValue.value),
        }),
        required: prop.required,
        description: clean(prop.description),
        from: isOurs(prop) ? "own" : "base-ui",
      }))
      .sort(
        (a, b) =>
          (a.from === "own" ? 0 : 1) - (b.from === "own" ? 0 : 1) ||
          b.required - a.required ||
          a.name.localeCompare(b.name, "en")
      ),
  }))
  if (components.length === 0)
    throw new Error(`No components found in ${relative(root, file)}`)
  return components
}
