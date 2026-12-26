import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import BikeCard from '../components/BikeCard'
import { Arrow } from '../components/Arrow'
import { bikes } from '../lib/data'

export default function Gallery() {
  return (
    <div>
      <PageHeader
        eyebrow="2026 collection"
        title="Product gallery"
        intro="Every model in the range. Side view, studio light, no tricks. Pick a bike to see the full build."
      />

      <section className="relative overflow-hidden bg-ink">
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gold/5 blur-3xl" />
        <div className="relative mx-auto max-w-[1500px] px-5 py-12 md:px-10 md:py-16">
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {bikes.map((bike, index) => (
              <div
                key={bike.id}
                data-anim="scale"
                data-delay={`${(index % 3) * 0.08}`}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-6 right-0 text-[10px] uppercase tracking-[0.2em] text-white/30"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <BikeCard bike={bike} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-soft">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
          <div data-anim="up">
            <p className="eyebrow text-gold">Studio</p>
            <h2 className="mt-3 max-w-[26ch] font-display text-[clamp(1.4rem,2.8vw,2.1rem)] leading-[1.1] text-white">
              Shot on the bench, not in a studio.
            </h2>
            <p className="mt-3 max-w-[46ch] text-[13px] leading-relaxed text-white/45">
              Every frame here is the real build. No mock ups, no added speed lines.
            </p>
          </div>
          <Link
            to="/bikes"
            data-anim="fade"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70 transition hover:border-gold hover:text-gold"
          >
            Open the range
            <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  )
}
