import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PAST, TURNS, type PastChapter } from '../content/past'
import { ClaimRow, Panorama, Plate, Rich } from '../components/ui'
import { useTitle } from '../lib/hooks'
import './past.css'

const FILLS = ['#4a3424', '#8a5a34', '#b5894e', '#8d8877', '#c2a263', '#7c4a35', '#a79a7b', '#2b2522', '#8f9aa0']
const HEIGHTS = [78, 60, 48, 40, 46, 56, 42, 34, 28]

/** A trench section: the deepest layer is the oldest. The marker climbs as you read. */
function Trench({ active }: { active: number }) {
  const total = HEIGHTS.reduce((a, b) => a + b, 0)
  let y = total
  return (
    <nav className="trench ui" aria-label="Chapters, by layer">
      <svg viewBox={`0 0 64 ${total}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".9" fill="#1b110a" opacity=".5" /><circle cx="6.5" cy="7" r=".6" fill="#1b110a" opacity=".5" /></pattern>
          <pattern id="dash" width="12" height="7" patternUnits="userSpaceOnUse"><path d="M0 2h6M7 5.5h4" stroke="#1b110a" strokeWidth=".7" opacity=".5" /></pattern>
        </defs>
        {HEIGHTS.map((h, i) => {
          y -= h
          const w = (k: number) => (i === HEIGHTS.length - 1 ? 0 : Math.sin(i * 2.3 + k) * 3.5)
          const d = `M0 ${y + w(0)} C16 ${y + w(1)} 20 ${y + w(2)} 32 ${y + w(3)} S52 ${y + w(4)} 64 ${y + w(5)} V${total} H0Z`
          return { d, i }
        }).reverse().map(({ d, i }) => (
          <g key={i}><path d={d} fill={FILLS[i]} stroke="#2a1c10" strokeWidth=".8" /><path d={d} fill={`url(#${i % 2 ? 'dots' : 'dash'})`} /></g>
        ))}
      </svg>
      <ol>
        {PAST.map((c, i) => (
          <li key={c.id} style={{ flex: HEIGHTS[i] }}><a href={`#${c.id}`} aria-current={active === i ? 'true' : undefined} onClick={(e) => { e.preventDefault(); document.getElementById(c.id)?.scrollIntoView() }}>{c.layer}</a></li>
        ))}
      </ol>
    </nav>
  )
}

function Chapter({ c }: { c: PastChapter }) {
  const [first, ...rest] = c.plates
  return (
    <article id={c.id} data-chapter className={`chapter chapter-${c.layout} ${c.layout === 'stone' ? 'stone' : ''}`}>
      {c.layout === 'wide' && <Plate id={first.id} ink={first.ink} ratio={first.ratio ?? '2.1/1'} width={1920} className="chapter-wide" />}
      <header>
        <p className="dates num">{c.dates}</p>
        <h2 className="head">{c.title}</h2>
      </header>
      <div className="chapter-text">
        {c.body.map((p, i) => <p key={i} className={i === 0 ? 'initial' : undefined}><Rich text={p} /></p>)}
        <details>
          <summary><span className="sub">{c.dispute.q}</span></summary>
          <p><Rich text={c.dispute.a} /></p>
        </details>
      </div>
      <aside className="margin" aria-label="How sure are we?">
        {c.margin.map((m) => <ClaimRow key={m.text} claim={m} />)}
      </aside>
      <div className="chapter-plates">
        {(c.layout === 'wide' ? rest : [first, ...rest]).map((p) => <Plate key={p.id} {...p} width={960} />)}
      </div>
    </article>
  )
}

export default function Past() {
  useTitle('The Past')
  const [active, setActive] = useState(0)
  const [turn, setTurn] = useState(2)

  useEffect(() => {
    const els = [...document.querySelectorAll('[data-chapter]')]
    const f = () => setActive(Math.max(0, els.findLastIndex((e) => e.getBoundingClientRect().top < innerHeight * 0.5)))
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  return (
    <div className="past">
      <header className="past-open wrap">
        <div>
          <h1 className="title">The Past</h1>
          <p className="sub">An unremarkable ape, living in the middle of the food chain, became the animal that decides which other animals live. Nobody planned it. This is what we think happened.</p>
        </div>
        <Plate id="vesalius" ink width={1280} />
      </header>

      <div className="past-body">
        <Trench active={active} />
        <div className="chapters">{PAST.map((c) => <Chapter key={c.id} c={c} />)}</div>
      </div>

      <section className="stone turns">
        <div className="wrap">
          <h2 className="head">Ten moments when the line could have bent another way</h2>
          <div className="turns-grid">
            <ol>
              {TURNS.map((t, i) => (
                <li key={t.title}><button aria-pressed={turn === i} onClick={() => setTurn(i)}><span className="num ui">{t.year}</span><span>{t.title}</span></button></li>
              ))}
            </ol>
            <div className="turn" aria-live="polite" key={turn}>
              <p className="head num">{TURNS[turn].year}</p>
              <p>{TURNS[turn].text}</p>
              <p className="ui"><span className="muted">Deaths: </span>{TURNS[turn].toll}</p>
              <p className="ui muted">Death tolls are scholarly ranges, not counts. <Link className="link" to="/sources">How we treat numbers</Link></p>
            </div>
          </div>
        </div>
      </section>

      <Panorama id="babel" height="92svh" shade={0.38}>
        <div className="self-end" style={{ color: '#f6efe0', maxWidth: '46rem' }}>
          <h2 className="head">We have never once known what we were building.</h2>
          <div className="mt-8 flex flex-wrap gap-3" style={{ '--ink': '#f6efe0', '--bg': '#20160d', '--line': 'rgb(246 239 224 / .6)' } as React.CSSProperties}>
            <Link className="btn" to="/present">Continue to the Present</Link>
            <Link className="btn quiet" to="/migration">Follow the migration</Link>
            <Link className="btn quiet" to="/atlas">Open the atlas</Link>
          </div>
        </div>
      </Panorama>
    </div>
  )
}
