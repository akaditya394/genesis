import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PointField, POINTS } from '../three/LazyPointField'
import type { FieldState } from '../three/PointField'
import type { ShapeName } from '../three/shapes'
import { Evidence, Photo, Rich } from '../components/ui'
import { EntryForm } from '../components/EntryForm'
import { LorenzDrawing } from '../components/LorenzDrawing'
import { CHAPTERS, QUESTION } from '../content/home'
import { discoveryFor } from '../content/discoveries'
import { INSTRUMENTS, WORLDS } from '../content/site'
import type { ImageId } from '../content/images'
import { useTitle } from '../lib/hooks'
import './home.css'

const SHAPE_ORDER: ShapeName[] = ['galaxy', ...CHAPTERS.map((c) => c.shape), 'ring']
const OFFSET = [0, ...CHAPTERS.map((c) => (c.side === 'left' ? 1.25 : -1.25)), 0]
const AGO = [13.8e9, ...CHAPTERS.map((c) => c.ago), 0]
const DOOR_IMAGE: Partial<Record<string, ImageId>> = { past: 'vesalius', present: 'cupola' }

const smooth = (t: number) => t * t * (3 - 2 * t)

function Wordmark() {
  return (
    <h1 className="wordmark" aria-label="GENESIS">
      {[...'GENESIS'].map((l, i) => (
        <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}><i>{l}</i><i>{l}</i><i>{l}</i></span>
      ))}
    </h1>
  )
}

export default function Home() {
  useTitle('GENESIS')
  const field = useRef<FieldState>({ stage: 0, x: OFFSET, fade: 1 })
  const story = useRef<HTMLDivElement>(null)
  const gauge = useRef<HTMLDivElement>(null)
  const [preview, setPreview] = useState(0)
  const today = useMemo(() => discoveryFor(new Date()), [])

  useEffect(() => {
    const onScroll = () => {
      const acts = [...story.current!.querySelectorAll<HTMLElement>('[data-act]')]
      const mid = innerHeight / 2
      const centres = acts.map((a) => { const r = a.getBoundingClientRect(); return r.top + r.height / 2 - mid })
      let i = 0
      while (i < centres.length - 1 && centres[i + 1] <= 0) i++
      const span = (centres[i + 1] ?? 1) - centres[i]
      const p = centres[i] > 0 || i === centres.length - 1 ? 0 : -centres[i] / span
      // Hold each arrangement while its text is being read; move between them.
      const t = smooth(Math.min(1, Math.max(0, (p - 0.25) / 0.5)))
      field.current.stage = i + t
      field.current.fade = story.current!.getBoundingClientRect().bottom > innerHeight * 0.45 ? 1 : 0

      const j = Math.min(AGO.length - 1, i + 1)
      const ago = Math.expm1(Math.log1p(AGO[i]) * (1 - t) + Math.log1p(AGO[j]) * t)
      const g = gauge.current!
      g.style.opacity = field.current.stage > 0.15 && field.current.fade && field.current.stage < SHAPE_ORDER.length - 1.2 ? '1' : '0'
      const mag = ago > 1000 ? Math.pow(10, Math.floor(Math.log10(ago)) - 2) : 1
      g.firstElementChild!.textContent = ago < 1 ? 'Now' : (Math.round(ago / mag) * mag).toLocaleString('en')
      g.lastElementChild!.textContent = ago < 1 ? '' : 'years ago'
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  return (
    <>
      <PointField shapes={SHAPE_ORDER} state={field} className="cosmos" />
      <div ref={gauge} className="gauge ui num" aria-hidden="true"><strong /><span /></div>

      <div ref={story} className="relative">
        <section className="hero wrap" data-act>
          <div className="hero-foot">
            <Wordmark />
            <div className="hero-lines">
              <p className="tagline">From stardust to silicon.</p>
              <p className="m-0">Four billion years of history. Thousands of civilizations. One species. An uncertain future.</p>
            </div>
            <ul className="hero-doors">
              {WORLDS.map((w) => (
                <li key={w.path}><Link to={w.path} data-w={w.world}><span>{w.verb}</span><svg viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg></Link></li>
              ))}
            </ul>
          </div>
        </section>

        {CHAPTERS.map((c) => (
          <section key={c.shape} className="act wrap" data-act data-side={c.side}>
            <motion.div className="act-text" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ margin: '-30% 0px -25% 0px' }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
              <h2 className="head">{c.title}</h2>
              {c.body.map((p) => <p key={p}><Rich text={p.replace('{points}', POINTS.toLocaleString('en'))} /></p>)}
            </motion.div>
          </section>
        ))}

        <section className="act question wrap" data-act>
          <div>
            <h2 className="head">{QUESTION}</h2>
            <EntryForm />
          </div>
        </section>
      </div>

      <section className="doors" aria-label="Three worlds">
        {WORLDS.map((w) => (
          <Link key={w.path} to={w.path} data-world={w.world} className={`door ${w.world === 'past' ? 'vellum' : ''}`}>
            <div className="door-art plate" aria-hidden="true">{DOOR_IMAGE[w.world] ? <Photo id={DOOR_IMAGE[w.world]!} width={960} /> : <LorenzDrawing />}</div>
            <div className="door-text">
              <h2 className="head">{w.title}</h2>
              <p>{w.line}</p>
              <span className="ui link num">{w.verb}</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="wrap instruments">
        <div>
          <h2 className="sub mb-8">Eight instruments for looking at ourselves</h2>
          <ul>
            {INSTRUMENTS.map((r, i) => (
              <li key={r.path} onMouseEnter={() => setPreview(i)} onFocus={() => setPreview(i)} data-on={preview === i}>
                <Link to={r.path}><span className="head">{r.title}</span><span className="muted">{r.line}</span></Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="instruments-view plate" aria-hidden="true">
          {INSTRUMENTS.map((r, i) => <div key={r.path} data-on={preview === i}><Photo id={r.image!} width={960} /></div>)}
        </div>
      </section>

      <section className="wrap today">
        <p className="ui muted num m-0">Today, {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}{today.on ? `. On this day, ${today.when}` : today.when ? `. Entry from ${today.when}` : ''}</p>
        <h2 className="head">{today.title}</h2>
        <div className="max-w-[40rem]">
          <p className="mt-0"><Rich text={today.body} /></p>
          <div className="flex flex-wrap items-center gap-6">{today.level && <Evidence level={today.level} />}<Link className="btn" to="/daily">Open Daily Discovery</Link></div>
        </div>
      </section>
    </>
  )
}
