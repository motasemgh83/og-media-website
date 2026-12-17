import { site } from "@/config/site"

/** The draft is kept out of Google by the noindex tag on every page, which robots must be able to read. */
export const GET = () => new Response(`User-agent: *\nAllow: /\n${site.live ? `\nSitemap: ${new URL("/sitemap-index.xml", site.url).href}\n` : ""}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
