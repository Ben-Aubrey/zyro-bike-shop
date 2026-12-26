import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import Hero from '../components/Hero'
import Showcase from '../components/Showcase'
import BikeCard from '../components/BikeCard'
import Marquee from '../components/Marquee'
import SplitText from '../components/SplitText'
import { Arrow } from '../components/Arrow'
import { bikes, brand, stories } from '../lib/data'
import { renderBikeImage } from '../lib/stills'

const pillars = [
  ['10 years', 'Frame warranty on every model, in writing.'],
  ['Standard parts', 'Bearings, brakes and cables from any good shop.'],
  ['One workshop', 'Every bike built and checked by the same team.'],
  ['No screen', 'You feel the speed. You do not read it.'],
]

export default function Home() {
  const featured = useMemo(() => bikes.slice(0, 3), [])

  const whyImage = useMemo(
    () => renderBikeImage({ frameColor: bikes[0].frameColor, angle: bikes[0].angle }),
    [],
  )

  const storyImages = useMemo(
    () =>
      stories.slice(0, 2).map((story, i) =>
        renderBikeImage({ frameColor: bikes[i].frameColor, angle: bikes[i].angle }),
      ),
    [],
  )

  return (
    <div>
      <Hero />
      <Showcase />

      <Marquee
        items={[
          'Silent power',
          'Open road',
          'Built in Rotterdam',
          '2026 range',
          'Seven bikes',
          'Ten year frame',
        ]}
      />

      <section className="border-b border-white/10 bg-ink">
        <div className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p data-anim="fade" className="eyebrow text-white/35">The 2026 range</p>
              <h2
                data-anim="chars"
                className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1] text-white"
              >
                <SplitText text="Seven bikes, three roads" />
              </h2>
            </div>
            <Link
              to="/bikes"
              data-anim="fade"
              className="group hidden shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/55 transition hover:text-gold sm:flex"
            >
              Full range
              <span className="transition group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
          </div>

          <div data-anim="stagger" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((bike) => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-white/10 bg-ink-soft">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
            <div>
              <p data-anim="fade" className="eyebrow text-gold">Why {brand.name}</p>
              <h2
                data-anim="chars"
                className="mt-4 max-w-[18ch] font-display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.02] text-white"
              >
                <SplitText text="Electric bikes with nothing to prove." />
              </h2>
              <p data-anim="up" data-delay="0.2" className="mt-5 max-w-[42ch] text-[14px] leading-relaxed text-white/50">
                {brand.name} builds quiet electric bikes in {brand.city}. No screens, no beeps. Power
                that waits for you and disappears when you do not need it.
              </p>
              <p data-anim="up" data-delay="0.28" className="mt-4 max-w-[42ch] text-[14px] leading-relaxed text-white/50">
                Every frame is welded, painted and tested in one workshop. Then we ride it home.
              </p>
              <Link
                to="/about"
                data-anim="fade"
                data-delay="0.36"
                className="group mt-7 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold"
              >
                Our workshop
                <span className="transition group-hover:translate-x-1">
                  <Arrow />
                </span>
              </Link>
            </div>

            <div
              data-anim="scale"
              className="relative overflow-hidden rounded-sm border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#2e2c1d_0%,#15150f_70%,#0c0c0a_100%)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,#ffd4001f_0%,transparent_55%)]" />
              <img
                src={whyImage}
                alt={`${bikes[0].name} electric bike`}
                className="float-slow relative h-full w-full object-contain p-6 md:p-9"
              />
              <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 md:inset-x-7">
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                  {bikes[0].name} — {bikes[0].series}
                </p>
                <p className="font-display text-[11px] tracking-[0.16em] text-gold">{bikes[0].price}</p>
              </div>
            </div>
          </div>

          <div
            data-anim="stagger"
            className="mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {pillars.map(([title, copy], index) => (
              <div
                key={title}
                className="group relative border-l border-white/10 pl-5 transition hover:border-gold"
              >
                <span className="font-display text-[10px] tracking-[0.2em] text-white/25 transition group-hover:text-gold">
                  0{index + 1}
                </span>
                <p className="mt-2 font-display text-[14px] tracking-[0.1em] text-white transition group-hover:translate-x-1 group-hover:text-gold">
                  {title}
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p data-anim="fade" className="eyebrow text-white/35">Journal</p>
              <h2
                data-anim="chars"
                className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1] text-white"
              >
                <SplitText text="From the workshop" />
              </h2>
            </div>
            <Link
              to="/inspiration"
              data-anim="fade"
              className="group hidden shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/55 transition hover:text-gold sm:flex"
            >
              All stories
              <span className="transition group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
          </div>

          <div data-anim="stagger" className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10">
            {stories.slice(0, 2).map((story, index) => (
              <Link
                key={story.id}
                to="/inspiration"
                className="group block border-t border-white/10 pt-5 transition hover:border-gold/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-[radial-gradient(circle_at_50%_45%,#2b2a1c_0%,#15150f_75%)]">
                  <img
                    src={storyImages[index]}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-contain p-3 transition duration-700 ease-out group-hover:scale-[1.06] group-hover:-rotate-1"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-ink/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
                    {story.category}
                  </span>
                  <span className="pointer-events-none absolute -bottom-4 right-2 font-display text-[5rem] leading-none text-white/5 select-none">
                    0{index + 1}
                  </span>
                </div>
                <p className="eyebrow mt-5 text-white/35">
                  {story.date} — {story.readTime}
                </p>
                <h3 className="mt-3 max-w-[26ch] font-display text-[clamp(1.2rem,2.2vw,1.7rem)] leading-[1.15] text-white transition group-hover:text-gold">
                  {story.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[13px] leading-relaxed text-white/50">
                  {story.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gold/70 transition group-hover:gap-3 group-hover:text-gold">
                  Read story <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-gold text-ink">
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-ink/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-[1500px] flex-col gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
          <h2
            data-anim="chars"
            className="max-w-[24ch] font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.05]"
          >
            <SplitText text="Ride one before you decide." />
          </h2>
          <div data-anim="up" data-delay="0.2" className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="shine group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold transition hover:bg-ink-soft"
            >
              Book a test ride
              <span className="transition group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
            <a
              href={`mailto:${brand.email}`}
              className="text-[11px] uppercase tracking-[0.2em] text-ink/70 underline underline-offset-4 transition hover:text-ink"
            >
              {brand.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
