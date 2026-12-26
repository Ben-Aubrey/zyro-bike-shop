import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { renderBikeImage } from '../lib/stills'
import { Arrow, Chevron } from './Arrow'
import { showcaseModels } from '../lib/data'

gsap.registerPlugin(ScrollTrigger)

export default function Showcase() {
  const sectionRef = useRef(null)
  const [index, setIndex] = useState(0)
  const model = showcaseModels[index]

  const images = useMemo(
    () =>
      showcaseModels.map((item) =>
        renderBikeImage({ frameColor: item.frameColor, angle: item.angle }),
      ),
    [],
  )

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('[data-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
      })
    }, sectionRef)

    return () => context.revert()
  }, [])

  const step = (direction) => {
    setIndex((current) => {
      const next = current + direction
      if (next < 0) return showcaseModels.length - 1
      if (next >= showcaseModels.length) return 0
      return next
    })
  }

  return (
    <section id="showcase" ref={sectionRef} className="bg-paper text-ink">
      <div className="mx-auto max-w-[1500px] px-5 pt-20 pb-16 md:px-10 md:pt-28 md:pb-24">
        <div className="mb-10 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-ink/45">
          <span data-reveal>Select bike</span>
          <span data-reveal>ZYRO / 01 — {String(index + 1).padStart(2, '0')}</span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p data-reveal className="eyebrow mb-3 text-amber">{model.series} series</p>
            <h2
              data-reveal
              className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.92] tracking-[-0.02em]"
            >
              {model.name}
            </h2>
            <p data-reveal className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink/65">
              {model.copy}
            </p>

            <dl data-reveal className="mt-9 grid max-w-md grid-cols-2 gap-x-10 gap-y-3 border-t border-ink/12 pt-6">
              {model.specs.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-ink/40">{label}</dt>
                  <dd className="text-[13px] font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div data-reveal className="mt-9 flex flex-wrap items-center gap-6">
              <span className="font-display text-2xl tracking-tight">{model.price}</span>
              <Link
                to={`/bikes/${model.id}`}
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-ink hover:text-gold"
              >
                View model
                <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div data-reveal className="relative">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm bg-[radial-gradient(circle_at_50%_45%,#fdfcf7_0%,#eae7dc_70%,#ded9c9_100%)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(255,212,0,0.18)_0%,transparent_60%)]" />
              <img
                key={model.id}
                src={images[index]}
                alt={`${model.name} electric bike, side view`}
                className="card-in relative h-full w-full object-contain p-4"
              />
            </div>

            <div className="absolute inset-y-0 right-2 hidden flex-col justify-between py-2 md:flex">
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next bike"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition hover:scale-110 hover:border-ink hover:text-ink"
              >
                <Chevron className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous bike"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition hover:border-ink hover:text-ink"
              >
                <Chevron dir="left" className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {showcaseModels.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(itemIndex)}
                    aria-label={`Show ${item.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      itemIndex === index ? 'w-7 bg-ink' : 'w-1.5 bg-ink/25'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="ml-3 flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition hover:border-ink hover:text-ink md:hidden"
                  aria-label="Next bike"
                >
                  <Chevron className="h-3 w-3" />
                </button>
              </div>
              <span className="text-[10px] uppercase tracking-[0.28em] text-ink/40">Discover more</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
