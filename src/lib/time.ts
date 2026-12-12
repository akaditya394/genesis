export const NOW = 2026

const trim = (n: number) => String(+n.toFixed(n < 10 ? 2 : 1))

/** Format a calendar year (negative = BCE). Deep time is given as "years ago". */
export function fmtYear(y: number): string {
  const ago = NOW - y
  if (ago >= 1e9) return trim(ago / 1e9) + ' billion years ago'
  if (ago >= 1e6) return trim(ago / 1e6) + ' million years ago'
  if (ago >= 14100) return (Math.round(ago / 100) * 100).toLocaleString('en') + ' years ago'
  if (y <= 0) return (Math.round(-y) || 1).toLocaleString('en') + ' BCE'
  if (y < 1000) return Math.round(y) + ' CE'
  if (y <= 10000) return String(Math.round(y))
  const a = y - NOW
  if (a >= 9.99e8) return 'in ' + trim(a / 1e9) + ' billion years'
  if (a >= 9.9e5) return 'in ' + trim(a / 1e6) + ' million years'
  return 'in ' + (Math.round(a / 100) * 100).toLocaleString('en') + ' years'
}
