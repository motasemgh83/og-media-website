import { site } from "@/config/site"
import { abs, base } from "@/lib/routes"

/** The draft is kept out of Google by the noindex tag on every page, which robots must be able to read. */
export const GET = () => new Response(`User-agent: *\nAllow: /\n${site.live ? `\nSitemap: ${abs(`${base}sitemap-index.xml`)}\n` : ""}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
