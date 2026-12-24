import type { LoaderFunctionArgs } from "react-router"

import { textFile } from "@/site/content.server"

export function loader({ request }: LoaderFunctionArgs) {
  return new Response(textFile(new URL(request.url).pathname), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
