import { clinic, nav } from '../data/clinic'

const Social = ({ href, label, d }: { href: string; label: string; d: string }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener" aria-label={label} className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-gold hover:text-ink">
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
        <path d={d} />
      </svg>
    </a>
  ) : null

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_0.7fr_1fr]">
        <div>
          <h2 className="font-display text-2xl text-white">About Us</h2>
          <p className="mt-4 max-w-sm leading-relaxed">
            Providing comprehensive dental care for the whole family, {clinic.name} in Kovilambakkam.
          </p>
          <div className="mt-6 flex gap-3">
            <Social href={clinic.facebook} label="Facebook" d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1Z" />
            <Social href={clinic.instagram} label="Instagram" d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 1.8A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4Zm0 1.8a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Zm4.9-3.1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-2xl text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="link-draw">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-2xl text-white">Contact Information</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p>{clinic.address}</p>
            <p>
              <a href={clinic.phoneHref} className="link-draw">{clinic.phone}</a>
            </p>
            <p>
              <a href={`mailto:${clinic.email}`} className="link-draw">{clinic.email}</a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {clinic.name}. All rights reserved.
      </div>
    </footer>
  )
}
