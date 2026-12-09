import { clinic, mapLink, mapSrc } from '../data/clinic'
import BookingForm from './BookingForm'

const items = [
  { label: 'Location', value: clinic.address, href: mapLink, icon: 'M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z' },
  { label: 'Phone', value: clinic.phone, href: clinic.phoneHref, icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z' },
  { label: 'Email', value: clinic.email, href: `mailto:${clinic.email}`, icon: 'M3 6h18v12H3V6Zm0 1 9 6 9-6' },
]

export default function Contact({ prefill }: { prefill: { service: string; nonce: number } | null }) {
  return (
    <section id="contact" className="bg-sand py-24 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl">Visit or call us</h2>
          <ul className="mt-8 space-y-3">
            {items.map((i) => (
              <li key={i.label}>
                <a
                  href={i.href}
                  target={i.label === 'Location' ? '_blank' : undefined}
                  rel={i.label === 'Location' ? 'noopener' : undefined}
                  className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-gold"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold-deep">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={i.icon} />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-muted">{i.label}</span>
                    <span className="mt-0.5 block leading-snug">{i.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
            <iframe
              title="Map to Amethyst Dental & Aesthetics, Kovilambakkam"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-60 w-full border-0"
            />
          </div>
        </div>

        <BookingForm prefill={prefill} />
      </div>
    </section>
  )
}
