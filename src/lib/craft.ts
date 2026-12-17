/** Plays the drawings at the top of the home page: which one is next, when it works, and when all of it must rest. */
import { drawing, roles, toPath, type Drawn } from "./drawings"
import { change, pose } from "./sketch"

export function craft(root: HTMLElement) {
  const paths = root.querySelectorAll<SVGPathElement>(".panel > svg path")
  const words = [...root.querySelectorAll("li")]
  const button = root.querySelector("button")!
  const still = matchMedia("(prefers-reduced-motion: reduce)")

  let now: Drawn = drawing(0).rest
  let at = 0
  let turn = 0 // the latest change. An older one stops as soon as it sees a newer number.
  let busy = false
  let held = false // someone is pointing at a word
  let playing = true
  let seen = false

  const paint = (d: Drawn) => {
    now = d
    paths.forEach((p, i) => p.setAttribute("d", toPath(d[i], roles[i].closed)))
  }
  const name = (i: number) => words.forEach((w, j) => w.toggleAttribute("data-on", i === j))
  const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
  /** Draws `ms` of movement. Says false if something newer has started. */
  const run = (me: number, ms: number, draw: (t: number) => Drawn) =>
    new Promise<boolean>((done) => {
      let from = 0
      const step = (time: number) => {
        if (me !== turn) return done(false)
        from ||= time
        const t = ms ? Math.min(1, (time - from) / ms) : 1
        paint(draw(t))
        if (t < 1) requestAnimationFrame(step)
        else done(true)
      }
      requestAnimationFrame(step)
    })

  const next = () => {
    if (!busy && playing && seen && !held && !still.matches) void show((at + 1) % words.length)
  }
  /** The tool does its work once, rests, and makes room for the next. */
  const work = async (me: number) => {
    const { rest, work, act } = drawing(at)
    const [there, stay, back] = act
    await wait(380)
    if (me === turn && (playing || held)) {
      if (!(await run(me, there, (t) => pose(rest, work, t * (2 - t))))) return
      await wait(stay)
      if (!(await run(me, back, (t) => pose(rest, work, 1 - t * t * (3 - 2 * t))))) return
      await wait(Math.max(500, 1500 - there - stay - back))
    }
    if (me !== turn) return
    busy = false
    next()
  }
  const show = async (i: number) => {
    const me = ++turn
    at = i
    if (still.matches) {
      name(i)
      return paint(drawing(i).rest)
    }
    busy = true
    const draw = change(now, drawing(i).rest)
    let named = false
    const done = await run(me, 1150, (t) => {
      if (!named && t > 0.3) {
        named = true
        name(i)
      }
      return draw(t)
    })
    if (done) void work(me)
  }

  words.forEach((w, i) => {
    const hold = () => {
      held = true
      if (i !== at) void show(i)
    }
    const leave = () => {
      held = false
      setTimeout(next, 700)
    }
    w.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && hold())
    w.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && leave())
    w.addEventListener("focusin", () => w.querySelector(":focus-visible") && hold())
    w.addEventListener("focusout", leave)
  })
  button.hidden = still.matches
  still.addEventListener("change", () => {
    button.hidden = still.matches
    next()
  })
  button.addEventListener("click", () => {
    playing = !playing
    button.toggleAttribute("data-off", !playing)
    button.setAttribute("aria-label", (playing ? button.dataset.pause : button.dataset.play)!)
    next()
  })
  new IntersectionObserver(([e]) => {
    const start = !seen && e.isIntersecting
    seen = e.isIntersecting
    if (!start || busy || still.matches) return
    busy = true
    void work(turn)
  }, { threshold: 0.3 }).observe(root.querySelector(".panel")!)
}
