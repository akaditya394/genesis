import { useDeferredValue, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DIALS, DIAL_ORDER, dispatch, PRESETS, RUNS, simulate, START, summary, YEARS, type Dials, type Run } from '../lib/simulator'
import { LineChart } from '../components/LineChart'
import { ClaimRow, PageHead, Range } from '../components/ui'
import { useTitle } from '../lib/hooks'
import './simulator.css'

const read = (s: string | null): Dials | null => {
  const v = s?.split('-').map(Number)
  return v?.length === 6 && v.every((x) => x >= 0 && x <= 100) ? (Object.fromEntries(DIAL_ORDER.map((k, i) => [k, v[i]])) as unknown as Dials) : null
}
const same = (a: Dials, b: Dials) => DIAL_ORDER.every((k) => a[k] === b[k])

const CHARTS = [
  { key: 'warming', title: 'Warming since the 1800s', y: [1, 5] as [number, number], fy: (v: number) => `${v.toFixed(1)}°C`, ticks: [1, 2, 3, 4, 5] },
  { key: 'income', title: 'Income per person', y: [10, 600] as [number, number], log: true, fy: (v: number) => `$${Math.round(v)}k`, ticks: [10, 30, 100, 300] },
  { key: 'top', title: 'Wealth held by the richest tenth', y: [30, 100] as [number, number], fy: (v: number) => `${Math.round(v)}%`, ticks: [40, 60, 80, 100] },
  { key: 'life', title: 'Life expectancy', y: [60, 130] as [number, number], fy: (v: number) => `${Math.round(v)} years`, ticks: [60, 80, 100, 120] },
] as const

export default function Simulator() {
  useTitle('Future Simulator')
  const [params, setParams] = useSearchParams()
  const [d, setD] = useState<Dials>(() => read(params.get('d')) ?? PRESETS[0].d)
  const [pick, setPick] = useState(1)
  const [copied, setCopied] = useState(false)
  const lazy = useDeferredValue(d)
  const runs = useMemo(() => simulate(lazy), [lazy])
  const run = runs[pick - 1], told = dispatch(run, lazy)
  const lost = runs.filter((r) => r.lostAt).length
  const hot = runs.filter((r) => !r.lostAt && r.warming[YEARS] >= 3).length
  const charts = useMemo(() => CHARTS.map((c) => ({ ...c, s: summary(runs, c.key), traces: runs.filter((_, i) => i % 5 === 0).map((r) => r[c.key].map((v, t) => [START + t, v] as [number, number]).filter((_, t) => t % 4 === 0)) })), [runs])

  const save = (n: Dials) => setParams({ d: DIAL_ORDER.map((k) => n[k]).join('-') }, { replace: true, preventScrollReset: true })
  const state = (r: Run) => (r.lostAt ? 'lost' : r.warming[YEARS] >= 3 ? 'hot' : 'held')

  return (
    <>
      <PageHead title="Future Simulator">
        <p>Set six dials. The model then lives through the next hundred years {RUNS} times, with luck falling differently each time. It cannot tell you what will happen. It can show how much depends on things that nobody controls.</p>
      </PageHead>

      <section className="wrap sim">
        <div className="sim-dials">
          <div className="sim-presets" role="group" aria-label="Scenarios">
            {PRESETS.map((p) => <button key={p.name} aria-pressed={same(p.d, d)} onClick={() => { setD(p.d); save(p.d) }}><strong>{p.name}</strong><span className="muted">{p.line}</span></button>)}
          </div>
          {DIAL_ORDER.map((k) => (
            <div key={k} className="dial">
              <label>{DIALS[k].label}</label>
              <Range label={DIALS[k].label} value={d[k]} min={0} max={100} text={`${d[k]} of 100, from “${DIALS[k].low}” to “${DIALS[k].high}”`} onChange={(v) => { const n = { ...d, [k]: v }; setD(n); save(n) }} />
              <div className="ui muted"><span>{DIALS[k].low}</span><span>{DIALS[k].high}</span></div>
            </div>
          ))}
          <button className="btn quiet" onClick={() => { save(d); navigator.clipboard?.writeText(`${location.origin}/simulator?d=${DIAL_ORDER.map((k) => d[k]).join('-')}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800) }, () => {}) }}>{copied ? 'Link copied' : 'Copy a link to this future'}</button>
        </div>

        <div className="sim-out">
          <p className="head sim-verdict" role="status">
            {lost === 0 ? 'In this model, we never lose control of what we built.' : `In ${lost} of this model’s ${RUNS} runs, we lose control of what we built.`}{' '}
            <span className="muted">{hot === 0 ? (lost === RUNS ? '' : 'None of the others reach 3°C.') : `${hot} of the others pass 3°C of warming.`}</span>
          </p>
          <div className="dots" role="group" aria-label="Every run. Choose one to read it.">
            {runs.map((r) => <button key={r.id} data-s={state(r)} aria-pressed={pick === r.id} aria-label={`Run ${r.id}`} onClick={() => setPick(r.id)} />)}
          </div>
          <ul className="ui dots-key"><li><i data-s="held" />Reaches {START + YEARS} below 3°C</li><li><i data-s="hot" />Reaches it above 3°C</li><li><i data-s="lost" />Control is lost</li></ul>

          <p className="ui muted m-0">Read these as consequences of the settings, never as odds. The yearly risk of losing control is a number we made up. <a className="link" href="#method">See what is inside the model</a></p>

          <div className="dispatch" aria-live="polite">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="sub">Run {pick}, written in {told.year}</h2>
              <button className="link ui border-0 bg-transparent p-0" onClick={() => setPick(1 + Math.floor(Math.random() * RUNS))}>Read another run</button>
            </div>
            {told.text.map((t) => <p key={t}>{t}</p>)}
          </div>

          <div className="sim-charts">
            {charts.map((c) => (
              <figure key={c.key} className="m-0">
                <figcaption className="sub">{c.title}</figcaption>
                <LineChart label={`${c.title}, ${START} to ${START + YEARS}`} height={230} log={'log' in c} x={[START, START + YEARS]} y={c.y} fx={(v) => String(Math.round(v))} fy={c.fy} yTicks={[...c.ticks]} xTicks={[2026, 2076, 2126]}
                  lines={[{ id: 'm', label: 'Middle run', colour: 'var(--accent)', points: c.s.mid.map(([x, v]) => [x, Math.min(c.y[1], Math.max(c.y[0], v))]), band: c.s.band.map(([x, a, b]) => [x, Math.max(c.y[0], a), Math.min(c.y[1], b)]), traces: c.traces.map((t) => t.map(([x, v]) => [x, Math.min(c.y[1], Math.max(c.y[0], v))])) },
                    { id: 'r', label: `Run ${pick}`, colour: 'var(--hot)', width: 1.6, points: run[c.key].map((v, t) => [START + t, Math.min(c.y[1], Math.max(c.y[0], v))] as [number, number]).filter((_, t, a) => t % 2 === 0 || t === a.length - 1) }]} />
              </figure>
            ))}
          </div>
          <p className="ui muted">Green: the middle run, with the range that holds eight runs in ten. Red: the run you are reading.</p>
        </div>
      </section>

      <section className="wrap sim-method" id="method">
        <h2 className="head">What is under the glass</h2>
        <div>
          <ClaimRow claim={{ level: 'consensus', text: '*Warming* follows total emissions: about 0.45°C for every 1,000 billion tonnes of CO₂, varied between runs across the IPCC’s range. With emissions held flat, the model gives about the same warming by 2100 as the UN expects from current policies.{src:ipccsyr,unep2026}' }} />
          <ClaimRow claim={{ level: 'debated', text: '*Income* starts near $17,500 per person and grows about 1.5% a year, plus up to 2.2% more as AI matures, less damage from heat. Economists disagree by a factor of ten or more about both of the last two.' }} />
          <ClaimRow claim={{ level: 'speculation', text: '*AI* follows an S-curve. The speed dial moves its midpoint from the 2030s to beyond the century. Nobody knows the true shape.{src:grace2024}' }} />
          <ClaimRow claim={{ level: 'speculation', text: '*Loss of control* has a yearly chance of at most about 1% once systems are very capable, and it falls steeply with care. That number is invented. It is there so that you can see what a small yearly risk does over a century.' }} />
          <ClaimRow claim={{ level: 'speculation', text: '*Longevity* treatments may fail altogether, in which case life expectancy creeps up as it has done. Where they work, the sharing dial decides how many people they reach.' }} />
          <p className="ui muted mt-4">Left out: war, pandemics, falling birth rates, discoveries nobody has thought of, and everything else that usually decides history. The full model is about sixty lines of code, in <code>src/lib/simulator.ts</code>.</p>
        </div>
      </section>
    </>
  )
}
