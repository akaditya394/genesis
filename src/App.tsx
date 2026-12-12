import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Curtain, Footer, Nav } from './components/Shell'
import { worldOf } from './content/site'
import Home from './pages/Home'

const Past = lazy(() => import('./pages/Past'))
const Present = lazy(() => import('./pages/Present'))
const Future = lazy(() => import('./pages/Future'))
const Timeline = lazy(() => import('./pages/Timeline'))
const Atlas = lazy(() => import('./pages/Atlas'))
const Migration = lazy(() => import('./pages/Migration'))
const Simulator = lazy(() => import('./pages/Simulator'))
const Questions = lazy(() => import('./pages/Questions'))
const ThenNow = lazy(() => import('./pages/ThenNow'))
const Daily = lazy(() => import('./pages/Daily'))
const Sources = lazy(() => import('./pages/Sources'))
const Record = lazy(() => import('./pages/Record'))

const Lost = () => (
  <div className="wrap grid min-h-[80svh] place-content-center gap-6 text-center">
    <h1 className="head">This page has not survived.</h1>
    <p className="m-0">Most things don’t. <Link className="link" to="/">Return to the beginning</Link></p>
  </div>
)

export default function App() {
  const { pathname, hash } = useLocation()
  const world = worldOf(pathname)
  useEffect(() => {
    if (!hash) {
      scrollTo(0, 0)
      return
    }
    // The target may be on a page that is still loading.
    let tries = 0
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1))
      if (el || ++tries > 30) clearInterval(id)
      el?.scrollIntoView({ block: 'center' })
    }, 100)
    return () => clearInterval(id)
  }, [pathname, hash])

  return (
    <div className="world" data-world={world}>
      <Nav />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/past" element={<Past />} />
            <Route path="/present" element={<Present />} />
            <Route path="/future" element={<Future />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/atlas" element={<Atlas />} />
            <Route path="/migration" element={<Migration />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/questions" element={<Questions />} />
            <Route path="/questions/:id" element={<Questions />} />
            <Route path="/then-now" element={<ThenNow />} />
            <Route path="/daily" element={<Daily />} />
            <Route path="/sources" element={<Sources />} />
            <Route path="/record" element={<Record />} />
            <Route path="*" element={<Lost />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Curtain world={world} />
    </div>
  )
}
