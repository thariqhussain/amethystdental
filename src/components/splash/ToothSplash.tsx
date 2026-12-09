import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { SURF, splashFrame, type Circle } from './engine'

const PURPLE = '#723CD6'
const WHITE = '#FCFFFF'
const PAD = 24 // goo canvases bleed past the edges so the band does not fade at the borders
const DESIGN_W = 1280
const DESIGN_H = 800

interface Layout {
  W: number
  H: number
  s: number // design px -> screen px
  x0: number
  yOff: number
  mobile: boolean
}

interface Props {
  /** The headline block. The splash is steered around it (layout-aware keep-out). Ignored on mobile. */
  avoidRef?: RefObject<HTMLElement | null>
  /** Splash height / speed. 1 is the approved mock-up. */
  intensity?: number
  /** Marquee text in the liquid band */
  marquee: string[]
}

/**
 * Decorative hero graphic: the implant drops screw-first into the marquee band, a liquid coronet
 * rises around it and the droplets hang in the air. Fill the parent (it is absolutely positioned).
 * Drawn on canvas + an SVG "goo" filter, driven by a rAF loop that pauses off-screen.
 */
export default function ToothSplash({ avoidRef, intensity = 1, marquee }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const backC = useRef<HTMLCanvasElement>(null)
  const frontC = useRef<HTMLCanvasElement>(null)
  const overC = useRef<HTMLCanvasElement>(null)
  const tooth = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLDivElement>(null)

  const [layout, setLayout] = useState<Layout | null>(null)
  const L = useRef<Layout | null>(null)
  const pRef = useRef(0)
  const redraw = useRef<() => void>(() => {})

  // ---- measure --------------------------------------------------------------------------------
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const measure = () => {
      const { width: W, height: H } = el.getBoundingClientRect()
      if (!W || !H) return
      const mobile = W < 1024
      let s: number, x0: number
      if (mobile) {
        s = Math.min(0.62, W / 620)
        x0 = W / 2 - 759 * s
      } else {
        s = Math.min(H / DESIGN_H, W / 1180)
        x0 = (W - DESIGN_W * s) / 2
      }
      const next = { W, H, s, x0, yOff: H - DESIGN_H * s, mobile }
      L.current = next
      setLayout(next)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // canvas backing stores follow the layout
  useLayoutEffect(() => {
    if (!layout) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = (c: HTMLCanvasElement | null, w: number, h: number) => {
      if (!c) return
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
    }
    size(backC.current, layout.W + PAD * 2, layout.H + PAD)
    size(frontC.current, layout.W + PAD * 2, layout.H + PAD)
    size(overC.current, layout.W, layout.H)
    redraw.current()
  }, [layout])

  // ---- animation loop -------------------------------------------------------------------------
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let last = 0
    let visible = true
    const t0 = performance.now()
    let still = reduce.matches // reduced motion: one settled frame, no loop

    const goo = (c: HTMLCanvasElement | null, list: Circle[], l: Layout, padX: number) => {
      const ctx = c?.getContext('2d')
      if (!c || !ctx) return
      const dpr = c.width / (l.W + padX * 2)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, c.width, c.height)
      ctx.fillStyle = PURPLE
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillRect(0, l.yOff + SURF * l.s, l.W + padX * 2, l.H + PAD)
      ctx.setTransform(dpr * l.s, 0, 0, dpr * l.s, dpr * (padX + l.x0), dpr * l.yOff)
      ctx.beginPath()
      for (const [x, y, r] of list) {
        ctx.moveTo(x + r, y)
        ctx.arc(x, y, r, 0, Math.PI * 2)
      }
      ctx.fill()
    }

    const draw = (now: number) => {
      const l = L.current
      if (!l) return
      const t = still ? 3.5 : (now - t0) / 1000
      let right = -Infinity
      let bottom = 0
      const a = avoidRef?.current
      const r = root.current
      if (!l.mobile && a && r) {
        const ar = a.getBoundingClientRect()
        const rr = r.getBoundingClientRect()
        right = (ar.right - rr.left + 36 - l.x0) / l.s
        bottom = Math.min((ar.bottom - rr.top + 24 - l.yOff) / l.s, SURF - 30)
      }
      const f = splashFrame(t, pRef.current, intensity, { right, bottom })

      goo(backC.current, f.back, l, PAD)
      goo(frontC.current, f.front, l, PAD)

      const oc = overC.current
      const ctx = oc?.getContext('2d')
      if (oc && ctx) {
        const dpr = oc.width / l.W
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, oc.width, oc.height)
        ctx.setTransform(dpr * l.s, 0, 0, dpr * l.s, dpr * l.x0, dpr * l.yOff)
        ctx.fillStyle = WHITE
        ctx.globalAlpha = 0.6
        for (const [x, y, rad] of f.hl) {
          ctx.beginPath()
          ctx.arc(x, y, rad, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.strokeStyle = WHITE
        ctx.lineWidth = 2 / l.s
        for (const [cx, cy, w, h, alpha] of f.rings) {
          ctx.globalAlpha = alpha
          ctx.beginPath()
          ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2)
          ctx.stroke()
        }
        ctx.globalAlpha = 1
      }

      if (tooth.current) tooth.current.style.transform = `translateY(${f.ty.toFixed(1)}px) scale(.9)`
      if (word.current) word.current.style.transform = `translateX(${(-140 * pRef.current * l.s).toFixed(1)}px)`
    }
    redraw.current = () => draw(performance.now())

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      // 30fps while the splash is moving, 20fps once only the hanging droplets breathe
      if (now - last < ((now - t0) / 1000 > 4 ? 50 : 33)) return
      last = now
      draw(now)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      if (!still) raf = requestAnimationFrame(loop)
      else draw(performance.now())
    }
    start()

    const onReduce = () => {
      still = reduce.matches
      start()
    }
    reduce.addEventListener('change', onReduce)

    const onScroll = () => {
      const r = root.current?.getBoundingClientRect()
      if (r && r.height) pRef.current = Math.min(1, Math.max(0, -r.top / r.height))
      if (still) draw(performance.now())
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    if (root.current) io.observe(root.current)

    return () => {
      cancelAnimationFrame(raf)
      reduce.removeEventListener('change', onReduce)
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      redraw.current = () => {}
    }
  }, [avoidRef, intensity])

  const l = layout
  const bandTop = l ? l.yOff + SURF * l.s : 0
  const text = marquee.join('  +  ') + '  +  '

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="splash-goo" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
        </defs>
      </svg>

      {l && (
        <>
          {/* giant pale word, behind everything */}
          <div
            ref={word}
            className="font-display absolute leading-none font-semibold whitespace-nowrap text-lilac select-none"
            style={{ left: l.x0 + 380 * l.s, top: l.yOff + 120 * l.s, fontSize: 420 * l.s, letterSpacing: '-.03em' }}
          >
            SMILE
          </div>

          <canvas
            ref={backC}
            className="absolute"
            style={{ left: -PAD, top: 0, width: l.W + PAD * 2, height: l.H + PAD, filter: 'url(#splash-goo)' }}
          />

          {/* the implant, in design space */}
          <div
            className="absolute top-0 left-0"
            style={{ width: DESIGN_W, height: DESIGN_H, transformOrigin: '0 0', transform: `translate(${l.x0}px, ${l.yOff}px) scale(${l.s})` }}
          >
            <div
              ref={tooth}
              className="absolute"
              style={{ left: 390, top: -20.5, width: 820, height: 1230, transformOrigin: '0 0', transform: 'translateY(-1300px) scale(.9)' }}
            >
              <img src="/model/parts/screw.png" alt="" className="absolute" style={{ left: 309, top: 725, width: 202, height: 422 }} />
              <img
                src="/model/parts/abutment.png"
                alt=""
                className="absolute"
                style={{ left: 300, top: 512, width: 221, height: 265, clipPath: 'inset(0 0 25px 0)' }}
              />
              <img src="/model/parts/crown.png" alt="" className="absolute" style={{ left: 213, top: 305, width: 396, height: 356 }} />
            </div>
          </div>

          <canvas
            ref={frontC}
            className="absolute"
            style={{ left: -PAD, top: 0, width: l.W + PAD * 2, height: l.H + PAD, filter: 'url(#splash-goo)' }}
          />
          <canvas ref={overC} className="absolute inset-0" style={{ width: l.W, height: l.H }} />

          {/* marquee riding in the liquid band */}
          <div className="absolute inset-x-0 overflow-hidden" style={{ top: bandTop, bottom: 0 }}>
            <div
              className="marquee font-display flex w-max font-medium whitespace-nowrap text-white"
              style={{ marginTop: 62 * l.s, fontSize: Math.max(22, 48 * l.s), lineHeight: 1 }}
            >
              <span>{text}</span>
              <span>{text}</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
