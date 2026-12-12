import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FUTURE, type FutureChapter } from '../content/future'
import { PointField } from '../three/LazyPointField'
import type { FieldState } from '../three/PointField'
import type { ShapeName } from '../three/shapes'
import { Mark, Rich } from '../components/ui'
import { useStored, useTitle } from '../lib/hooks'
import type { Level } from '../content/evidence'
import './future.css'

const SHAPES: ShapeName[] = ['ring', ...FUTURE.map((f) => f.shape), 'ring']
const X = [0, ...FUTURE.map((_, i) => (i % 2 ? -1.35 : 1.35)), 0]

function Track({ level, name, items }: { level: Level; name: string; items: string[] }) {
  return (
    <div className="track" data-level={level}>
      <h3 className="ev"><Mark level={level} />{name}</h3>
      <div>{items.map((t) => <p key={t}><Rich text={t} /></p>)}</div>
    </div>
  )
}

function Dilemma({ f }: { f: FutureChapter }) {
  const [pick, save] = useStored<number | null>('dilemma:' + f.id, null)
  return (
    <div className="dilemma">
      <p className="sub">{f.ask.q}</p>
      <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Your answer">
        {f.ask.options.map((o, i) => <button key={o.label} className="btn" aria-pressed={pick === i} onClick={() => save(i)}>{o.label}</button>)}
      </div>
      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {pick !== null && <motion.p key={pick} className="reply" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}><Rich text={f.ask.options[pick].reply} /></motion.p>}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function Future() {
  useTitle('The Future')
  const field = useRef<FieldState>({ stage: 0, x: X, fade: 1 })
  const root = useRef<HTMLDivElement>(null)
  const [here, setHere] = useState(0)

  useEffect(() => {
    const f = () => {
      const tops = [...root.current!.querySelectorAll('[data-f]')].map((e) => e.getBoundingClientRect().top)
      // Change arrangement as each chapter's heading rises through the lower half of the screen.
      let stage = 0
      tops.forEach((t) => { stage += Math.min(1, Math.max(0, (innerHeight * 0.95 - t) / (innerHeight * 0.65))) })
      field.current.stage = stage
      setHere(Math.round(stage))
    }
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  return (
    <div className="future" ref={root}>
      <PointField shapes={SHAPES} state={field} className="cosmos-f" />
      <nav className="orbit-nav" aria-label="Chapters">
        {FUTURE.map((f, i) => <a key={f.id} href={`#${f.id}`} aria-label={f.title} aria-current={here === i + 1 ? 'true' : undefined} title={f.title} onClick={(e) => { e.preventDefault(); document.getElementById(f.id)?.scrollIntoView() }} />)}
      </nav>

      <header className="future-open wrap">
        <h1 className="title">The Future</h1>
        <div>
          <p className="sub">No one has ever been there. Everything on this page is a guess, and some guesses are better than others.</p>
          <ul>
            <li className="ev"><Mark level="established" />What we know now</li>
            <li className="ev"><Mark level="projection" />What has been projected</li>
            <li className="ev"><Mark level="speculation" />What we can only imagine</li>
          </ul>
        </div>
      </header>

      {FUTURE.map((f, i) => (
        <article key={f.id} id={f.id} data-f className="f wrap" data-side={i % 2 ? 'right' : 'left'}>
          <div className="f-text">
            <h2 className="head">{f.title}</h2>
            {f.body.map((b) => <p key={b}><Rich text={b} /></p>)}
            <div className="tracks">
              <Track level="established" name="What we know now" items={f.known} />
              <Track level="projection" name="What has been projected" items={f.projected} />
              <Track level="speculation" name="What we can only imagine" items={f.imagined} />
            </div>
            <Dilemma f={f} />
          </div>
        </article>
      ))}

      <section className="future-end wrap" data-f>
        <h2 className="head">None of this has happened yet.</h2>
        <p>That is the only advantage we have over everyone in the history books.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link className="btn" to="/simulator">Run the century</Link>
          <Link className="btn quiet" to="/record">Write the last entry</Link>
        </div>
      </section>
    </div>
  )
}
