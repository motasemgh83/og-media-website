/**
 * A full-screen layer (the menu, a film) looks like a page, so the phone's Back button must close it, not leave the site.
 * Call it when the layer opens. Call what it returns when the layer closes in any other way; "then" runs once Back is tidy again.
 */
export function openLayer(close: () => void) {
  let open = true
  const back = () => {
    open = false
    close()
  }
  history.pushState({ layer: true }, "")
  addEventListener("popstate", back, { once: true })
  return (then?: () => void) => {
    if (!open) return then?.()
    open = false
    removeEventListener("popstate", back)
    if (then) addEventListener("popstate", then, { once: true })
    history.back()
  }
}

/** A link inside a layer takes the layer's place in history, so Back returns to the page under it. */
export function leaveLayer(e: MouseEvent, url: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  location.replace(url)
}
