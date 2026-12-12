import type { Level } from './evidence'

export interface Leg {
  id: string
  place: string
  /** years ago */
  left: number
  arrived: number
  via: [number, number][]
  when: string
  level: Level
  text: string
  /** label position relative to the site */
  dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end'
}

export const LEGS: Leg[] = [
  { id: 'irhoud', place: 'Jebel Irhoud', left: 320000, arrived: 300000, via: [[-8.9, 31.9]], when: 'About 300,000 years ago', level: 'established', dy: -12, anchor: 'middle',
    text: 'The oldest fossils usually placed in our species, found in Morocco: a modern face with a long, low braincase.{src:hublin2017} They do not show where we began. They show that by this time we, or people very like us, were already spread across Africa.' },
  { id: 'omo', place: 'Omo Kibish', left: 290000, arrived: 230000, via: [[-8.9, 31.9], [8, 20], [26, 12], [36, 4.8]], when: 'At least 230,000 years ago', level: 'consensus', dx: -10, dy: 5, anchor: 'end',
    text: 'Skulls from Ethiopia with a high, rounded vault like yours. For most of our existence, the whole human story happened on one continent. There is more genetic variety within Africa today than in all the rest of the world.{src:nielsen2017}' },
  { id: 'misliya', place: 'Misliya Cave', left: 210000, arrived: 180000, via: [[36, 4.8], [32.5, 16], [31.5, 27], [35, 32.7]], when: 'About 180,000 years ago', level: 'debated', dy: 23, anchor: 'middle',
    text: 'A jawbone from Mount Carmel suggests that some of us left Africa very early. They seem to have left few or no descendants among people alive today. The first time we set out for the world, it apparently did not work.' },
  { id: 'arabia', place: 'Out of Africa', left: 80000, arrived: 69000, via: [[36, 4.8], [41, 11], [45, 16]], when: 'About 50,000 to 70,000 years ago', level: 'consensus', dx: -10, dy: 6, anchor: 'end',
    text: 'Genetics suggests that nearly all the ancestry of people outside Africa goes back mainly to one expansion, by a population that may have numbered only a few thousand.{src:nielsen2017} They met Neanderthals soon afterwards and had children with them.{src:green2010}' },
  { id: 'muna', place: 'Sulawesi', left: 71500, arrived: 67800, via: [[45, 16], [56, 24], [68, 25], [78, 15], [92, 23], [101, 12], [108, -1], [116, -3], [122.5, -5]], when: 'At least 67,800 years ago', level: 'debated', dx: 10, dy: 4,
    text: 'Someone left a stencilled hand on a cave wall on Muna, an island that was never joined to the mainland.{src:sulawesi2026} Its discoverers think it was one of us. If so, people had already crossed open sea, and either the dates for leaving Africa or the dates for this hand will have to be squeezed to fit.' },
  { id: 'australia', place: 'Madjedbebe', left: 66000, arrived: 60000, via: [[122.5, -5], [128, -8.5], [133, -12.5]], when: 'By 50,000, perhaps 65,000 years ago', level: 'debated', dx: 10, dy: 5,
    text: 'The ancestors of Aboriginal Australians crossed at least 70 km of open water to a continent with no humans of any kind. One rock shelter has been dated to 65,000 years ago; many researchers prefer about 50,000.{src:clarkson2017} Either way, theirs are among the oldest continuous cultures on Earth.' },
  { id: 'europe', place: 'Bacho Kiro', left: 52000, arrived: 45000, via: [[45, 16], [42, 30], [34, 38], [25.4, 42.9]], when: 'About 45,000 years ago', level: 'consensus', dy: -12, anchor: 'middle',
    text: 'In a Bulgarian cave, some of the earliest *Homo sapiens* in Europe left pendants made from bears’ teeth. Within a few thousand years the Neanderthals, who had lived on the continent for hundreds of thousands, were gone.' },
  { id: 'tianyuan', place: 'Tianyuan', left: 52000, arrived: 40000, via: [[92, 23], [104, 28], [112, 34], [116, 39.6]], when: 'About 40,000 years ago', level: 'consensus', dx: 10, dy: 5,
    text: 'A skeleton from near Beijing yielded DNA related to many present-day people in East Asia. Along the way, our ancestors had also mixed with the Denisovans, a people we know from a handful of bones and from the genomes of living people.' },
  { id: 'yana', place: 'Yana River', left: 40000, arrived: 32000, via: [[78, 42], [92, 52], [112, 62], [135, 70.7]], when: 'About 32,000 years ago', level: 'consensus', dy: 22, anchor: 'middle',
    text: 'People were living north of the Arctic Circle, in Siberia, during an ice age. They had sewn clothing, needles and ivory beads. An African primate had learned to carry its climate around with it.' },
  { id: 'whitesands', place: 'White Sands', left: 28000, arrived: 22000, via: [[135, 70.7], [165, 67], [-170, 66], [-150, 62], [-133, 56], [-124, 45], [-115, 36], [-106, 32.8]], when: 'Perhaps 21,000 to 23,000 years ago', level: 'debated', dy: -12, anchor: 'middle',
    text: 'Human footprints beside a vanished lake in New Mexico, many of them made by teenagers and children.{src:bennett2021} They are far older than most archaeologists thought possible, and the dating has been challenged and retested.' },
  { id: 'monteverde', place: 'Monte Verde', left: 18000, arrived: 14500, via: [[-106, 32.8], [-97, 18], [-84, 10], [-77, 2], [-79, -9], [-72, -24], [-73, -41.5]], when: 'About 14,500 years ago', level: 'consensus', dy: 22, anchor: 'middle',
    text: 'A camp in southern Chile, with traces of huts, hearths and seaweed, and a child’s footprint. Reaching here, people had walked and paddled about as far from Africa as it is possible to go by land.' },
  { id: 'taiwan', place: 'Taiwan', left: 6000, arrived: 5000, via: [[118, 26], [121, 23.7]], when: 'From about 5,000 years ago', level: 'consensus', dx: -10, dy: -6, anchor: 'end',
    text: 'Farmers and sailors from Taiwan began the greatest sea migration in history. Their Austronesian languages are now spoken from Madagascar to Rapa Nui, more than halfway round the world.' },
  { id: 'tonga', place: 'Tonga', left: 4800, arrived: 2850, via: [[121, 23.7], [123, 10], [134, -2], [150, -5], [167, -15], [178, -18], [-175, -21]], when: 'About 2,850 years ago', level: 'consensus', dx: 10, dy: 5,
    text: 'The Lapita people carried pottery, pigs and taro into islands no human had ever seen, out of sight of land for days at a time. After Tonga and Samoa they paused for well over a thousand years. Nobody knows exactly why.' },
  { id: 'madagascar', place: 'Madagascar', left: 2000, arrived: 1300, via: [[114, -2], [95, -2], [75, -8], [58, -14], [47, -19]], when: 'During the first millennium CE', level: 'debated', dx: 10, dy: 5,
    text: 'One of the last great islands to be settled lies 400 km from Africa, yet its language comes from Borneo, some 7,000 km away across the Indian Ocean. Earlier visits by foragers have been claimed.' },
  { id: 'hawaii', place: 'Hawai‘i', left: 950, arrived: 780, via: [[-172, -14], [-151, -17], [-153, 0], [-157, 20]], when: 'About 1220 to 1270 CE', level: 'consensus', dx: 10, dy: 5,
    text: 'From the Society Islands, Polynesian navigators fanned out across an ocean larger than all the land on Earth, reading stars, swells, clouds and birds. The whole of remote East Polynesia was settled within a century or so.{src:wilmshurst2011}' },
  { id: 'rapanui', place: 'Rapa Nui', left: 920, arrived: 780, via: [[-151, -17], [-130, -23], [-109.3, -27.1]], when: 'About 1200 CE', level: 'consensus', dy: 20, anchor: 'middle',
    text: 'The most isolated inhabited island in the world. The old story that its people foolishly destroyed themselves is now widely doubted. Population collapse came chiefly with slave raids and disease in the nineteenth century.' },
  { id: 'aotearoa', place: 'Aotearoa', left: 860, arrived: 740, via: [[-160, -21], [-175, -30], [174.5, -38.5]], when: 'About 1250 to 1300 CE', level: 'consensus', dx: 10, dy: 5,
    text: 'With New Zealand, the last large habitable land on Earth was found. The journey that began in Africa had taken some three hundred thousand years. Cathedrals were already standing in Europe. There was nowhere left to go but up.' },
]
