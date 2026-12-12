import { useCallback, useEffect, useRef, useState } from 'react'

export function useReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)'
  const [v, set] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const f = () => set(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return v
}

/** Observed content-box size of an element. */
export function useSize<T extends Element>() {
  const ref = useRef<T>(null)
  const [size, set] = useState({ w: 0, h: 0 })
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => set({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, size] as const
}

/** State that survives a reload. Everything a visitor writes stays in their own browser. */
export function useStored<T>(key: string, initial: T) {
  const k = 'genesis:' + key
  const [v, set] = useState<T>(() => {
    try {
      const s = localStorage.getItem(k)
      return s ? JSON.parse(s) : initial
    } catch {
      return initial
    }
  })
  const save = useCallback(
    (n: T) => {
      set(n)
      try { localStorage.setItem(k, JSON.stringify(n)) } catch { /* private mode: keep in memory */ }
    },
    [k],
  )
  return [v, save] as const
}

export function useTitle(t: string) {
  useEffect(() => {
    document.title = t === 'GENESIS' ? 'GENESIS — From Stardust to Silicon' : `${t} — GENESIS`
  }, [t])
}

/** Runs cb with elapsed seconds on every frame while `on` is true. */
export function useFrame(on: boolean, cb: (dt: number) => void) {
  const f = useRef(cb)
  f.current = cb
  useEffect(() => {
    if (!on) return
    let id = 0, last = performance.now()
    const tick = (t: number) => {
      f.current(Math.min(0.1, (t - last) / 1000))
      last = t
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [on])
}
