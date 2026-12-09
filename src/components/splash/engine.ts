// Drop-in coronet splash: pure maths, no DOM. Everything is in a 1280x800 "design space";
// the surface of the liquid (the marquee band) sits at y = SURF and the implant lands at x = CX.

export const SURF = 650
export const CX = 759
const G = 1250 // gravity, design px / s²
const TI = 0.966 // impact time of the implant

export type Circle = [x: number, y: number, r: number]
export type Ring = [cx: number, cy: number, w: number, h: number, alpha: number]

export interface Frame {
  ty: number // implant vertical offset (design px)
  back: Circle[] // liquid behind the tooth (goo filtered)
  front: Circle[] // liquid in front of the tooth (goo filtered)
  hl: Circle[] // white highlight dots on droplets
  rings: Ring[] // ripples on the surface
}

export interface Avoid {
  /** Splash is steered out of x < right while y < bottom (the headline block). Use -Infinity to disable. */
  right: number
  bottom: number
}

export const clamp = (v: number) => Math.min(1, Math.max(0, v))
export const seg = (v: number, a: number, b: number) => {
  const x = clamp((v - a) / (b - a))
  return x * x * (3 - 2 * x)
}
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x
export const rnd = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

export interface Out {
  back: Circle[]
  front: Circle[]
  hl: Circle[]
  rings: Ring[]
}

export interface CoronetOpts {
  N: number // fingers per side
  seed: number // decorrelates events from each other
  crater: boolean // meniscus bulge at the impact point
  mist: number // fine droplets
  ring: number // ripple width multiplier
  rings: number[] // ripple start delays
}

/** One splash event at the surface. tau0 = seconds since the impact; t = global clock (hanging droplets breathe on it). */
export function addCoronet(out: Out, tau0: number, t: number, p: number, K: number, avoid: Avoid, o: CoronetOpts) {
  const { back, front, hl, rings } = out
  const add = (L: Circle[], x: number, y: number, r: number) => {
    if (r >= 0.7) L.push([x, y, r])
  }
  const wall = (x: number, y: number) => (y < avoid.bottom && x < avoid.right ? avoid.right + (x - avoid.right) * 0.15 : x)
  const absorb = seg(p, 0.05, 0.5)
  const gone = 1 - seg(p, 0.35, 0.6)
  if (tau0 <= 0) return

  if (o.crater) {
    for (let k = 0; k < 7; k++) {
      const r = (k === 3 ? 26 : 14) * (1 - seg(tau0, 0.2, 1.4)) * (1 + 0.5 * Math.exp(-tau0 * 3)) * Math.min(1, 0.45 + K * 0.55)
      add(back, CX + (k - 3) * 38, SURF, r)
    }
    if (tau0 > 0.25) {
      const r = 7 + 6 * Math.exp(-(tau0 - 0.25) * 1.2)
      add(front, CX - 68, SURF - 3, r)
      add(front, CX + 68, SURF - 3, r)
    }
  }

  // the coronet: ballistic fingers with a tapered, beaded trail, each pinching off into a droplet
  const N = o.N
  const M = 15
  for (const side of [-1, 1]) {
    for (let i = 0; i < N; i++) {
      const id = o.seed + (side < 0 ? 0 : N) + i
      const s = tau0 - i * 0.035
      if (s <= 0) continue
      const th = ((7 + i * (4.2 * 7 / N) + (rnd(id) - 0.5) * 3) * Math.PI) / 180
      const v = (760 + 300 * Math.sin((Math.PI * (i + 0.6)) / (N + 0.2)) + 40 * rnd(id + 9)) * K
      const vy = v * Math.cos(th)
      const vx = side * v * Math.sin(th) * (side < 0 ? 0.5 : 0.85)
      const ox = side * (26 + i * 15 * (7 / N) * (0.5 + 0.5 * K))
      const hang = id % 3 === 1
      const rh = (hang ? 9 + 3 * rnd(id + 3) : 5 + 4 * rnd(id + 3)) * (0.7 + 0.3 * K)
      const tb = 0.55 + i * 0.05 + 0.1 * rnd(id + 5)
      const L = i >= N - 2 ? front : back
      const sa = vy / G
      const pos = (ss: number): [number, number] => {
        if (!hang || ss <= sa) return [CX + ox + vx * ss, SURF - (vy * ss - 0.5 * G * ss * ss)]
        const d = ss - sa
        return [CX + ox + vx * sa + (vx * (1 - Math.exp(-2.2 * d))) / 2.2, SURF - (vy * vy) / (2 * G) + 6 * Math.sin(1.3 * d + id)]
      }
      const grow = seg(s, 0, 0.08)
      if (s < tb + 0.3) {
        const fade = 1 - seg(s, tb, tb + 0.25)
        for (let k = 0; k < M; k++) {
          const u = k / M
          const q = pos(s * u * u)
          const r = (6.5 * (1 - u) + rh * u) * (1 - 0.35 * Math.sin(Math.PI * u)) * fade * grow
          add(L, wall(q[0], q[1]), q[1], r)
        }
      }
      if (!hang && s > 2 * sa + 0.15) continue
      const hp = pos(s)
      const hx = wall(hp[0], hp[1])
      let hy = hp[1]
      let hr = rh * grow
      if (hang) {
        hy = lerp(hy, SURF + 8, absorb)
        hr *= (1 + 0.07 * Math.sin(1.1 * t + id)) * gone
      } else if (s > sa && hy > SURF - 2) {
        hr *= clamp(1 - (hy - (SURF - 2)) / 14)
      }
      add(L, hx, hy, hr)
      if (hr > 5.5 && hy < SURF - 4) hl.push([hx - 0.3 * hr, hy - 0.35 * hr, hr * 0.3])
    }
  }

  // fine mist
  for (let j = 0; j < o.mist; j++) {
    const ang = ((-70 + 140 * rnd(101 + j + o.seed)) * Math.PI) / 180
    const v = (1100 + 600 * rnd(102 + j + o.seed)) * K
    const vyy = v * Math.cos(ang)
    const vxx = v * Math.sin(ang) * (ang < 0 ? 0.5 : 0.85)
    const s = tau0 - 0.12 * rnd(103 + j + o.seed)
    if (s <= 0) continue
    const x = CX + (rnd(104 + j + o.seed) - 0.5) * 80 + vxx * s
    const y = SURF - (vyy * s - 0.5 * G * s * s)
    if (y > SURF) continue
    add(front, wall(x, y), y, (3.4 + 1.8 * rnd(105 + j + o.seed)) * gone)
  }

  // ripples on the surface
  o.rings.forEach((d, n) => {
    const a = tau0 - d
    if (a < 0 || a > 2.4) return
    const w = (100 + 560 * (1 - Math.exp(-a * 1.6))) * (n === 0 ? 1 : 0.6) * o.ring
    rings.push([CX, SURF + 16, w, w * 0.11, 0.6 * (1 - a / 2.4) * (n === 0 ? 1 : 0.7)])
  })
}

export const CORONET_A: CoronetOpts = { N: 7, seed: 0, crater: true, mist: 16, ring: 1, rings: [0, 1.1, 2.2] }

/**
 * Variant A, "Drop-in coronet": the whole implant falls into the band and one big coronet rises.
 * @param t seconds since the intro started
 * @param p 0..1, how far the hero has been scrolled away (hanging droplets are pulled back into the band)
 * @param K intensity multiplier (splash height / speed)
 */
export function splashFrame(t: number, p: number, K: number, avoid: Avoid): Frame {
  let ty: number
  if (t < 0.2) ty = -1300
  else if (t < TI) {
    const u = t - 0.2
    ty = -1300 + 0.5 * 3200 * u * u
  } else {
    const tau = t - TI
    ty = (-361.3 - 78 * tau) * Math.exp(-7 * tau) + 9 * Math.sin(18 * tau) * Math.exp(-6 * tau)
  }
  const out: Out = { back: [], front: [], hl: [], rings: [] }
  addCoronet(out, t - TI, t, p, K, avoid, CORONET_A)
  return { ty, ...out }
}
