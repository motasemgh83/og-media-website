import { SECTOR_IDS, type SectorId, type ServiceId } from "@/data/types"

/** What the visitor has told us so far. Stays on their device only. */
export type Choice = {
  sector?: SectorId
  service?: ServiceId | "help"
  day?: string
  slot?: string
  name?: string
  /** An idea or a film they liked; goes into the message. */
  liked?: { kind: "idea" | "film"; title: string }
}

const KEY = "og:choice"
const EVENT = "og:choice"
let memory: Choice | null = null
let picked = { sector: false, service: false }

/** Did the visitor choose this on this page, rather than just open a page about it? */
export const pickedHere = (what: keyof typeof picked) => picked[what]

export function getChoice(): Choice {
  if (memory) return memory
  let c: Choice
  try {
    c = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Choice
  } catch {
    c = {}
  }
  if (c.sector && !SECTOR_IDS.includes(c.sector)) delete c.sector
  // A saved day that has passed is no longer a choice.
  if (c.day && c.day !== "any" && c.day < isoDay(new Date())) {
    delete c.day
    delete c.slot
  }
  memory = c
  return c
}

export function setChoice(patch: Partial<Choice>) {
  picked = { sector: picked.sector || Boolean(patch.sector), service: picked.service || Boolean(patch.service) }
  const now = getChoice()
  memory = { ...now, ...patch }
  // An idea belongs to one kind of business. It goes when the business changes.
  if (patch.sector && now.sector && patch.sector !== now.sector && !patch.liked && now.liked?.kind === "idea") delete memory.liked
  try {
    localStorage.setItem(KEY, JSON.stringify(memory))
  } catch {
    /* Private mode: keep it in memory for this visit. */
  }
  window.dispatchEvent(new CustomEvent(EVENT))
}

export function clearChoice() {
  memory = {}
  picked = { sector: true, service: true }
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* nothing to clear */
  }
  window.dispatchEvent(new CustomEvent(EVENT))
}

export function onChoice(cb: () => void) {
  window.addEventListener(EVENT, cb)
  return () => window.removeEventListener(EVENT, cb)
}

/** Local date as YYYY-MM-DD. */
export const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
