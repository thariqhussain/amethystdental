import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { clinic, mapLink } from '../data/clinic'
import { reviews, SAMPLE_REVIEWS } from '../data/reviews'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const r = reviews[i]
  const go = (n: number) => setI((n + reviews.length) % reviews.length)

  useEffect(() => {
    if (paused || reviews.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 6500)
    return () => clearInterval(t)
  }, [paused])

  return (
    <section aria-labelledby="reviews-h" className="py-24 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Testimonials</p>
          <h2 id="reviews-h" className="mt-3 text-4xl font-medium sm:text-5xl">
            What our patients say
          </h2>
        </div>

        <div
          className="relative mx-auto mt-12 max-w-3xl rounded-[1.75rem] border border-line bg-white p-8 text-center shadow-[0_30px_70px_-45px_rgba(60,45,10,0.45)] sm:p-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <span aria-hidden className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-gold font-display text-4xl leading-none">
            “
          </span>
          <div aria-live="polite" className="min-h-44">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <blockquote className="font-display text-2xl leading-snug sm:text-[1.7rem]">{r.quote}</blockquote>
                <figcaption className="mt-6">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-muted"> · {r.detail}</span>
                  {SAMPLE_REVIEWS && (
                    <span className="ml-2 rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-gold-deep">Sample</span>
                  )}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button type="button" aria-label="Previous review" onClick={() => go(i - 1)} className="grid size-11 place-items-center rounded-full border border-line transition hover:border-ink">
              ←
            </button>
            <div className="flex gap-2">
              {reviews.map((_, n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`Show review ${n + 1}`}
                  aria-current={n === i}
                  onClick={() => setI(n)}
                  className={`h-2 rounded-full transition-all ${n === i ? 'w-8 bg-gold' : 'w-2 bg-line'}`}
                />
              ))}
            </div>
            <button type="button" aria-label="Next review" onClick={() => go(i + 1)} className="grid size-11 place-items-center rounded-full border border-line transition hover:border-ink">
              →
            </button>
          </div>
        </div>

        <p className="mt-8 text-center">
          <a href={clinic.googleReviews || mapLink} target="_blank" rel="noopener" className="link-draw font-semibold">
            Read or leave a Google review
          </a>
        </p>
      </div>
    </section>
  )
}
