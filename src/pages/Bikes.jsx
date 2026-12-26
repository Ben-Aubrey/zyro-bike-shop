import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import BikeCard from '../components/BikeCard'
import { Arrow } from '../components/Arrow'
import { bikes, series } from '../lib/data'

const services = [
  ['Test ride', 'Book a one-hour ride at the Rotterdam workshop.'],
  ['Financing', 'Pay monthly over 24 or 36 months, no deposit.'],
  ['Delivery', 'Built, checked and delivered by our own drivers.'],
]

export default function Bikes() {
  const [active, setActive] = useState('All')
  const [sort, setSort] = useState('new')

  const list = useMemo(() => {
    const filtered = active === 'All' ? bikes : bikes.filter((bike) => bike.series === active)
    const sorted = [...filtered]
    if (sort === 'low') sorted.sort((a, b) => Number(a.price.replace(/\D/g, '')) - Number(b.price.replace(/\D/g, '')))
    if (sort === 'high') sorted.sort((a, b) => Number(b.price.replace(/\D/g, '')) - Number(a.price.replace(/\D/g, '')))
    return sorted
  }, [active, sort])

  return (
    <div>
      <PageHeader
        eyebrow={`${bikes.length} models`}
        title="The range"
        intro="Seven electric bikes. City, road and gravel. Same frame warranty, same workshop, same quiet motor family."
      />

      <section className="bg-ink">
        <div className="mx-auto max-w-[1500px] px-5 py-10 md:px-10 md:py-14">
          <div
            data-anim="fade"
            className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-wrap gap-2">
              {series.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActive(item)}
                  aria-pressed={active === item}
                  className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition duration-300 ${
                    active === item
                      ? 'scale-105 border-gold bg-gold text-ink'
                      : 'border-white/15 text-white/55 hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/40">
              <span aria-hidden="true">Sort</span>
              <select
                aria-label="Sort bikes"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="rounded-full border border-white/15 bg-ink px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-white/70 outline-none transition hover:border-gold/60 focus:border-gold"
              >
                <option value="new">Newest</option>
                <option value="low">Price, low to high</option>
                <option value="high">Price, high to low</option>
              </select>
            </div>
          </div>

          <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-white/50">
            {list.length} {list.length === 1 ? 'bike' : 'bikes'}
          </p>

          <div key={`${active}-${sort}`} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((bike, index) => (
              <div
                key={bike.id}
                className="card-in"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <BikeCard bike={bike} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-soft">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-14 md:grid-cols-[1fr_1.15fr] md:gap-16 md:px-10 md:py-20">
          <div data-anim="up">
            <p className="eyebrow text-gold">Buying a ZYRO</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.1] text-white">
              Ride first. Decide after.
            </h2>
            <p className="mt-4 max-w-[38ch] text-[13px] leading-relaxed text-white/50">
              Every model stands in the Rotterdam workshop, set to your size and charged for the
              road. Book an hour, take the long way back, then tell us what you think.
            </p>
            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold transition hover:text-gold-soft"
            >
              Book a test ride
              <Arrow className="h-3 w-3 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div data-anim="stagger" className="grid gap-8 sm:grid-cols-3">
            {services.map(([title, copy]) => (
              <div
                key={title}
                className="group border-t border-white/10 pt-4 transition hover:border-gold/60"
              >
                <p className="font-display text-[13px] tracking-[0.14em] text-gold transition group-hover:translate-x-1">
                  {title}
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
