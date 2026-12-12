import { geoEquirectangular, geoPath } from 'd3'
import { feature } from 'topojson-client'
import land from 'world-atlas/land-110m.json'

/** Every shape is the same number of points, rearranged. */
export type ShapeName =
  | 'galaxy' | 'supernova' | 'earth' | 'helix' | 'hand' | 'ziggurat' | 'lights' | 'chip' | 'ring'
  | 'lattice' | 'knot' | 'terrain' | 'orbit' | 'lorenz'

type Rand = () => number
const TAU = Math.PI * 2

function rng(seed: number): Rand {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const gauss = (r: Rand) => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r())

export const R_EARTH = 1.7
function lonLat(lon: number, lat: number, r: number): [number, number, number] {
  const p = ((lon + 180) * Math.PI) / 180, t = ((90 - lat) * Math.PI) / 180
  return [-r * Math.cos(p) * Math.sin(t), r * Math.cos(t), r * Math.sin(p) * Math.sin(t)]
}

function canvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c.getContext('2d', { willReadFrequently: true })!
}

/** Place points with probability proportional to a density image. */
function fromDensity(n: number, r: Rand, w: number, h: number, d: (i: number) => number, put: (u: number, v: number) => [number, number, number]) {
  const cum = new Float64Array(w * h)
  let s = 0
  for (let i = 0; i < w * h; i++) cum[i] = s += d(i)
  const out = new Float32Array(n * 3)
  for (let k = 0; k < n; k++) {
    const t = r() * s
    let lo = 0, hi = w * h - 1
    while (lo < hi) {
      const m = (lo + hi) >> 1
      if (cum[m] < t) lo = m + 1
      else hi = m
    }
    out.set(put(((lo % w) + r()) / w, (Math.floor(lo / w) + r()) / h), k * 3)
  }
  return out
}

function galaxy(n: number, r: Rand) {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const bulge = r() < 0.2
    if (bulge) {
      o.set([gauss(r) * 0.3, gauss(r) * 0.16, gauss(r) * 0.3], i * 3)
      continue
    }
    const d = 0.2 + Math.pow(r(), 0.75) * 3.1
    const arm = Math.floor(r() * 2) * Math.PI + (r() < 0.3 ? Math.PI / 2 : 0)
    const a = arm + Math.log(d + 0.25) * 2.5 + gauss(r) * (0.2 + 0.12 / (d + 0.2)) + (r() < 0.22 ? r() * TAU : 0)
    o.set([Math.cos(a) * d, gauss(r) * (0.045 + 0.02 * d), Math.sin(a) * d], i * 3)
  }
  return o
}

function supernova(n: number, r: Rand) {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t = Math.acos(2 * r() - 1), p = r() * TAU
    const f = Math.sin(p * 5 + Math.sin(t * 7) * 2) * Math.sin(t * 9 + Math.cos(p * 3) * 2)
    const d = r() < 0.12 ? Math.abs(gauss(r)) * 0.3 : 1.45 + f * 0.42 + gauss(r) * 0.05 + Math.pow(r(), 9) * 1.6
    o.set([d * Math.sin(t) * Math.cos(p) * 1.25, d * Math.cos(t) * 0.95, d * Math.sin(t) * Math.sin(p)], i * 3)
  }
  return o
}

const cosLat = (i: number, w: number, h: number) => Math.sin((Math.PI * (Math.floor(i / w) + 0.5)) / h)

function earth(n: number, r: Rand) {
  const w = 720, h = 360, c = canvas(w, h)
  const path = geoPath(geoEquirectangular().fitSize([w, h], { type: 'Sphere' }), c)
  c.fillStyle = '#fff'
  c.beginPath()
  path(feature(land as any, (land as any).objects.land) as any)
  c.fill()
  const px = c.getImageData(0, 0, w, h).data
  return fromDensity(n, r, w, h, (i) => (0.05 + px[i * 4] / 255) * cosLat(i, w, h),
    (u, v) => lonLat(u * 360 - 180, 90 - v * 180, R_EARTH * (1.004 + r() * 0.012)))
}

/** City lights: density is taken from the NASA night-lights image itself. */
function lights(n: number, r: Rand, img: HTMLImageElement) {
  const w = 1440, h = 720, c = canvas(w, h)
  c.drawImage(img, 0, 0, w, h)
  const px = c.getImageData(0, 0, w, h).data
  return fromDensity(n, r, w, h,
    (i) => Math.pow(Math.max(0, (px[i * 4] + px[i * 4 + 1]) / 510 - 0.14), 1.25) * cosLat(i, w, h),
    (u, v) => lonLat(u * 360 - 180, 90 - v * 180, R_EARTH * (1.004 + Math.pow(r(), 12) * 0.12)))
}

function helix(n: number, r: Rand) {
  const o = new Float32Array(n * 3), turns = 3.2, H = 5.4, rungs = 64
  for (let i = 0; i < n; i++) {
    if (r() < 0.62) {
      const t = r(), a = t * turns * TAU + (r() < 0.5 ? 0 : 2.4), j = 0.055
      o.set([Math.cos(a) * 0.95 + gauss(r) * j, (t - 0.5) * H + gauss(r) * j, Math.sin(a) * 0.95 + gauss(r) * j], i * 3)
    } else {
      const t = (Math.floor(r() * rungs) + 0.5) / rungs, a = t * turns * TAU, b = a + 2.4, m = r(), j = 0.012
      o.set([
        (Math.cos(a) * (1 - m) + Math.cos(b) * m) * 0.95 + gauss(r) * j,
        (t - 0.5) * H + gauss(r) * j,
        (Math.sin(a) * (1 - m) + Math.sin(b) * m) * 0.95 + gauss(r) * j,
      ], i * 3)
    }
  }
  return o
}

/** A negative stencil: pigment blown around a hand, so the hand is where nothing is. */
function hand(n: number, r: Rand) {
  const S = 420, c = canvas(S, S)
  c.fillStyle = c.strokeStyle = '#fff'
  c.lineCap = c.lineJoin = 'round'
  const limb = (pts: number[][], w: number) => {
    c.lineWidth = w
    c.beginPath()
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    c.stroke()
  }
  c.beginPath()
  c.moveTo(160, 226)
  c.bezierCurveTo(150, 290, 165, 320, 182, 338)
  c.lineTo(180, 420)
  c.lineTo(252, 420)
  c.lineTo(250, 338)
  c.bezierCurveTo(278, 315, 280, 270, 273, 222)
  c.bezierCurveTo(250, 196, 185, 196, 160, 226)
  c.fill()
  limb([[174, 232], [158, 170], [148, 122]], 28)
  limb([[202, 218], [197, 140], [194, 82]], 30)
  limb([[230, 218], [237, 142], [243, 90]], 29)
  limb([[256, 232], [277, 172], [290, 134]], 25)
  limb([[176, 305], [134, 268], [98, 232]], 31)
  const px = c.getImageData(0, 0, S, S).data
  const soft = canvas(S, S)
  soft.filter = 'blur(16px)'
  soft.drawImage(c.canvas, 0, 0)
  const bl = soft.getImageData(0, 0, S, S).data
  return fromDensity(n, r, S, S, (i) => {
    if (px[i * 4 + 3] > 90) return 0.0015
    const x = (i % S) / S - 0.48, y = Math.floor(i / S) / S - 0.52, d = Math.hypot(x, y * 0.92)
    return (0.1 + Math.pow(bl[i * 4 + 3] / 255, 0.8) * 2.4) * Math.exp(-Math.pow(d / 0.34, 4)) + 0.006 * Math.exp(-d * 3)
  }, (u, v) => [(u - 0.48) * 4.9, (0.54 - v) * 4.9, gauss(r) * 0.05])
}

function ziggurat(n: number, r: Rand) {
  const o = new Float32Array(n * 3), L = 6, H = 0.42, q = 0.028
  const put = (i: number, x: number, y: number, z: number) => o.set([Math.round(x / q) * q, y - 1.35, Math.round(z / q) * q], i * 3)
  const flip = () => (r() < 0.5 ? 1 : -1)
  for (let i = 0; i < n; i++) {
    const k = r()
    if (k < 0.16) {
      const a = r() * TAU, d = 2 + Math.pow(r(), 2) * 3
      o.set([Math.cos(a) * d, -1.36 + gauss(r) * 0.01, Math.sin(a) * d], i * 3)
    } else if (k < 0.24) {
      const t = r()
      put(i, (r() - 0.5) * 0.5, t * H * (L - 1), 2.5 - t * 1.75)
    } else {
      const l = Math.min(L - 1, Math.floor(Math.pow(r(), 1.25) * L)), s = 1.9 - l * 0.3, a = (r() * 2 - 1) * s, f = flip()
      const top = r() < 0.26
      const e = (top ? s - r() * 0.3 : s) * f
      const y = top ? (l + 1) * H : (l + Math.round(r() * 9) / 9) * H
      if (r() < 0.5) put(i, a, y, e)
      else put(i, e, y, a)
    }
  }
  return o
}

function chip(n: number, r: Rand) {
  const o = new Float32Array(n * 3), g = 0.075
  const snap = (v: number) => Math.round(v / g) * g
  const traces = Array.from({ length: 420 }, () => ({
    side: Math.floor(r() * 4), al: snap((r() * 2 - 1) * 0.85), l1: 0.08 + r() * 0.45, b: 0, l2: 0.1 + r() * 0.55, pad: r() < 0.6,
  }))
  // Fan outwards, so that the four sides meet at the corners.
  for (const t of traces) t.b = snap(t.al * r() * 1.25)
  const rot = (s: number, u: number, v: number) => (s === 0 ? [u, v] : s === 1 ? [-u, v] : s === 2 ? [v, u] : [v, -u])
  for (let i = 0; i < n; i++) {
    if (r() < 0.34) {
      const q = 0.05, bx = Math.floor(r() * 4), bz = Math.floor(r() * 4)
      o.set([
        -0.86 + bx * 0.44 + Math.round((r() * 0.38) / q) * q,
        0.06 + ((bx * 7 + bz * 3) % 5) * 0.035 * Math.round(r()),
        -0.86 + bz * 0.44 + Math.round((r() * 0.38) / q) * q,
      ], i * 3)
      continue
    }
    const t = traces[Math.floor(r() * traces.length)], ab = Math.abs(t.b), L = t.l1 + ab + t.l2, at = r() * L
    let u: number, v: number
    if (t.pad && r() < 0.12) {
      const a = r() * TAU
      u = 1 + L + Math.cos(a) * 0.03
      v = t.al + t.b + Math.sin(a) * 0.03
    } else {
      u = 1 + at
      v = at < t.l1 ? t.al : at < t.l1 + ab ? t.al + Math.sign(t.b) * (at - t.l1) : t.al + t.b
    }
    const [x, z] = rot(t.side, u, v)
    o.set([x, 0, z], i * 3)
  }
  return o
}

function ring(n: number, r: Rand) {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, d = 2.35 + Math.pow(r(), 2.2) * 2.6
    o.set([Math.cos(a) * d, gauss(r) * 0.02 * d, Math.sin(a) * d], i * 3)
  }
  return o
}

function lattice(n: number, r: Rand) {
  const N = 170
  const nodes = Array.from({ length: N }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / N, p = i * 2.39996, q = Math.sqrt(1 - y * y), d = 1.15 + r() * 0.85
    return [Math.cos(p) * q * d, y * d, Math.sin(p) * q * d]
  })
  const edges: [number, number][] = []
  nodes.forEach((a, i) =>
    nodes
      .map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j])
      .sort((p, q) => p[0] - q[0])
      .slice(1, 6)
      .forEach(([, j]) => edges.push([i, j])))
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const k = r()
    if (k < 0.28) {
      const a = nodes[Math.floor(r() * N)]
      o.set(a.map((c) => c + gauss(r) * 0.035), i * 3)
    } else {
      const [p, q] = edges[Math.floor(r() * edges.length)], a = nodes[p], b = k > 0.93 ? [0, 0, 0] : nodes[q], t = r()
      o.set(a.map((c, m) => c + (b[m] - c) * t + gauss(r) * 0.005), i * 3)
    }
  }
  return o
}

function knot(n: number, r: Rand) {
  const o = new Float32Array(n * 3), q = 0.26
  for (let i = 0; i < n; i++) {
    const t = r() * TAU, w = (Math.floor(r() * 9) / 9) * TAU + t * 4, c = 1.35 + 0.55 * Math.cos(3 * t) + Math.cos(w) * q
    o.set([c * Math.cos(2 * t), 0.72 * Math.sin(3 * t) + Math.sin(w) * q, c * Math.sin(2 * t)], i * 3)
  }
  return o
}

function terrain(n: number, r: Rand) {
  const o = new Float32Array(n * 3), g = 0.075
  for (let i = 0; i < n; i++) {
    let x = (r() * 2 - 1) * 4.2, z = (r() * 2 - 1) * 2.8
    if (r() < 0.12) {
      x = 1.3 + gauss(r) * 0.3
      z = -0.3 + gauss(r) * 0.3
    }
    if (r() < 0.5) x = Math.round(x / g) * g
    if (r() < 0.6) z = Math.round(z / g) * g
    const peak = 2.6 * Math.exp(-((x - 1.3) ** 2 + (z + 0.3) ** 2) / 0.1)
    o.set([x, -1.1 + peak + 0.13 * Math.sin(x * 1.7) * Math.cos(z * 2.1), z], i * 3)
  }
  return o
}

function orbit(n: number, r: Rand) {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    if (r() < 0.3) {
      const y = 2 * r() - 1, p = r() * TAU, q = Math.sqrt(1 - y * y), d = 0.62
      o.set([Math.cos(p) * q * d, y * d, Math.sin(p) * q * d], i * 3)
    } else {
      const b = Math.floor(r() * 11), inc = b * 0.57, yaw = b * 1.31, d = 0.95 + b * 0.16
      const a = (Math.floor(r() * 90) / 90) * TAU + gauss(r) * 0.006
      const x = Math.cos(a) * d, z0 = Math.sin(a) * d, y = z0 * Math.sin(inc), z = z0 * Math.cos(inc)
      o.set([x * Math.cos(yaw) - z * Math.sin(yaw), y + gauss(r) * 0.006, x * Math.sin(yaw) + z * Math.cos(yaw)], i * 3)
    }
  }
  return o
}

/** The Lorenz attractor: fully determined, and impossible to predict for long. */
function lorenz(n: number) {
  const o = new Float32Array(n * 3), dt = 0.0045
  let x = 0.1, y = 0, z = 0
  for (let i = -800; i < n; i++) {
    const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z
    x += dx * dt
    y += dy * dt
    z += dz * dt
    if (i >= 0) o.set([x * 0.095, (z - 25) * 0.085, y * 0.06], i * 3)
  }
  return o
}

const makers: Record<Exclude<ShapeName, 'lights'>, (n: number, r: Rand) => Float32Array> = {
  galaxy, supernova, earth, helix, hand, ziggurat, chip, ring, lattice, knot, terrain, orbit, lorenz,
}

export function makeShape(name: ShapeName, n: number, night?: HTMLImageElement) {
  const r = rng(name.length * 7919 + name.charCodeAt(0))
  if (name === 'lights') return night ? lights(n, r, night) : earth(n, r)
  return makers[name](n, r)
}

interface Look { a: string; b: string; spin: number; tilt: number; size: number; scale: number; alpha: number; yaw?: number }

/** How each arrangement is coloured, held and turned. `spin` is in radians per second. */
export const SHAPES: Record<ShapeName, Look> = {
  galaxy: { a: '#ffe6bd', b: '#86a8ff', spin: 0.035, tilt: 0.62, size: 1, scale: 1.12, alpha: 0.75 },
  supernova: { a: '#ff8a5c', b: '#7fb4ff', spin: 0.05, tilt: 0.2, size: 1, scale: 1, alpha: 0.7 },
  earth: { a: '#ffe9c4', b: '#9fd0ff', spin: 0.07, tilt: 0.32, size: 0.62, scale: 1, alpha: 0.42, yaw: 2.6 },
  helix: { a: '#a8f0c4', b: '#ffe9b8', spin: 0.28, tilt: 0.12, size: 0.9, scale: 0.92, alpha: 0.7 },
  hand: { a: '#c9512f', b: '#e89a55', spin: 0, tilt: 0, size: 1.05, scale: 0.98, alpha: 0.72 },
  ziggurat: { a: '#f0c680', b: '#c98a4b', spin: 0.06, tilt: 0.36, size: 1, scale: 0.98, alpha: 0.9, yaw: 0.7 },
  lights: { a: '#ffd27a', b: '#fff2d2', spin: 0.06, tilt: 0.36, size: 0.55, scale: 1, alpha: 0.8, yaw: 4.2 },
  chip: { a: '#7ff5e0', b: '#b9cdff', spin: 0.04, tilt: 0.85, size: 0.85, scale: 0.98, alpha: 0.85, yaw: 0.35 },
  ring: { a: '#ffe6bd', b: '#86a8ff', spin: 0.03, tilt: 0.24, size: 0.9, scale: 1, alpha: 0.5 },
  lattice: { a: '#8ff5e4', b: '#a9c0ff', spin: 0.07, tilt: 0.2, size: 0.75, scale: 1, alpha: 0.6 },
  knot: { a: '#c8d5ff', b: '#7af0da', spin: 0.12, tilt: 0.5, size: 0.75, scale: 0.8, alpha: 0.6 },
  terrain: { a: '#7aa2ff', b: '#8ff5e4', spin: 0, tilt: 0.34, size: 0.95, scale: 1, alpha: 1, yaw: 0.35 },
  orbit: { a: '#dfe6ff', b: '#7af0da', spin: 0.09, tilt: 0.3, size: 0.8, scale: 0.9, alpha: 0.65 },
  lorenz: { a: '#ff5c78', b: '#ffb09a', spin: 0.06, tilt: 0.05, size: 0.72, scale: 1.05, alpha: 0.6, yaw: -0.5 },
}
