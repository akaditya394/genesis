import type { ShapeName } from '../three/shapes'

export interface Chapter { shape: ShapeName; /** years before the present */ ago: number; side: 'left' | 'right'; title: string; body: string[] }

export const CHAPTERS: Chapter[] = [
  {
    shape: 'supernova', ago: 9.2e9, side: 'left',
    title: 'The iron in your blood was made inside a star.',
    body: [
      'The Big Bang made hydrogen, helium and a trace of lithium. Nearly everything else in you, the carbon, the oxygen, the calcium, was built by stars and thrown into space when they died.{src:planck,b2fh}',
      'Every shape on this page is drawn with the same {points} points of light. From here on nothing is added. Only the arrangement changes.',
    ],
  },
  {
    shape: 'earth', ago: 4.54e9, side: 'right',
    title: 'Some of it became a place.',
    body: ['About 4.5 billion years ago, dust around an ordinary star gathered into a ball of rock. For a very long time nobody was there to call it home.'],
  },
  {
    shape: 'helix', ago: 3.8e9, side: 'left',
    title: 'Then some of the place began to copy itself.',
    body: ['We do not know how life started. We do know that everything alive today, the oak, the cholera, the reader, descends from a single population of cells that lived perhaps four billion years ago.{src:betts2018}'],
  },
  {
    shape: 'hand', ago: 67800, side: 'right',
    title: 'One branch left its hand on the wall.',
    body: [
      'Someone pressed a palm against the rock and blew pigment around it. The oldest example we know, on an island near Sulawesi, is at least 67,800 years old.{src:sulawesi2026}',
      'The hand is not painted. It is the place where the paint is missing.',
    ],
  },
  {
    shape: 'ziggurat', ago: 5000, side: 'left',
    title: 'We built towers for things no one could touch.',
    body: ['Gods. Kings. Debts. Borders. Not one of them can be weighed or photographed. They let strangers work together in their thousands, and they let the few command the many.'],
  },
  {
    shape: 'lights', ago: 144, side: 'right',
    title: 'In two centuries we lit the night side.',
    body: ['One billion people in 1800. More than eight billion now. These points are placed using a NASA image of the Earth after dark. Every one of them is somebody’s evening.{src:owid}'],
  },
  {
    shape: 'chip', ago: 0, side: 'left',
    title: 'Now we are arranging sand, and it answers.',
    body: ['Silicon is refined from quartz. Cut it finely enough, run lightning through it, show it everything we ever wrote, and it will speak to you. Whether anyone is in there is an open question. So is what happens next.'],
  },
]

export const QUESTION = 'If someone were to write the history of humanity 10,000 years from now, what would they say about us?'
