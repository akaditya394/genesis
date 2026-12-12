import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Range, Rich } from '../components/ui'
import { useStored } from '../lib/hooks'
import type { Question } from '../content/questions'

/* Consciousness: replace neurons one by one */
const CELLS = Array.from({ length: 700 }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / 700), a = i * 2.39996
  return { x: Math.cos(a) * r * (1 + 0.1 * Math.cos(a)), y: Math.sin(a) * r * 0.82, k: (i * 0.618034) % 1 }
})
function Replace() {
  const [p, setP] = useState(0)
  const [cut, setCut] = useState<number | null>(null)
  const n = (p / 100) * 86e9
  return (
    <div className="ex-split">
      <svg viewBox="-115 -90 230 180" role="img" aria-label={`A brain drawn as dots, ${p}% of them replaced by square artificial ones`} className="w-full">
        {CELLS.map((c, i) => c.k * 100 < p
          ? <rect key={i} x={c.x * 100 - 2.1} y={c.y * 100 - 2.1} width="4.2" height="4.2" fill="none" stroke="var(--accent-2)" strokeWidth=".9" />
          : <circle key={i} cx={c.x * 100} cy={c.y * 100} r="2.4" fill="var(--accent)" />)}
      </svg>
      <div>
        <p>You are awake the whole time. A surgeon swaps one neuron for an artificial part that does exactly the same job: the same signals in, the same signals out. You feel nothing. They do another.</p>
        <Range label="Share of neurons replaced" text={`${p} per cent`} value={p} min={0} max={100} onChange={(v) => { setP(v); setCut(null) }} />
        <p className="num mt-3" style={{ fontSize: '1.4em' }}>{n < 1 ? 'None' : `${(n / 1e9).toFixed(1)} billion`} replaced, {p}%</p>
        <div className="flex flex-wrap gap-3">
          <button className="btn" disabled={p === 0} onClick={() => setCut(p)}>Here, I stop being me</button>
          <button className="btn quiet" onClick={() => { setP(100); setCut(-1) }}>I never stop</button>
        </div>
        <div aria-live="polite" className="ex-result">
          {cut !== null && cut > 0 && <p>So the person before neuron number {Math.round((cut / 100) * 86e9).toLocaleString('en')} was you, and the one after it was not. That one cell behaved exactly like its replacement, and whoever is in the chair still insists they feel fine. {cut === 100 ? 'You waited until the very last one.' : 'If it was gradual instead, what is it like to be half there?'}</p>}
          {cut === -1 && <p>Then you are a pattern that happens to be running on meat. The surgeon has kept every one of your old neurons, and is now putting them back together in the next room. She would like to know which of you should go home.</p>}
        </div>
      </div>
    </div>
  )
}

/* Happiness: the experience machine, forwards and backwards */
function Machine() {
  const [a, setA] = useState<boolean | null>(null)
  const [b, setB] = useState<boolean | null>(null)
  return (
    <div className="ex-two">
      <div>
        <h3 className="sub">The first offer</h3>
        <p>A machine can give you any life you like. Inside, you will have written the novel, found the love, climbed the mountain. You will not remember that it is a machine. Your body will float in a tank, well cared for, until it dies.</p>
        <div className="flex gap-3" role="group" aria-label="Plug in?"><button className="btn" aria-pressed={a === true} onClick={() => setA(true)}>Plug in</button><button className="btn" aria-pressed={a === false} onClick={() => setA(false)}>Stay out</button></div>
      </div>
      <div style={{ visibility: a === null ? 'hidden' : 'visible' }}>
        <h3 className="sub">The second offer</h3>
        <p>An official sits down across from you and apologises. There has been a mistake. You have been in the machine since you were born. The people you love are part of the program. You may go back and forget this conversation, or wake up to your real life, which they are not allowed to describe.</p>
        <div className="flex gap-3" role="group" aria-label="Wake up?"><button className="btn" aria-pressed={b === true} onClick={() => setB(true)}>Wake up</button><button className="btn" aria-pressed={b === false} onClick={() => setB(false)}>Go back</button></div>
      </div>
      <div aria-live="polite" className="ex-result col-span-full max-w-[46rem]">
        {a !== null && b !== null && (
          <p><Rich text={
            !a && !b ? 'You refused to enter the machine, and then refused to leave it. Perhaps it was never about reality. Perhaps you just prefer the life you already have. When the philosopher Felipe De Brigard asked people a question like the second one, many answered as you did.{src:debrigard2010}'
              : !a && b ? 'You chose reality both times, even when it cost you everyone you know. Truth seems to be worth something to you apart from how it feels. Would you say the same if you were told that real life was worse?'
                : a && !b ? 'You chose the good experience both times. You are consistent, and you are in a minority: most people say they would refuse the first offer. If you are right, then much of what they call caring about the truth is a habit.'
                  : 'You would leave reality for a better dream, and leave a dream for an unknown reality. Maybe it is not happiness or truth that you want, but something new.'} /></p>
        )}
      </div>
    </div>
  )
}

/* Free will: a small predictor that learns from your habits */
function Predictor() {
  const [log, setLog] = useState<{ you: number; guess: number }[]>([])
  const counts = useRef(new Map<string, [number, number]>())
  const guess = useCallback((h: string) => {
    let best = 0, pick = -1
    for (let n = Math.min(5, h.length); n >= 1; n--) {
      const c = counts.current.get(h.slice(-n))
      if (!c) continue
      const t = c[0] + c[1], score = (Math.abs(c[0] - c[1]) / (t + 1.5)) * (1 + n * 0.12)
      if (score > best) { best = score; pick = c[1] > c[0] ? 1 : 0 }
    }
    return pick < 0 ? (h.length * 7919) % 2 : pick
  }, [])
  const press = useCallback((you: number) => setLog((l) => {
    if (l.length >= 400) return l
    return [...l, { you, guess: -1 }]
  }), [])
  // Replay the whole record, so the result depends only on what was pressed.
  const scored = useMemo(() => {
    counts.current = new Map()
    let h = ''
    return log.map(({ you }) => {
      const g = guess(h)
      for (let n = 1; n <= Math.min(5, h.length); n++) { const k = h.slice(-n), c = counts.current.get(k) ?? [0, 0]; c[you]++; counts.current.set(k, c) }
      h += you
      return { you, hit: g === you }
    })
  }, [log, guess])
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea') || e.repeat) return
      if (e.key === 'ArrowLeft') { e.preventDefault(); press(0) }
      if (e.key === 'ArrowRight') { e.preventDefault(); press(1) }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [press])
  const n = scored.length, hits = scored.filter((s) => s.hit).length, rate = n ? Math.round((hits / n) * 100) : 0
  return (
    <div>
      <p className="max-w-[44rem]">Press left or right, as randomly as you can, at least fifty times. Use the buttons or the arrow keys. Before each press the machine commits to a guess, using only the habits it has found in your earlier presses. A truly random sequence would hold it to about 50%.</p>
      <div className="my-6 flex gap-3"><button className="btn big" onClick={() => press(0)}>← Left</button><button className="btn big" onClick={() => press(1)}>Right →</button>{n > 0 && <button className="btn quiet" onClick={() => setLog([])}>Start again</button>}</div>
      <div className="presses" role="img" aria-label={`${n} presses, ${hits} predicted`}>
        {scored.slice(-120).map((s, i) => <i key={n > 120 ? n - 120 + i : i} data-you={s.you} data-hit={s.hit} />)}
        {n === 0 && <span className="ui muted">Your presses will appear here. Filled means it knew.</span>}
      </div>
      <div className="ex-result" role="status">
        {n > 0 && <p className="head num" style={{ fontSize: 'clamp(2rem,5vw,4.4rem)' }}>{n < 15 ? `${15 - n} more before it counts` : `It guessed ${rate}% of your choices.`}</p>}
        {n >= 50 && <p className="max-w-[44rem]">{rate >= 58 ? 'A few lines of code have found a pattern in you that you did not know was there. People are bad at being random: we switch sides too often and avoid long runs.' : rate >= 53 ? 'It has a slight edge on you. Keep going, and it will probably find more.' : 'You held it off. Were you using a rule, such as the digits of something you know? Then you were following instructions. Is that freer?'} Being predictable does not prove you are not free. A kind person is predictable too.</p>}
      </div>
    </div>
  )
}

/* Intelligence: moral weight, then the measure we claim to use */
const BEINGS = [
  { id: 'newborn', name: 'A newborn baby', n: 'about 86 billion neurons, and almost no abilities yet' },
  { id: 'chimp', name: 'A chimpanzee', n: 'makes tools, plans, mourns' },
  { id: 'crow', name: 'A crow', n: 'solves puzzles, remembers faces for years' },
  { id: 'octopus', name: 'An octopus', n: 'about 500 million neurons, most of them in its arms' },
  { id: 'hen', name: 'A hen', n: 'one of some 26 billion chickens alive today' },
  { id: 'bee', name: 'A honeybee', n: 'about a million neurons. Can learn and can count a little' },
  { id: 'ai', name: 'An AI that asks not to be switched off', n: 'no neurons. Passes the bar exam' },
  { id: 'copy', name: 'A perfect digital copy of you', n: 'everything you remember, in a computer' },
]
function Weigh() {
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(BEINGS.map((b) => [b.id, 50])))
  const [done, setDone] = useState(false)
  const notes: string[] = []
  if (v.newborn > v.chimp + 5) notes.push('You gave the baby more than the chimpanzee, although the chimpanzee can do far more. So intelligence is not what you are counting. You may be counting what the baby will become, or that it is one of us.')
  if (v.newborn <= v.chimp + 5) notes.push('You did not put the baby clearly above the chimpanzee. That is consistent with valuing minds and not species, and most people would find it shocking.')
  if (v.ai < v.hen) notes.push('The AI can argue its case in dozens of languages, and you ranked it below a hen, which cannot. You seem to think that being able to feel matters more than being able to think. Some farms hold a million hens.')
  if (v.ai >= v.hen) notes.push('You ranked the AI at least as high as a hen. Most researchers think hens can feel. Hardly any evidence suggests that today’s AI can.')
  if (Math.abs(v.copy - 100) <= 10) notes.push('You gave your digital copy nearly the same weight as yourself. Then it would be murder to delete it.')
  else if (v.copy < 50) notes.push('You gave your own copy less than half the weight of you. It remembers your childhood, and it would strongly disagree.')
  return (
    <div>
      <p className="max-w-[44rem]">Imagine each of these is in the same amount of pain, or whatever it has in place of pain. How much does that matter, if yours counts as 100?</p>
      <div className="weigh">
        {BEINGS.map((b) => (
          <div key={b.id}><span>{b.name}<small className="ui muted">{b.n}</small></span><Range label={b.name} value={v[b.id]} min={0} max={100} onChange={(x) => setV({ ...v, [b.id]: x })} /><output className="num">{v[b.id]}</output></div>
        ))}
      </div>
      {!done && <button className="btn" onClick={() => setDone(true)}>What did I just say?</button>}
      <div aria-live="polite" className="ex-result max-w-[46rem]">{done && notes.map((t) => <p key={t}>{t}</p>)}</div>
    </div>
  )
}

/* Purpose: a life in weeks */
function Weeks() {
  const [year, setYear] = useStored<string>('born', '')
  const [aim, setAim] = useStored<string>('aim', '')
  const born = +year, now = new Date(), ok = born > now.getFullYear() - 90 && born <= now.getFullYear()
  const lived = ok ? Math.min(90 * 52, Math.max(0, Math.round((now.getFullYear() + now.getMonth() / 12 - born - 0.5) * 52))) : 0
  const left = Math.max(0, 80 * 52 - lived)
  return (
    <div className="ex-split weeks">
      <svg viewBox="0 0 524 904" className="w-full" role="img" aria-label={ok ? `${lived} weeks lived, shown among the 4,680 weeks of a ninety-year life` : 'A grid of 4,680 weeks, one row for each year of a ninety-year life'}>
        <defs>
          <pattern id="wk" width="10" height="10" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="7" height="7" fill="none" stroke="var(--muted)" strokeWidth=".8" /></pattern>
          <pattern id="wk2" width="10" height="10" patternUnits="userSpaceOnUse"><rect x=".6" y=".6" width="7.8" height="7.8" fill="var(--accent)" /></pattern>
        </defs>
        <rect width="520" height="900" fill="url(#wk)" />
        <rect width="520" height={Math.floor(lived / 52) * 10} fill="url(#wk2)" />
        <rect y={Math.floor(lived / 52) * 10} width={(lived % 52) * 10} height="10" fill="url(#wk2)" />
        <line x1="0" x2="520" y1="732" y2="732" stroke="var(--hot)" strokeWidth="2.5" />
      </svg>
      <div>
        <p>Each square is a week. Each row is a year. The whole grid is ninety years. The red line is 73, the average length of a life in the world today.{' '}<Rich text="{src:owid}" /></p>
        <label className="ui block" htmlFor="born">The year you were born</label>
        <input id="born" inputMode="numeric" maxLength={4} value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, ''))} className="year-in num" placeholder="1990" />
        <p className="ui muted">It stays in this browser. Nothing is sent anywhere.</p>
        <div aria-live="polite" className="ex-result">
          {ok && (
            <>
              <p className="head num" style={{ fontSize: 'clamp(1.9rem,3.6vw,3.2rem)' }}>About {lived.toLocaleString('en')} weeks behind you.</p>
              <p>{left > 0 ? `If you live to 80, there are about ${left.toLocaleString('en')} to come. You will be asleep for a third of them.` : 'You are past 80, further than most people who have ever lived got to see. Every square from here is one that nearly all of your ancestors never had.'}</p>
              <label htmlFor="aim" className="mt-6 block">What are they for?</label>
              <textarea id="aim" rows={2} maxLength={200} value={aim} onChange={(e) => setAim(e.target.value)} className="aim" />
              {aim && <p className="ui muted">Saved here. Come back in a year and see if it is still true.</p>}
            </>
          )}
          {year.length === 4 && !ok && <p>This grid holds lives that began between {now.getFullYear() - 89} and {now.getFullYear()}.</p>}
        </div>
      </div>
    </div>
  )
}

export const EXPERIMENTS: Record<Question['id'], () => React.JSX.Element> = { consciousness: Replace, happiness: Machine, 'free-will': Predictor, intelligence: Weigh, purpose: Weeks }
