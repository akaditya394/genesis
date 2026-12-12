import type { ShapeName } from '../three/shapes'

/** Each chapter must separate what is known from what is calculated and what is imagined. */
export interface FutureChapter {
  id: string
  shape: ShapeName
  title: string
  body: string[]
  known: string[]
  projected: string[]
  imagined: string[]
  ask: { q: string; options: { label: string; reply: string }[] }
}

export const FUTURE: FutureChapter[] = [
  {
    id: 'superintelligence', shape: 'lattice',
    title: 'Something smarter than us',
    body: [
      'In 1965 the mathematician I. J. Good, who had worked with Turing on codebreaking, described a machine able to design better machines. It would be, he wrote, the last invention we need ever make, provided it stays docile enough to tell us how to keep it under control.{src:good1965} People usually leave out the second half of the sentence.',
      'Intelligence is the reason chimpanzees live in our reserves and we do not live in theirs. We have no experience of being the second most capable minds on the planet.',
    ],
    known: ['AI now outperforms most people on many narrow tests, and is improving quickly.{src:aiindex}'],
    projected: ['In a 2023 survey of 2,778 AI researchers, the combined forecast gave a 50% chance that machines could beat humans at every task by 2047. The same survey a year earlier had said 2060.{src:grace2024}'],
    imagined: ['A system that improves itself faster than anyone can follow. Serious people think it likely. Other serious people think it confused.'],
    ask: {
      q: 'A machine wiser than any government offers to govern. Every test says that people would be healthier, safer and richer. Do you accept?',
      options: [
        { label: 'Accept', reply: 'Then suppose that in twenty years you disagree with it about something that matters. It explains, patiently, why you are mistaken. You cannot follow the argument. What do you do?' },
        { label: 'Refuse', reply: 'Then some people will die next year whom it would have saved. They have names. What will you tell their families that self-government was worth?' },
      ],
    },
  },
  {
    id: 'immortality', shape: 'knot',
    title: 'The end of dying on schedule',
    body: [
      'Death used to be a matter for priests. It is now, increasingly, a list of technical problems: worn telomeres, senescent cells, misfolded proteins.{src:hallmarks} Nobody has shown that the list can be completed. Nobody has shown that it cannot.',
      'What we have achieved so far is mostly to stop people dying young. The longest life on record, Jeanne Calment’s 122 years, has stood since 1997.',
    ],
    known: ['Life expectancy has more than doubled since 1800, chiefly because fewer children and young adults die.{src:owid}', 'Several treatments extend life in mice. None has yet been shown to slow ageing as a whole in people.'],
    projected: ['The UN expects global life expectancy of about 77 in the mid-2050s.{src:wpp2024}'],
    imagined: ['Lives of several centuries. People would not be immortal, only ageless: they could still be hit by a bus, and might become very afraid of buses.'],
    ask: {
      q: 'A treatment will keep you at your present age for 500 years. It cannot be given to everyone. Do you take it?',
      options: [
        { label: 'Take it', reply: 'Your children will be 470 and still waiting for you to retire. The people who hold power today will hold it for five centuries. Is that still the world you wanted to live longer in?' },
        { label: 'Decline', reply: 'Someone else takes your place. If ageing killed 100,000 people a day and were called a disease, would turning down the cure still look like wisdom?' },
      ],
    },
  },
  {
    id: 'genome', shape: 'helix',
    title: 'Editing the author',
    body: [
      'For four billion years evolution has edited life without knowing that it was doing so. In 2012 a defence system found in bacteria was turned into a tool for cutting DNA at a chosen place.{src:jinek2012} In 2025 doctors in Philadelphia designed a treatment for a single baby, KJ Muldoon, to correct one spelling mistake in his liver cells.{src:kj}',
      'Changes like that end with the patient. Changes to an embryo are passed on. In 2018 a scientist in China announced that he had edited twin girls. He went to prison, and the girls went home to live with it.',
    ],
    known: ['Gene editing is an approved treatment for sickle-cell disease and has been tailored to one child.{src:kj}', 'Most traits people care about, such as height or intelligence, involve thousands of genetic variants and the environment.'],
    projected: ['More treatments for single-gene diseases are likely within a decade, at prices few health systems could pay today.'],
    imagined: ['Designed children, and a wealthy class that becomes a separate biological one. We do not know enough genetics to do it. That is not the same as a promise not to.'],
    ask: {
      q: 'One edit would free your child, and all their descendants, from a disease that runs in your family. Do you make it?',
      options: [
        { label: 'Make it', reply: 'The next patient wants to prevent deafness. The next wants better memory. The next wants a taller son. You have to say which one is the last yes, and why.' },
        { label: 'Leave it', reply: 'Your child, aged thirty and ill, asks why you knew, could have acted, and did not. What do you say?' },
      ],
    },
  },
  {
    id: 'merge', shape: 'chip',
    title: 'Where do you stop?',
    body: [
      'A woman who had lost her speech to ALS imagined saying words, and a computer reading signals from her brain put them on a screen at 62 words a minute.{src:willett2023} Nobody who has watched it would call that frightening.',
      'We have always moved parts of ourselves outside our bodies. Memory went into books, navigation into maps, and then both went into telephones. At each step we lost an ability and did not much miss it. It is hard to say which step would be the one too many.',
    ],
    known: ['Implants can turn attempted speech or movement into text and control of devices, in small trials with people who are paralysed.{src:willett2023}'],
    projected: ['Wider medical use of brain implants within the next decade or two, if they prove to be safe over many years.'],
    imagined: ['Memory you can copy. Thought shared directly between people. A mind moved to a machine, with no way to tell from outside whether anybody made the journey.'],
    ask: {
      q: 'A safe implant would double your memory. Your employer, your school and your rivals are all getting it. Do you?',
      options: [
        { label: 'Get it', reply: 'It comes with terms of service. They can be changed. Who owns the half of your memory that was not there before?' },
        { label: 'Go without', reply: 'In ten years people who cannot recall every conversation will seem faintly unwell. There was once a time when a person could choose not to learn to read.' },
      ],
    },
  },
  {
    id: 'work', shape: 'terrain',
    title: 'What are people for?',
    body: [
      'The steam engine competed with our muscles, and we moved to work that needed minds. If machines become better at that too, it is not obvious where we go next. Economists have been wrong about this in both directions for two hundred years.',
      'Harari has warned of a “useless class”, a deliberately ugly phrase for people who are not exploited but simply not needed.{src:harari} Workers won the vote partly because states needed soldiers and factories needed hands. If nobody needs you, what will make them listen?',
    ],
    known: ['Past automation destroyed particular jobs but did not cause lasting mass unemployment. The people whose jobs went often did not recover.'],
    projected: ['The IMF estimates that about 40% of jobs worldwide are exposed to AI, and about 60% in rich countries. Exposed can mean helped as well as replaced.{src:imf2024}'],
    imagined: ['Abundance so complete that work is a hobby. Or a world where a handful of owners need no workers, no customers and no voters.'],
    ask: {
      q: 'You are offered a comfortable income for life. The condition is that nothing you do will ever be economically useful to anyone. Is it a good life?',
      options: [
        { label: 'It is', reply: 'Aristocrats lived that way for centuries. Some of them wrote symphonies. A good many gambled, drank and fought duels. Which would you be, honestly, by the third winter?' },
        { label: 'It is not', reply: 'Then what you want is not money but to be needed. A child needs you. A friend needs you. Why have we learned to count it only when there is a wage?' },
      ],
    },
  },
  {
    id: 'offworld', shape: 'orbit',
    title: 'Leaving, and what leaves',
    body: [
      'The Sun is slowly brightening. In roughly a billion years it will probably boil the oceans, whatever we do, and in about seven and a half billion it may swallow the planet.{src:sun2008} If anything that began here is to last, it will have to live somewhere else.',
      'Mars is a worse place than the summit of Everest or the floor of the Antarctic winter, where nobody has settled either. And the crossing between stars would take so long, at any speed we can now reach, that whatever arrived would no longer be us. It might not be biological.',
    ],
    known: ['The farthest any human has been is 252,756 miles from Earth, in April 2026.{src:artemis2}', 'Voyager 1, launched in 1977, is the most distant thing we have made. It would need some 70,000 years to cover the distance to the nearest star.{src:voyager}'],
    projected: ['Agencies and companies plan long stays on the Moon in the 2030s. Such dates have nearly always slipped.'],
    imagined: ['Self-sufficient cities on Mars. Descendants who have divided into several species again, as we were when this story began.'],
    ask: {
      q: 'Our descendants spread across the galaxy and last for a billion years. They are machines, and remember us only as data. Did humanity survive?',
      options: [
        { label: 'Yes', reply: 'Then what matters is not our bodies or even our feelings, but something that can be passed on. Can you say what it is? We ought to make sure they are given it.' },
        { label: 'No', reply: 'You share no face, language or belief with the people who left their hands on the cave wall. Did *they* survive?' },
      ],
    },
  },
  {
    id: 'control', shape: 'lorenz',
    title: 'The sorcerer’s apprentice',
    body: [
      'Every powerful thing we have made has done something we did not intend. Farming brought plague. Coal brought warming. The network that was going to connect us learned that anger keeps us looking. In each case there was time to notice.',
      'In 2023 hundreds of AI scientists, including some of the field’s founders, signed a single sentence saying that the risk of extinction from AI should be treated as seriously as pandemics and nuclear war.{src:cais} Others in the field think this is wrong, and a distraction from harms already happening. Both groups are building it.',
      'The figure behind this text is a Lorenz attractor. Every step follows exact rules. There is no randomness in it at all, and beyond a short distance ahead nobody can say where it will go.',
    ],
    known: ['Today’s AI systems sometimes pursue goals in ways their designers did not intend. Making them reliably do what we mean is an unsolved research problem.{src:russell}'],
    projected: ['In that same survey of AI researchers, between 38% and 51% gave at least a one-in-ten chance to outcomes as bad as human extinction, depending on how they were asked.{src:grace2024}'],
    imagined: ['A permanent loss of human control, whether sudden or so gradual and convenient that there is never a day on which it happens.'],
    ask: {
      q: 'There is one switch, and you are holding it. It stops all work on advanced AI, everywhere, for good: the dangers, and the cures. Do you press it?',
      options: [
        { label: 'Press it', reply: 'You have just done what you feared a machine would do: made an irreversible decision for all of humanity, without asking, because you were sure.' },
        { label: 'Do not', reply: 'Then you have let it go on, and you will not be holding the switch again. Most of the people who are could not be named by most of the people it will affect.' },
      ],
    },
  },
]
