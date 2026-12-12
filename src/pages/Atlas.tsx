import { useMemo, useState } from 'react'
import { curveCatmullRomClosed, geoGraticule10, geoNaturalEarth1, geoPath, line, polygonArea, scaleLinear } from 'd3'
import { feature } from 'topojson-client'
import landTopo from 'world-atlas/land-110m.json'
import { CIVS, REGION_COLOUR, REGION_NAME, type Civ, type Region } from '../content/civilizations'
import { PageHead, Range } from '../components/ui'
import { useFrame, useReducedMotion, useTitle } from '../lib/hooks'
import { fmtYear } from '../lib/time'
import './maps.css'

const W = 1200, H = 610, N = 56
const land = feature(landTopo as any, (landTopo as any).objects.land) as any
const proj = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[4, 4], [W - 4, H + 60]], { type: 'Sphere' })
const path = geoPath(proj)
const LAND = path(land)!, GRID = path(geoGraticule10())!, SPHERE = path({ type: 'Sphere' })!
const blob = line<[number, number]>().curve(curveCatmullRomClosed.alpha(0.5))

type Pt = [number, number]
/** Same number of points, same direction, same starting angle: so any two shapes can be blended. */
function resample(ring: Pt[]): Pt[] {
  const pts = (polygonArea(ring) < 0 ? [...ring].reverse() : ring).map((p) => proj(p) as Pt)
  const seg = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % pts.length][0], p[1] - pts[(i + 1) % pts.length][1]))
  const total = seg.reduce((a, b) => a + b, 0), out: Pt[] = []
  let i = 0, acc = 0
  for (let k = 0; k < N; k++) {
    const d = (k / N) * total
    while (acc + seg[i] < d) acc += seg[i++]
    const t = (d - acc) / seg[i], a = pts[i], b = pts[(i + 1) % pts.length]
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  }
  const cx = out.reduce((s, p) => s + p[0], 0) / N, cy = out.reduce((s, p) => s + p[1], 0) / N
  const start = out.reduce((best, p, j) => (Math.abs(Math.atan2(p[1] - cy, p[0] - cx)) < Math.abs(Math.atan2(out[best][1] - cy, out[best][0] - cx)) ? j : best), 0)
  return [...out.slice(start), ...out.slice(0, start)]
}
const centre = (r: Pt[]): Pt => [r.reduce((s, p) => s + p[0], 0) / N, r.reduce((s, p) => s + p[1], 0) / N]
const shrink = (r: Pt[]): Pt[] => { const c = centre(r); return r.map((p) => [c[0] + (p[0] - c[0]) * 0.05, c[1] + (p[1] - c[1]) * 0.05]) }

const SHAPES = new Map(CIVS.map((c) => [c.id, c.frames.map((f) => ({ y: f.y, rings: f.rings.map(resample) }))]))

function shapeAt(c: Civ, y: number) {
  const fs = SHAPES.get(c.id)!
  const j = fs.findIndex((f) => f.y > y)
  if (j === 0) return fs[0].rings
  if (j === -1) return fs[fs.length - 1].rings
  const a = fs[j - 1], b = fs[j], t = (y - a.y) / (b.y - a.y), n = Math.max(a.rings.length, b.rings.length)
  return Array.from({ length: n }, (_, k) => {
    const p = a.rings[k] ?? shrink(b.rings[k]), q = b.rings[k] ?? shrink(a.rings[k])
    return p.map((v, m) => [v[0] + (q[m][0] - v[0]) * t, v[1] + (q[m][1] - v[1]) * t] as Pt)
  })
}

/** Nudge names downward until none overlap. */
function place(live: Civ[]) {
  const done: { c: Civ; x: number; y: number; w: number }[] = []
  for (const c of live) {
    const p = proj(c.label)!, x = p[0], w = c.name.length * 4 + 6
    let y = p[1]
    while (done.some((d) => Math.abs(d.x - x) < d.w + w && Math.abs(d.y - y) < 15)) y += 5
    done.push({ c, x, y, w })
  }
  return done
}

// Early centuries pass faster, because we know less about them.
const clock = scaleLinear().domain([0, 0.3, 0.6, 1]).range([-3500, -500, 1000, 1965]).clamp(true)
const START = clock.invert(117)

export default function Atlas() {
  useTitle('Civilization Atlas')
  const still = useReducedMotion()
  const [u, setU] = useState(START)
  const [play, setPlay] = useState(false)
  const [sel, setSel] = useState<string | null>('rome')
  const year = Math.round(clock(u))
  useFrame(play, (dt) => setU((v) => { const n = v + dt / (still ? 120 : 70); if (n >= 1) { setPlay(false); return 1 } return n }))

  const live = CIVS.filter((c) => year >= c.start && year <= c.end)
  const chosen = CIVS.find((c) => c.id === sel)
  const go = (c: Civ) => { setSel(c.id); if (year < c.start || year > c.end) setU(clock.invert(c.frames.reduce((a, f) => (f.rings.length >= a.rings.length ? f : a)).y)) }
  const order = useMemo(() => [...CIVS].sort((a, b) => a.start - b.start), [])

  return (
    <>
      <PageHead title="Civilization Atlas">
        <p>Every one of these states seemed permanent to the people living in it. Press play, or drag through five and a half thousand years.</p>
      </PageHead>

      <section className="map-stage" aria-label="Map">
        <p className="map-year num" aria-hidden="true">{fmtYear(year)}</p>
        <div className="map-scroll" ref={(e) => { if (e && !e.dataset.set) { e.dataset.set = "1"; e.scrollLeft = (e.scrollWidth - e.clientWidth) * 0.56 } }}>
          <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`World map in ${fmtYear(year)}. On the map: ${live.map((c) => c.name).join(', ') || 'none of the states in this atlas'}.`}>
            <defs><clipPath id="land"><path d={LAND} /></clipPath></defs>
            <path d={SPHERE} fill="none" stroke="var(--ink)" strokeOpacity=".5" />
            <path d={GRID} fill="none" stroke="var(--ink)" strokeOpacity=".13" strokeWidth=".6" />
            <path d={LAND} fill="#efe2c2" stroke="#2a1c10" strokeWidth=".8" />
            <g clipPath="url(#land)">
              {live.map((c) => {
                const fade = Math.min(1, (year - c.start + 8) / 40, (c.end - year + 8) / 40)
                const d = shapeAt(c, year).map((r) => blob(r)).join(' ')
                return <path key={c.id} d={d} fill={REGION_COLOUR[c.region]} fillOpacity={(sel === c.id ? 0.74 : 0.46) * fade} stroke={REGION_COLOUR[c.region]} strokeOpacity={fade} strokeWidth={sel === c.id ? 2.4 : 1.2} style={{ cursor: 'pointer' }} onClick={() => setSel(c.id)} />
              })}
            </g>
            <path d={LAND} fill="none" stroke="#2a1c10" strokeWidth=".6" pointerEvents="none" />
            {place(live).map(({ c, x, y }) => <text key={c.id} x={x} y={y} textAnchor="middle" className="civ-name" data-on={sel === c.id} onClick={() => setSel(c.id)}>{c.name}</text>)}
          </svg>
        </div>
        <div className="wrap map-controls">
          <button className="btn" onClick={() => { if (u >= 1) setU(0); setPlay(!play) }}>{play ? 'Pause' : u >= 1 ? 'Play again' : 'Play'}</button>
          <Range label="Year" text={fmtYear(year)} value={u} min={0} max={1} step={0.0005} onChange={(v) => { setPlay(false); setU(v) }} />
          <span className="num ui map-now">{fmtYear(year)}</span>
        </div>
      </section>

      <section className="wrap atlas-lower">
        <div aria-live="polite" className="civ-card">
          {chosen && (
            <div key={chosen.id}>
              <h2 className="head">{chosen.name}</h2>
              <p className="num" style={{ fontStyle: 'italic' }}>{fmtYear(chosen.start)} to {fmtYear(chosen.end)}. {REGION_NAME[chosen.region]}</p>
              <p>{chosen.made}</p>
              <h3 className="sub mt-8 mb-2">How it ended</h3>
              <p>{chosen.ended}</p>
            </div>
          )}
        </div>
        <div>
          <h2 className="sub">All {CIVS.length}, by lifespan</h2>
          <ul className="spans ui">
            {order.map((c) => {
              const a = clock.invert(c.start) * 100, b = clock.invert(Math.min(1965, c.end)) * 100
              return (
                <li key={c.id}><button aria-pressed={sel === c.id} onClick={() => go(c)}><span>{c.name}</span><i><b style={{ left: `${a}%`, width: `${b - a}%`, background: REGION_COLOUR[c.region] }} /><em style={{ left: `${u * 100}%` }} /></i></button></li>
              )
            })}
          </ul>
          <ul className="ui mt-5 flex flex-wrap gap-x-5 gap-y-1">{(Object.keys(REGION_NAME) as Region[]).map((r) => <li key={r}><i className="swatch" style={{ background: REGION_COLOUR[r] }} />{REGION_NAME[r]}</li>)}</ul>
        </div>
      </section>

      <section className="wrap mt-24 max-w-[60rem]">
        <h2 className="head">What this map cannot show</h2>
        <p className="mt-6">Most people, for most of history, lived in none of these places. They lived in societies that left no borders because they did not draw any. An empty area here is not an empty land.</p>
        <p>The shapes were sketched by hand for this site. They are rough approximations, not traced from a scholarly atlas, and before modern surveying any sharp edge is a fiction. Rulers claimed more than they controlled. This is a selection of {CIVS.length} states, not a list of the ones that mattered.</p>
      </section>
    </>
  )
}
