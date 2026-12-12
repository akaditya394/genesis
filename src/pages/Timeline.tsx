import { useEffect, useMemo, useRef, useState } from 'react'
import { select, ticks as niceTicks, zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3'

import { CIVS } from '../content/civilizations'
import { EVENTS, LANES, type Lane, type TimelineEvent } from '../content/events'
import { Evidence, Mark, PageHead, Rich } from '../components/ui'
import { useFrame, useReducedMotion, useSize, useTitle } from '../lib/hooks'
import { fmtYear, NOW } from '../lib/time'
import './timeline.css'

const K = 30 // years either side of now over which the log scale is nearly linear
const lg = (y: number) => Math.sign(y - NOW) * Math.log10(1 + Math.abs(y - NOW) / K)
const unlg = (v: number) => NOW + Math.sign(v) * K * (10 ** Math.abs(v) - 1)
const Y0 = -13.8e9, Y1 = 7.6e9
const L0 = lg(Y0) - 0.25, L1 = lg(Y1) + 0.55
const logPos = (y: number) => (lg(y) - L0) / (L1 - L0)
const linPos = (y: number) => 0.02 + 0.96 * ((y - Y0) / (Y1 - Y0))

const ERAS = [
  { t: 'Everything', a: Y0, b: Y1 }, { t: 'Humans', a: -4e6, b: 2200 }, { t: 'History', a: -4000, b: 2060 }, { t: 'Modern', a: 1440, b: 2050 }, { t: 'What comes next', a: 1990, b: Y1 },
]
const CANDIDATES = [-13.8e9, -1e10, -5e9, -2e9, -1e9, -5e8, -2e8, -1e8, -2e7, -5e6, -1e6, NOW - 3e5, NOW - 1e5, -28000, -1e4, -5e3, -2e3, 1, 1000, 1500, 1800, 1900, 1950, 2000, 2026, 2050, 2100, 2200, 2500, 3000, 5000, 12026, NOW + 1e5, 1e6, 1e7, 1e8, 1e9, 7.6e9]

const MAXK = 300
const ROW = 25, LANE_H = 114, TOP = 34

export default function Timeline() {
  useTitle('Humanity Timeline')
  const still = useReducedMotion()
  const [ref, { w }] = useSize<HTMLDivElement>()
  const svg = useRef<SVGSVGElement>(null)
  const zb = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null)
  const [tf, setTf] = useState<ZoomTransform>(zoomIdentity)
  const [truth, setTruth] = useState(false)
  const [mix, setMix] = useState(0) // 0: logarithmic, 1: true scale
  const [off, setOff] = useState<Set<Lane>>(new Set())
  const [sel, setSel] = useState<TimelineEvent>(EVENTS.find((e) => e.t === 'You')!)

  const target = truth ? 1 : 0
  useFrame(mix !== target, (dt) => setMix((m) => (still ? target : target > m ? Math.min(1, m + dt / 2.2) : Math.max(0, m - dt / 1.4))))

  useEffect(() => {
    if (!w) return
    const z = zoom<SVGSVGElement, unknown>().scaleExtent([1, MAXK])
      .wheelDelta((e) => -e.deltaY * (Math.abs(e.deltaY) < 40 ? 0.01 : 0.003)).translateExtent([[0, 0], [w, 1]]).extent([[0, 0], [w, 1]])
      .filter((e) => (e.type === 'wheel' ? e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > 0 || document.activeElement === svg.current : !e.button))
      .on('zoom', (e) => setTf(e.transform))
    zb.current = z
    select(svg.current!).call(z).on('dblclick.zoom', null)
  }, [w])

  const ease = mix * mix * (3 - 2 * mix)
  const X = (y: number) => tf.applyX((logPos(y) * (1 - ease) + linPos(y) * ease) * w)
  const move = (t: ZoomTransform) => { const s = select(svg.current!); (still ? s : (s as any).transition().duration(900)).call(zb.current!.transform, t) }
  const show = (a: number, b: number) => {
    const pos = truth ? linPos : logPos, p = pos(a) * w, q = pos(b) * w, k = Math.min(MAXK, (w * 0.92) / Math.max(q - p, 0.001))
    move(zoomIdentity.translate(w / 2 - (k * (p + q)) / 2, 0).scale(k))
  }
  const choose = (e: TimelineEvent) => {
    setSel(e)
    const x = X(e.y)
    if (x < 60 || x > w - 160) { const p = (truth ? linPos : logPos)(e.y) * w; move(zoomIdentity.translate(w * 0.45 - tf.k * p, 0).scale(tf.k)) }
  }

  const shown = EVENTS.filter((e) => !off.has(e.lane))
  const step = (d: number) => { const i = shown.indexOf(sel); choose(shown[(i + d + shown.length) % shown.length]) }

  // Labels are placed by importance; the rest stay as marks until there is room.
  const placed = useMemo(() => {
    const taken: Record<string, [number, number][]> = {}, out: { e: TimelineEvent; x: number; y: number; label: boolean; flip: boolean }[] = []
    for (const e of [...shown].sort((a, b) => +(b === sel) - +(a === sel) || b.w - a.w)) {
      const x = X(e.y)
      if (x < -20 || x > w + 20) continue
      const lane = LANES.findIndex((l) => l.id === e.lane), lw = e.t.length * 7.6 + 26, flip = x + lw > w - 4
      const a = flip ? x - lw : x - 9, b = flip ? x + 9 : x + lw
      let row = -1
      for (let r = 0; r < 3 && row < 0; r++) if (!(taken[lane + ':' + r] ??= []).some(([p, q]) => a < q && b > p)) row = r
      if (row >= 0 && a > -4) taken[lane + ':' + row].push([a, b])
      out.push({ e, x, flip, y: TOP + lane * LANE_H + (row >= 0 ? 32 + row * ROW : 102), label: row >= 0 && a > -4 })
    }
    return out.reverse()
  }, [tf, w, ease, sel, off])

  const civRows = useMemo(() => {
    const rows: number[] = []
    return CIVS.map((c) => { const a = X(c.start), b = X(c.end); return { c, a, b } }).filter((r) => r.b > 0 && r.a < w && r.b - r.a > 3).sort((p, q) => p.a - q.a).map((r) => {
      let row = rows.findIndex((end) => end < r.a - 3)
      if (row < 0) { row = rows.length; rows.push(0) }
      rows[row] = r.b
      return { ...r, row }
    })
  }, [tf, w, ease])

  const CIV_Y = TOP + LANES.length * LANE_H + 18, CIV_ROWS = 9, H = CIV_Y + CIV_ROWS * 13 + 12

  // Ticks: round years when close in, chosen landmarks when far out.
  const inv = (x: number) => { const p = tf.invertX(x) / (w || 1); return ease < 0.5 ? unlg(p * (L1 - L0) + L0) : Y0 + ((p - 0.02) / 0.96) * (Y1 - Y0) }
  const a = inv(0), b = inv(w), tickYears = b - a < 4000 ? niceTicks(a, b, Math.max(3, w / 130)).map((v) => v || 1) : CANDIDATES
  let lastX = -1e9
  const axis = w ? tickYears.map((y) => ({ y, x: X(y) })).filter((t) => { if (t.x < 10 || t.x > w - 40 || t.x - lastX < 118) return false; lastX = t.x; return true }) : []

  const historyPx = (Math.abs(linPos(NOW) - linPos(-3300)) * w * tf.k)
  const oursPx = (Math.abs(linPos(NOW) - linPos(-300000)) * w * tf.k)
  const px = (v: number) => (v >= 1 ? v.toFixed(v < 10 ? 1 : 0) + ' pixels' : v > 0.01 ? v.toFixed(2) + ' of a pixel' : `1/${Math.round(1 / v).toLocaleString('en')} of a pixel`)

  return (
    <>
      <PageHead title="Humanity Timeline">
        <p>Twenty-one billion years on one line. Drag to move. Pinch, or hold Ctrl and scroll, to go in.</p>
      </PageHead>

      <div className="wrap tl-bar">
        <div role="group" aria-label="Jump to" className="flex flex-wrap gap-2">
          {ERAS.map((e) => <button key={e.t} className="btn quiet" onClick={() => { if (truth && e.t !== 'Everything') setTruth(false); const pos = logPos, p = pos(e.a) * w, q = pos(e.b) * w, k = (w * 0.92) / (q - p); e.t === 'Everything' ? move(zoomIdentity) : move(zoomIdentity.translate(w / 2 - (k * (p + q)) / 2, 0).scale(k)) }}>{e.t}</button>)}
        </div>
        <div className="flex gap-2">
          <button className="btn quiet" aria-label="Zoom out" onClick={() => (select(svg.current!) as any).transition().duration(still ? 0 : 350).call(zb.current!.scaleBy, 0.5)}>−</button>
          <button className="btn quiet" aria-label="Zoom in" onClick={() => (select(svg.current!) as any).transition().duration(still ? 0 : 350).call(zb.current!.scaleBy, 2)}>+</button>
          <button className="btn" aria-pressed={truth} onClick={() => { move(zoomIdentity); setTruth(!truth) }}>{truth ? 'Back to a readable scale' : 'Show true scale'}</button>
        </div>
      </div>

      <div ref={ref} className="tl">
        <svg ref={svg} width={w} height={H} tabIndex={0} role="group" aria-label="Timeline. Use left and right arrow keys to move between events."
          onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) } }}>
          <rect width={w} height={H} fill="transparent" />
          {axis.map((t) => <g key={t.y}><line x1={t.x} x2={t.x} y1={TOP - 8} y2={H} stroke="var(--line)" strokeOpacity=".6" /><text x={t.x + 5} y={18} className="num">{fmtYear(t.y)}</text></g>)}
          {X(NOW) > 0 && X(NOW) < w && <rect x={X(NOW)} y={TOP - 8} width={w - X(NOW)} height={H} fill="var(--accent-2)" opacity=".06" />}
          {LANES.map((l, i) => <line key={l.id} x1="0" x2={w} y1={TOP + i * LANE_H} y2={TOP + i * LANE_H} stroke="var(--line)" />)}
          <line x1={X(NOW)} x2={X(NOW)} y1={TOP - 8} y2={H} stroke="var(--accent)" strokeWidth="1.5" />
          {placed.map(({ e, x, y, label, flip }) => (
            <g key={e.t} className="ev-mark" data-on={e === sel} opacity={off.has(e.lane) ? 0 : 1} transform={`translate(${x} ${y})`} onClick={() => setSel(e)}>
              {label && <rect x={flip ? -(e.t.length * 7.6 + 18) : -8} y={-12} width={e.t.length * 7.6 + 26} height="24" fill="transparent" />}
              <svg x="-6" y="-6" width="12" height="12" viewBox="0 0 16 16" color={e.y > NOW ? 'var(--accent-2)' : 'var(--accent)'} overflow="visible"><Mark level={e.level} /></svg>
              {label && <text x={flip ? -12 : 12} y="5" textAnchor={flip ? 'end' : 'start'}>{e.t}</text>}
            </g>
          ))}
          {civRows.filter((r) => r.row < CIV_ROWS).map(({ c, a, b, row }) => (
            <g key={c.id} opacity={1 - ease * 0.4}>
              <rect x={a} y={CIV_Y + row * 13} width={b - a} height="10" fill="var(--ink)" opacity=".26"><title>{`${c.name}, ${fmtYear(c.start)} to ${fmtYear(c.end)}`}</title></rect>
              {b - a > c.name.length * 6 + 8 && <text x={Math.max(4, a + 4)} y={CIV_Y + row * 13 + 8.5} style={{ fontSize: 10.5, fill: 'var(--ink)' }} pointerEvents="none">{c.name}</text>}
            </g>
          ))}
        </svg>
        <ul className="lane-names ui">
          {LANES.map((l, i) => (
            <li key={l.id} style={{ top: TOP + i * LANE_H }}><button aria-pressed={!off.has(l.id)} onClick={() => { const n = new Set(off); n.has(l.id) ? n.delete(l.id) : n.add(l.id); setOff(n) }} title={off.has(l.id) ? 'Show' : 'Hide'}>{l.label}</button></li>
          ))}
          <li style={{ top: CIV_Y - 17 }}><span>States and empires</span></li>
        </ul>
      </div>

      {truth && (
        <p className="wrap head tl-truth" role="status">
          At true scale, everything since the invention of writing is {px(historyPx)} wide. <span className="muted">The whole existence of our species is {px(oursPx)}.</span>
        </p>
      )}

      <section className="wrap tl-detail" aria-live="polite">
        <div key={sel.t}>
          <p className="num m-0" style={{ color: sel.y > NOW ? 'var(--accent-2)' : 'var(--accent)' }}>{fmtYear(sel.y)}</p>
          <h2 className="head">{sel.t}</h2>
        </div>
        <div>
          <p><Rich text={sel.d} /></p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="btn quiet" onClick={() => step(-1)}>Earlier</button><button className="btn quiet" onClick={() => step(1)}>Later</button>
            <Evidence level={sel.level} />
            <button className="link ui border-0 bg-transparent p-0" onClick={() => show(sel.y - Math.max(60, Math.abs(sel.y - NOW) * 0.35), sel.y + Math.max(60, Math.abs(sel.y - NOW) * 0.35))}>Zoom to this moment</button>
          </div>
        </div>
      </section>
    </>
  )
}
