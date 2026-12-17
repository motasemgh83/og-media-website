/**
 * The drawings at the top of the home page: the tools of our work, then the eye that sees it.
 *
 * One circle never moves. It is the lens, the ball, the logo, the profile picture, the target and the iris,
 * and everything else is drawn around it. Every drawing uses the same strokes in the same order, so one
 * drawing can turn into the next line by line (src/lib/sketch.ts). A stroke that a drawing does not need is left out.
 *
 * Each drawing has two poses: at rest, and in the middle of what that tool does (the board claps, the eye blinks).
 */
const SHARP = 1 // keep this corner sharp
const CORNER = 2 // top left, top right, bottom right, bottom left: each turns into the same corner of the next shape
type P = [x: number, y: number, mark?: number]
type Shape = P[]
type Pose = {
  /** Behind everything, tinted and then white. */
  backA?: Shape
  backB?: Shape
  body?: Shape
  lines?: Shape[]
  /** The pencil and the pointer. */
  tool?: Shape
  /** Inside the circle. */
  inner?: Shape
  blades?: Shape[]
  core: Shape
  /** Bends the circle, and the strokes resting on it. */
  bend?: (p: P) => P
}

export const C = 300
export const R = 84
const LINES = 10
const BLADES = 6

export const roles = [
  { name: "backA", n: 120, closed: true },
  { name: "backB", n: 120, closed: true },
  { name: "body", n: 160, closed: true },
  ...Array.from({ length: LINES }, () => ({ name: "line", n: 24, closed: false })),
  { name: "tool", n: 120, closed: true },
  { name: "ring", n: 120, closed: true },
  { name: "inner", n: 100, closed: true },
  ...Array.from({ length: BLADES }, () => ({ name: "line", n: 8, closed: false })),
  { name: "core", n: 120, closed: true },
]

const rad = (deg: number) => (deg * Math.PI) / 180
const on = (r: number, deg: number, x = C, y = C): P => [x + r * Math.cos(rad(deg)), y + r * Math.sin(rad(deg))]
const turn = (s: Shape, deg: number, x: number, y: number): Shape =>
  s.map(([a, b, m]) => [x + (a - x) * Math.cos(rad(deg)) - (b - y) * Math.sin(rad(deg)), y + (a - x) * Math.sin(rad(deg)) + (b - y) * Math.cos(rad(deg)), m])
const move = (s: Shape, dx: number, dy: number): Shape => s.map(([a, b, m]) => [a + dx, b + dy, m])
const grow = (s: Shape, k: number, x = C, y = C): Shape => s.map(([a, b, m]) => [x + (a - x) * k, y + (b - y) * k, m])
const arc = (r: number, from: number, to: number, x = C, y = C): Shape =>
  Array.from({ length: 73 }, (_, i) => {
    const a = rad(from + ((to - from) * i) / 72)
    return [x + r * Math.cos(a), y + r * Math.sin(a)]
  })
const circle = (r: number, x = C, y = C): Shape => arc(r, -135, 225, x, y).map(([a, b], i) => [a, b, i % 18 || i === 72 ? 0 : CORNER])
const line = (...p: [number, number][]): Shape => p.map(([x, y]) => [x, y, SHARP])

/** A shape with rounded corners: one radius for all or one for each. `corners` says which four points are its corners. */
function poly(points: [number, number][], radius: number | number[] = 0, corners = points.length === 4 ? [0, 1, 2, 3] : []): Shape {
  return points.flatMap((p, i): Shape => {
    const r = typeof radius === "number" ? radius : radius[i]
    const corner = corners.includes(i) ? CORNER : 0
    if (!r) return [[...p, SHARP | corner]]
    const toward = (q: [number, number]): [number, number] => {
      const d = Math.hypot(q[0] - p[0], q[1] - p[1])
      const k = Math.min(r, d / 2) / d
      return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
    }
    const a = toward(points.at(i - 1)!)
    const b = toward(points[(i + 1) % points.length])
    return Array.from({ length: 13 }, (_, j) => {
      const t = j / 12
      const mix = (m: 0 | 1) => {
        const h1 = a[m] + (p[m] - a[m]) * 0.5523
        const h2 = b[m] + (p[m] - b[m]) * 0.5523
        return (1 - t) ** 3 * a[m] + 3 * (1 - t) ** 2 * t * h1 + 3 * (1 - t) * t * t * h2 + t ** 3 * b[m]
      }
      return [mix(0), mix(1), j === 6 ? corner : 0]
    })
  })
}
const box = (x0: number, y0: number, x1: number, y1: number, r = 0) => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r)

const camera = (k: number): Pose => {
  const hole = 36 - 24 * k
  const twist = 34 * k
  const corner = (i: number) => on(hole, i * 60 - 90 + twist) as [number, number]
  return {
    backA: poly([[216, 196], [242, 136], [358, 136], [384, 196]], [4, 16, 16, 4]),
    backB: box(120, 164 + 8 * k, 186, 206, 9),
    body: box(84, 184, 516, 432, 38),
    lines: [line([84, 244], [516, 244]), line([84, 372], [516, 372]), circle(9, 462, 214)],
    inner: circle(64),
    blades: Array.from({ length: BLADES }, (_, i) => line(corner(i), on(64, i * 60 - 90 + twist + 74) as [number, number])),
    core: poly(Array.from({ length: 6 }, (_, i) => corner(i))),
  }
}

const board = (k: number): Pose => {
  const lift = (s: Shape) => turn(s, -13 * (1 - k), 104, 162)
  const stripe = (x: number, y: number, lean: number) => line([x + lean, y], [x, y + 38])
  return {
    backA: lift(box(92, 124, 508, 162, 8)),
    backB: box(92, 162, 508, 208, 8),
    body: poly([[92, 200], [508, 200], [508, 462], [92, 462]], [0, 0, 24, 24]),
    lines: [
      ...[172, 264, 356, 448].map((x) => lift(stripe(x, 124, -28))),
      ...[144, 236, 328, 420].map((x) => stripe(x, 162, 28)),
      line([128, 424], [226, 424]),
      line([374, 424], [472, 424]),
    ],
    core: poly([[280, 262], [346, 300], [280, 338]], 9),
  }
}

const ball = (k: number): Pose => {
  const floor = C + R
  const bend = ([x, y, m]: P): P => [C + (x - C) * (1 + 0.12 * k), floor - (floor - y) * (1 - 0.1 * k), m]
  const key = (x: number, s = 12) => poly([[x, 414 - s], [x + s, 414], [x, 414 + s], [x - s, 414], [x, 414 - s]])
  const wind = (y: number, from: number, to: number) => line([from - 14 * k, y], [to - 22 * k, y])
  const next = (from: number, to: number) => arc(R, from, to, 440 + 12 * k)
  return {
    // Where the ball was on the left, where it goes next on the right.
    backA: circle(R, 160 - 18 * k),
    backB: circle(R, 226 - 8 * k),
    body: box(64, floor, 536, floor + 60, 14),
    lines: [key(160 - 18 * k), key(300, 12 + 4 * k), key(440 + 12 * k), wind(258, 34, 66), wind(300, 18, 58), wind(342, 34, 66), next(-78, -42), next(-18, 18), next(42, 78), line([C, 384], [C, 444])],
    core: circle(58).map(bend),
    bend,
  }
}

const logo = (k: number): Pose => {
  const at = 42 - 34 * k
  const tip = on(R + 3, at)
  const pencil: [number, number][] = [[0, 0], [46, -21], [214, -21], [214, 21], [46, 21]]
  const place = (s: Shape) => turn(move(s, tip[0], tip[1]), 48 - 14 * k, tip[0], tip[1])
  const mark = Array.from({ length: 97 }, (_, i): P => on(31 + 11 * Math.cos(rad(i * 3.75 * 5)), i * 3.75 - 90))
  return {
    backA: turn(box(144, 82, 456, 518, 22), -8, C, C),
    body: box(144, 82, 456, 518, 22),
    lines: [line([222, 428], [378, 428]), line([252, 460], [348, 460]), line([222, 150], [378, 150])],
    tool: place(poly(pencil, [0, 0, 10, 10, 0])),
    core: mark,
  }
}

const phone = (k: number): Pose => {
  const heart = Array.from({ length: 121 }, (_, i): P => {
    const a = rad(i * 3)
    return [C + 2.35 * 16 * Math.sin(a) ** 3, C - 3 - 2.35 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)), i === 0 || i === 60 ? SHARP : 0]
  })
  const said = move(poly([[396, 124], [548, 124], [548, 204], [472, 204], [446, 230], [446, 204], [396, 204]], [20, 20, 20, 0, 0, 0, 20], [0, 1, 2, 6]), 8 * k, -10 * k)
  const reply = move(poly([[52, 384], [204, 384], [204, 464], [154, 464], [154, 490], [128, 464], [52, 464]], [20, 20, 20, 0, 0, 0, 20], [0, 1, 2, 6]), -8 * k, 10 * k)
  return {
    backA: said,
    backB: reply,
    body: box(182, 58, 418, 542, 42),
    lines: [
      line([276, 88], [324, 88]),
      line([228, 428], [372, 428]),
      line([228, 458], [324, 458]),
      move(line([444, 153], [518, 153]), 8 * k, -10 * k),
      move(line([444, 176], [492, 176]), 8 * k, -10 * k),
      move(line([82, 413], [156, 413]), -8 * k, 10 * k),
      move(line([82, 436], [130, 436]), -8 * k, 10 * k),
    ],
    inner: circle(72),
    core: grow(heart, 1 + 0.2 * k),
  }
}

const target = (k: number): Pose => {
  const arrow: [number, number][] = [[0, 0], [116, 46], [68, 64], [48, 114]]
  const away = 26 * (1 - k)
  return {
    backA: circle(222),
    body: circle(152),
    lines: [0, 90, 180, 270].map((a) => line(on(208, a) as [number, number], on(246, a) as [number, number])),
    tool: move(poly(arrow, [0, 8, 4, 8]), 358 + away, 358 + away),
    core: circle(36 + 8 * k),
  }
}

const eye = (k: number): Pose => {
  /** Closing the eye lays everything on the lower lid. */
  const lid = (x: number) => C + 58 * (1 - ((x - C) / 236) ** 2)
  const bend = ([x, y, m]: P): P => [x, y + (lid(x) - y) * k, m]
  const half = (s: 1 | -1) => Array.from({ length: 61 }, (_, i): P => {
    const x = C - s * 236 + (s * 472 * i) / 60
    return [x, C - s * 112 * (1 - ((x - C) / 236) ** 2) ** 0.92, i === 0 || i === 60 ? SHARP : i === 14 || i === 46 ? CORNER : 0]
  })
  return {
    body: [...half(1), ...half(-1).slice(1, -1)].map(bend),
    // Lashes: raised over the open eye, resting under the closed one.
    lines: [-150, -130, -110, -90, -70, -50, -30].map((a) => {
      const up = [on(186, a, C, C + 18), on(228, a, C, C + 18)]
      const x = C + (up[0][0] - C) * 1.12
      const down: P[] = [[x, lid(x) + 12], [x + (x - C) * 0.14, lid(x) + 48]]
      return line(...(up.map(([ux, uy], i) => [ux + (down[i][0] - ux) * k, uy + (down[i][1] - uy) * k]) as [number, number][]))
    }),
    inner: circle(58).map(bend),
    core: circle(34).map(bend),
    bend,
  }
}

/** The same number of points on every stroke. Sharp corners keep a point of their own. `ends`: more points near both ends, where the round corners are. */
function along(pts: Shape, n: number, steps: number, ends = false): number[] {
  const at = [0]
  for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const all = at.at(-1)! || 1
  const out: number[] = []
  for (let i = 0, j = 1; i < n; i++) {
    const d = all * (ends ? (1 - Math.cos((Math.PI * i) / steps)) / 2 : i / steps)
    while (j < pts.length - 1 && at[j] < d) j++
    const t = at[j] === at[j - 1] ? 0 : (d - at[j - 1]) / (at[j] - at[j - 1])
    out.push(pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t)
  }
  pts.forEach(([x, y, mark = 0], i) => {
    const part = at[i] / all
    const k = Math.round((ends ? Math.acos(1 - 2 * part) / Math.PI : part) * steps)
    if (mark & SHARP && k < n) out.splice(k * 2, 2, x, y)
  })
  return out
}

function spread(s: Shape, n: number, closed: boolean): Float32Array {
  if (!closed) return new Float32Array(along(s, n, n - 1))
  const corners = s.flatMap(([, , mark = 0], i) => (mark & CORNER ? [i] : []))
  if (corners.length !== 4) return new Float32Array(along([...s, s[0]], n, n))
  const round = [...s, ...s]
  return new Float32Array(corners.flatMap((from, i) => along(round.slice(from, (corners[i + 1] ?? corners[0] + s.length) + 1), n / 4, n / 4, true)))
}

/** The points of every stroke of a pose, in the order of `roles`. A stroke it does not need is null. */
export type Drawn = (Float32Array | null)[]

const strokes = ({ backA, backB, body, lines = [], tool, inner, blades = [], core, bend = (p) => p }: Pose): Drawn =>
  [backA, backB, body, ...Array.from({ length: LINES }, (_, i) => lines[i]), tool, circle(R).map(bend), inner, ...Array.from({ length: BLADES }, (_, i) => blades[i]), core].map((s, i) =>
    s ? spread(s, roles[i].n, roles[i].closed) : null
  )

export const toPath = (p: Float32Array | null, closed: boolean) => {
  if (!p) return ""
  let d = ""
  for (let i = 0; i < p.length; i += 2) d += `${i ? "L" : "M"}${Math.round(p[i] * 10) / 10} ${Math.round(p[i + 1] * 10) / 10}`
  return closed ? `${d}Z` : d
}

/** In the order they follow each other. `act` is how long the work takes: there, a moment, and back (in ms). */
const order: [(k: number) => Pose, number[]][] = [
  [camera, [160, 60, 300]],
  [board, [150, 110, 480]],
  [ball, [420, 0, 520]],
  [logo, [620, 60, 620]],
  [phone, [200, 60, 360]],
  [target, [300, 80, 420]],
  [eye, [130, 60, 260]],
]
const drawn: { rest: Drawn; work: Drawn; act: number[] }[] = []
/** Worked out the first time it is needed. */
export const drawing = (i: number) => (drawn[i] ??= { rest: strokes(order[i][0](0)), work: strokes(order[i][0](1)), act: order[i][1] })
