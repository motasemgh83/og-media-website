export type Lang = "ar" | "en"
export const LANGS: Lang[] = ["ar", "en"]

/** One text in both languages. */
export type T = Record<Lang, string>

export const SECTOR_IDS = [
  "restaurants",
  "shops",
  "clinics",
  "real-estate",
  "salons",
  "companies",
] as const
export type SectorId = (typeof SECTOR_IDS)[number]

export const SERVICE_IDS = [
  "social-media-management",
  "photography",
  "video-production",
  "motion-graphics",
  "branding",
  "paid-ads",
] as const
export type ServiceId = (typeof SERVICE_IDS)[number]

export type QA = { q: T; a: T }
export type Seo = { title: T; description: T }
