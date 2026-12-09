import BlurText from './reactbits/BlurText'
import Magnet from './reactbits/Magnet'
import ShinyText from './reactbits/ShinyText'

export default function CtaBand({ onBook }: { onBook: () => void }) {
  return (
    <section aria-labelledby="cta-h" className="bg-gold py-20 sm:py-24">
      <div className="wrap flex flex-col items-center gap-8 text-center">
        <h2 id="cta-h" className="text-4xl font-medium sm:text-6xl">
          <BlurText text="Book an Appointment" className="justify-center" delay={100} direction="bottom" distance={26} />
        </h2>
        <p className="max-w-xl text-lg text-ink/80">
          <ShinyText text="Tell us what you need and pick a day. We will confirm your visit." color="#3b3210" shineColor="#ffffff" speed={4} />
        </p>
        <Magnet padding={60} magnetStrength={5}>
          <button type="button" onClick={onBook} className="btn btn-ink !px-8 !py-4 !text-base">
            Get In Touch With Us
          </button>
        </Magnet>
      </div>
    </section>
  )
}
