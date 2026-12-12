import type { Claim } from './evidence'
import type { ImageId } from './images'

export interface PastChapter {
  id: string
  /** short name on the trench section */
  layer: string
  dates: string
  title: string
  body: string[]
  plates: { id: ImageId; ratio?: string; ink?: boolean }[]
  margin: Claim[]
  dispute: { q: string; a: string }
  /** `folio`: text with margin notes. `wide`: image first, across the page. `stone`: cut into rock. */
  layout: 'folio' | 'wide' | 'stone'
}

export const PAST: PastChapter[] = [
  {
    id: 'origins', layer: 'Other humans', dates: '7,000,000 to 300,000 years ago', layout: 'folio',
    title: 'We were never the only ones',
    body: [
      'Six or seven million years ago, in Africa, a population of apes divided. One line led to chimpanzees. The other led, with many dead ends, to you. There was no first human, just as there is no first adult hour in a life. Every child belonged to the same species as its mother, and still, in the end, everything had changed.',
      'Our ancestors walked upright for millions of years before their brains grew large. Somebody was breaking stone for its sharp edges by 3.3 million years ago, before the earliest fossils we call *Homo*.{src:harmand2015} Later came handaxes, a design repeated with little change for more than a million years. It is the longest-running product in history.',
      'Faces recognisably like ours appear about 300,000 years ago, at Jebel Irhoud in Morocco.{src:hublin2017} These people shared the planet with Neanderthals, Denisovans and others. We met them. We had children with them.{src:green2010} Then, one after another, they were gone, and we were alone. We have mistaken that for destiny ever since.',
    ],
    plates: [{ id: 'handaxe', ink: true }, { id: 'darwin', ratio: '3/4', ink: true }],
    margin: [
      { level: 'established', text: 'Humans and chimpanzees share a common ancestor. The evidence from fossils, anatomy and DNA agrees.{src:smithsonian}' },
      { level: 'consensus', text: '*Homo sapiens* emerged in Africa by about 300,000 years ago, probably across several connected populations and not in one “cradle”.{src:hublin2017}' },
      { level: 'debated', text: 'Why the other humans disappeared. Climate, small numbers, competition with us and absorption into us have all been proposed.' },
    ],
    dispute: { q: 'Were we simply smarter?', a: 'Neanderthals had brains as large as ours, made fire, cared for their injured and may have made art. It is difficult to find an ability we had and they entirely lacked. Our advantage may have been numbers and wider social networks. It may also have been luck.' },
  },
  {
    id: 'mind', layer: 'The imagined world', dates: '300,000 to 12,000 years ago', layout: 'wide',
    title: 'The animal that talks about what is not there',
    body: [
      'A monkey can warn its troop about a lion. As far as we know, only a human can say that the lion is the spirit of our tribe, and be believed.',
      'At some point our ancestors began to leave traces of a mind that could hold things that were not in front of it. They scratched patterns into ochre about 73,000 years ago.{src:henshilwood2002} They strung shells into beads, buried their dead with care, and blew pigment around their hands. At Lascaux they painted animals by lamplight, deep in caves where no one lived.',
      'The historian Yuval Noah Harari argues that this is the hinge of our story: shared fictions let large numbers of strangers cooperate, so the power that made us was the power to believe together.{src:harari} It is a compelling idea. It is also an interpretation, and a hard one to test, because beliefs do not fossilise.',
    ],
    plates: [{ id: 'hands' }, { id: 'lascaux', ink: true }],
    margin: [
      { level: 'established', text: 'A hand stencil on Muna, near Sulawesi, is at least 67,800 years old. It is the oldest rock art yet dated.{src:sulawesi2026}' },
      { level: 'debated', text: 'Whether there was a sudden “Cognitive Revolution” about 70,000 years ago. Much African evidence points to a slow, patchy build-up over 200,000 years.{src:mcbrearty2000}' },
      { level: 'speculation', text: 'What the cave paintings meant to the people who made them.' },
    ],
    dispute: { q: 'A revolution, or a long dawn?', a: 'Older accounts describe a switch being thrown, perhaps by a mutation. Many archaeologists now see something more like a fire being lit many times in many places, sometimes going out, until there were enough people in contact to keep it burning.' },
  },
  {
    id: 'farming', layer: 'The first fields', dates: '9500 to 3500 BCE', layout: 'folio',
    title: 'The bargain with wheat',
    body: [
      'For about 95% of our existence, everybody foraged. Then, as the last ice age ended, people in at least ten different parts of the world, with no knowledge of each other, began to plant and to herd.{src:larson2014}',
      'It looks like progress, and for the species it was. More food from less land meant more children. For the individual it was a stranger deal. Many early farming communities show shorter skeletons, worse teeth and more infection than the foragers before them.{src:mummert2011} They worked hard, ate a narrow diet and slept beside their animals and their animals’ diseases.',
      'Nobody chose this. Each generation did something sensible: plant a little more, stay a little longer. By the time the costs were clear, there were too many mouths to go back. It is worth asking which sensible things we are doing now.',
    ],
    plates: [{ id: 'sennedjem' }, { id: 'nebamun' }],
    margin: [
      { level: 'established', text: 'Farming arose independently in several regions, including the Fertile Crescent, China, Mesoamerica, the Andes and New Guinea.{src:larson2014}' },
      { level: 'consensus', text: 'World population rose from roughly 5 million to about 45 million between 10,000 and 3000 BCE. These are model estimates.{src:owid}' },
      { level: 'debated', text: '“History’s biggest fraud”, as Harari has called it. Others stress that people moved in and out of farming for thousands of years, often by choice.{src:harari,graeber}' },
    ],
    dispute: { q: 'Did farming doom us to inequality?', a: 'A familiar story says that grain led to stores, stores to rulers and rulers to kings. David Graeber and David Wengrow point to large early towns with little sign of rulers, and to foragers with steep hierarchies. If they are right, inequality was a decision, and decisions can be made differently.' },
  },
  {
    id: 'gods', layer: 'The gods', dates: '9500 BCE onward', layout: 'stone',
    title: 'Someone is watching',
    body: [
      'On a hilltop in southern Türkiye stand limestone pillars carved with foxes, vultures and scorpions. Göbekli Tepe was begun about 11,500 years ago by people who, as far as we can tell, had no farms.{src:dietrich2012} They went to enormous trouble for something they could not eat.',
      'We do not know what they believed. Later religions tell us more. Egyptians imagined the heart weighed against a feather. In Persia, Judah, India, China and Greece, people began asking what a person owes to strangers, and what suffering is for. Faiths that welcomed anyone, Buddhism, Christianity, Islam, came to hold together more people than any empire had.',
      'Religion has consoled the dying, founded hospitals and justified massacres. Even people who believe none of it live inside what it built: the week, the calendar, the idea that each life has equal worth.',
    ],
    plates: [{ id: 'gobekli', ratio: '3/4' }, { id: 'hunefer' }],
    margin: [
      { level: 'consensus', text: 'Göbekli Tepe’s oldest monumental enclosures date from about 9500 BCE, before domesticated crops are found there.{src:dietrich2012}' },
      { level: 'debated', text: 'Whether belief in watchful, moralising gods helped create large societies, or appeared after them.' },
      { level: 'debated', text: 'Whether Göbekli Tepe was a “temple” at all. Evidence of houses has since been found at the site.' },
    ],
    dispute: { q: 'Is religion a social technology?', a: 'Scholars who study how groups cooperate often describe it that way. Most believers would say that this explains the uses of faith and not its truth, and they would be right that the two questions are different.' },
  },
  {
    id: 'money', layer: 'The ledger', dates: '3300 to 500 BCE', layout: 'folio',
    title: 'The first writers were accountants',
    body: [
      'The earliest writing we can read is not a story. It is a receipt. In the city of Uruk, about 5,000 years ago, scribes pressed reeds into wet clay to record barley, beer, sheep and labourers.{src:met} A city had become too large for anyone to remember who owed what.',
      'Money took the same trick further. Silver was weighed out in Mesopotamia long before anyone stamped a coin. Around 600 BCE, in Lydia, a king’s mark on a lump of electrum told strangers they need not weigh it.{src:bm} What was being traded was trust, in a form that could fit in a purse.',
      'People who worship different gods, and would happily kill each other, will accept each other’s gold. It may be the most widely shared belief there has ever been. It asks nothing of you except that you go on believing that others believe.',
    ],
    plates: [{ id: 'tablet', ink: true }],
    margin: [
      { level: 'consensus', text: 'Writing was invented independently in Mesopotamia, China and Mesoamerica, and perhaps in Egypt.' },
      { level: 'consensus', text: 'The first coins were struck in Lydia, in what is now western Türkiye, in the late 7th or early 6th century BCE.{src:bm}' },
      { level: 'debated', text: 'That money began as a replacement for barter. Anthropologists have found little evidence of any society that ran on barter first. Credit may well be older than coins.' },
    ],
    dispute: { q: 'Is money real?', a: 'It depends what you mean by real. A dollar has no existence apart from our agreement. Nor does a marriage, a border or a Tuesday. Try ignoring any of them.' },
  },
  {
    id: 'empire', layer: 'Empires', dates: '2334 BCE to 1900 CE', layout: 'wide',
    title: 'Most of the dead lived under somebody else',
    body: [
      'For more than two thousand years, the usual form of government has been an empire: one people ruling others, by force first and by habit later. Sargon of Akkad. Persia, Rome, Han China, the Caliphates, the Mongols, the Inca, Britain. Empires built roads, spread laws and scripts, and moved ideas across continents. They did it with slaves and soldiers.',
      'After 1492 the separate worlds became one. Ships joined continents that had been apart since the ice melted. For the Americas it was the worst catastrophe in recorded history: perhaps 55 million people, about 90% of the population, were dead within little more than a century, most of them from diseases they had never met.{src:koch2019}',
      'More than 12 million Africans were forced aboard ships bound for the Americas. Nearly two million did not survive the crossing.{src:slavevoyages} The engraving on this page was drawn by abolitionists, who understood that an orderly diagram could be more terrible than any scene. The wealth this produced, and the poverty, are both still here.',
    ],
    plates: [{ id: 'catalan' }, { id: 'brookes', ink: true }],
    margin: [
      { level: 'established', text: 'SlaveVoyages documents more than 36,000 transatlantic slaving voyages and estimates 12.5 million people embarked.{src:slavevoyages}' },
      { level: 'debated', text: 'The size of the Americas’ population before 1492. Estimates range from under 10 million to over 100 million; 60 million is a recent central figure.{src:koch2019}' },
      { level: 'debated', text: 'How far slavery and colonial extraction paid for Europe’s industrialisation.' },
    ],
    dispute: { q: 'Can an empire do good?', a: 'You are reading this in an alphabet spread by one. Languages, laws, crops and religions that people treasure often arrived with conquerors. That does not answer whether it was worth it. The people best placed to answer were not asked, and mostly left no record.' },
  },
  {
    id: 'science', layer: 'Doubt', dates: '1543 to 1859', layout: 'folio',
    title: 'The discovery that we did not know',
    body: [
      'In the winter of 1609 Galileo pointed a tube with two lenses at the Moon. The heavens were supposed to be perfect. He saw mountains, and painted them.',
      'Curiosity was not new. Babylonian astronomers had predicted eclipses. Scholars in Baghdad, Cairo and Samarkand had tested optics, refined algebra and corrected the Greeks. Indian mathematicians had given zero its rules. What gathered force in Europe from the sixteenth century was a set of habits: measure, publish, let your rivals check, and admit in print that the old books might be wrong.',
      'Within three centuries those habits had moved the Earth from the centre, blood into circulation, and humanity into the animal kingdom. Knowledge also proved to be power in the plainest sense. The ships that carried naturalists carried cannon.',
    ],
    plates: [{ id: 'galileo', ratio: '3/4', ink: true }, { id: 'vesalius', ratio: '3/4', ink: true }],
    margin: [
      { level: 'established', text: 'Natural selection, published by Darwin and Wallace in 1858 and by Darwin at length in 1859, is the foundation of modern biology.' },
      { level: 'consensus', text: 'Early modern European science built on Greek, Islamic, Indian and Chinese work.' },
      { level: 'debated', text: 'Whether there was one “Scientific Revolution”, and why it gathered pace where and when it did.' },
    ],
    dispute: { q: 'Did ignorance make us modern?', a: 'Harari describes modern science as beginning with a willingness to say “we do not know”.{src:harari} Historians object that earlier scholars said it too. What may have been new was not the admission but the institutions: journals, societies and patrons who paid people to find out.' },
  },
  {
    id: 'industry', layer: 'Coal', dates: '1760 to 1945', layout: 'wide',
    title: 'We set fire to three hundred million years',
    body: [
      'Until the eighteenth century almost all the power people used came from muscle, wind, water and wood, which is to say from recent sunlight. Coal is ancient sunlight: forests buried for some 300 million years. Once steam engines could turn it into motion, the old limits fell away.',
      'For the first time, output grew faster than population for generation after generation. World income per person is now more than ten times what it was in 1800.{src:maddison} Children stopped dying at the rate they always had. But the first generations in the mills of Manchester lived short lives in foul air, and the gains reached much of the world late, or at gunpoint.',
      'Industry made everything in quantity, including death. Two world wars killed on the order of 80 million people or more. The Holocaust used railways, ledgers and chemistry to murder six million Jews, and millions of others were killed beside them. On 16 July 1945, at 5:29 in the morning, we learned how to end everything.',
    ],
    plates: [{ id: 'coalbrookdale' }, { id: 'trinity', ratio: '1/1' }],
    margin: [
      { level: 'established', text: 'In 1800 about 43% of children died before the age of five. In 2024 it was about 3.7%.{src:owid}' },
      { level: 'established', text: 'Atmospheric CO₂ has risen about 50% since the mid-1700s, and the cause is us.{src:noaaco2,ipccsyr}' },
      { level: 'debated', text: 'Why Britain, and why then. Coal, high wages, empire, institutions and culture all have their advocates.' },
    ],
    dispute: { q: 'Was it worth it?', a: 'Few people who have lost a child would go back to a time when half were lost. But the people who paid for the change were mostly not those who gained, and the bill for the carbon is being sent to people who are not yet born.' },
  },
  {
    id: 'digital', layer: 'Silicon', dates: '1945 to 1989', layout: 'folio',
    title: 'A second kind of mind, or a very fast abacus',
    body: [
      'ENIAC weighed about 27 tonnes and had nearly 18,000 vacuum tubes. Its first programmers were six women, who worked out how to use it from wiring diagrams because nobody had written a manual. At its unveiling they were not introduced.',
      'In 1947 came the transistor, and then the trick of printing many on one chip. The number that fits has doubled roughly every two years for about half a century. Few things in human history have ever improved like that. A telephone now does more arithmetic in a second than ENIAC could have done in decades.',
      'Two machines talked to each other in 1969. Twenty years later a physicist’s filing system became the World Wide Web. We had built a place where everyone could speak at once, and had not thought very much about what that would be like.',
    ],
    plates: [{ id: 'eniac', ink: true }, { id: 'earthrise', ratio: '1/1' }],
    margin: [
      { level: 'established', text: 'In about 1800 one billion people were alive. The second billion took some 125 years, the latest only about 12.{src:owid,wpp2024}' },
      { level: 'established', text: 'Smallpox, which killed an estimated 300 million people in the twentieth century, was declared eradicated in 1980.{src:whosmallpox}' },
      { level: 'debated', text: 'Whether the digital revolution has been as transformative as electricity, running water and antibiotics.' },
    ],
    dispute: { q: 'Where does history end and the present begin?', a: 'This page stops in 1989, with the Web and the fall of the Berlin Wall. That is an editor’s choice and not a fact. A historian in the year 12,026 might see no join at all between the first handaxe and the last transistor.' },
  },
]

export interface Turn { year: string; title: string; text: string; toll?: string }
/** Events that changed the course of everything after them. */
export const TURNS: Turn[] = [
  { year: '535–536 CE', title: 'The year without a sun', text: 'Volcanic eruptions veiled the sky across the northern hemisphere. Crops failed from Ireland to China, and plague followed within a few years. Some historians call it the worst time to have been alive.', toll: 'Unknown' },
  { year: '1206', title: 'Temüjin becomes Genghis Khan', text: 'The Mongols went on to build the largest continuous land empire in history. It destroyed cities across Eurasia, then kept the roads between them safer than they had ever been. Goods, gunpowder and ideas travelled them. So, probably, did the plague.', toll: 'Tens of millions, by most estimates' },
  { year: '1347', title: 'The Black Death reaches Europe', text: 'Between a third and a half of Europe’s people died in about five years, with terrible losses in the Middle East too. Labour became scarce and, in parts of western Europe, dearer. An old order began to crack.', toll: '25 to 50 million in Europe' },
  { year: '1492', title: 'Two hemispheres collide', text: 'Potatoes, maize and silver went east. Smallpox, horses and slavery went west. Nearly every meal eaten on Earth today depends on the exchange.', toll: 'Perhaps 55 million in the Americas by 1600' },
  { year: '1791', title: 'The enslaved rise in Saint-Domingue', text: 'Haiti’s revolution took the Enlightenment’s claims about liberty more literally than the people who had written them. It is still left out of many textbooks.', toll: 'Several hundred thousand' },
  { year: '1914', title: 'A world war by timetable', text: 'An assassination in Sarajevo set off alliances and railway schedules that nobody managed to stop. Four empires fell. The peace helped prepare the next war.', toll: 'About 17 to 20 million' },
  { year: '1918', title: 'The influenza', text: 'A virus infected perhaps a third of humanity, and killed more people than the war it spread with. It was soon scarcely spoken of.', toll: '17 to 50 million or more' },
  { year: '1945', title: 'Hiroshima and Nagasaki', text: 'Two cities were destroyed by two bombs. Nuclear weapons have not been used in war since. Whether that is wisdom or luck is one of the most important questions we cannot answer.', toll: '110,000 to 210,000' },
  { year: '1947', title: 'The empires dissolve', text: 'India and Pakistan became independent, amid one of the largest and bloodiest migrations ever recorded. Over the next thirty years most of the colonised world followed. The number of sovereign states roughly tripled.', toll: 'Several hundred thousand to two million in Partition' },
  { year: '1962', title: 'One man says no', text: 'During the Cuban Missile Crisis the officers of a Soviet submarine, out of contact and under depth charges, considered firing a nuclear torpedo. Vasily Arkhipov refused his consent. Most people alive today have never heard his name.', toll: 'None' },
]
