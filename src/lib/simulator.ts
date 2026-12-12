/**
 * A deliberately small model of the next hundred years. It is a thinking tool, not a forecast.
 * Only the warming equation rests on well-established physics. Everything else is a stated assumption.
 */
export interface Dials { climate: number; pace: number; care: number; bio: number; share: number; coop: number }
export type DialId = keyof Dials
export const DIAL_ORDER: DialId[] = ['climate', 'pace', 'care', 'bio', 'share', 'coop']

export const DIALS: Record<DialId, { label: string; low: string; high: string }> = {
  climate: { label: 'Cutting emissions', low: 'Burn more each year', high: 'Net zero by the 2050s' },
  pace: { label: 'Speed of AI', low: 'Stalls where it is', high: 'Passes us within years' },
  care: { label: 'Care taken with AI', low: 'A race', high: 'Tested like aircraft' },
  bio: { label: 'Rewriting biology', low: 'Banned', high: 'Routine' },
  share: { label: 'Sharing the gains', low: 'Winner takes all', high: 'Widely shared' },
  coop: { label: 'Nations cooperating', low: 'Every state for itself', high: 'Working together' },
}

export const PRESETS: { name: string; line: string; d: Dials }[] = [
  { name: 'More of the same', line: 'Roughly the path we appear to be on.', d: { climate: 45, pace: 60, care: 35, bio: 40, share: 35, coop: 35 } },
  { name: 'The careful century', line: 'Slower, duller and shared.', d: { climate: 85, pace: 40, care: 85, bio: 50, share: 75, coop: 80 } },
  { name: 'The race', line: 'Everyone is afraid to come second.', d: { climate: 40, pace: 95, care: 10, bio: 70, share: 20, coop: 10 } },
  { name: 'The long heat', line: 'We decide it is somebody else’s problem.', d: { climate: 5, pace: 35, care: 40, bio: 25, share: 20, coop: 10 } },
  { name: 'A species divided', line: 'Centuries of life, for those who can pay.', d: { climate: 60, pace: 70, care: 65, bio: 98, share: 4, coop: 35 } },
]

export const START = 2026, YEARS = 100, RUNS = 200

export interface Run { id: number; warming: number[]; income: number[]; top: number[]; life: number[]; ai: number[]; lostAt: number | null }

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

function one(id: number, p: Dials): Run {
  const r = rng(id * 1013 + 7), n = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r())
  const [climate, pace, care, bio, share, coop] = DIAL_ORDER.map((k) => p[k] / 100)

  // Warming: 0.45 °C per 1,000 Gt of CO2 (IPCC AR6, likely range 0.27 to 0.63).
  const tcre = clamp(0.45 + n() * 0.1, 0.22, 0.75) / 1000
  const effort = clamp(climate * (0.8 + 0.35 * coop) + n() * 0.04, 0, 1.1)
  const growth = 0.011 - 0.026 * effort - 0.055 * Math.max(0, effort - 0.55) // yearly change in emissions
  let e = 42, temp = 1.4 + n() * 0.05

  // AI: an S-curve whose midpoint moves between about 2035 and never.
  const mid = pace < 0.05 ? 400 : 8 + Math.pow(1 - pace, 1.5) * 95 + n() * (5 + 9 * (1 - pace)), steep = 0.1 + 0.16 * pace
  // Treatments that slow ageing: may simply not work.
  const works = r() < 0.35 + 0.45 * bio, reach = 0.25 + 0.75 * share, bioMid = 70 - 45 * bio + n() * 8
  const base = 0.015 + n() * 0.003

  let income = 17.5, top = 75, life = 73.6, lostAt: number | null = null
  const out: Run = { id, warming: [], income: [], top: [], life: [], ai: [], lostAt }
  for (let t = 0; t <= YEARS; t++) {
    const ai = 1 / (1 + Math.exp(-(t - mid) * steep))
    const damage = 1 - Math.min(0.6, 0.02 * Math.max(0, temp - 1.4) ** 2 + 0.012 * Math.max(0, temp - 1.4))
    out.warming.push(temp); out.income.push(income * damage); out.top.push(top); out.ai.push(ai * 100)
    out.life.push(life + (works ? bio * 45 * reach / (1 + Math.exp(-(t - bioMid) * 0.12)) : 0) - 0.9 * Math.max(0, temp - 2))
    // Yearly chance of losing control, once systems are very capable. Pure assumption.
    if (ai > 0.55 && r() < 0.008 * ai * Math.pow(1 - care, 2) * (1.25 - 0.75 * coop)) { lostAt = START + t; break }
    e *= 1 + growth * Math.min(1, t / 8) + n() * 0.006
    if (effort > 0.75 && t > 35) e -= 0.35
    e = Math.max(e, effort > 0.75 ? -3 : 0)
    temp += e * tcre + n() * 0.004
    income *= 1 + base + 0.022 * ai - (coop < 0.25 ? 0.002 : 0)
    top = clamp(top + (0.42 - share) * 0.3 + 0.28 * ai * (0.5 - share) + n() * 0.12, 35, 98)
    life += 0.13 * Math.exp(-t / 70) * (0.7 + 0.6 * share)
  }
  out.lostAt = lostAt
  return out
}

export const simulate = (p: Dials): Run[] => Array.from({ length: RUNS }, (_, i) => one(i + 1, p))

/** Median and 10–90% range each year, over the runs that are still being recorded. */
export function summary(runs: Run[], key: 'warming' | 'income' | 'top' | 'life') {
  const mid: [number, number][] = [], band: [number, number, number][] = []
  for (let t = 0; t <= YEARS; t += 2) {
    const v = runs.map((r) => r[key][t]).filter((x) => x !== undefined).sort((a, b) => a - b)
    if (v.length < RUNS * 0.05) break
    const q = (f: number) => v[Math.floor(f * (v.length - 1))]
    mid.push([START + t, q(0.5)])
    band.push([START + t, q(0.1), q(0.9)])
  }
  return { mid, band }
}

/** One run, told as a short dispatch from its last recorded year. */
export function dispatch(r: Run, p: Dials): { year: number; text: string[] } {
  const end = r.warming.length - 1, year = START + end
  const w = r.warming[end], life = Math.round(r.life[end]), top = Math.round(r.top[end]), inc = r.income[end] / r.income[0]
  const parity = r.ai.findIndex((a) => a > 50)
  const s: string[] = []
  s.push(
    w < 1.7 ? `The planet is ${w.toFixed(1)}°C warmer than it was before industry, and has begun to cool. Schoolchildren find the old arguments hard to follow.`
      : w < 2.3 ? `The world settled at ${w.toFixed(1)}°C above the old climate. Most coral is gone. Most cities are where they were.`
        : w < 3.1 ? `It is ${w.toFixed(1)}°C warmer. The summers move people. Several coastlines on the older maps are kept for sentimental reasons.`
          : `It is ${w.toFixed(1)}°C warmer. Large parts of the tropics cannot be worked outdoors for months of the year, and most politics is about who is allowed to move.`)
  s.push(
    parity < 0 ? 'Machines became very useful and never became anything more. A good deal of money had been bet on the opposite.'
      : `Around ${START + parity} people stopped asking whether machines could do their jobs. ${top > 85 ? 'The owners of the machines did not need to ask what came next.' : top < 65 ? 'The income from the machines was shared, after a struggle, and the question became what to do all day.' : 'Some prospered and some were told to retrain.'}`)
  s.push(
    life > 100 ? `Average life expectancy is ${life}. ${p.share < 35 ? 'That is an average of two very different kinds of people.' : 'Great-great-grandparents attend weddings, and have opinions.'}`
      : life > 84 ? `People live to ${life} on average. Dying before seventy is thought of as an accident.`
        : `People live to ${life} on average, not so very different from your own time.`)
  s.push(`The average income is ${inc < 1.2 ? 'about what it was' : inc.toFixed(1) + ' times what it was'} in 2026, and the richest tenth own ${top}% of everything.`)
  if (r.lostAt) s.push(`The record for this run ends in ${r.lostAt}. There was no explosion. Decisions were being made, quickly and well, and it became clear that none of them were ours.`)
  return { year, text: s }
}
