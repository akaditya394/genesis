/** Five kinds of claim. The mark loses substance as certainty does. */
export type Level = 'established' | 'consensus' | 'debated' | 'projection' | 'speculation'

export const LEVELS: Record<Level, { label: string; means: string }> = {
  established: { label: 'Established', means: 'Directly measured or documented, and independently confirmed. It would take extraordinary evidence to overturn.' },
  consensus: { label: 'Scientific consensus', means: 'What most specialists conclude from the evidence. Details and dates still move.' },
  debated: { label: 'Debated', means: 'Serious specialists disagree, or it is an interpretation that evidence alone cannot settle.' },
  projection: { label: 'Projection', means: 'A calculation about the future. It holds only if its stated assumptions do.' },
  speculation: { label: 'Speculation', means: 'Reasoned imagination. No data can tell us yet, and it may simply be wrong.' },
}
export const LEVEL_ORDER = Object.keys(LEVELS) as Level[]

export interface Claim { level: Level; text: string }
