import { useState } from 'react'
import { scaleLinear } from 'd3'
import { at, CHILD_MORTALITY, EMISSIONS, INCOME, LIFE_EXPECTANCY, LITERACY, POPULATION, POVERTY, URBAN, type Series } from '../content/data'
import type { ImageId } from '../content/images'
import { PageHead, Photo, Range, Rich } from '../components/ui'
import { useTitle } from '../lib/hooks'
import { fmtYear, NOW } from '../lib/time'
import './thennow.css'

const sig = (v: number) => { const m = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / m) * m }
const big = (v: number) => (v >= 1e9 ? `${(v / 1e9).toFixed(1)} billion` : v >= 1e6 ? `${sig(v / 1e6)} million` : Math.round(v).toLocaleString('en'))
const times = (a: number, b: number) => { const r = b / a; return Math.abs(r - 1) < 0.06 ? 'About the same' : r > 1 ? `${r >= 10 ? sig(r).toLocaleString('en') : r.toFixed(1)} times as many` : `${1 / r >= 10 ? sig(1 / r).toLocaleString('en') : (1 / r).toFixed(1)} times fewer` }

interface Row { label: string; s: Series; f: (v: number) => string; before?: string; diff?: (a: number, b: number) => string; src: string }
const points = (more: string, less: string) => (a: number, b: number) => (Math.abs(b - a) < 0.6 ? 'About the same' : `${Math.abs(b - a).toFixed(0)} ${b > a ? more : less}`)
const ROWS: Row[] = [
  { label: 'People alive', s: POPULATION, f: big, diff: times, src: 'owid' },
  { label: 'Average life expectancy at birth', s: LIFE_EXPECTANCY, f: (v) => `${Math.round(v)} years`, before: 'Perhaps 20 to 35 years. The evidence is thin', diff: points('years longer', 'years shorter'), src: 'owid' },
  { label: 'People in extreme poverty', s: POVERTY, f: (v) => `${Math.round(v)} in 100`, before: 'Nearly everyone, by today’s standards', diff: points('more in every 100', 'fewer in every 100'), src: 'owid' },
  { label: 'Income per person, per year', s: INCOME, f: (v) => `$${sig(v).toLocaleString('en')}`, before: 'Close to subsistence for most', diff: (a, b) => times(a, b).replace('as many', 'as much').replace('fewer', 'less'), src: 'maddison' },
  { label: 'Adults who can read', s: LITERACY, f: (v) => `${Math.round(v)} in 100`, before: 'Few, and no one before about 3300 BCE', diff: points('more in every 100', 'fewer in every 100'), src: 'owid' },
  { label: 'People living in cities and towns', s: URBAN, f: (v) => (v < 0.05 ? 'Almost nobody' : v < 1 ? 'Fewer than 1 in 100' : `${Math.round(v)} in 100`), diff: points('more in every 100', 'fewer in every 100'), src: 'owid' },
  { label: 'CO₂ from fossil fuels and industry', s: EMISSIONS, f: (v) => `${big(v)} tonnes a year`, before: 'Almost none', diff: (a, b) => times(a, b).replace('as many', 'as much').replace('fewer', 'less'), src: 'owid' },
]

/** [from year, words]. The last one that has begun applies. */
const STEPS: { label: string; s: [number, string][] }[] = [
  { label: 'The fastest anyone can travel', s: [[-10000, 'Running, about 35 km/h for a moment'], [-2000, 'A galloping horse, about 60 km/h'], [1830, 'A steam train, about 50 km/h and not tired'], [1848, 'A steam train, about 100 km/h'], [1920, 'An aeroplane, about 300 km/h'], [1947, 'Faster than sound'], [1961, 'In orbit, 28,000 km/h'], [1969, 'Coming back from the Moon, 39,900 km/h']] },
  { label: 'Sending news across an ocean', s: [[-10000, 'Impossible'], [1000, 'Almost never, and by luck'], [1500, 'Two or three months by sail'], [1840, 'About two weeks by steamship'], [1866, 'Minutes, by undersea cable, for the very rich'], [1927, 'A telephone call costing weeks of wages'], [1995, 'Seconds, by email'], [2010, 'Instantly and nearly free, with video']] },
  { label: 'Light after dark', s: [[-10000, 'A fire'], [-3000, 'An oil lamp'], [400, 'Oil lamps, and candles if you are rich'], [1815, 'Gas lamps, in a few city streets'], [1882, 'Electric bulbs, in a few wealthy homes'], [1950, 'Electric light for perhaps half of humanity'], [2015, 'Electric light for nine people in ten']] },
  { label: 'The worst weapon', s: [[-10000, 'A bow'], [-3000, 'A bronze blade'], [-1200, 'An iron sword, and an army'], [1350, 'The first guns'], [1870, 'Breech-loading artillery'], [1915, 'Machine guns and poison gas'], [1945, 'One bomb, one city'], [1954, 'Hydrogen bombs, enough for a civilization'], [2018, 'The same bombs, and machines that help choose targets']] },
  { label: 'What the sky is', s: [[-10000, 'Alive, as far as we can tell from what came later'], [-3000, 'The home of gods, carefully recorded'], [-350, 'Crystal spheres turning around the Earth, to the Greeks'], [1610, 'A place with mountains and moons, for those who dare to look'], [1700, 'A machine, obeying laws'], [1925, 'Billions of galaxies, flying apart'], [1965, 'The glow of a beginning'], [1998, '95% unknown']] },
]
const stepAt = (s: [number, string][], y: number) => s.filter(([from]) => from <= y).at(-1)![1]

const SCENES: [number, ImageId][] = [[-10000, 'hands'], [-9500, 'gobekli'], [-5000, 'sennedjem'], [-500, 'hunefer'], [1200, 'catalan'], [1540, 'vesalius'], [1600, 'galileo'], [1760, 'coalbrookdale'], [1925, 'eniac'], [1960, 'aldrin'], [1990, 'citylights'], [2010, 'cupola']]
const sceneAt = (y: number) => SCENES.filter(([from]) => from <= y).at(-1)![1]

// Recent centuries get most of the slider, because most of the change is there.
const clock = scaleLinear().domain([0, 0.12, 0.3, 0.5, 1]).range([-10000, -3000, 1, 1500, NOW]).clamp(true)
const yearOf = (u: number) => { const y = Math.round(clock(u)); return y < 1000 ? Math.round(y / 50) * 50 || 1 : y }

const PAIRS: [number, number, string][] = [[1800, NOW, 'Before industry'], [-10000, 1500, 'Before and after farming'], [1900, NOW, 'Your great-great-grandparents'], [1500, 1800, 'Three centuries of little change']]

export default function ThenNow() {
  useTitle('Then vs Now')
  const [u, setU] = useState([clock.invert(1800), 1])
  const years = u.map(yearOf)
  const dead = years.map((y) => at(CHILD_MORTALITY, y))

  const side = (i: 0 | 1) => {
    const y = years[i]
    return (
      <header className="tn-head" data-world={i ? 'present' : 'past'} key={i}>
        <div className="tn-scene" key={sceneAt(y)}><Photo id={sceneAt(y)} width={1280} eager /></div>
        <div className="tn-year">
          <p className="title num">{fmtYear(y)}</p>
          <Range label={i ? 'Second year' : 'First year'} text={fmtYear(y)} value={u[i]} min={0} max={1} step={0.001} onChange={(v) => setU(i ? [u[0], v] : [v, u[1]])} />
        </div>
      </header>
    )
  }

  return (
    <>
      <PageHead title="Then vs Now"><p>Drag either date, anywhere in the last twelve thousand years.</p></PageHead>
      <div className="wrap mb-6 flex flex-wrap gap-2" role="group" aria-label="Suggested pairs">
        {PAIRS.map(([a, b, t]) => <button key={t} className="btn quiet" aria-pressed={years[0] === yearOf(clock.invert(a)) && years[1] === b} onClick={() => setU([clock.invert(a), clock.invert(b)])}>{t}</button>)}
      </div>

      <div className="tn">
        {side(0)}{side(1)}
        {ROWS.map((r) => {
          const v = years.map((y) => at(r.s, y)), both = v[0] !== undefined && v[1] !== undefined
          return [0, 1].map((i) => (
            <div key={r.label + i} className={`tn-cell ${i ? '' : 'vellum'}`} data-world={i ? 'present' : 'past'}>
              <p className="ui">{i === 0 ? <>{r.label} <Rich text={`{src:${r.src}}`} /></> : both && r.diff ? r.diff(v[0]!, v[1]!) : ' '}</p>
              <p className={v[i] === undefined ? 'sub' : 'head num'}>{v[i] === undefined ? r.before : r.f(v[i]!)}</p>
              {v[i] !== undefined && years[i] > r.s.at(-1)![0] + 2 && <p className="ui">Latest figure, from {r.s.at(-1)![0]}</p>}
            </div>
          ))
        })}
        {[0, 1].map((i) => (
          <div key={i} className={`tn-cell tn-kids ${i ? '' : 'vellum'}`} data-world={i ? 'present' : 'past'}>
            <p className="ui">Of 100 children born, those who die before they are five {i === 0 && <Rich text="{src:owid}" />}</p>
            <div role="img" aria-label={dead[i] === undefined ? 'No reliable count' : `${Math.round(dead[i]!)} of 100`}>
              {Array.from({ length: 100 }, (_, k) => <i key={k} data-dead={k < Math.round(dead[i] ?? 43)} data-guess={dead[i] === undefined} />)}
            </div>
            <p className="sub num">{dead[i] === undefined ? 'No reliable count. It was probably not very different from 1800, when it was 43' : `${Math.round(dead[i]!)}`}</p>
          </div>
        ))}
        {STEPS.map((s) => [0, 1].map((i) => (
          <div key={s.label + i} className={`tn-cell ${i ? '' : 'vellum'}`} data-world={i ? 'present' : 'past'}>
            <p className="ui">{i === 0 ? s.label : ' '}</p>
            <p className="sub">{stepAt(s.s, years[i])}</p>
          </div>
        )))}
      </div>

      <section className="wrap tn-end">
        <h2 className="head">What no column here can tell you</h2>
        <div>
          <p>Nobody has a reliable series for loneliness, for dignity, or for how often people laughed. We measure what can be counted, and then we tend to assume that it was what counted.</p>
          <p className="ui muted">World averages hide enormous differences between places. Values between data points are interpolated, and a series that stops early shows its last value, with its date. Figures before about 1800 are reconstructions, and the older they are the rougher they get. Income is in 2011 international dollars. The technology rows describe the leading edge, not what most people had.</p>
        </div>
      </section>
    </>
  )
}
