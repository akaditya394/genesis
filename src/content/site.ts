import type { ImageId } from './images'

export type World = 'cosmos' | 'past' | 'present' | 'future'

export interface RouteInfo { path: string; title: string; world: World; line: string; image?: ImageId }

export const WORLDS: (RouteInfo & { verb: string; span: string })[] = [
  { path: '/past', title: 'The Past', verb: 'Explore the Past', world: 'past', span: '7,000,000 years ago to 1989', line: 'Where we came from, and what we had to believe to get here.' },
  { path: '/present', title: 'The Present', verb: 'Understand the Present', world: 'present', span: '2026', line: 'Eight billion of us, measured as honestly as we can manage.' },
  { path: '/future', title: 'The Future', verb: 'Imagine the Future', world: 'future', span: '2027 to 12,026', line: 'What we might become, and what might become of us.' },
]

export const INSTRUMENTS: RouteInfo[] = [
  { path: '/timeline', title: 'Humanity Timeline', world: 'cosmos', line: 'From the first cell to the death of the Sun. Switch it to true scale and watch history vanish.', image: 'haeckel' },
  { path: '/migration', title: 'Human Migration', world: 'past', line: 'How one African species walked, and sailed, to everywhere.', image: 'hands' },
  { path: '/atlas', title: 'Civilization Atlas', world: 'past', line: 'Five thousand years of empires swelling and dissolving on one map.', image: 'catalan' },
  { path: '/then-now', title: 'Then vs Now', world: 'present', line: 'Pull any two moments in history apart and compare what it was to be alive.', image: 'sennedjem' },
  { path: '/simulator', title: 'Future Simulator', world: 'future', line: 'Set six dials for the century ahead. Then run it two hundred times.', image: 'webb' },
  { path: '/questions', title: 'Big Questions', world: 'present', line: 'Five experiments on consciousness, happiness, free will, intelligence and purpose. You are the subject.', image: 'galileo' },
  { path: '/daily', title: 'Daily Discovery', world: 'past', line: 'One event, discovery or question. A new one tomorrow.', image: 'darwin' },
  { path: '/record', title: 'The Last Entry', world: 'future', line: 'What would a historian in the year 12,026 say about us? Write the sentence.', image: 'bluedot' },
]

export const SOURCES_ROUTE: RouteInfo = { path: '/sources', title: 'Sources and method', world: 'present', line: 'How we know, how sure we are, and where to check.' }

const all: RouteInfo[] = [...WORLDS, ...INSTRUMENTS, SOURCES_ROUTE]
export const worldOf = (pathname: string): World => all.find((r) => pathname.startsWith(r.path))?.world ?? 'cosmos'
