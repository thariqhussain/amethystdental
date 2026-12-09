import { stats } from '../data/clinic'
import CountUp from './reactbits/CountUp'

export default function Stats() {
  return (
    <section aria-label="At a glance" className="bg-ink py-20 text-white">
      <div className="wrap">
        <dl className="grid gap-10 text-center sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-6xl font-medium text-gold sm:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} duration={2} mode="roll" />
              </dd>
              <dt className="mt-2 text-white/70">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
