import { useMemo, useState, type ReactNode } from 'react'
import { area, curveMonotoneX, line, scaleLinear, scaleLog } from 'd3'
import { useSize } from '../lib/hooks'

export interface Line {
  id: string
  label: string
  colour: string
  points: [number, number][]
  /** [x, low, high] */
  band?: [number, number, number][]
  /** thin background traces, one per simulated run */
  traces?: [number, number][][]
  width?: number
}

interface Props {
  lines: Line[]
  x: [number, number]
  y: [number, number]
  log?: boolean
  height?: number
  fx?: (v: number) => string
  fy?: (v: number) => string
  xTicks?: number[]
  yTicks?: number[]
  label: string
  /** vertical rule, e.g. the present */
  rule?: { x: number; text: string }
  children?: ReactNode
}

export function LineChart({ lines, x, y, log, height = 360, fx = String, fy = String, xTicks, yTicks, label, rule }: Props) {
  const [ref, { w }] = useSize<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const m = { t: 18, r: 14, b: 30, l: 72 }
  const sx = useMemo(() => scaleLinear(x, [m.l, Math.max(m.l + 1, w - m.r)]), [w, x[0], x[1]])
  const sy = useMemo(() => (log ? scaleLog(y, [height - m.b, m.t]) : scaleLinear(y, [height - m.b, m.t])), [height, log, y[0], y[1]])
  const path = line<[number, number]>().x((d) => sx(d[0])).y((d) => sy(d[1])).curve(curveMonotoneX)
  const band = area<[number, number, number]>().x((d) => sx(d[0])).y0((d) => sy(d[1])).y1((d) => sy(d[2])).curve(curveMonotoneX)
  const near = (pts: [number, number][], v: number) => pts.reduce((a, b) => (Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a))
  const hx = hover === null ? null : near(lines[0].points, hover)[0]

  return (
    <div ref={ref} style={{ position: 'relative', height }} onPointerLeave={() => setHover(null)}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setHover(sx.invert(e.clientX - r.left)) }}>
      {w > 0 && (
        <svg width={w} height={height} role="img" aria-label={label}>
          {(yTicks ?? sy.ticks(4)).map((t) => (
            <g key={t}><line x1={m.l} x2={w - m.r} y1={sy(t)} y2={sy(t)} stroke="var(--line)" /><text x={m.l - 8} y={sy(t) + 4} textAnchor="end">{fy(t)}</text></g>
          ))}
          {(xTicks ?? sx.ticks(Math.max(2, Math.floor(w / 130)))).filter((t, i, a) => i === 0 || i === a.length - 1 || (sx(a[a.length - 1]) - sx(t) > 84 && sx(t) - sx(a[0]) > 84)).map((t, i, a) => <text key={t} x={sx(t)} y={height - 8} textAnchor={i === 0 ? 'start' : i === a.length - 1 ? 'end' : 'middle'}>{fx(t)}</text>)}
          {rule && <g><line x1={sx(rule.x)} x2={sx(rule.x)} y1={m.t} y2={height - m.b} stroke="var(--muted)" strokeDasharray="2 4" /><text x={sx(rule.x) + 6} y={m.t + 10}>{rule.text}</text></g>}
          {lines.map((l) => (
            <g key={l.id}>
              {l.band && <path d={band(l.band)!} fill={l.colour} opacity={0.16} />}
              {l.traces?.map((t, i) => <path key={i} d={path(t)!} fill="none" stroke={l.colour} strokeWidth={0.7} opacity={0.13} />)}
            </g>
          ))}
          {lines.map((l) => <path key={l.id} d={path(l.points)!} fill="none" stroke={l.colour} strokeWidth={l.width ?? 2.2} strokeLinejoin="round" />)}
          {hx !== null && (
            <g pointerEvents="none">
              <line x1={sx(hx)} x2={sx(hx)} y1={m.t} y2={height - m.b} stroke="var(--ink)" opacity={0.5} />
              {lines.map((l) => <circle key={l.id} cx={sx(hx)} cy={sy(near(l.points, hx)[1])} r={4.5} fill={l.colour} stroke="var(--bg)" strokeWidth={2} />)}
            </g>
          )}
        </svg>
      )}
      {hx !== null && (
        <div className="tip num" style={{ left: Math.min(Math.max(sx(hx), 90), w - 90), top: Math.max(40, Math.min(...lines.map((l) => sy(near(l.points, hx)[1])))) }}>
          <strong>{fx(hx)}</strong>{lines.map((l) => <div key={l.id}>{lines.length > 1 && `${l.label}: `}{fy(near(l.points, hx)[1])}</div>)}
        </div>
      )}
    </div>
  )
}
