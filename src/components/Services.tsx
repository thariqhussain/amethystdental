import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { categories, services, type Category, type Service } from '../data/services'
import BlurText from './reactbits/BlurText'
import SpotlightCard from './reactbits/SpotlightCard'
import ServiceModal from './ServiceModal'

export default function Services({ onBook }: { onBook: (service: string) => void }) {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const [openService, setOpenService] = useState<Service | null>(null)
  const visible = services.filter((s) => filter === 'All' || s.category === filter)

  return (
    <section id="services" className="py-24 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl">
            <BlurText text="Our Services" className="justify-center" delay={100} direction="bottom" distance={24} />
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Comprehensive dental care for the whole family. Pick a treatment to see what it involves, or book straight away.
          </p>
        </div>

        <div role="tablist" aria-label="Filter services" className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              type="button"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className="relative rounded-full border border-line bg-white px-5 py-2 text-sm font-semibold transition hover:border-ink/40 aria-selected:border-transparent aria-selected:text-ink"
            >
              {filter === c && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((s) => (
              <motion.li
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <SpotlightCard
                  theme="light"
                  spotlightColor="#c8a03a"
                  intensity={0.55}
                  className="!flex h-full flex-col !rounded-[1.25rem] !p-0 transition duration-200 group-hover:-translate-y-0.5"
                >
                  <div className="aspect-[3/2] overflow-hidden bg-sand">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold tracking-wide text-gold-deep uppercase">{s.category}</span>
                    <h3 className="mt-1.5 text-[1.45rem] leading-tight font-medium">{s.title}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-muted">{s.short}</p>
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setOpenService(s)}
                        className="link-draw text-sm font-semibold text-ink"
                        aria-label={`Details about ${s.title}`}
                      >
                        Details
                      </button>
                      <button type="button" onClick={() => onBook(s.title)} className="btn btn-gold !px-5 !py-2.5 !text-sm">
                        Book Now
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ServiceModal
        service={openService}
        onClose={() => setOpenService(null)}
        onBook={(title) => {
          setOpenService(null)
          onBook(title)
        }}
      />
    </section>
  )
}
