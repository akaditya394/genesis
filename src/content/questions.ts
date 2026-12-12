export interface Question {
  id: 'consciousness' | 'happiness' | 'free-will' | 'intelligence' | 'purpose'
  ask: string
  invite: string
  /** what we know, then what we do not */
  known: string
  positions: { name: string; says: string }[]
  turn: string
}

export const QUESTIONS: Question[] = [
  {
    id: 'consciousness', ask: 'What is it that is reading this?', invite: 'Replace your brain, one cell at a time.',
    known: 'Your brain has about 86 billion neurons.{src:herculano2009} We can watch them work and often tell what a person is seeing or about to say. Why any of it should be accompanied by an inner life, so that it feels like something to be you, is what the philosopher David Chalmers called the “hard problem”.{src:chalmers1995} In 2025 two leading theories were tested head to head by their rivals. Key predictions of both were challenged.{src:cogitate2025}',
    positions: [
      { name: 'It is the pattern', says: 'Consciousness is what certain kinds of processing do. Copy the process in silicon and you copy the experience.' },
      { name: 'It is the flesh', says: 'Simulated rain does not get anything wet. A simulated brain would not feel anything.' },
      { name: 'It goes all the way down', says: 'Experience is a basic feature of the world, like mass or charge, and brains only organise it.' },
      { name: 'It is a story', says: 'The sense of a glowing inner theatre is something the brain tells itself. There is no extra thing to explain.' },
    ],
    turn: 'One day a machine will tell you it is conscious. What would it have to do for you to believe it? Would you pass that test?',
  },
  {
    id: 'happiness', ask: 'Would you rather be happy, or be right about your life?', invite: 'Two offers. Answer quickly.',
    known: 'Being richer does tend to go with being happier, and for most people the link continues well past the middle incomes, though for the unhappiest fifth it levels off.{src:killingsworth2023} But the effect is modest. Incomes rise by multiples and reported happiness moves by a point or so out of ten. The thought experiment here comes from Robert Nozick, who believed that hardly anyone would take the first offer.{src:nozick}',
    positions: [
      { name: 'Pleasure is all there is', says: 'If a life feels good from the inside from beginning to end, nothing has been missed.' },
      { name: 'You want it to be real', says: 'We do not just want to feel loved. We want to be loved. Some goods have to happen outside the head.' },
      { name: 'It is about living well', says: 'Happiness is not a feeling but an activity: using what you are, among other people, over a whole life.' },
      { name: 'Stop chasing it', says: 'Wanting is the problem. The less you need things to be otherwise, the less there is to be unhappy about.' },
    ],
    turn: 'A phone that always knows what would please you next is a small and leaky version of the machine. How many hours did you spend plugged in this week?',
  },
  {
    id: 'free-will', ask: 'Could you have done otherwise?', invite: 'Be unpredictable. The machine will try to guess.',
    known: 'In the 1980s Benjamin Libet recorded brain activity building up before people felt they had decided to move.{src:libet1983} It was widely reported as the end of free will. Later work suggests that the build-up may be ordinary background noise drifting towards a threshold and not a decision made without you.{src:schurger2012} The question remains open, and is as much about what we mean by “free” as about brains.{src:sepfree}',
    positions: [
      { name: 'No', says: 'Every choice has causes, and those causes had causes before you were born. Nobody is ultimately to blame, or to praise.' },
      { name: 'Yes, and it fits with physics', says: 'You are free when you act on your own reasons without being forced. It does not matter that reasons have causes.' },
      { name: 'Yes, and physics is incomplete', says: 'At least some choices start with us. A picture of the world that rules this out has left something out.' },
      { name: 'It is useful to believe', says: 'Whatever the truth, people who are treated as responsible often become so.' },
    ],
    turn: 'If a company can predict what you will buy, watch or vote for better than you can, in what sense was the choice yours?',
  },
  {
    id: 'intelligence', ask: 'Why should being clever make you matter?', invite: 'Decide how much each of these counts.',
    known: 'A human newborn cannot recognise itself, use a tool or make a plan. An adult crow can do two of those, and perhaps some of the third. Crows and parrots pack as many neurons into the forebrain as some monkeys with far larger brains.{src:olkowicz2016} In 2024 a group of scientists and philosophers declared that there is strong scientific support for consciousness in mammals and birds, and at least a realistic possibility of it in all vertebrates and in many invertebrates, including octopuses and insects.{src:nydecl}',
    positions: [
      { name: 'What matters is suffering', says: 'Ask whether it can be hurt, not whether it can reason or speak.' },
      { name: 'What matters is being a person', says: 'Those who can plan a life, make promises and reflect have a special claim.' },
      { name: 'What matters is belonging', says: 'We owe more to our own kind, as we do to our own children. It is not a calculation.' },
      { name: 'We cannot know', says: 'We have never seen anyone’s mind but our own. Our ranking mostly records what looks like us.' },
    ],
    turn: 'For most of history, we have justified what we do to other animals by pointing out that we are more intelligent. If we succeed in making something more intelligent than us, what will we say then?',
  },
  {
    id: 'purpose', ask: 'What are the weeks for?', invite: 'See your whole life on one page.',
    known: 'The universe does not appear to have an opinion. Natural selection shaped us, but it has no goals, and no purpose for us beyond our having been good at leaving descendants. Philosophers divide over whether meaning has to be found, made or given up as a question.{src:sepmeaning}',
    positions: [
      { name: 'It is given', says: 'We are part of something greater, with a place in it that we did not choose.' },
      { name: 'It is made', says: 'Nothing means anything until somebody cares about it. That is not bad news. It is a job.' },
      { name: 'It is between us', says: 'Meaning is in what we do for one another, and some of it outlasts us.' },
      { name: 'It is the wrong question', says: 'A life is not a sentence. It does not need to mean something to be worth having.' },
    ],
    turn: 'Suppose medicine offered you ten times as many weeks. Would each one matter more, or less?',
  },
]
