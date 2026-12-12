import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LEVELS, type Claim, type Level } from '../content/evidence'
import { sourceNo } from '../content/sources'
import { IMAGES, imagePage, imageUrl, type ImageId, type Img } from '../content/images'
import { useReducedMotion } from '../lib/hooks'

/** Content strings support *emphasis* and {src:id,id} citations. Nothing else. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*|\{src:[^}]+\})/g).map((part, i) => {
        if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>
        if (part.startsWith('{src:'))
          return part.slice(5, -1).split(',').map((id) => (
            <Link key={i + id} className="cite" to={`/sources#${id}`} aria-label={`Source ${sourceNo(id)}`}>{sourceNo(id)}</Link>
          ))
        return part
      })}
    </>
  )
}

/** The mark for a claim: solid when we know, dotted when we are guessing. */
export function Mark({ level }: { level: Level }) {
  const ring = { cx: 8, cy: 8, r: 6.4, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      {level === 'established' && <circle cx="8" cy="8" r="7.3" fill="currentColor" />}
      {level === 'consensus' && <><circle {...ring} /><circle cx="8" cy="8" r="3.4" fill="currentColor" /></>}
      {level === 'debated' && <><circle {...ring} /><path d="M8 1.6a6.4 6.4 0 0 1 0 12.8z" fill="currentColor" /></>}
      {level === 'projection' && <circle {...ring} strokeDasharray="5 3.04" />}
      {level === 'speculation' && <circle {...ring} strokeDasharray="0.1 3.92" strokeLinecap="round" strokeWidth="2.1" />}
    </svg>
  )
}

export const Evidence = ({ level }: { level: Level }) => (
  <Link to="/sources#evidence" className="ev" style={{ textDecoration: 'none' }} title={LEVELS[level].means}>
    <Mark level={level} />{LEVELS[level].label}
  </Link>
)

export const ClaimRow = ({ claim }: { claim: Claim }) => (
  <div className="claim">
    <Mark level={claim.level} />
    <div><Rich text={claim.text} /><small>{LEVELS[claim.level].label}</small></div>
  </div>
)

export function Photo({ id, width = 1280, className = '', eager }: { id: ImageId; width?: 500 | 960 | 1280 | 1920; className?: string; eager?: boolean }) {
  const [ok, set] = useState(false)
  return <img src={imageUrl(id, width)} alt={IMAGES[id].alt} loading={eager ? 'eager' : 'lazy'} decoding="async" referrerPolicy="no-referrer" className={`${className} ${ok ? 'in' : ''}`} ref={(e) => { if (e?.complete && e.naturalWidth) set(true) }} onLoad={() => set(true)} />
}

export function Plate({ id, ratio, width, ink, className = '', note }: { id: ImageId; ratio?: string; width?: 500 | 960 | 1280 | 1920; ink?: boolean; className?: string; note?: ReactNode }) {
  const img: Img = IMAGES[id]
  return (
    <figure className={`plate ${ink ? 'ink' : ''} ${className}`}>
      <div className="frame" style={{ aspectRatio: ratio }}><Photo id={id} width={width} /></div>
      <figcaption>{note && <>{note} </>}<a className="link" href={imagePage(id)} target="_blank" rel="noreferrer">{img.credit}</a>{img.licence && ` (${img.licence})`}</figcaption>
    </figure>
  )
}

/** Full-width image that drifts against the scroll. */
export function Panorama({ id, height = '100svh', children, shade = 0.45 }: { id: ImageId; height?: string; children?: ReactNode; shade?: number }) {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-9%', '9%'])
  return (
    <section ref={ref} className="plate" style={{ position: 'relative', minHeight: height, overflow: 'hidden', background: '#000', display: 'grid' }}>
      <motion.div style={{ y, position: 'absolute', inset: '-10% 0' }}><Photo id={id} width={1920} /></motion.div>
      <div style={{ position: 'absolute', inset: 0, background: `rgb(0 0 0 / ${shade})` }} />
      <div className="wrap" style={{ position: 'relative', display: 'grid', paddingBlock: '7rem 3rem' }}>{children}</div>
      <a className="ui link" style={{ position: 'absolute', right: 'var(--gutter)', bottom: '1rem', fontSize: '.85rem', color: '#e8e6df', textShadow: '0 1px 6px #000' }} href={imagePage(id)} target="_blank" rel="noreferrer">{IMAGES[id].credit}</a>
    </section>
  )
}

export function Range({ value, min, max, step = 1, onChange, label, text }: { value: number; min: number; max: number; step?: number; onChange: (v: number) => void; label: string; text?: string }) {
  return (
    <input type="range" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={text}
      onChange={(e) => onChange(+e.target.value)} style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} />
  )
}

/** Opening of every instrument page. */
export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="wrap" style={{ paddingTop: 'clamp(6rem, 12vh, 8.5rem)', paddingBottom: '2rem', display: 'grid', gap: '1.2rem' }}>
      <h1 className="head" style={{ fontSize: 'clamp(2.6rem, 7vw, 6.6rem)' }}>{title}</h1>
      <div style={{ maxWidth: '44rem' }}>{children}</div>
    </header>
  )
}
