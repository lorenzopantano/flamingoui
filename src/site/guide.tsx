import {
  useLoaderData,
  type LoaderFunctionArgs,
  type MetaArgs,
} from "react-router"

import { loadGuide } from "@/site/content.server"
import { DocPage } from "@/site/doc-page"
import { pageMeta } from "@/site/meta"
import { guides } from "@/site/pages"

export function loader({ request }: LoaderFunctionArgs) {
  const path = new URL(request.url).pathname.replace(/\/$|\.data$/g, "")
  const guide = guides.find((guide) => guide.path === path)
  if (!guide) throw new Response("Not found", { status: 404 })
  return loadGuide(guide.file)
}

export function meta({ location }: MetaArgs) {
  const path = location.pathname.replace(/\/$/, "")
  const guide = guides.find((guide) => guide.path === path)
  return guide ? pageMeta(guide.found, guide.about, path) : []
}

export default function Guide() {
  const { html, ...page } = useLoaderData<typeof loader>()
  return (
    <DocPage {...page}>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </DocPage>
  )
}
