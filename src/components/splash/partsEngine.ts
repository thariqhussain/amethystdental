// Variant B, "Part by part": screw, abutment and crown drop in one after another (small, medium, big splash),
// hang apart on liquid threads, and on scroll click together, each click sending a ripple ring.
import { SURF, CX, addCoronet, clamp, lerp, seg, type Avoid, type Out, type Ring } from './engine'

const K = 0.76 // size of the parts relative to the source render
export const SIZE = {
  crown: { w: 396 * K, h: 356 * K },
  abut: { w: 221 * K, h: 265 * K },
  screw: { w: 202 * K, h: 422 * K },
}
const ABUT_CLIP = 25 * K // bottom of the abutment hides inside the screw when assembled

// top edge (design px) of each part when hanging apart / when assembled
const EXP = { screw: 590, abut: 349, crown: 38 }
const ASM = { screw: 640, abut: 478, crown: 321 }

// the three drops: when each part starts, where it starts, gravity
const G_SCREW = 3200
const G_PART = 2600
const T = { screw: 0.15, abut: 0.85, crown: 1.45 }
const START = { screw: -340, abut: -230, crown: -330 }

const SCREW_IN = SURF - SIZE.screw.h // top edge when the screw's tip meets the liquid
const T_SCREW_HIT = T.screw + Math.sqrt((2 * (SCREW_IN - START.screw)) / G_SCREW)
const T_ABUT_HIT = T.abut + Math.sqrt((2 * (EXP.abut - START.abut)) / G_PART)
const T_CROWN_HIT = T.crown + Math.sqrt((2 * (EXP.crown - START.crown)) / G_PART)

/** Scroll progress at which each part seats: screw, then abutment, then crown. */
export const CLICK = { screw: 0.24, abut: 0.52, crown: 0.88 }
const WIN = { screw: [0.04, CLICK.screw], abut: [CLICK.screw, CLICK.abut], crown: [0.56, CLICK.crown] }

export interface PartsFrame extends Out {
  screwY: number
  abutY: number
  abutClip: number
  crownY: number
  jrings: Ring[] // purple junction rings (drawn over the light background)
  labels: { y: number; o: number }[] // 01 screw, 02 abutment, 03 crown
}

/** Falls under gravity g from y0 to y1, then rings on a damped spring. */
function dropSpring(t: number, t0: number, y0: number, y1: number, g: number) {
  if (t < t0) return y0
  const fall = Math.sqrt((2 * (y1 - y0)) / g)
  const u = t - t0
  if (u < fall) return y0 + 0.5 * g * u * u
  const v = g * fall
  const w = 24
  const z = 0.55
  const wd = w * Math.sqrt(1 - z * z)
  const tau = u - fall
  return y1 + (v / wd) * Math.exp(-z * w * tau) * Math.sin(wd * tau)
}

export function partsFrame(t: number, p: number, intensity: number, avoid: Avoid): PartsFrame {
  // ---- parts: intro drop + scroll assembly --------------------------------------------------
  let screw: number
  if (t < T.screw) screw = START.screw
  else if (t < T_SCREW_HIT) screw = START.screw + 0.5 * G_SCREW * (t - T.screw) ** 2
  else {
    const v = G_SCREW * (T_SCREW_HIT - T.screw)
    const k = v / (EXP.screw - SCREW_IN) // drag: the liquid stops it
    screw = SCREW_IN + (v / k) * (1 - Math.exp(-k * (t - T_SCREW_HIT)))
  }
  let abut = dropSpring(t, T.abut, START.abut, EXP.abut, G_PART)
  let crown = dropSpring(t, T.crown, START.crown, EXP.crown, G_PART)

  const qs = seg(p, WIN.screw[0], WIN.screw[1])
  const qa = seg(p, WIN.abut[0], WIN.abut[1])
  const qc = seg(p, WIN.crown[0], WIN.crown[1])

  // parts hover on their threads: a slow bob that dies out as they seat
  const calm = (arr: number) => seg(t - arr, 0.5, 1.4)
  abut += 2.6 * Math.sin(1.25 * t + 1) * calm(T_ABUT_HIT) * (1 - qa)
  crown += 2.6 * Math.sin(1.1 * t + 3) * calm(T_CROWN_HIT) * (1 - qc)

  screw += (ASM.screw - EXP.screw) * qs
  abut += (ASM.abut - EXP.abut) * qa
  crown += (ASM.crown - EXP.crown) * qc
  const abutClip = ABUT_CLIP * qa

  // ---- liquid ------------------------------------------------------------------------------
  const out: Out = { back: [], front: [], hl: [], rings: [] }
  addCoronet(out, t - T_SCREW_HIT, t, p, 0.45 * intensity, avoid, { N: 4, seed: 0, crater: true, mist: 5, ring: 0.55, rings: [0, 0.9] })
  addCoronet(out, t - T_ABUT_HIT, t, p, 0.72 * intensity, avoid, { N: 5, seed: 20, crater: false, mist: 8, ring: 0.8, rings: [0, 1] })
  addCoronet(out, t - T_CROWN_HIT, t, p, 1.0 * intensity, avoid, { N: 7, seed: 40, crater: true, mist: 14, ring: 1, rings: [0, 1.1, 2.2] })

  // threads bridging the gaps between the hanging parts: thin in the middle, fat where they grip a part
  const thread = (top: number, bottom: number, arrived: number, spread: number, seed: number) => {
    const gap = bottom - top
    const life = seg(t - arrived, 0, 0.5) * seg(gap, 3, 16)
    if (life <= 0 || gap <= 3) return
    const stretch = 1 - seg(gap, 70, 125) // snaps if pulled too far
    const squash = 1 + 1.4 * (1 - seg(gap, 8, 30)) // fattens as the parts close in
    for (const [i, off] of [-spread, 0, spread].entries()) {
      const mid = i === 1
      const rMin = (mid ? 3.4 : 2.4) * stretch * squash
      const rMax = mid ? 9 : 7
      const n = Math.max(3, Math.ceil(gap / 4))
      for (let k = 0; k <= n; k++) {
        const u = k / n
        const neck = (1 - 4 * u * (1 - u)) ** 1.5
        const r = (rMin + (rMax - rMin) * neck) * life
        const wob = 3.5 * Math.sin(2 * t + u * 5 + i * 2 + seed) * Math.sin(Math.PI * u) * seg(gap, 10, 40)
        if (r >= 0.7) out.back.push([CX + off + wob, lerp(top, bottom, u), r])
      }
    }
  }
  thread(abut + SIZE.abut.h - abutClip, screw, T_ABUT_HIT, 34, 0) // abutment bottom <-> screw top
  thread(crown + SIZE.crown.h, abut, T_CROWN_HIT, 46, 3) // crown bottom <-> abutment top

  // ---- ripple rings scrubbed by scroll: each click sends a ring out from the junction -------
  const jrings: Ring[] = []
  const ripple = (pc: number, y: number, list: Ring[], big: number) => {
    const a = (p - pc) / 0.14
    if (a <= 0 || a >= 1) return
    for (const [n, d] of [0, 0.35].entries()) {
      const b = clamp(a - d * 0.4)
      if (b <= 0) continue
      const w = (60 + big * (1 - Math.exp(-b * 3.2))) * (n ? 0.65 : 1)
      list.push([CX, y, w, w * 0.16, 0.75 * (1 - b) * (n ? 0.7 : 1)])
    }
  }
  ripple(CLICK.screw, SURF + 14, out.rings, 380)
  ripple(CLICK.abut, SURF + 14, out.rings, 480)
  ripple(CLICK.crown, ASM.crown + SIZE.crown.h - 10, jrings, 520)

  // ---- captions: fade in when a part arrives, out as it seats --------------------------------
  const lab = (top: number, h: number, arr: number, pc: number) => ({
    y: top + h / 2,
    o: seg(t - arr, 0.15, 0.6) * (1 - seg(p, pc - 0.08, pc)),
  })
  const labels = [
    lab(screw, 36, T_SCREW_HIT, CLICK.screw),
    lab(abut, SIZE.abut.h, T_ABUT_HIT, CLICK.abut),
    lab(crown, SIZE.crown.h, T_CROWN_HIT, CLICK.crown),
  ]
  return { ...out, screwY: screw, abutY: abut, abutClip, crownY: crown, jrings, labels }
}
