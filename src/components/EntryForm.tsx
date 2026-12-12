import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useStored } from '../lib/hooks'

export interface Entry { text: string; at: string }
export const useEntries = () => useStored<Entry[]>('entries', [])

const MAX = 240

export function EntryForm({ onSave }: { onSave?: (e: Entry) => void }) {
  const [entries, save] = useEntries()
  const [text, set] = useState('')
  const [done, setDone] = useState(false)
  const here = useLocation().pathname === '/record'

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const t = text.trim()
    if (!t) return
    const entry = { text: t, at: new Date().toISOString() }
    if (onSave) onSave(entry)
    else save([entry, ...entries])
    set('')
    setDone(true)
  }

  return (
    <form onSubmit={submit} className="mt-10 text-left">
      <label htmlFor="entry" className="block">They would say that we</label>
      <textarea id="entry" value={text} maxLength={MAX} rows={2} onChange={(e) => { set(e.target.value); setDone(false) }}
        className="mt-2 w-full resize-none border-0 border-b bg-transparent py-2 outline-none"
        style={{ borderColor: 'var(--ink)', fontFamily: 'var(--display)', fontSize: 'clamp(1.3rem, 2.2vw, 1.9rem)', lineHeight: 1.3, color: 'var(--ink)' }} />
      <div className="ui mt-4 flex flex-wrap items-center gap-5">
        <button className="btn" disabled={!text.trim()}>Add it to the record</button>
        <span className="muted num" role="status">
          {done ? <>Recorded, in this browser only. {!here && <Link className="link" to="/record">See your entry</Link>}</> : `${MAX - text.length} characters left`}
        </span>
      </div>
    </form>
  )
}
