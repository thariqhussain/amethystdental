import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { clinic } from '../data/clinic'
import { bookableServices } from '../data/services'

const STORE_KEY = 'amethyst:last-booking'
const ENDPOINT = import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined
const slots = ['Morning', 'Afternoon', 'Evening'] as const

interface Draft {
  service: string
  date: string
  slot: (typeof slots)[number] | ''
  name: string
  phone: string
  email: string
  note: string
}

const empty: Draft = { service: '', date: '', slot: '', name: '', phone: '', email: '', note: '' }

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const prettyDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })

const cleanPhone = (p: string) => p.replace(/[^\d+]/g, '').replace(/^\+?91/, '').replace(/^0/, '')

function validate(step: number, d: Draft) {
  const e: Partial<Record<keyof Draft, string>> = {}
  if (step === 0 && !d.service) e.service = 'Choose the treatment you need.'
  if (step === 1) {
    if (!d.date) e.date = 'Pick a date.'
    else if (d.date < todayISO()) e.date = 'Pick today or a later date.'
    if (!d.slot) e.slot = 'Choose a time of day.'
  }
  if (step === 2) {
    if (d.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^[6-9]\d{9}$/.test(cleanPhone(d.phone))) e.phone = 'Enter a 10-digit mobile number.'
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = 'That email does not look right.'
  }
  return e
}

export default function BookingForm({ prefill }: { prefill: { service: string; nonce: number } | null }) {
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Draft>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [returning, setReturning] = useState<string | null>(null)
  const min = useMemo(() => todayISO(), [])

  // A returning patient gets their name and number filled in.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null')
      if (saved?.name) {
        setD((p) => ({ ...p, name: saved.name, phone: saved.phone ?? '', email: saved.email ?? '' }))
        setReturning(saved.name.split(' ')[0])
      }
    } catch {
      /* ignore */
    }
  }, [])

  // "Book Now" on a service card pre-selects it and jumps to step 2.
  useEffect(() => {
    if (prefill?.service) {
      setD((p) => ({ ...p, service: prefill.service }))
      setStep(1)
      setStatus('idle')
      setErrors({})
    }
  }, [prefill])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setD((p) => ({ ...p, [k]: v }))
    setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const next = () => {
    const e = validate(step, d)
    setErrors(e)
    if (!Object.keys(e).length) setStep((s) => s + 1)
  }

  const message = `Hello Amethyst Dental, I would like to book an appointment.\nName: ${d.name}\nPhone: ${cleanPhone(d.phone)}\nService: ${d.service}\nDate: ${prettyDate(d.date)} (${d.slot})${d.note ? `\nNote: ${d.note}` : ''}`

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate(2, d)
    setErrors(e)
    if (Object.keys(e).length) return
    setStatus('sending')
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ name: d.name, phone: d.phone, email: d.email }))
    } catch {
      /* ignore */
    }
    if (ENDPOINT) {
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...d, phone: cleanPhone(d.phone), message }),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('done')
      } catch {
        setStatus('error')
      }
    } else {
      // No form backend configured yet: hand the request to the clinic's WhatsApp, which is how the clinic is reached today.
      window.open(`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
      setStatus('done')
    }
  }

  const reset = () => {
    setD({ ...empty, name: d.name, phone: d.phone, email: d.email })
    setStep(0)
    setStatus('idle')
  }

  const labels = ['Treatment', 'Date', 'Your details']

  return (
    <form
      onSubmit={submit}
      noValidate
      id="booking-form"
      className="relative rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_30px_70px_-40px_rgba(60,45,10,0.4)] sm:p-9"
    >
      <h3 className="text-3xl font-medium">{returning ? `Welcome back, ${returning}.` : 'We are happy to help you!'}</h3>
      <p className="mt-1 text-muted">Book in three steps. The clinic confirms your time by phone or WhatsApp.</p>

      {status !== 'done' && (
        <ol className="mt-6 flex gap-2" aria-label="Progress">
          {labels.map((l, i) => (
            <li key={l} className="flex-1" aria-current={i === step ? 'step' : undefined}>
              <div className="h-1.5 overflow-hidden rounded-full bg-sand">
                <motion.div
                  className="h-full bg-gold"
                  initial={false}
                  animate={{ width: i <= step ? '100%' : '0%' }}
                  transition={{ duration: 0.35 }}
                />
              </div>
              <span className={`mt-1.5 block text-xs font-semibold ${i === step ? 'text-ink' : 'text-muted'}`}>
                {i + 1}. {l}
              </span>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-6 min-h-[17rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {status === 'done' ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-4 text-center"
            >
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-gold text-2xl">✓</span>
              <h4 className="mt-4 font-display text-2xl">Request ready, {d.name.split(' ')[0]}.</h4>
              <p className="mx-auto mt-2 max-w-sm text-muted">
                {ENDPOINT
                  ? 'The clinic has your request and will confirm your time.'
                  : 'WhatsApp opened with your request filled in. Press send there and the clinic will confirm your time.'}
              </p>
              <dl className="mx-auto mt-5 max-w-sm rounded-xl bg-sand p-4 text-left text-sm">
                <div className="flex justify-between gap-4 py-1">
                  <dt className="text-muted">Treatment</dt>
                  <dd className="font-semibold">{d.service}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <dt className="text-muted">When</dt>
                  <dd className="font-semibold">
                    {prettyDate(d.date)}, {d.slot.toLowerCase()}
                  </dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {!ENDPOINT && (
                  <a
                    className="btn btn-ink"
                    target="_blank"
                    rel="noopener"
                    href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`}
                  >
                    Open WhatsApp again
                  </a>
                )}
                <button type="button" className="btn btn-ghost" onClick={reset}>
                  Book another visit
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22 }}
            >
              {step === 0 && (
                <fieldset>
                  <legend className="mb-3 font-semibold">Select service*</legend>
                  <div className="flex flex-wrap gap-2">
                    {bookableServices.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={d.service === s}
                        onClick={() => set('service', s)}
                        className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition hover:border-ink/40 aria-pressed:border-gold aria-pressed:bg-gold-soft aria-pressed:font-semibold"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.service && <p role="alert" className="mt-3 text-sm text-red-700">{errors.service}</p>}
                </fieldset>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <p className="text-sm text-muted">
                    Booking: <strong className="text-ink">{d.service}</strong>
                  </p>
                  <div>
                    <label htmlFor="date" className="mb-1.5 block font-semibold">
                      Select date*
                    </label>
                    <input
                      id="date"
                      type="date"
                      min={min}
                      value={d.date}
                      onChange={(e) => set('date', e.target.value)}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'date-err' : undefined}
                      className="field"
                    />
                    {errors.date && <p id="date-err" role="alert" className="mt-1.5 text-sm text-red-700">{errors.date}</p>}
                  </div>
                  <fieldset>
                    <legend className="mb-1.5 font-semibold">Preferred time of day*</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {slots.map((s) => (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={d.slot === s}
                          onClick={() => set('slot', s)}
                          className="rounded-xl border border-line bg-white py-3 text-sm font-medium transition hover:border-ink/40 aria-pressed:border-gold aria-pressed:bg-gold-soft aria-pressed:font-semibold"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {errors.slot && <p role="alert" className="mt-1.5 text-sm text-red-700">{errors.slot}</p>}
                  </fieldset>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block font-semibold">Your name*</label>
                    <input id="name" autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} className="field" />
                    {errors.name && <p role="alert" className="mt-1.5 text-sm text-red-700">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block font-semibold">Your phone*</label>
                    <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={d.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!errors.phone} className="field" />
                    {errors.phone && <p role="alert" className="mt-1.5 text-sm text-red-700">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="mb-1.5 block font-semibold">Your email <span className="font-normal text-muted">(optional)</span></label>
                    <input id="email" type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} className="field" />
                    {errors.email && <p role="alert" className="mt-1.5 text-sm text-red-700">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="note" className="mb-1.5 block font-semibold">Anything we should know? <span className="font-normal text-muted">(optional)</span></label>
                    <textarea id="note" rows={2} value={d.note} onChange={(e) => set('note', e.target.value)} className="field resize-none" />
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">
          We could not send that. Please try again, or call <a className="font-semibold underline" href={clinic.phoneHref}>{clinic.phone}</a>.
        </p>
      )}

      {status !== 'done' && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={`btn btn-ghost ${step === 0 ? 'invisible' : ''}`}
          >
            Back
          </button>
          {step < 2 ? (
            <button key="next" type="button" onClick={next} className="btn btn-gold">
              Continue
            </button>
          ) : (
            <button key="submit" type="submit" disabled={status === 'sending'} className="btn btn-gold disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Send booking request'}
            </button>
          )}
        </div>
      )}
    </form>
  )
}
