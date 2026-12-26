import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SplitText from '../components/SplitText'
import { Arrow } from '../components/Arrow'
import { brand, milestones, values } from '../lib/data'

const stats = [
  ['12,400', 12400, 'bikes on the road'],
  ['8', 8, 'people in the workshop'],
  ['12', 12, 'countries delivered'],
  ['10', 10, 'years of frame warranty'],
]

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="The workshop"
        title="Built quiet, in Rotterdam"
        intro={`${brand.name} started with two frames and one bench in ${brand.founded}. We still build every bike in the same building.`}
      />

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-14 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-20 md:gap-16">
          <div>
            <h2
              data-anim="chars"
              className="max-w-[22ch] font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.05] text-white"
            >
              <SplitText text="We take parts away until only the ride is left." />
            </h2>
            <div data-anim="stagger" className="mt-6 space-y-4 text-[14px] leading-relaxed text-white/55">
              <p>
                An electric bike carries a motor, a battery and a lot of wires. Most makers add a
                screen to explain it. We went the other way. The battery hides inside the frame, the
                motor hides in the crank and the display is gone.
              </p>
              <p>
                What is left is a bike that feels like a bike. You hear the tyres, not the motor. You
                arrive with a dry shirt. You stop at a light and nobody turns to look.
              </p>
              <p>
                Every frame is welded, painted and built by eight people in Rotterdam. We service what
                we sell, and we sell parts to any workshop that asks.
              </p>
            </div>
          </div>

          <dl data-anim="stagger" className="grid gap-6 sm:grid-cols-2">
            {stats.map(([value, count, label]) => (
              <div key={label} className="group border-t border-white/10 pt-4 transition hover:border-gold/60">
                <dt
                  data-anim="count"
                  data-count={count}
                  data-delay="0.15"
                  className="font-display text-2xl text-gold"
                >
                  {value}
                </dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/40">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-soft">
        <div className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20">
          <p data-anim="fade" className="eyebrow text-gold">What we hold to</p>
          <div data-anim="stagger" className="mt-8 grid gap-8 md:grid-cols-3">
            {values.map(([title, copy], index) => (
              <div key={title} className="group border-t border-white/10 pt-5 transition hover:border-gold/60">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 transition group-hover:text-gold/60">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-lg tracking-[0.06em] text-white transition group-hover:text-gold">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/50">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20">
          <p data-anim="fade" className="eyebrow text-white/35">Ten years</p>
          <ol data-anim="stagger" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map(([year, copy]) => (
              <li key={year} className="group border-t border-white/10 pt-4 transition hover:border-gold/60">
                <p className="font-display text-lg text-gold transition group-hover:tracking-[0.08em]">
                  {year}
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-gold text-ink">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-ink/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-[1500px] flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10">
          <h2
            data-anim="chars"
            className="max-w-[26ch] font-display text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.08]"
          >
            <SplitText text="Come and see the bench." />
          </h2>
          <Link
            to="/contact"
            data-anim="up"
            className="shine group inline-flex w-fit items-center gap-3 rounded-full bg-ink px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
          >
            Visit the workshop
            <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  )
}
