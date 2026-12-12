import { EntryForm, useEntries, type Entry } from '../components/EntryForm'
import { Photo } from '../components/ui'
import { useTitle } from '../lib/hooks'
import './end.css'

export default function Record() {
  useTitle('The Last Entry')
  const [entries, save] = useEntries()
  const add = (e: Entry) => save([e, ...entries])

  return (
    <>
      <section className="wrap rec">
        <div className="rec-dot"><Photo id="bluedot" width={960} eager /></div>
        <div className="rec-form">
          <h1 className="head">If someone were to write the history of humanity 10,000 years from now, what would they say about us?</h1>
          <EntryForm onSave={add} />
        </div>
      </section>

      <section className="wrap rec-case" aria-label="Your entries">
        {entries.length === 0 ? (
          <p className="muted max-w-[38rem]">The case is empty. What you write will be kept here as a museum label from the year 12,026. Only you can see it: entries are stored in this browser and never sent anywhere.</p>
        ) : (
          <>
            <ul>
              {entries.map((e, i) => (
                <li key={e.at + i}>
                  <p className="rec-text">They would say that we {e.text}</p>
                  <p className="ui"><span>Found text, digital, early third millennium. Author unknown. Written {new Date(e.at).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' })}.</span><button onClick={() => save(entries.filter((x) => x !== e))}>Remove</button></p>
                </li>
              ))}
            </ul>
            <p className="ui muted">Stored in this browser only. Clearing your browsing data will erase {entries.length === 1 ? 'it' : 'them'}. Most records are lost that way, or something like it.</p>
          </>
        )}
      </section>

      <section className="wrap rec-odds">
        <h2 className="head">What will be left</h2>
        <div>
          <p>The oldest written texts are about 5,000 years old. An entry for the year 12,026 would have to last twice as long as all of writing so far. Paper rots. Hard drives fail in years. Languages change beyond recognition in a thousand.</p>
          <p>Some things will probably survive: our quarries, our plastics, a layer of odd isotopes from bomb tests, chicken bones in enormous numbers, and a few spacecraft. If nothing else speaks for us, that is what will.</p>
        </div>
      </section>
    </>
  )
}
