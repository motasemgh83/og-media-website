/** Structured data for Google. Only facts that exist in config: an empty field is left out, never guessed. */
import { site } from "@/config/site"
import type { Film } from "@/data/films"
import type { Service } from "@/data/services"
import type { Lang, QA } from "@/data/types"
import { abs, base, href } from "./routes"

type Json = Record<string, unknown>
const clean = (o: Json): Json =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0)))

const ORG = abs(`${base}#org`)

export function organization(lang: Lang): Json {
  const a = site.address
  const full = Boolean(a.street)
  return clean({
    // A LocalBusiness needs a real street address. Until there is one, this stays an Organization.
    "@type": full ? "ProfessionalService" : "Organization",
    "@id": ORG,
    name: site.name,
    legalName: site.legalName,
    url: abs(base),
    logo: abs(`${base}icon-512.png`),
    image: abs(`${base}og/ar.jpg`),
    telephone: site.phone,
    email: site.email,
    hasMap: full ? a.map : "",
    sameAs: Object.values(site.social).filter(Boolean),
    areaServed: { "@type": "Country", name: a.country[lang] },
    address: clean({
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city[lang],
      addressCountry: "JO",
    }),
  })
}

export const website = (): Json => ({
  "@type": "WebSite",
  "@id": abs(`${base}#site`),
  name: site.name,
  url: abs(base),
  inLanguage: ["ar", "en"],
  publisher: { "@id": ORG },
})

export const serviceSchema = (s: Service, lang: Lang): Json => ({
  "@type": "Service",
  name: s.name[lang],
  description: s.intro[lang],
  url: abs(href(lang, `services/${s.id}/`)),
  provider: { "@id": ORG },
  areaServed: { "@type": "Country", name: site.address.country[lang] },
})

export const videoSchema = (f: Film, lang: Lang): Json => ({
  "@type": "VideoObject",
  name: f.title[lang],
  description: f.described[lang],
  thumbnailUrl: [abs(`${base}films/${f.slug}.webp`)],
  contentUrl: abs(`${base}films/${f.slug}.mp4`),
  uploadDate: `${f.date}T12:00:00+03:00`,
  duration: f.duration,
  inLanguage: "ar",
  publisher: { "@id": ORG },
})

export const crumbs = (items: { name: string; path: string }[]): Json => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
})

export const faqSchema = (list: QA[], lang: Lang): Json => ({
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({
    "@type": "Question",
    name: f.q[lang],
    acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
  })),
})

export const graph = (nodes: Json[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c")
