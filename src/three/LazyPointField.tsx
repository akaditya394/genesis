import { lazy, Suspense, type ComponentProps } from 'react'

/** Fewer points on small screens. */
export const POINTS = innerWidth < 760 ? 18000 : 42000

// Three.js is most of the site's JavaScript. Text appears first and the points arrive when ready.
const Field = lazy(() => import('./PointField').then((m) => ({ default: m.PointField })))
export const PointField = (p: ComponentProps<typeof Field>) => <Suspense fallback={null}><Field {...p} /></Suspense>
