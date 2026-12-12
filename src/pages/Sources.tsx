import { useLocation } from 'react-router-dom'
import { LEVEL_ORDER, LEVELS } from '../content/evidence'
import { IMAGES, imagePage, type ImageId, type Img } from '../content/images'
import { SOURCES, sourceNo } from '../content/sources'
import { Mark, PageHead } from '../components/ui'
import { useTitle } from '../lib/hooks'
import './end.css'

const TOPICS = [...new Set(SOURCES.map((s) => s.topic))]

export default function Sources() {
  useTitle('Sources and method')
  const at = useLocation().hash.slice(1)
  return (
    <>
      <PageHead title="Sources and method"><p>Certainty is not the same everywhere on this site, so the main claims carry a mark. The mark loses substance as the evidence does.</p></PageHead>

      <section className="wrap src-levels" id="evidence" aria-label="The five kinds of claim">
        <ul>{LEVEL_ORDER.map((l) => <li key={l}><Mark level={l} /><h2 className="sub">{LEVELS[l].label}</h2><p>{LEVELS[l].means}</p></li>)}</ul>
      </section>

      <section className="wrap src-cols">
        <h2 className="head">How we handle numbers and arguments</h2>
        <div>
          <p>Figures for the present were gathered in December 2026 from their publishers, or from reports about them. They will age. Long historical series come mainly from Our World in Data, NASA and the Maddison Project. Anything before about 1800 is a reconstruction.</p>
          <p>GENESIS grew out of the same large questions as Yuval Noah Harari’s <em>Sapiens</em> and <em>Homo Deus</em>. The writing here is original. Where his interpretations appear, they are named as his and marked as debated, and the objections of other scholars are given beside them.</p>
          <p>The scenes of drifting points are illustrations. The positions of individual points are not data, except where a caption says so. The Future Simulator is a small model with invented parameters, which are listed on its page.</p>
          <p>Numbered claims link to a source. Entries in the timeline, the atlas and the daily discoveries that carry no number rest on general reference knowledge and have not been individually checked. Atlas outlines are sketches.</p>
          <p>We will have made mistakes. If a source disagrees with this site, believe the source.</p>
        </div>
      </section>

      <section className="wrap src-cols">
        <h2 className="head">Sources</h2>
        <div>
          {TOPICS.map((t) => (
            <div key={t} className="src-topic">
              <h3 className="sub">{t}</h3>
              <ol>{SOURCES.filter((s) => s.topic === t).map((s) => <li key={s.id} id={s.id} data-on={at === s.id}><span className="num ui">{sourceNo(s.id)}</span><a href={s.url} target="_blank" rel="noreferrer">{s.cite}</a></li>)}</ol>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap src-cols">
        <h2 className="head">Pictures</h2>
        <div>
          <p>All from Wikimedia Commons, resized and converted to WebP, and in the public domain or CC0 unless a licence is given.</p>
          <ul className="src-img ui">{(Object.keys(IMAGES) as ImageId[]).map((id) => { const i: Img = IMAGES[id]; return <li key={id}><a className="link" href={imagePage(id)} target="_blank" rel="noreferrer">{i.credit}</a>{i.licence && `, ${i.licence}`}</li> })}</ul>
          <p className="ui muted mt-6">Globe textures: NASA Blue Marble and Black Marble. Map outlines: Natural Earth.</p>
        </div>
      </section>
    </>
  )
}
