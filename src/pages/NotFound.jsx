import { Link } from 'react-router-dom'
import SplitText from '../components/SplitText'
import { Arrow } from '../components/Arrow'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1500px] flex-col justify-center px-5 pt-32 pb-24 md:px-10">
      <p data-anim="fade" className="eyebrow text-gold">404</p>
      <h1
        data-anim="chars"
        className="mt-4 max-w-[18ch] font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] text-white"
      >
        <SplitText text="This road goes nowhere." />
      </h1>
      <p data-anim="up" data-delay="0.2" className="mt-5 max-w-[44ch] text-[14px] leading-relaxed text-white/50">
        The page you asked for is not here. Try the range, or go back to the start.
      </p>
      <div data-anim="stagger" className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/"
          className="shine inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-gold-soft"
        >
          Back home
        </Link>
        <Link
          to="/bikes"
          className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/55 transition hover:text-gold"
        >
          See all bikes
          <span className="transition group-hover:translate-x-1">
            <Arrow className="h-3 w-3" />
          </span>
        </Link>
      </div>
    </section>
  )
}
