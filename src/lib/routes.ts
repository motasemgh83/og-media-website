import type { Lang } from "@/data/types"

/** "services/photography/" → "/services/photography/" in Arabic, "/en/services/photography/" in English. */
export const href = (lang: Lang, path = "") => (lang === "en" ? "/en/" : "/") + path
export const other = (lang: Lang): Lang => (lang === "ar" ? "en" : "ar")
export const dir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr")
