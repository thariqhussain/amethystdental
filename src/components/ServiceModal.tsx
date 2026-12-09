import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Service } from '../data/services'

export default function ServiceModal({
  service,
  onClose,
  onBook,
}: {
  service: Service | null
  onClose: () => void
  onBook: (title: string) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const isOpen = service !== null

  useEffect(() => {
    if (!isOpen) return
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/55 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-title"
            className="relative grid max-h-[90svh] w-full max-w-3xl overflow-auto rounded-[1.5rem] bg-ivory shadow-2xl md:grid-cols-[0.9fr_1.1fr]"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={service.image} alt="" className="h-52 w-full object-cover md:h-full" />
            <div className="p-7 sm:p-9">
              <span className="eyebrow">{service.category}</span>
              <h3 id="service-title" className="mt-2 text-3xl font-medium">
                {service.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted">{service.long}</p>
              <ol className="mt-6 space-y-3">
                {service.steps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="btn btn-gold" onClick={() => onBook(service.title)}>
                  Book {service.title}
                </button>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/90 text-xl shadow transition hover:bg-white"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
