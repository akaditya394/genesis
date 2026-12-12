import { useSearchParams } from 'react-router-dom'
import { DISCOVERIES, discoveryFor } from '../content/discoveries'
import { Evidence, Rich } from '../components/ui'
import { useTitle } from '../lib/hooks'
import './end.css'

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const shift = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const parse = (s: string | null) => { const m = s?.match(/^(\d{4})-(\d\d)-(\d\d)$/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null }

export default function Daily() {
  useTitle('Daily Discovery')
  const [q, setQ] = useSearchParams()
  const today = shift(new Date(), 0)
  const asked = parse(q.get('day')), day = asked && asked <= today ? asked : today
  const d = discoveryFor(day), isToday = iso(day) === iso(today)
  const go = (to: Date) => setQ(iso(to) === iso(today) ? {} : { day: iso(to) }, { preventScrollReset: true })
  const week = Array.from({ length: 7 }, (_, i) => shift(day, -i - 1))

  return (
    <>
      <article className="wrap daily">
        <div className="daily-date">
          <p className="num" aria-hidden="true">{day.getDate()}</p>
          <p className="sub">{`${day.toLocaleDateString('en', { month: 'long', year: 'numeric' })}, a ${day.toLocaleDateString('en', { weekday: 'long' })}`}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="btn quiet" onClick={() => go(shift(day, -1))}>The day before</button>
            <button className="btn quiet" disabled={isToday} onClick={() => go(shift(day, 1))}>The day after</button>
            {!isToday && <button className="btn quiet" onClick={() => go(today)}>Today</button>}
          </div>
        </div>
        <div className="daily-main" key={iso(day)} aria-live="polite">
          <h1 className="head">{d.title}</h1>
          {(d.when || d.kind === 'Question') && <p className="num daily-when">{d.on && d.when ? `On this day in ${d.when}` : d.when ?? 'A question for today'}</p>}
          <p className="daily-body"><Rich text={d.body} /></p>
          {d.level && <Evidence level={d.level} />}
        </div>
      </article>

      <section className="wrap mt-20">
        <h2 className="sub">The week before</h2>
        <ul className="daily-list">
          {week.map((w) => <li key={iso(w)}><button onClick={() => { go(w); scrollTo({ top: 0 }) }}><span className="num">{w.toLocaleDateString('en', { day: 'numeric', month: 'long' })}</span><span>{discoveryFor(w).title}</span></button></li>)}
        </ul>
        <p className="ui muted mt-6">There are {DISCOVERIES.length} entries. Those tied to a date return on that date every year, and the rest take turns. <label>Go to a day <input type="date" className="date-in" value={iso(day)} max={iso(today)} onChange={(e) => { const p = parse(e.target.value); if (p) go(p) }} /></label></p>
      </section>
    </>
  )
}
