import { Link, useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import BikeCard from '../components/BikeCard'
import SplitText from '../components/SplitText'
import { Arrow } from '../components/Arrow'
import { renderBikeImage } from '../lib/stills'
import { bikes } from '../lib/data'

export default function BikeDetail() {
  const { slug } = useParams()
  const bike = bikes.find((item) => item.id === slug)
  const [colorIndex, setColorIndex] = useState(0)

  const image = useMemo(() => {
    if (!bike) return ''
    const color = bike.colors[colorIndex]?.value || bike.frameColor
    return renderBikeImage({ frameColor: color, angle: bike.angle })
  }, [bike, colorIndex])

  const related = useMemo(
    () => (bike ? bikes.filter((item) => item.id !== bike.id).slice(0, 3) : []),
    [bike],
  )

  if (!bike) {
    return (
      <div className="mx-auto max-w-[1500px] px-5 pt-40 pb-24 md:px-10">
        <p className="eyebrow text-gold">Not found</p>
        <h1 className="mt-4 font-display text-4xl text-white">We cannot find that bike.</h1>
        <Link to="/bikes" className="mt-6 inline-block text-[11px] uppercase tracking-[0.2em] text-gold">
          Back to the range
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mx-auto max-w-[1500px] px-5 pt-24 md:px-10 md:pt-32">
        <Link
          to="/bikes"
          data-anim="fade"
          className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/40 transition hover:text-gold"
        >
          <Arrow className="h-3 w-3 transition group-hover:-translate-x-1 rotate-180" />
          All bikes
        </Link>
      </div>

      <section className="mx-auto grid max-w-[1500px] items-start gap-10 px-5 pt-8 pb-16 md:px-10 md:pt-10 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div data-anim="scale">
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm bg-[radial-gradient(circle_at_50%_45%,#2b2a1c_0%,#15150f_75%)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#ffd40014_0%,transparent_65%)]" />
            <img
              key={image}
              src={image}
              alt={`${bike.name} electric bike`}
              className="card-in h-full w-full object-contain p-4"
            />
            <span className="absolute top-4 left-4 rounded-full border border-white/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white/60">
              {bike.tag}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {bike.colors.map((color, index) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setColorIndex(index)}
                  aria-label={color.name}
                  aria-pressed={index === colorIndex}
                  className={`h-7 w-7 rounded-full border transition duration-300 hover:scale-110 ${
                    index === colorIndex ? 'scale-110 border-gold' : 'border-white/20 hover:border-white/50'
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
            <span key={colorIndex} className="page-enter text-[10px] uppercase tracking-[0.2em] text-white/40">
              {bike.colors[colorIndex]?.name}
            </span>
          </div>
        </div>

        <div>
          <p data-anim="fade" className="eyebrow text-gold">
            {bike.series} series — {bike.year}
          </p>
          <h1
            data-anim="chars"
            className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.94] tracking-[-0.02em] text-white"
          >
            <SplitText text={bike.name} />
          </h1>
          <p data-anim="up" data-delay="0.15" className="mt-4 max-w-[40ch] font-display text-[15px] leading-relaxed tracking-[0.02em] text-gold">
            {bike.tagline}
          </p>
          <p data-anim="up" data-delay="0.2" className="mt-5 max-w-[52ch] text-[14px] leading-relaxed text-white/55">
            {bike.copy}
          </p>

          <div data-anim="up" data-delay="0.25" className="mt-8 flex flex-wrap items-center gap-5">
            <span className="font-display text-2xl text-white">{bike.price}</span>
            <Link
              to="/contact"
              className="shine group inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-gold-soft"
            >
              Book a test ride
              <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <ul data-anim="stagger" className="mt-9 space-y-3 border-t border-white/10 pt-6">
            {bike.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[13px] leading-relaxed text-white/55">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>

          <dl data-anim="stagger" className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-white/10 pt-6">
            {bike.specs.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-3">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-white/35">{label}</dt>
                <dd className="text-[13px] font-medium text-white/80">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-soft">
        <div className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20">
          <p data-anim="fade" className="eyebrow text-white/35">Also in the range</p>
          <div data-anim="stagger" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <BikeCard key={item.id} bike={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
