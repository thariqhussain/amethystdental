import { img } from '../data/images'
import ScrollVelocity from './reactbits/ScrollVelocity'

/** Full-width reception photograph with a text strip that speeds up as the visitor scrolls. */
export default function InteriorBand() {
  return (
    <section aria-label="Our clinic" className="relative isolate h-[72svh] min-h-[420px] overflow-hidden bg-ink">
      <img
        src={img.reception}
        alt="The Amethyst Dental & Aesthetics reception and waiting area"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_38%]"
        loading="lazy"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 pb-10 text-white" aria-hidden>
        <ScrollVelocity
          texts={['Implants  ✦  Invisalign  ✦  Root Canal  ✦  Cleaning  ✦  Fillings  ✦  Wisdom Teeth  ✦']}
          velocity={55}
          numCopies={6}
          fontSize="clamp(2.2rem, 6vw, 4.5rem)"
          fontWeight={500}
          color="#ffffff"
          gap={24}
          fadeEdges
          skewWithVelocity={0}
        />
      </div>
    </section>
  )
}
