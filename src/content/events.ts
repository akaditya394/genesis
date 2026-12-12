import type { Level } from './evidence'

export type Lane = 'life' | 'mind' | 'power' | 'tools'
export const LANES: { id: Lane; label: string }[] = [
  { id: 'life', label: 'Life and Earth' }, { id: 'mind', label: 'Ideas and belief' }, { id: 'power', label: 'Power and peoples' }, { id: 'tools', label: 'Science and tools' },
]

export interface TimelineEvent {
  /** calendar year, negative for BCE. For deep time, minus the number of years ago. */
  y: number
  lane: Lane
  /** 3 is always labelled first when space is short */
  w: 1 | 2 | 3
  level: Level
  t: string
  d: string
}

export const EVENTS: TimelineEvent[] = [
  { y: -13.8e9, lane: 'life', w: 3, level: 'consensus', t: 'The Big Bang', d: 'Space, time and energy as we know them begin to expand. What happened before, or whether “before” means anything, is unknown.{src:planck}' },
  { y: -4.54e9, lane: 'life', w: 3, level: 'established', t: 'Earth forms', d: 'Dust and rock around a young star collect into a planet. Its age is known to within about 1%.' },
  { y: -4e9, lane: 'life', w: 3, level: 'consensus', t: 'Life', d: 'Something begins to copy itself. The last common ancestor of everything alive lived perhaps four billion years ago. How it started is one of the great open questions.{src:betts2018}' },
  { y: -2.4e9, lane: 'life', w: 2, level: 'consensus', t: 'Oxygen', d: 'Bacteria that live on sunlight fill the air with their waste gas, oxygen. It was probably poisonous to much of the life that existed. It is the first known case of a species changing the whole planet’s atmosphere.' },
  { y: -1.8e9, lane: 'life', w: 1, level: 'consensus', t: 'Complex cells', d: 'One cell swallows another and does not digest it. The descendants of the swallowed cell power every cell in your body.' },
  { y: -539e6, lane: 'life', w: 2, level: 'established', t: 'Cambrian explosion', d: 'Within some tens of millions of years, most of the major groups of animals appear in the fossil record.' },
  { y: -252e6, lane: 'life', w: 2, level: 'established', t: 'The Great Dying', d: 'Huge eruptions in Siberia, heat and acid oceans kill perhaps 90% of marine species. It is the closest that complex life has come to ending.' },
  { y: -66e6, lane: 'life', w: 3, level: 'established', t: 'The asteroid', d: 'A rock some 10 km across hits what is now Mexico. The dinosaurs die out, except for the birds. Small mammals inherit the Earth. Without that rock, nobody would be reading this.' },
  { y: -6.5e6, lane: 'life', w: 2, level: 'consensus', t: 'We part from chimpanzees', d: 'Somewhere in Africa one population of apes becomes two.{src:smithsonian}' },
  { y: -3.3e6, lane: 'tools', w: 2, level: 'debated', t: 'First stone tools', d: 'Sharp flakes from Lomekwi, Kenya. They are older than any known fossil of our own genus.{src:harmand2015}' },
  { y: -1.9e6, lane: 'life', w: 1, level: 'consensus', t: 'Homo erectus', d: 'The first human with a body shaped like ours, the first known outside Africa, and the longest-lasting. They existed some six times longer than we have so far.{src:smithsonian}' },
  { y: -400000, lane: 'tools', w: 3, level: 'debated', t: 'Fire, tamed', d: 'Regular use of fire becomes common about 400,000 years ago, with hints more than a million years old. Cooking may have fed a larger brain.' },
  { y: -300000, lane: 'life', w: 3, level: 'consensus', t: 'Homo sapiens', d: 'People with faces like ours are living at Jebel Irhoud in Morocco.{src:hublin2017}' },
  { y: -71000, lane: 'mind', w: 2, level: 'consensus', t: 'Engraved ochre', d: 'Cross-hatched patterns at Blombos Cave, South Africa. Somebody is making marks that mean something.{src:henshilwood2002}' },
  { y: -65800, lane: 'mind', w: 3, level: 'established', t: 'A hand on the wall', d: 'A stencil on Muna, Sulawesi, at least 67,800 years old, the oldest rock art yet dated.{src:sulawesi2026}' },
  { y: -60000, lane: 'power', w: 2, level: 'consensus', t: 'Out of Africa', d: 'The main expansion from which most people outside Africa descend.{src:nielsen2017}' },
  { y: -38000, lane: 'life', w: 2, level: 'consensus', t: 'The last Neanderthals', d: 'After some 300,000 years or more, they disappear. A little of their DNA lives on in most of us.{src:green2010}' },
  { y: -15000, lane: 'mind', w: 1, level: 'consensus', t: 'Lascaux', d: 'Bulls, horses and stags painted by lamplight in a cave in France.' },
  { y: -9500, lane: 'mind', w: 3, level: 'consensus', t: 'Göbekli Tepe', d: 'Foragers raise carved stone pillars weighing many tonnes, thousands of years before writing.{src:dietrich2012}' },
  { y: -9000, lane: 'tools', w: 3, level: 'established', t: 'Farming begins', d: 'First in the Fertile Crescent, then independently in many parts of the world.{src:larson2014}' },
  { y: -7100, lane: 'power', w: 1, level: 'established', t: 'Çatalhöyük', d: 'Thousands of people live wall to wall in what is now Türkiye. There are no streets, no palace, and no clear sign of rulers. They went in through the roof and buried their dead beneath the floor.' },
  { y: -3500, lane: 'power', w: 2, level: 'consensus', t: 'Cities of Sumer', d: 'Uruk grows to tens of thousands of people. Strangers now outnumber acquaintances.' },
  { y: -3300, lane: 'tools', w: 3, level: 'consensus', t: 'Writing', d: 'Invented in Mesopotamia to keep accounts.{src:met} What we call history, as distinct from prehistory, begins with a receipt.' },
  { y: -2560, lane: 'power', w: 2, level: 'consensus', t: 'The Great Pyramid', d: 'About 2.3 million blocks. It remained the tallest human structure for some 3,800 years. It was built by paid and drafted workers, not by slaves as Herodotus has led people to think.' },
  { y: -2300, lane: 'mind', w: 1, level: 'consensus', t: 'The first named author', d: 'Enheduanna, priestess at Ur, signs her hymns. The first writer in the world whose name we know is a woman.' },
  { y: -1754, lane: 'power', w: 2, level: 'consensus', t: 'Laws of Hammurabi', d: 'Rules carved in stone for all to see. They guaranteed justice, at different prices for nobles, commoners and slaves.' },
  { y: -1200, lane: 'power', w: 1, level: 'debated', t: 'Bronze Age collapse', d: 'Within about fifty years, great states across the eastern Mediterranean fall. Historians blame drought, invaders, earthquakes, broken trade, or all of them at once.' },
  { y: -600, lane: 'tools', w: 2, level: 'consensus', t: 'Coins', d: 'Lydia stamps lumps of electrum with a lion, and trust becomes portable.{src:bm}' },
  { y: -500, lane: 'mind', w: 3, level: 'debated', t: 'The Axial Age', d: 'The Buddha, Confucius, the Hebrew prophets and the Greek philosophers all work within a few centuries of each other. Whether that is a pattern or a coincidence is still argued over.' },
  { y: -508, lane: 'power', w: 2, level: 'established', t: 'Athenian democracy', d: 'Citizens rule themselves directly. Women, foreigners and the enslaved, most of the people in Athens, are not citizens.' },
  { y: -221, lane: 'power', w: 2, level: 'established', t: 'China is unified', d: 'The first emperor standardises script, weights and axle widths, and is buried with an army of clay.' },
  { y: -27, lane: 'power', w: 2, level: 'established', t: 'The Roman Empire', d: 'Augustus ends the Republic while insisting that he has restored it.' },
  { y: 30, lane: 'mind', w: 2, level: 'consensus', t: 'Jesus of Nazareth', d: 'A Jewish preacher is executed in Jerusalem. Within four centuries his followers’ faith is the religion of the empire that killed him.' },
  { y: 105, lane: 'tools', w: 2, level: 'consensus', t: 'Paper', d: 'Credited by tradition to Cai Lun in Han China, though older fragments exist.' },
  { y: 628, lane: 'mind', w: 2, level: 'established', t: 'Rules for zero', d: 'In India, Brahmagupta writes down how to calculate with nothing.' },
  { y: 632, lane: 'mind', w: 3, level: 'established', t: 'Islam', d: 'Muhammad dies having united Arabia. Within a century his followers’ realm stretches from Spain to the Indus.' },
  { y: 830, lane: 'mind', w: 1, level: 'established', t: 'The House of Wisdom', d: 'Baghdad’s scholars translate and extend Greek, Persian and Indian learning. Al-Khwarizmi’s book gives us the word “algebra”.' },
  { y: 1040, lane: 'tools', w: 1, level: 'established', t: 'Movable type', d: 'Bi Sheng prints with clay type in Song China, four hundred years before Gutenberg.' },
  { y: 1206, lane: 'power', w: 2, level: 'established', t: 'The Mongol Empire', d: 'Genghis Khan begins the largest connected land empire in history.' },
  { y: 1347, lane: 'life', w: 3, level: 'established', t: 'The Black Death', d: 'Plague kills between a third and a half of Europe, and vast numbers in Asia and North Africa.{src:britannica}' },
  { y: 1455, lane: 'tools', w: 3, level: 'established', t: 'Gutenberg’s press', d: 'Books become cheap. So do arguments. A century of religious war follows.' },
  { y: 1492, lane: 'power', w: 3, level: 'established', t: 'Columbus lands', d: 'Two halves of humanity meet after some 15,000 years. For one of them it is the worst thing that has ever happened.{src:koch2019}' },
  { y: 1526, lane: 'power', w: 2, level: 'established', t: 'Transatlantic slavery', d: 'In 1526 a ship completes the first recorded voyage carrying enslaved people directly from Africa to the Americas. The trade will take some 12.5 million.{src:slavevoyages}' },
  { y: 1543, lane: 'tools', w: 2, level: 'established', t: 'Copernicus and Vesalius', d: 'In one year, one book moves the Earth from the centre of the universe and another corrects a thousand years of error about the human body.' },
  { y: 1687, lane: 'tools', w: 2, level: 'established', t: 'Newton’s Principia', d: 'The same law governs an apple and the Moon.' },
  { y: 1769, lane: 'tools', w: 3, level: 'established', t: 'Watt’s steam engine', d: 'A patent for a better engine. Industry stops depending on rivers, wind and muscle.' },
  { y: 1776, lane: 'power', w: 1, level: 'established', t: 'American independence', d: '“All men are created equal,” wrote a man who owned hundreds of people.' },
  { y: 1789, lane: 'power', w: 2, level: 'established', t: 'The French Revolution', d: 'A king becomes a citizen and then a corpse. Politics has had a left and a right ever since.' },
  { y: 1796, lane: 'tools', w: 2, level: 'established', t: 'Vaccination', d: 'Jenner’s cowpox experiment. It leads, 184 years later, to the end of smallpox.{src:whosmallpox}' },
  { y: 1804, lane: 'power', w: 2, level: 'established', t: 'Haiti is free', d: 'Enslaved people defeat Napoleon’s army and found a state.' },
  { y: 1859, lane: 'mind', w: 3, level: 'established', t: 'On the Origin of Species', d: 'Darwin explains how design can arise without a designer.' },
  { y: 1893, lane: 'power', w: 2, level: 'established', t: 'Women vote', d: 'New Zealand is the first self-governing country to give all women the vote. Elsewhere it takes decades more. In Switzerland, until 1971.' },
  { y: 1905, lane: 'tools', w: 2, level: 'established', t: 'Einstein’s year', d: 'A patent clerk publishes papers that remake space, time, light and matter.' },
  { y: 1914, lane: 'power', w: 3, level: 'established', t: 'First World War', d: 'About 17 to 20 million people die in a war that almost nobody could later explain.' },
  { y: 1928, lane: 'tools', w: 2, level: 'established', t: 'Penicillin', d: 'Alexander Fleming notices mould killing bacteria on a dish he had neglected. Antibiotics go on to save tens of millions of lives.' },
  { y: 1939, lane: 'power', w: 3, level: 'established', t: 'Second World War', d: 'The deadliest conflict in history, with perhaps 70 to 85 million dead. Six million Jews are murdered in the Holocaust.' },
  { y: 1945, lane: 'tools', w: 3, level: 'established', t: 'The atomic bomb', d: 'From this year on, our survival has been a choice.' },
  { y: 1947, lane: 'power', w: 2, level: 'established', t: 'Decolonisation', d: 'India and Pakistan become independent. Most of the rest of the colonised world follows within thirty years.' },
  { y: 1953, lane: 'tools', w: 2, level: 'established', t: 'The double helix', d: 'The structure of DNA shows how life copies itself.' },
  { y: 1969, lane: 'tools', w: 3, level: 'established', t: 'People on the Moon', d: 'On 20 July two people walk on another world. In October two computers exchange the first message on what will become the internet.' },
  { y: 1989, lane: 'power', w: 2, level: 'established', t: 'The Wall falls', d: 'The Cold War ends with, to almost everyone’s surprise, very few shots.' },
  { y: 1991, lane: 'tools', w: 2, level: 'established', t: 'The World Wide Web', d: 'Tim Berners-Lee opens it to the public.' },
  { y: 2003, lane: 'tools', w: 1, level: 'established', t: 'The human genome', d: 'Three billion letters, read for the first time.' },
  { y: 2012, lane: 'tools', w: 2, level: 'established', t: 'CRISPR', d: 'A bacterial immune system becomes a tool for rewriting DNA.{src:jinek2012}' },
  { y: 2020, lane: 'life', w: 2, level: 'established', t: 'Covid-19', d: 'A virus stops the world. Vaccines are ready within a year. Estimates of excess deaths range from about 15 to 28 million.' },
  { y: 2022, lane: 'tools', w: 2, level: 'established', t: 'Machines that converse', d: 'ChatGPT is released. Within a few years AI is in common use.{src:aiindex}' },
  { y: 2026, lane: 'mind', w: 3, level: 'established', t: 'You', d: 'About 117 billion people have ever been born, by one estimate. You are among the roughly 7% who are alive to read this.' },
  { y: 2047, lane: 'tools', w: 3, level: 'projection', t: 'Machines outdo us at everything?', d: 'The year by which AI researchers surveyed in 2023 gave, in aggregate, a 50% chance of it. A year earlier their answer was 2060.{src:grace2024}' },
  { y: 2084, lane: 'life', w: 3, level: 'projection', t: 'Population peaks', d: 'The UN’s central projection: about 10.3 billion people, and then decline.{src:wpp2024}' },
  { y: 2100, lane: 'life', w: 2, level: 'projection', t: 'A warmer world', d: 'About 2.8°C above pre-industrial levels on current policies.{src:unep2026}' },
  { y: 2300, lane: 'life', w: 1, level: 'projection', t: 'The seas keep rising', d: 'Sea level responds slowly. Even if warming stops, the oceans will go on rising for centuries, by several metres in higher scenarios.{src:ipccsyr}' },
  { y: 2500, lane: 'power', w: 2, level: 'speculation', t: 'People born off Earth', d: 'Perhaps. Nobody has yet shown that humans can be safely conceived, born and raised in low gravity.' },
  { y: 3000, lane: 'mind', w: 2, level: 'speculation', t: 'Today’s languages are lost', d: 'A thousand years has been enough to make English unreadable to its own speakers. Unless machines preserve it, this page will need a translator.' },
  { y: 12026, lane: 'mind', w: 3, level: 'speculation', t: 'Someone writes our history', d: 'Or no one does. This is the question that the whole site is built around.' },
  { y: 27000, lane: 'tools', w: 1, level: 'projection', t: 'The Arecibo message arrives', d: 'In 1974 we sent a radio greeting towards the star cluster M13. It will take about 25,000 years, and the cluster will have moved.' },
  { y: 72000, lane: 'tools', w: 2, level: 'projection', t: 'Voyager at starlike distance', d: 'Voyager 1 will have travelled as far as the nearest star, though not towards it. Its golden record should still be playable.{src:voyager}' },
  { y: 1e6, lane: 'life', w: 2, level: 'speculation', t: 'Another species', d: 'A typical mammal species lasts about a million years. If we have descendants then, they may not be us.' },
  { y: 2.5e8, lane: 'life', w: 2, level: 'projection', t: 'One continent again', d: 'The plates are likely to bring the land back together. Every border will be gone. So will every coast.' },
  { y: 1e9, lane: 'life', w: 3, level: 'projection', t: 'The oceans boil away', d: 'The Sun is about 10% brighter. Earth becomes too hot for liquid water, and probably for life.{src:sun2008}' },
  { y: 7.6e9, lane: 'life', w: 3, level: 'projection', t: 'The Sun swallows the Earth', d: 'The Sun swells into a red giant and probably engulfs the planet.{src:sun2008} The atoms in your hand go back into a star.' },
]
EVENTS.sort((a, b) => a.y - b.y)
