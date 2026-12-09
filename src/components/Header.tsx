import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { nav } from '../data/clinic'
import { img } from '../data/images'
import { useScrollSpy } from '../hooks/useScrollSpy'
import Magnet from './reactbits/Magnet'

const sectionIds = ['home', 'about', 'services', 'contact']

export default function Header({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useScrollSpy(sectionIds)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-white/90 backdrop-blur-md'
      }`}
    >
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gold"
        style={{ scaleX: progress }}
      />
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" className="shrink-0" aria-label="Amethyst Dental & Aesthetics, home">
          <img src={img.logo} alt="Amethyst Dental & Aesthetics" className="h-11 w-auto mix-blend-multiply sm:h-12" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'true' : undefined}
              className="relative rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink/75 transition hover:text-ink aria-[current=true]:text-ink"
            >
              {active === n.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-gold-soft"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <Magnet padding={40} magnetStrength={5}>
              <button type="button" onClick={onBook} className="btn btn-gold">
                Book Appointment
              </button>
            </Magnet>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-[2px] w-5 bg-ink transition ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-auto bg-ivory p-6 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-5 font-display text-3xl"
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="btn btn-gold mt-8 w-full"
              onClick={() => {
                setOpen(false)
                onBook()
              }}
            >
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
