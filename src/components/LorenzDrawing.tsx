import { useEffect } from 'react'
import { useSize } from '../lib/hooks'

/** Two trajectories that start a hair apart and end up nowhere near each other. */
export function LorenzDrawing() {
  const [ref, { w, h }] = useSize<HTMLDivElement>()
  useEffect(() => {
    const c = ref.current?.querySelector('canvas'), g = c?.getContext('2d')
    if (!c || !g || !w) return
    const dpr = Math.min(devicePixelRatio, 2)
    c.width = w * dpr
    c.height = h * dpr
    g.scale(dpr, dpr)
    const s = Math.min(w / 34, h / 62) * 1.25
    g.globalCompositeOperation = 'lighter'
    for (const [x0, colour] of [[0.1, 'rgb(99 240 216 / .5)'], [0.1001, 'rgb(169 192 255 / .5)']] as const) {
      let x = x0, y = 0, z = 12
      g.strokeStyle = colour
      g.lineWidth = 0.7
      g.beginPath()
      for (let i = 0; i < 15000; i++) {
        const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z
        x += dx * 0.004
        y += dy * 0.004
        z += dz * 0.004
        g.lineTo(w / 2 + (x * 0.8 + y * 0.25) * s, h * 0.4 - (z - 25) * s)
      }
      g.stroke()
    }
  }, [w, h, ref])
  return <div ref={ref} style={{ height: '100%' }}><canvas /></div>
}
