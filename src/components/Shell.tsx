import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { INSTRUMENTS, SOURCES_ROUTE, WORLDS, type World } from '../content/site'
import { useReducedMotion } from '../lib/hooks'

export function Nav() {
  const [hidden, hide] = useState(false), [solid, setSolid] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()
  useEffect(() => {
    let last = scrollY
    const f = () => {
      hide(scrollY > last && scrollY > 300)
      setSolid(scrollY > 80)
      last = scrollY
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => dialog.current?.close(), [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" data-hidden={hidden} data-solid={solid} aria-label="Main" onFocus={() => hide(false)}>
        <Link to="/" className="mark">GENESIS</Link>
        <ul>
          {WORLDS.map((w) => <li key={w.path} className="wide"><NavLink to={w.path}>{w.title.replace('The ', '')}</NavLink></li>)}
          <li><button onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">Index</button></li>
        </ul>
      </nav>
      <dialog ref={dialog} className="index" aria-label="Index of the museum">
        <div className="nav" style={{ position: 'sticky', background: 'var(--bg)' }}>
          <Link to="/" className="mark">GENESIS</Link>
          <button onClick={() => dialog.current?.close()} autoFocus>Close</button>
        </div>
        <div className="wrap grid gap-12 pb-16 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            {WORLDS.map((w) => (
              <Link key={w.path} to={w.path} className="world-row" data-family={w.world} style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)', fontFamily: { past: 'var(--fell)', present: 'var(--bodoni)', future: 'var(--anybody)', cosmos: '' }[w.world], fontWeight: w.world === 'future' ? 200 : 400, fontStretch: w.world === 'future' ? '130%' : undefined, letterSpacing: '-.03em' }}>
                {w.title.replace('The ', '')}
              </Link>
            ))}
          </div>
          <div className="tools ui">
            {[...INSTRUMENTS, SOURCES_ROUTE].map((r) => (
              <Link key={r.path} to={r.path}><strong style={{ fontSize: '1.15rem', fontWeight: 600 }}>{r.title}</strong><span className="muted block">{r.line}</span></Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}

export function Footer() {
  return (
    <footer className="foot wrap ui grid gap-8 md:grid-cols-[1fr_auto]">
      <p className="m-0 max-w-[36rem]">
        GENESIS is an independent work, prompted by questions raised in Yuval Noah Harari’s <em>Sapiens</em> and <em>Homo Deus</em>. It is not affiliated with the author, and treats those books as arguments to test, not facts to repeat.
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {WORLDS.map((w) => <li key={w.path}><Link className="link" to={w.path}>{w.title}</Link></li>)}
        <li><Link className="link" to="/sources">{SOURCES_ROUTE.title}</Link></li>
      </ul>
    </footer>
  )
}

/** A title card between worlds. Only appears when the world actually changes. */
export function Curtain({ world }: { world: World }) {
  const [card, show] = useState<World | null>(null)
  const prev = useRef(world)
  const still = useReducedMotion()
  if (prev.current !== world) {
    prev.current = world
    if (!still && world !== 'cosmos') show(world)
  }
  useEffect(() => {
    if (!card) return
    const t = setTimeout(() => show(null), 750)
    return () => clearTimeout(t)
  }, [card])
  const w = WORLDS.find((x) => x.world === card)
  return (
    <AnimatePresence>
      {w && (
        <motion.div key={w.world} data-world={w.world} className={`curtain ${w.world === 'past' ? 'vellum' : ''}`} initial={{ opacity: 1 }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }} style={{ clipPath: 'inset(0 0 0% 0)' }} aria-hidden="true">
          <motion.p className="head" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>{w.span}</motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
