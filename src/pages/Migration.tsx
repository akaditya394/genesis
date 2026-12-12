import { useState } from 'react'
import { geoDistance, geoInterpolate, geoPath, scaleLog } from 'd3'
import { geoAirocean } from 'd3-geo-polygon'
import { feature } from 'topojson-client'
import landTopo from 'world-atlas/land-110m.json'
import { LEGS, type Leg } from '../content/migration'
import { Evidence, PageHead, Range, Rich } from '../components/ui'
import { useFrame, useTitle } from '../lib/hooks'
import './maps.css'

const W = 1200, H = 600
const proj = geoAirocean().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'Sphere' })
const path = geoPath(proj)
const LAND = path(feature(landTopo as any, (landTopo as any).objects.land) as any)!
const SHEET = path({ type: 'Sphere' })!

/** The first fraction t of a route, along great circles. */
function partial(via: [number, number][], t: number) {
  const d = via.slice(1).map((p, i) => geoDistance(via[i], p)), total = d.reduce((a, b) => a + b, 0)
  let left = total * t
  const out: [number, number][] = [via[0]]
  for (let i = 0; i < d.length && left > 0; i++) {
    const f = Math.min(1, left / d[i]), go = geoInterpolate(via[i], via[i + 1]), n = Math.max(2, Math.ceil(d[i] * 30))
    for (let k = 1; k <= n; k++) out.push(go((k / n) * f))
    left -= d[i]
  }
  return path({ type: 'LineString', coordinates: out }) ?? ''
}
const FULL = LEGS.map((l) => (l.via.length > 1 ? partial(l.via, 1) : ''))

// A log scale of time: without it, the last 10,000 years would be three pixels wide.
const clock = scaleLog().domain([320000, 600]).range([0, 1]).clamp(true)
const round = (v: number) => { const m = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / m) * m }

export default function Migration() {
  useTitle('Human Migration')
  const [u, setU] = useState(1)
  const [play, setPlay] = useState(false)
  const [sel, setSel] = useState('irhoud')
  const ago = clock.invert(u)
  useFrame(play, (dt) => {
    const n = Math.min(1, u + dt / 38), now = clock.invert(n)
    setU(n)
    const latest = LEGS.filter((l) => l.arrived >= now).sort((a, b) => a.arrived - b.arrived)[0]
    if (latest) setSel(latest.id)
    if (n >= 1) setPlay(false)
  })
  const leg = LEGS.find((l) => l.id === sel)!
  const choose = (l: Leg) => { setPlay(false); setSel(l.id); if (ago > l.arrived) setU(clock(l.arrived * 0.99)) }

  return (
    <>
      <PageHead title="Human Migration">
        <p>Buckminster Fuller’s 1943 map unfolds the globe so that the continents form almost one island. It shows what our ancestors found: a world you could very nearly walk across.</p>
      </PageHead>

      <section className="map-stage dymax" style={{ marginTop: 0 }} aria-label="Migration map">
        <p className="map-year num" aria-live="off">{round(ago).toLocaleString('en')}<span style={{ fontSize: '.4em' }}> years ago</span></p>
        <div className="map-scroll">
          <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Dymaxion map of the world with migration routes">
            <path d={SHEET} fill="#2a1c10" fillOpacity=".07" stroke="#2a1c10" strokeOpacity=".4" strokeWidth=".8" />
            <path d={LAND} className="land" />
            {LEGS.map((l, i) => {
              const t = Math.max(0, Math.min(1, (clock(ago) - clock(l.left)) / (clock(l.arrived) - clock(l.left))))
              return (
                <g key={l.id}>
                  {FULL[i] && <path d={FULL[i]} className="route-bg" />}
                  {FULL[i] && t > 0 && <path d={t === 1 ? FULL[i] : partial(l.via, t)} className="route" strokeOpacity={sel === l.id ? 1 : 0.62} />}
                </g>
              )
            })}
            {LEGS.filter((l) => ago <= l.arrived).map((l) => {
              const [x, y] = proj(l.via[l.via.length - 1])!, on = sel === l.id
              return (
                <g key={l.id} className="site" transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-label={`${l.place}, ${l.when}`} onClick={() => choose(l)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(l) } }}>
                  <circle r="16" fill="transparent" />
                  <circle r={on ? 7 : 4.5} fill={on ? '#8c2717' : '#e4d4ae'} stroke="#8c2717" strokeWidth="2" />
                  <text x={l.dx ?? 0} y={l.dy ?? 0} textAnchor={l.anchor ?? 'start'} style={{ fontSize: on ? 21 : 16 }}>{l.place}</text>
                </g>
              )
            })}
          </svg>
        </div>
        <div className="wrap map-controls">
          <button className="btn" onClick={() => { if (u >= 1) setU(0); setPlay(!play) }}>{play ? 'Pause' : u >= 1 ? 'Walk it' : 'Play'}</button>
          <Range label="Years ago" text={`${round(ago).toLocaleString('en')} years ago`} value={u} min={0} max={1} step={0.001} onChange={(v) => { setPlay(false); setU(v) }} />
          <span className="ui map-now num">{round(ago).toLocaleString('en')} years ago</span>
        </div>
      </section>

      <section className="wrap journey">
        <div className="civ-card" aria-live="polite">
          <div key={leg.id}>
            <h2 className="head">{leg.place}</h2>
            <p className="num" style={{ fontStyle: 'italic' }}>{leg.when}</p>
            <p><Rich text={leg.text} /></p>
            <Evidence level={leg.level} />
          </div>
        </div>
        <ol>
          {[...LEGS].sort((a, b) => b.arrived - a.arrived).map((l) => <li key={l.id}><button aria-pressed={sel === l.id} onClick={() => choose(l)}><span>{l.place}</span><span className="num ui muted">{round(l.arrived).toLocaleString('en')}</span></button></li>)}
        </ol>
      </section>

      <section className="wrap mt-24 max-w-[60rem]">
        <h2 className="head">Nobody was migrating</h2>
        <p className="mt-6">Lines on a map make it look like a march. It was nothing of the kind. If each generation’s children settled just thirty kilometres beyond their parents, people could cross from Africa to Australia in about fifteen thousand years, and nobody on the way would know they had gone anywhere.</p>
        <p>Routes are schematic. They connect dated sites and follow plausible corridors, including land now under the sea. Real movements branched, reversed, mixed and died out. New finds shift these dates nearly every year.</p>
      </section>
    </>
  )
}
