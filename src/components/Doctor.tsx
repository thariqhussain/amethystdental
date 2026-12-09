import { clinic, doctorBio } from '../data/clinic'
import { img } from '../data/images'
import BlurText from './reactbits/BlurText'
import Magnet from './reactbits/Magnet'

export default function Doctor({ onBook }: { onBook: () => void }) {
  return (
    <section id="doctor" className="bg-sand py-24 sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="group relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gold/25 transition duration-500 group-hover:rotate-0 sm:-rotate-2" />
          <div className="overflow-hidden rounded-[1.75rem]">
            <img
              src={img.doctor}
              alt={`${clinic.doctor}, lead dentist at ${clinic.name}`}
              className="aspect-[2/3] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <p className="eyebrow">Meet our doctor</p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl">
            <BlurText text={clinic.doctor} delay={110} direction="bottom" distance={24} />
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {doctorBio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-2" aria-label="Approach">
            {['Personalised plans', 'Patient-first', 'Comfortable visits'].map((t) => (
              <span key={t} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium">
                {t}
              </span>
            ))}
          </div>
          <Magnet padding={50} magnetStrength={6} wrapperClassName="mt-9 inline-block">
            <button type="button" onClick={onBook} className="btn btn-ink">
              Book Appointment
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  )
}
