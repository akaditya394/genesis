import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { makeShape, R_EARTH, SHAPES, type ShapeName } from './shapes'
import { useReducedMotion } from '../lib/hooks'
import { POINTS } from './LazyPointField'


const vert = /* glsl */ `
attribute vec3 pA; attribute vec3 pB; attribute vec4 seed;
uniform float uMix, uT, uSize, uYawA, uYawB, uTiltA, uTiltB, uSA, uSB, uZA, uZB, uAA, uAB;
uniform vec3 cA1, cA2, cB1, cB2; uniform vec2 uMouse;
varying vec3 vC; varying float vA;
vec3 turn(vec3 p, float y, float t){
  float c=cos(y), s=sin(y); p=vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z);
  c=cos(t); s=sin(t); return vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z);
}
void main(){
  float m = smoothstep(0., 1., clamp(uMix*1.6 - seed.x*.6, 0., 1.));
  vec3 a = turn(pA*uSA, uYawA, uTiltA), b = turn(pB*uSB, uYawB, uTiltB);
  vec3 p = mix(a, b, m);
  float air = sin(3.14159*m);
  vec3 sw = vec3(sin(seed.y*40.+p.y*2.2), cos(seed.z*40.+p.x*2.), sin(seed.w*40.+p.y*1.7));
  p += sw*air*(.28+seed.x*.55);
  p += .006*vec3(sin(uT*.7+seed.y*60.), cos(uT*.6+seed.z*60.), 0.);
  p.xy += uMouse*(.03+.03*p.z);
  vec4 mv = modelViewMatrix*vec4(p, 1.);
  gl_Position = projectionMatrix*mv;
  float tw = .75+.25*sin(uT*(.5+seed.w*1.6)+seed.y*50.);
  gl_PointSize = clamp(uSize*mix(uZA,uZB,m)*(.55+pow(seed.z,6.)*2.6)*(6./-mv.z), 1., 14.);
  vC = mix(mix(cA1,cA2,seed.w), mix(cB1,cB2,seed.w), m);
  vA = mix(uAA,uAB,m)*tw*(.5+.5*seed.y);
}`
const frag = /* glsl */ `
varying vec3 vC; varying float vA; uniform float uFade;
void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vC, smoothstep(.5,.06,d)*vA*uFade); }`

const globeVert = /* glsl */ `
varying vec2 vUv; varying vec3 vN, vW;
void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`
const globeFrag = /* glsl */ `
uniform sampler2D day, night; uniform float uO, uNight; uniform vec3 sun;
varying vec2 vUv; varying vec3 vN, vW;
void main(){
  vec3 v=normalize(cameraPosition-vW); float l=dot(vN,sun);
  float d=smoothstep(-.12,.3,l)*(1.-uNight);
  vec3 c=pow(texture2D(day,vUv).rgb, vec3(1.15))*(.1+1.2*max(l,0.));
  vec3 n=pow(texture2D(night,vUv).rgb, vec3(1.7))*vec3(1.5,1.15,.75);
  float f=pow(1.-max(dot(vN,v),0.),3.);
  gl_FragColor=vec4(mix(n*.9,c,d)+vec3(.28,.5,1.)*f*(.12+.9*d), uO);
}`
const airFrag = /* glsl */ `
uniform float uO, uNight; uniform vec3 sun; varying vec3 vN, vW;
void main(){
  vec3 v=normalize(cameraPosition-vW);
  float r=smoothstep(0.,.55,dot(-vN,v));
  float l=.18+.82*smoothstep(-.3,.6,dot(vN,sun))*(1.-uNight);
  gl_FragColor=vec4(.3,.55,1., pow(r,2.6)*l*uO);
}`

/** What the caller controls. `stage` is a float: 2.4 is 40% of the way from shape 2 to shape 3. */
export interface FieldState {
  stage: number
  /** horizontal offset for each shape, applied only on wide screens */
  x: number[]
  fade: number
}

export function PointField({ shapes, state, className }: { shapes: ShapeName[]; state: RefObject<FieldState>; className?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    const el = host.current!
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return // no WebGL: the page still reads as text
    }
    const dpr = Math.min(devicePixelRatio, 1.75)
    renderer.setPixelRatio(dpr)
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 60)

    const n = POINTS
    const cache = new Map<ShapeName, Float32Array>()
    let nightImg: HTMLImageElement | undefined
    let loaded = [-1, -1]
    const get = (s: ShapeName) => {
      if (!cache.has(s)) cache.set(s, makeShape(s, n, nightImg))
      return cache.get(s)!
    }

    const geo = new THREE.BufferGeometry()
    const pA = new THREE.BufferAttribute(new Float32Array(n * 3), 3)
    const pB = new THREE.BufferAttribute(new Float32Array(n * 3), 3)
    geo.setAttribute('position', pA)
    geo.setAttribute('pA', pA)
    geo.setAttribute('pB', pB)
    geo.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(n * 4).map(() => Math.random()), 4))
    const u: Record<string, THREE.IUniform> = {
      uMix: { value: 0 }, uT: { value: 0 }, uSize: { value: 2.1 * dpr }, uFade: { value: 0 }, uMouse: { value: new THREE.Vector2() },
    }
    for (const k of ['Yaw', 'Tilt', 'S', 'Z', 'A']) for (const s of 'AB') u[`u${k}${s}`] = { value: 0 }
    for (const k of ['cA1', 'cA2', 'cB1', 'cB2']) u[k] = { value: new THREE.Color() }
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    const pts = new THREE.Points(geo, mat)
    pts.frustumCulled = false
    pts.renderOrder = 2
    scene.add(pts)

    const hasEarth = shapes.includes('earth') || shapes.includes('lights')
    const eu = {
      day: { value: null as THREE.Texture | null }, night: { value: null as THREE.Texture | null },
      uO: { value: 0 }, uNight: { value: 0 }, sun: { value: new THREE.Vector3(-0.75, 0.35, 0.55).normalize() },
    }
    const ballMat = new THREE.ShaderMaterial({ vertexShader: globeVert, fragmentShader: globeFrag, uniforms: eu, transparent: true })
    const airMat = new THREE.ShaderMaterial({ vertexShader: globeVert, fragmentShader: airFrag, uniforms: eu, transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending })
    const sphere = new THREE.SphereGeometry(1, 96, 96)
    const tiltGroup = new THREE.Group(), ball = new THREE.Mesh(sphere, ballMat), air = new THREE.Mesh(sphere, airMat)
    ball.scale.setScalar(R_EARTH)
    air.scale.setScalar(R_EARTH * 1.13)
    tiltGroup.add(ball)
    tiltGroup.visible = air.visible = false
    if (hasEarth) {
      scene.add(tiltGroup, air)
      const tl = new THREE.TextureLoader()
      tl.load('/textures/earth-blue-marble.jpg', (t) => { t.anisotropy = 8; eu.day.value = t })
      tl.load('/textures/earth-night.jpg', (t) => {
        t.anisotropy = 8
        eu.night.value = t
        nightImg = t.image as HTMLImageElement
        cache.delete('lights')
        loaded = [-1, -1]
      })
    }

    const load = (i: number, j: number) => {
      if (loaded[0] === i && loaded[1] === j) return
      for (const [k, attr, L] of [[i, pA, 'A'], [j, pB, 'B']] as const) {
        const s = SHAPES[shapes[k]]
        ;(attr.array as Float32Array).set(get(shapes[k]))
        attr.needsUpdate = true
        u['uTilt' + L].value = s.tilt
        u['uS' + L].value = s.scale
        u['uZ' + L].value = s.size
        u['uA' + L].value = s.alpha
        u[`c${L}1`].value.set(s.a)
        u[`c${L}2`].value.set(s.b)
      }
      loaded = [i, j]
    }

    let W = 0, H = 0
    const ro = new ResizeObserver(() => {
      W = el.clientWidth
      H = el.clientHeight
      if (!W || !H) return
      renderer.setSize(W, H)
      cam.aspect = W / H
      cam.position.z = W / H < 0.8 ? 8.6 : W / H < 1.2 ? 7 : 6
      cam.updateProjectionMatrix()
    })
    ro.observe(el)
    const mouse = new THREE.Vector2()
    const onMove = (e: PointerEvent) => mouse.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2)
    addEventListener('pointermove', onMove)

    let raf = 0, stage = state.current?.stage ?? 0, x = state.current?.x[0] ?? 0, last = performance.now(), t = 0
    const yaw = (k: number) => (SHAPES[shapes[k]].yaw ?? 0) + (still ? 0 : t * SHAPES[shapes[k]].spin)

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const s = state.current
      if (!s || document.hidden || !W || !H) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      t += dt
      stage += (s.stage - stage) * (still ? 1 : 1 - Math.exp(-dt * 5))
      if (Math.abs(s.stage - stage) < 0.0005) stage = s.stage
      u.uFade.value += (s.fade - u.uFade.value) * (1 - Math.exp(-dt * 2.5))
      const gone = s.fade === 0 && u.uFade.value < 0.004
      renderer.domElement.style.visibility = gone ? 'hidden' : 'visible'
      if (gone) return

      const i = Math.min(shapes.length - 1, Math.max(0, Math.floor(stage))), j = Math.min(shapes.length - 1, i + 1), m = stage - i
      load(i, j)
      u.uMix.value = i === j ? 0 : m
      u.uT.value = still ? 0 : t
      u.uYawA.value = yaw(i)
      u.uYawB.value = yaw(j)
      if (!still) (u.uMouse.value as THREE.Vector2).lerp(mouse, 0.04)
      const wide = W / H > 1.2
      x += ((wide ? s.x[i] * (1 - m) + s.x[j] * m : 0) - x) * (still ? 1 : 0.08)
      pts.position.set(x, wide ? 0 : 1, 0)

      if (hasEarth) {
        const weight = (nm: ShapeName) => Math.max(shapes[i] === nm ? 1 - m : 0, j !== i && shapes[j] === nm ? m : 0)
        const wE = weight('earth'), wL = weight('lights')
        const o = THREE.MathUtils.smoothstep(Math.max(wE, wL), 0.72, 1) * u.uFade.value
        tiltGroup.visible = air.visible = o > 0.01 && !!eu.day.value && !!eu.night.value
        eu.uO.value = o
        eu.uNight.value = wL > wE ? 1 : 0
        const k = shapes.indexOf(wL > wE ? 'lights' : 'earth')
        if (k >= 0) {
          ball.rotation.y = yaw(k)
          tiltGroup.rotation.x = SHAPES[shapes[k]].tilt
        }
        tiltGroup.position.copy(pts.position)
        air.position.copy(pts.position)
        ballMat.depthWrite = o > 0.5
      }
      renderer.render(scene, cam)
    }
    raf = requestAnimationFrame(frame)

    // Build the later arrangements while the visitor is still on the first one.
    let k = 0
    const warm = setInterval(() => {
      if (k >= shapes.length) return clearInterval(warm)
      if (shapes[k] !== 'lights' || nightImg) get(shapes[k])
      k++
    }, 250)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(warm)
      ro.disconnect()
      removeEventListener('pointermove', onMove)
      ;[geo, mat, sphere, ballMat, airMat, eu.day.value, eu.night.value].forEach((d) => d?.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [shapes, state, still])

  return <div ref={host} className={className} aria-hidden="true" />
}
