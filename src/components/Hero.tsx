import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { clinic, heroWords, stats } from '../data/clinic'
import Magnet from './reactbits/Magnet'
import ToothSplash from './splash/ToothSplash'
import PartsSplash from './splash/PartsSplash'

/**
 * Which hero splash to show.
 *  'parts'   = B, part by part: screw, abutment and crown drop in one by one, hang on liquid threads,
 *              and click together as you scroll (the hero pins for a moment while that plays).
 *  'coronet' = A, drop-in coronet: the whole implant drops in and one big splash rises.
 */
const VARIANT: 'parts' | 'coronet' = 'parts'

const EASE = [0.22, 1, 0.36, 1] as const
const HEADLINE = ['Dental', 'care', 'for', 'the', 'whole', 'family']

export default function Hero({ onBook }: { onBook: () => void }) {
  const textRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const pinned = VARIANT === 'parts'
  const reduce = useReducedMotion()

  // Everything lands on the beat of the splash (implant hits the liquid at ~1s, splash peaks ~1.5s).
  const reveal = (delay: number, y = 18) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay, ease: EASE } }

  return (
    <section
      id="home"
      className="relative isolate overflow-clip bg-mist pt-[4.5rem]"
      style={{ ['--hh' as string]: 'clamp(660px, calc(100svh - 4.5rem), 880px)' }}
    >
      {/* desktop: the tall wrapper is the scroll runway while the stage below stays pinned */}
      <div ref={pinRef} className={pinned ? 'relative lg:h-[calc(var(--hh)+130svh)]' : 'relative'}>
      <div
        className={`relative flex flex-col lg:block lg:h-[var(--hh)] ${pinned ? 'lg:sticky lg:top-[4.5rem]' : ''}`}
      >
        <div className="wrap relative z-10 pt-10 pb-2 lg:absolute lg:inset-x-0 lg:top-0 lg:pt-[clamp(2.5rem,9vh,5.5rem)] lg:pb-0">
          <div ref={textRef} className="max-w-[28rem]">
            <motion.p className="eyebrow !text-royal" {...reveal(pinned ? 0.7 : 0.9, 8)}>
              {clinic.district}
            </motion.p>

            <h1 className="mt-4 text-[2.6rem] leading-[1.02] font-medium text-violet-ink sm:text-[3.4rem] lg:text-[3.75rem]">
              {HEADLINE.map((w, k) => (
                <motion.span key={w} className="mr-[0.24em] inline-block" {...reveal((pinned ? 0.8 : 1.02) + 0.09 * k, 26)}>
                  {w}
                </motion.span>
              ))}
            </h1>

            <motion.p className="mt-5 text-lg leading-relaxed text-violet-muted" {...reveal(pinned ? 1.4 : 1.7)}>
              Personalised care for implants, Invisalign &amp; braces, root canal and more, with {clinic.doctor}.
            </motion.p>

            <motion.div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3" {...reveal(pinned ? 1.55 : 1.85)}>
              <Magnet padding={50} magnetStrength={5}>
                <button
                  type="button"
                  onClick={onBook}
                  className="btn bg-sunglow !px-7 !py-4 text-violet-ink hover:bg-[#f3be72] hover:shadow-[0_10px_30px_-10px_rgba(237,177,88,0.9)]"
                >
                  Book Appointment
                </button>
              </Magnet>
              <a href={clinic.phoneHref} className="link-draw font-semibold text-royal">
                {clinic.phone}
              </a>
            </motion.div>

            {/* only when there is room above the liquid band */}
            <motion.div className="mt-8 hidden gap-9 lg:[@media(min-height:820px)]:flex" {...reveal(pinned ? 1.7 : 2.0)}>
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-[2.5rem] leading-none text-royal">{s.value}</div>
                  <div className="mt-1 max-w-[7.5rem] text-[0.82rem] leading-snug text-violet-muted">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className={`relative ${pinned ? 'h-[520px]' : 'h-[460px]'} lg:absolute lg:inset-0 lg:h-auto`}>
          {pinned ? (
            <PartsSplash avoidRef={textRef} pinRef={pinRef} marquee={heroWords} />
          ) : (
            <ToothSplash avoidRef={textRef} marquee={heroWords} />
          )}
        </div>
      </div>
      </div>
    </section>
  )
}
