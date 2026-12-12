import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { interpolateRgbBasis } from 'd3'
import { PRESENT, REGIMES, RELIGION, WEALTH, type PresentSection } from '../content/present'
import { POPULATION, TEMPERATURE } from '../content/data'
import { LineChart } from '../components/LineChart'
import { ClaimRow, Panorama, Photo, Plate, Rich } from '../components/ui'
import { useTitle } from '../lib/hooks'
import { fmtYear } from '../lib/time'
import './present.css'

const billions = (v: number) => (v === 0 ? '0' : v >= 1e9 ? `${+(v / 1e9).toFixed(1)} billion` : `${Math.round(v / 1e6)} million`)

function PopulationChart() {
  const [view, set] = useState<'all' | 'modern' | 'log'>('all')
  const modern = view === 'modern'
  return (
    <figure className="m-0">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Chart view">
        {([['all', '12,000 years'], ['modern', 'Since 1800'], ['log', '12,000 years, log scale']] as const).map(([k, t]) => (
          <button key={k} className="btn quiet" aria-pressed={view === k} onClick={() => set(k)}>{t}</button>
        ))}
      </div>
      <LineChart label="World population over the last 12,000 years" height={440} log={view === 'log'}
        lines={[{ id: 'pop', label: 'Population', colour: 'var(--accent)', points: modern ? POPULATION.filter((d) => d[0] >= 1800) : POPULATION }]}
        x={modern ? [1800, 2026] : [-10000, 2026]} y={view === 'log' ? [1e6, 1e10] : [0, 9e9]} fx={fmtYear} fy={billions}
        xTicks={modern ? [1800, 1850, 1900, 1950, 2026] : [-10000, -5000, 1, 2026]} yTicks={view === 'log' ? [1e6, 1e7, 1e8, 1e9, 1e10] : [0, 2e9, 4e9, 6e9, 8e9]} />
      <figcaption className="ui muted mt-2">World population. Figures before 1800 are model estimates; before 1 CE they could be wrong by half or more. <Rich text="{src:owid}" /></figcaption>
    </figure>
  )
}

/** A hundred coins, moved between an equal share and the actual one. */
function Coins() {
  const [real, set] = useState(true)
  const coins: { x: number; y: number }[] = []
  WEALTH.forEach((g, col) => {
    const n = real ? g.coins : g.people
    for (let i = 0; i < n; i++) coins.push({ x: col * 250 + 22 + (i % 5) * 42, y: 440 - Math.floor(i / 5) * 42 })
  })
  return (
    <figure className="coins m-0">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="How wealth is shared">
        <button className="btn quiet" aria-pressed={!real} onClick={() => set(false)}>If every share were equal</button>
        <button className="btn quiet" aria-pressed={real} onClick={() => set(true)}>As it is</button>
      </div>
      <svg viewBox="0 0 1000 560" role="img" aria-label={WEALTH.map((g) => `${g.label}: ${real ? g.coins : g.people} coins`).join('. ')}>
        {WEALTH.map((g, i) => (
          <g key={g.label} transform={`translate(${i * 250 + 4} 0)`}>
            <line x1="0" x2="216" y1="468" y2="468" stroke="var(--ink)" />
            <text className="strong" y="500" style={{ fontSize: 21, fontWeight: 600 }}>{g.label}</text>
            <text y="528" style={{ fontSize: 19 }}>{real ? g.coins : g.people} {(real ? g.coins : g.people) === 1 ? 'coin' : 'coins'}</text>
          </g>
        ))}
        {coins.map((c, i) => (
          <motion.circle key={i} r="17" fill="var(--accent)" stroke="var(--bg)" strokeWidth="2" initial={false} animate={{ cx: c.x, cy: c.y }} transition={{ type: 'spring', stiffness: 60, damping: 15, delay: i * 0.004 }} />
        ))}
      </svg>
      <figcaption className="ui muted">Share of global household wealth, 2025. Debts are subtracted, so some people in the last group own less than nothing. <Rich text="{src:wir2026}" /></figcaption>
    </figure>
  )
}

const heat = interpolateRgbBasis(['#173f6e', '#4b8cc0', '#b9d3e4', '#e9e4da', '#f2b795', '#d9532f', '#7c1414'])

function Stripes() {
  const [i, set] = useState(TEMPERATURE.length - 1)
  const t = TEMPERATURE[i]
  const pick = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    set(Math.max(0, Math.min(TEMPERATURE.length - 1, Math.floor(((e.clientX - r.left) / r.width) * TEMPERATURE.length))))
  }
  return (
    <figure className="m-0">
      <div className="stripes" tabIndex={0} role="slider" aria-label="Year" aria-valuemin={1880} aria-valuemax={2025} aria-valuenow={1880 + i} aria-valuetext={`${1880 + i}: ${t} degrees`}
        onPointerMove={pick} onPointerDown={pick}
        onKeyDown={(e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); set(Math.max(0, Math.min(TEMPERATURE.length - 1, i + d))) } }}>
        {TEMPERATURE.map((v, k) => <i key={k} style={{ background: heat((v + 1.05) / 2.1) }} />)}
        <b style={{ left: `${((i + 0.5) / TEMPERATURE.length) * 100}%` }} />
      </div>
      <figcaption className="wrap stripes-read num">
        <span className="head">{1880 + i}</span>
        <span>{t > 0 ? '+' : t < 0 ? '−' : ''}{Math.abs(t).toFixed(2)}°C against the 1951 to 1980 average</span>
        <span className="ui muted">Move across the stripes, or use the arrow keys.</span>
      </figcaption>
    </figure>
  )
}

function Mammals() {
  const kind = (i: number) => (i < 60 ? 'stock' : i < 96 ? 'human' : 'wild')
  return (
    <figure className="m-0">
      <div className="mammals" role="img" aria-label="Of every 100 units of mammal mass, 60 are livestock, 36 are human and 4 are wild">
        {Array.from({ length: 100 }, (_, i) => (
          <motion.i key={i} data-k={kind(i)} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: i * 0.012 }} />
        ))}
      </div>
      <ul className="ui mt-5 flex flex-wrap gap-x-8 gap-y-2 num">
        <li><i className="key" data-k="stock" />60 livestock and pets</li><li><i className="key" data-k="human" />36 human</li><li><i className="key" data-k="wild" />4 wild</li>
      </ul>
    </figure>
  )
}

function Regimes() {
  return (
    <figure className="m-0">
      <div className="regimes" role="img" aria-label={REGIMES.map((r) => `${r.label} ${r.v}%`).join(', ')}>
        {REGIMES.map((r) => <div key={r.label} style={{ flexGrow: r.v, background: r.colour }} />)}
      </div>
      <ul className="regime-keys num">
        {REGIMES.map((r) => <li key={r.label}><i className="key" style={{ background: r.colour }} /><span className="sub">{r.v}%</span><span className="ui muted">{r.label}</span></li>)}
      </ul>
      <figcaption className="ui muted mt-4">Share of world population by type of government, end of 2025. <Rich text="{src:vdem2026}" /></figcaption>
    </figure>
  )
}

function Beliefs() {
  return (
    <figure className="m-0">
      <table className="beliefs num">
        <caption className="sr-only">Share of world population by religion, 2020</caption>
        <tbody>
          {RELIGION.map((r, i) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td><motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.07, ease: [0.2, 0.7, 0.1, 1] }} style={{ width: `${(r.v / 28.8) * 100}%` }} /></td>
              <td>{r.v}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="ui muted mt-4">Share of world population, 2020. <Rich text="{src:pew2025}" /></figcaption>
    </figure>
  )
}

function Text({ s, children }: { s: PresentSection; children?: ReactNode }) {
  return (
    <div className="story">
      <h2 className="head">{s.title}</h2>
      {s.body.map((p) => <p key={p}><Rich text={p} /></p>)}
      {children}
      <div className="claims">{s.claims.map((c) => <ClaimRow key={c.text} claim={c} />)}</div>
    </div>
  )
}

export default function Present() {
  useTitle('The Present')
  const p = PRESENT
  return (
    <div className="present">
      <header className="present-open">
        <div className="plate"><Photo id="citylights" width={1920} eager /></div>
        <div className="wrap">
          <h1 className="title">The Present</h1>
          <p className="sub">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. You are alive at the strangest moment so far, and it feels like an ordinary day.</p>
        </div>
      </header>

      <section id={p.people.id} className="wrap split"><Text s={p.people} /><PopulationChart /></section>
      <section id={p.wealth.id} className="wrap split flip"><Text s={p.wealth} /><Coins /></section>

      <section id={p.machines.id} className="machines">
        <Plate id="servers" width={1280} />
        <div className="wrap"><Text s={p.machines}><p className="sub unsettling">{p.machines.unsettling}</p></Text></div>
      </section>

      <section id={p.climate.id} className="climate">
        <Stripes />
        <div className="wrap split"><Text s={p.climate} /><Plate id="aral" width={960} note="Not every wound is warming. The Aral Sea was drained to water cotton." /></div>
      </section>

      <section id={p.life.id} className="wrap split flip"><Text s={p.life} /><Mammals /></section>
      <section id={p.power.id} className="wrap power"><Regimes /><Text s={p.power} /></section>
      <section id={p.belief.id} className="wrap split"><Text s={p.belief} /><Beliefs /></section>

      <Panorama id="webb" height="125svh" shade={0.3}>
        <div id={p.sky.id} className="self-end max-w-[42rem]" style={{ background: 'rgb(8 8 10 / .78)', padding: 'clamp(1.4rem, 3vw, 2.8rem)' }}>
          <h2 className="head mb-6">{p.sky.title}</h2>
          {p.sky.body.map((b) => <p key={b}><Rich text={b} /></p>)}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn" to="/future">Continue to the Future</Link>
            <Link className="btn quiet" to="/then-now">Compare then and now</Link>
          </div>
        </div>
      </Panorama>
    </div>
  )
}
