import type { Lang } from "@/data/types"

/** Where the site starts: "/" on its own domain, "/repository-name/" on the temporary GitHub address. Every file and page address begins with it. */
export const base = import.meta.env.BASE_URL
/** "services/photography/" → "/services/photography/" in Arabic, "/en/services/photography/" in English. */
export const href = (lang: Lang, path = "") => base + (lang === "en" ? "en/" : "") + path
/** The full address, for Google and for links shared on WhatsApp. */
export const abs = (path: string) => new URL(path, import.meta.env.SITE).href
export const other = (lang: Lang): Lang => (lang === "ar" ? "en" : "ar")
export const dir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr")
