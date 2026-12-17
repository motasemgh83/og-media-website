import { site } from "@/config/site"
import type { Lang } from "@/data/types"
import { fill, ui } from "@/data/ui"
import { isoDay, type Choice } from "./choice"

export type Named = { id: string; name: string }
export type Day = { id: string; weekday: string; date: string }
export type Slot = { id: string; name: string; hours: string }

/** The next working days, starting tomorrow. */
export function nextDays(lang: Lang, from = new Date()): Day[] {
  const { workDays, daysShown } = site.booking
  const out: Day[] = []
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  for (let i = 1; out.length < daysShown && i < 30; i++) {
    const n = new Date(d)
    n.setDate(d.getDate() + i)
    if (!workDays.includes(n.getDay())) continue
    out.push({ id: isoDay(n), weekday: i === 1 ? ui[lang].book.tomorrow : weekday(n, lang, "short"), date: dayMonth(n) })
  }
  return out
}
/** Arabic has no shorter form, so "short" only changes English. */
const weekday = (d: Date, lang: Lang, size: "long" | "short" = "long") => new Intl.DateTimeFormat(lang === "ar" ? "ar-JO-u-nu-latn" : "en-GB", { weekday: lang === "ar" ? "long" : size }).format(d)
const dayMonth = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}`

export const slots = (lang: Lang): Slot[] => site.booking.slots.map((s) => ({ id: s.id, name: s[lang], hours: s.hours }))

/** "الأحد 20/12 صباحًا" */
export function whenText(c: Choice, lang: Lang): string | undefined {
  if (c.day === "any") return ui[lang].book.anytimeText
  if (!c.day || !c.slot) return undefined
  const [y, m, d] = c.day.split("-").map(Number)
  const date = new Date(y, m - 1, d)
  const slot = slots(lang).find((s) => s.id === c.slot)
  return `${weekday(date, lang)} ${dayMonth(date)} ${lang === "ar" ? "" : "in the "}${slot?.name ?? ""}`.replace("in the midday", "at midday").trim()
}

/** One fact on each line, so it reads right whatever was chosen. */
export function message(c: Choice, lang: Lang, business: string, service: string): string {
  const b = ui[lang].book
  const lines = [b.hello, `${b.iHave}: ${business}`, `${b.iWant}: ${service}`, `${b.suits}: ${whenText(c, lang)}`]
  if (c.liked) lines.push(fill(c.liked.kind === "idea" ? b.idea : b.film, { x: c.liked.title }))
  if (c.name?.trim()) lines.push(`${b.name}: ${c.name.trim()}`)
  return lines.join("\n")
}

/** Without a number WhatsApp asks who to send it to. That is only acceptable in the draft. */
export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
