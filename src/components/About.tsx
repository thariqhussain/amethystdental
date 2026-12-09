import { aboutPoints, clinic } from '../data/clinic'
import BlurText from './reactbits/BlurText'
import SpotlightCard from './reactbits/SpotlightCard'

const icons = [
  <path key="a" d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />,
  <path key="b" d="M12 3c3 0 5 2 5 5 0 2-1 3-1 5l-1 8h-6l-1-8c0-2-1-3-1-5 0-3 2-5 5-5Z" />,
  <path key="c" d="M12 3v18M5 8c0 4 3 6 7 13 4-7 7-9 7-13a7 7 0 0 0-14 0Z" />,
]

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">About us</p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl">
            <BlurText text={`About ${clinic.name}`} className="justify-center" delay={90} direction="bottom" distance={24} />
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Providing comprehensive dental care for the whole family, {clinic.name} in Kovilambakkam offers personalised
            treatments, quality Invisalign, dental implants and root canal care to keep you and your family’s smiles healthy.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {aboutPoints.map((p, i) => (
            <SpotlightCard
              key={p.title}
              theme="light"
              spotlightColor="#c8a03a"
              intensity={0.5}
              className="!rounded-[1.25rem] !p-7"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-gold-soft text-gold-deep">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                  {icons[i]}
                </svg>
              </span>
              <h3 className="mt-5 text-2xl font-medium">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
