import { useSyncExternalStore } from "react"
import { getChoice, onChoice, pickedHere, type Choice } from "./choice"

const empty: Choice = {}
/** The visitor's answers, shared between the films, the ideas and the booking. */
export const useChoice = () => useSyncExternalStore(onChoice, getChoice, () => empty)
/** Has this been chosen on this page? */
export const usePicked = (what: "sector" | "service") => useSyncExternalStore(onChoice, () => pickedHere(what), () => false)
