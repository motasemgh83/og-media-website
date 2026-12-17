/**
 * Turns one drawing into the next.
 *
 * The big shapes change straight into each other, corner to corner. The small lines go home first: they slide
 * into the circle, turning the way a lens ring turns, and the new ones come out of it. So the middle of every
 * change is clean, and the circle stays still all the way through.
 */
import { C, R, roles, type Drawn } from "./drawings"

const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const within = (t: number, from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)))

/** Every point slid straight onto the circle, then turned along it. */
function home(p: Float32Array, deg: number): Float32Array {
  const a = (deg * Math.PI) / 180
  const out = new Float32Array(p.length)
  for (let i = 0; i < p.length; i += 2) {
    const at = Math.atan2(p[i + 1] - C, p[i] - C) + a
    out[i] = C + R * Math.cos(at)
    out[i + 1] = C + R * Math.sin(at)
  }
  return out
}

export function lerp(a: Float32Array, b: Float32Array, t: number): Float32Array {
  const out = new Float32Array(a.length)
  for (let i = 0; i < a.length; i++) out[i] = a[i] + (b[i] - a[i]) * t
  return out
}

/** Around the centre instead of across it, so a line turns on its way and never cuts through the circle. */
function swing(a: Float32Array, b: Float32Array, t: number): Float32Array {
  const out = new Float32Array(a.length)
  for (let i = 0; i < a.length; i += 2) {
    const [ax, ay, bx, by] = [a[i] - C, a[i + 1] - C, b[i] - C, b[i + 1] - C]
    const from = Math.atan2(ay, ax)
    let way = Math.atan2(by, bx) - from
    way -= Math.round(way / (2 * Math.PI)) * 2 * Math.PI
    const r = Math.hypot(ax, ay) * (1 - t) + Math.hypot(bx, by) * t
    out[i] = C + r * Math.cos(from + way * t)
    out[i + 1] = C + r * Math.sin(from + way * t)
  }
  return out
}

/** The same closed shape, starting from the point that has the least way to go. */
function fit(a: Float32Array, b: Float32Array): Float32Array {
  const n = a.length / 2
  let best = Infinity
  let shift = 0
  for (let k = 0; k < n; k++) {
    let d = 0
    for (let i = 0; i < n; i += 8) {
      const j = (i + k) % n
      d += (a[i * 2] - b[j * 2]) ** 2 + (a[i * 2 + 1] - b[j * 2 + 1]) ** 2
    }
    if (d < best) [best, shift] = [d, k]
  }
  const out = new Float32Array(b.length)
  for (let i = 0; i < out.length; i++) out[i] = b[(i + shift * 2) % out.length]
  return out
}

const TURN = 26

/** Everything that can be worked out before the change starts. Returns the drawing at any moment from 0 to 1. */
export function change(from: Drawn, to: Drawn): (t: number) => Drawn {
  const steps = roles.map(({ name }, i): ((t: number) => Float32Array | null) => {
    const [a, b] = [from[i], to[i]]
    if (a && b && name !== "line") {
      const end = name === "core" ? fit(a, b) : b
      return (t) => (t >= 1 ? b : lerp(a, end, inOut(t)))
    }
    const into = a && home(a, TURN)
    const out = b && home(b, -TURN)
    // The pencil, the bubbles and the pointer are bigger than a line, so they take a little longer.
    const [gone, start] = name === "line" ? [0.44, 0.5] : [0.6, 0.36]
    return (t) => {
      if (a && t < gone) return swing(a, into!, within(t, 0, gone) ** 2.2)
      if (b && t >= 1) return b
      if (b && t > start) return swing(out!, b, 1 - (1 - within(t, start, 1)) ** 3)
      return null
    }
  })
  return (t) => steps.map((step) => step(t))
}

/** The drawing at work: part of the way from one pose to the other. */
export const pose = (rest: Drawn, work: Drawn, k: number): Drawn => rest.map((p, i) => p && work[i] && (k ? lerp(p, work[i]!, k) : p))
