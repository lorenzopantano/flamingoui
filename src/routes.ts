import {
  index,
  layout,
  route,
  type RouteConfig,
} from "@react-router/dev/routes"

import { guides, markdownPaths } from "./site/pages.ts"

export default [
  layout("site/layout.tsx", [
    index("site/home.tsx"),
    layout("site/docs-layout.tsx", [
      ...guides.map(({ path, file }) =>
        route(path, "site/guide.tsx", { id: file })
      ),
      route("docs/components/:part", "site/part.tsx"),
    ]),
    route("*", "site/not-found.tsx"),
  ]),
  ...[...markdownPaths, "/llms.txt"].map((path) =>
    route(path, "site/text-file.ts", { id: path })
  ),
] satisfies RouteConfig
