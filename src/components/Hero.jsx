import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BikeCanvas from './BikeCanvas'
import { Arrow, Chevron } from './Arrow'
import { brand, heroModels } from '../lib/data'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const wordRef = useRef(null)
  const captionRef = useRef(null)
  const barRef = useRef(null)
  const progressRef = useRef(0)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const model = heroModels[index]
  const previous = heroModels[Math.max(0, index - 1)]

  const step = (direction) => {
    const section = sectionRef.current
    if (!section) return
    const next = Math.max(0, Math.min(heroModels.length - 1, index + direction))
    const segment = (section.offsetHeight - window.innerHeight) / heroModels.length
    window.scrollTo({ top: section.offsetTop + segment * next, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.from('[data-hero-fade]', {
        y: 18,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.15,
      })
    }

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const progress = self.progress
        progressRef.current = progress
        if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
        if (wordRef.current) {
          wordRef.current.style.transform = `translate3d(${-40 * progress}px, ${-80 * progress}px, 0)`
        }
        if (captionRef.current) {
          captionRef.current.style.opacity = String(1 - progress * 0.55)
        }
        const next = Math.min(heroModels.length - 1, Math.floor(progress * heroModels.length))
        setIndex((current) => (current === next ? current : next))
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <section id="top" ref={sectionRef} className="relative h-[320vh] bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#36331c_0%,#14140f_52%,#080806_100%)]" />

        <div className="absolute inset-x-0 top-20 z-10 flex justify-center">
          <span data-hero-fade className="eyebrow text-white/35">{brand.tagline}</span>
        </div>

        <h1
          ref={wordRef}
          className="pointer-events-none absolute top-[24vh] left-0 z-10 pl-5 font-display text-[clamp(4.5rem,13vw,13rem)] leading-[0.8] tracking-[-0.03em] text-gold select-none md:top-[22vh] md:pl-10"
        >
          {[...brand.name].map((char, charIndex) => (
            <span key={charIndex} className="anim-char">
              {char}
            </span>
          ))}
        </h1>
        <div className="pointer-events-none absolute top-[46vh] left-0 z-10 h-64 w-64 -translate-x-1/3 rounded-full bg-gold/10 blur-3xl" />

        <BikeCanvas
          progressRef={progressRef}
          color={model.frameColor}
          paused={paused}
          className="absolute inset-0 z-20 h-full w-full"
        />

        {/* year markers */}
        <div className="pointer-events-none absolute bottom-[24vh] left-0 z-20 flex w-10 justify-center md:w-16">
          <span className="eyebrow rotate-180 text-white/30 [writing-mode:vertical-rl]">{previous.year}</span>
        </div>
        <div className="pointer-events-none absolute top-[38vh] right-0 z-20 flex w-10 justify-center md:w-16">
          <span className="eyebrow text-white/60 [writing-mode:vertical-rl]">{model.year}</span>
        </div>

        <div ref={captionRef} data-hero-fade className="absolute inset-x-0 bottom-[25vh] z-30 flex flex-col items-center gap-3">
          <div className="flex w-full max-w-[520px] items-center gap-4 px-6">
            <span className="h-px flex-1 bg-white/15" />
            <span className="eyebrow text-white/45">{model.series} series</span>
            <span className="h-px flex-1 bg-white/15" />
          </div>
          <p className="font-display text-sm tracking-[0.42em] text-gold">{model.name}</p>
        </div>

        <a
          href="#showcase"
          className="group absolute bottom-[14vh] left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/20 py-1.5 pr-1.5 pl-6 backdrop-blur-sm transition hover:border-gold/70 hover:shadow-[0_0_30px_rgba(255,212,0,0.25)]"
        >
          <span className="eyebrow text-white/80">Explore bike</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink transition group-hover:bg-white">
            <Arrow className="h-4 w-4" />
          </span>
        </a>

        <div className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-5 px-5 py-5 md:px-10">
          <div
            aria-hidden="true"
            className="flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-white/45"
          >
            <span>IG</span>
            <span>YT</span>
            <span>FB</span>
          </div>
          <div className="h-px flex-1 bg-white/12">
            <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-gold" />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous bike"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white/50 transition hover:border-gold hover:text-gold"
            >
              <Chevron dir="left" className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next bike"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white/50 transition hover:border-gold hover:text-gold"
            >
              <Chevron className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/45 transition hover:text-gold"
            aria-pressed={paused}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden="true">
              {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM14 5h4v14h-4z" />}
            </svg>
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  )
}
