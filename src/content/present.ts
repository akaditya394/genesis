import type { Claim } from './evidence'

export interface PresentSection { id: string; title: string; body: string[]; claims: Claim[]; unsettling?: string }

export const PRESENT: Record<string, PresentSection> = {
  people: {
    id: 'people', title: 'Eight billion, all at once',
    body: [
      'It took the whole of human history until about 1800 to reach one billion people. We have added more than seven billion since. If you were born before 1975, the number of people on Earth has more than doubled in your lifetime.',
      'The surprise is the other end of the curve. Families are shrinking almost everywhere, and the United Nations expects the total to peak in the 2080s at around 10.3 billion and then start to fall.{src:wpp2024} The explosion that defined the modern world may be a single event, seen once.',
    ],
    claims: [
      { level: 'established', text: 'About 8.3 billion people are alive in 2026.{src:wpp2024}' },
      { level: 'projection', text: 'Population peaks in the mid-2080s near 10.3 billion. The UN puts the chance of a peak within this century at about 80%.{src:wpp2024}' },
      { level: 'debated', text: 'Whether low birth rates will recover, level off or keep falling. No large country has yet shown how to reverse them.' },
    ],
  },
  wealth: {
    id: 'wealth', title: 'If the world were a hundred people',
    body: [
      'Imagine a hundred adults in a room and a hundred gold coins on the table. Here is how the coins are shared.{src:wir2026}',
      'Both of these are true: the number of people in extreme poverty has fallen from about 2.3 billion in 1990 to about 811 million, and the richest tenth own three-quarters of everything.{src:wbpoverty,wir2026} Anyone who tells you only one of them is selling something.',
    ],
    claims: [
      { level: 'consensus', text: 'In 2025 the richest 10% held about 75% of wealth, the poorest half about 2%. Hidden and offshore wealth makes this hard to measure.{src:wir2026}' },
      { level: 'projection', text: 'About 811 million people live on less than $3.00 a day in 2026. That is an estimate for the current year, not yet a survey result.{src:wbpoverty}' },
    ],
  },
  machines: {
    id: 'machines', title: 'The tools have started talking',
    body: [
      'For all of history, if something answered you in sentences, it was a person. That stopped being true within the last few years, and we have hardly begun to absorb it.',
      'Stanford’s 2026 survey of the field found that 88% of organisations it covered now use AI. On one standard test of software engineering, the best systems went from solving about 60% of problems to nearly all of them in a single year.{src:aiindex} Doing well on a test is not the same as doing well in the world. But the tests keep having to be replaced.',
      'Nobody fully understands how these systems reach their answers, including the people who build them.',
    ],
    claims: [
      { level: 'established', text: 'AI systems now match or exceed human scores on many benchmarks in language, mathematics and code.{src:aiindex}' },
      { level: 'debated', text: 'Whether this amounts to understanding, and how far benchmark scores reflect real ability.' },
      { level: 'debated', text: 'Whether current methods lead to human-level intelligence, or run out first.' },
    ],
    unsettling: 'You have probably read something this week that no one wrote.',
  },
  climate: {
    id: 'climate', title: 'A fever you can read at a glance',
    body: [
      'Each stripe is one year, from 1880 to 2025. Blue years were cooler than the average for 1951 to 1980, red years warmer. No scale is needed to see what happened.{src:gistemp}',
      'The eleven years from 2015 to 2025 are the eleven warmest ever measured. The year 2024 was about 1.55°C above the pre-industrial average.{src:wmo2025} On current policies, the UN expects about 2.8°C by 2100.{src:unep2026}',
      'The physics was described in the 1890s. What is lacking is not knowledge. The people who benefit are mostly alive and the people who will pay are mostly not.',
    ],
    claims: [
      { level: 'established', text: 'Human activity has warmed the planet. The IPCC calls this unequivocal.{src:ipccsyr}' },
      { level: 'established', text: 'CO₂ averaged 427 parts per million at Mauna Loa in 2025, up from 316 in 1959.{src:noaaco2}' },
      { level: 'projection', text: 'About 2.8°C of warming by 2100 under current policies, and about 2.6°C if national pledges are met in full.{src:unep2026}' },
    ],
  },
  life: {
    id: 'life', title: 'What is left of the wild',
    body: [
      'Weigh every mammal on Earth and divide the total into a hundred squares.{src:baron2018}',
      'Our cattle alone outweigh all wild mammals many times over. The populations of vertebrates that scientists track have shrunk by an average of 73% since 1970.{src:lpr2026} That does not mean 73% of animals are gone: about half of those populations are stable or growing. It does mean that the typical story is loss.',
    ],
    claims: [
      { level: 'consensus', text: 'By mass, mammals are roughly 60% livestock, 36% human and 4% wild. The uncertainty is large but the ranking is not in doubt.{src:baron2018}' },
      { level: 'consensus', text: 'Around one million species are threatened with extinction, many within decades.{src:ipbes}' },
      { level: 'debated', text: 'Whether this is already the sixth mass extinction, or the beginning of one that could still be prevented.' },
    ],
  },
  power: {
    id: 'power', title: 'Who decides',
    body: [
      'In the 1990s many people believed the argument about how to govern had been won. At the end of 2025 the V-Dem Institute counted 92 autocracies and 87 democracies, and about 74% of people living in the former.{src:vdem2026}',
      'Researchers in Uppsala recorded 65 conflicts involving at least one state in 2025, the most since their records began in 1946. Eight were between states.{src:ucdp2026} As a share of the world’s population, deaths in battle are still far below those of the mid-twentieth century.',
    ],
    claims: [
      { level: 'consensus', text: 'By most expert measures, democracy has been declining worldwide for over a decade. V-Dem puts the level for the average person back at that of 1978.{src:vdem2026}' },
      { level: 'debated', text: 'How steep the decline is. Measures based on observable facts, such as whether incumbents lose elections, show less change than expert ratings.' },
      { level: 'debated', text: 'Whether the long peace between great powers since 1945 is a trend or a lucky streak.' },
    ],
  },
  belief: {
    id: 'belief', title: 'What we kneel to',
    body: [
      'Many twentieth-century thinkers expected religion to fade as people grew richer. In parts of the world it has. Overall, about three-quarters of humanity still identifies with a faith.{src:pew2025}',
      'Between 2010 and 2020, Muslims were the fastest-growing large group, mainly because Muslim populations are younger and have more children. The unaffiliated grew too, mostly through people leaving Christianity.{src:pew2025}',
      'A harder question is what else counts as belief. Harari suggests that humanism, nationalism and now a faith in data do the work that gods once did.{src:harari} Would you recognise your own religion if nobody had told you that it was one?',
    ],
    claims: [
      { level: 'consensus', text: 'The figures are for 2020 and rest on over 2,700 censuses and surveys. They record what people say they are, not what they practise.{src:pew2025}' },
    ],
  },
  sky: {
    id: 'sky', title: 'Almost every speck here is a galaxy',
    body: [
      'The patch of sky is about the size of a grain of sand held at arm’s length. The few points with spikes are nearby stars. Everything else is a galaxy, and the light from some of them set out more than 13 billion years ago.',
      'In April 2026 four people flew around the Moon and travelled farther from Earth than anyone before them.{src:artemis2} There were 325 orbital launches in 2025, about six a week.{src:bryce2025} We know of more than 6,400 planets around other stars.{src:exoplanets} On none of them, so far, is there any sign of anyone.',
    ],
    claims: [],
  },
}

export const RELIGION = [
  { label: 'Christian', v: 28.8 }, { label: 'Muslim', v: 25.6 }, { label: 'No religion', v: 24.2 }, { label: 'Hindu', v: 14.9 },
  { label: 'Buddhist', v: 4.1 }, { label: 'Other faiths', v: 2.2 }, { label: 'Jewish', v: 0.2 },
]
export const REGIMES = [
  { label: 'Closed autocracy', v: 28, colour: '#c4472a' }, { label: 'Electoral autocracy', v: 46, colour: '#e58a5c' },
  { label: 'Electoral democracy', v: 19, colour: '#7fa9c9' }, { label: 'Liberal democracy', v: 7, colour: '#3f7fb0' },
]
/** people out of 100, and coins out of 100 */
export const WEALTH = [
  { label: 'The richest person', people: 1, coins: 37 }, { label: 'The next nine', people: 9, coins: 38 },
  { label: 'The middle forty', people: 40, coins: 23 }, { label: 'The poorest fifty', people: 50, coins: 2 },
]
