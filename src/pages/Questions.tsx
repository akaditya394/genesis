import { Link, Navigate, useParams } from 'react-router-dom'
import { QUESTIONS } from '../content/questions'
import { PageHead, Rich } from '../components/ui'
import { useStored, useTitle } from '../lib/hooks'
import { EXPERIMENTS } from './experiments'
import './questions.css'

type Stances = Record<string, string>

function One({ id }: { id: string }) {
  const i = QUESTIONS.findIndex((q) => q.id === id), q = QUESTIONS[i]
  const [stances, save] = useStored<Stances>('stances', {})
  useTitle(q?.ask ?? 'Big Questions')
  if (!q) return <Navigate to="/questions" replace />
  const Experiment = EXPERIMENTS[q.id], next = QUESTIONS[(i + 1) % QUESTIONS.length]
  return (
    <article key={q.id}>
      <header className="wrap q-head"><Link to="/questions" className="link ui">All five questions</Link><h1 className="title">{q.ask}</h1></header>
      <section className="q-lab"><div className="wrap"><h2 className="head">{q.invite}</h2><Experiment /></div></section>
      <section className="wrap q-known"><h2 className="head">What we know</h2><p><Rich text={q.known} /></p></section>
      <section className="wrap q-pos">
        <h2 className="head">Where do you stand?</h2>
        <p className="muted max-w-[38rem]">Thoughtful people hold each of these. Choose one and it will be kept in this browser, so you can find out later whether you changed your mind.</p>
        <div role="radiogroup" aria-label="Positions">
          {q.positions.map((p) => (
            <label key={p.name} data-on={stances[q.id] === p.name}>
              <input type="radio" name={q.id} checked={stances[q.id] === p.name} onChange={() => save({ ...stances, [q.id]: p.name })} />
              <span className="sub">{p.name}</span><span>{p.says}</span>
            </label>
          ))}
        </div>
      </section>
      <section className="wrap q-turn"><p className="head">{q.turn}</p><Link className="btn" to={`/questions/${next.id}`}>Next: {next.ask}</Link></section>
    </article>
  )
}

function All() {
  useTitle('Big Questions')
  const [stances] = useStored<Stances>('stances', {})
  return (
    <>
      <PageHead title="Big Questions"><p>Five questions that nobody has settled. Each begins with an experiment, and you are the subject.</p></PageHead>
      <ul className="wrap q-list">
        {QUESTIONS.map((q) => (
          <li key={q.id}><Link to={`/questions/${q.id}`}><span className="head">{q.ask}</span><span>{q.invite}{stances[q.id] && <em className="muted"> You said: {stances[q.id].toLowerCase()}.</em>}</span></Link></li>
        ))}
      </ul>
    </>
  )
}

export default function Questions() {
  const { id } = useParams()
  return id ? <One key={id} id={id} /> : <All />
}
