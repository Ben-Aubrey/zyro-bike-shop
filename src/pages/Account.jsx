import { Link } from 'react-router-dom'
import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { Arrow } from '../components/Arrow'
import { brand } from '../lib/data'

const benefits = [
  ['Service record', 'See every check and repair on your bike.'],
  ['Warranty papers', 'Your frame and battery papers, always to hand.'],
  ['Test rides', 'Book a ride and keep the dates in one list.'],
  ['Parts', 'Reorder the same tyres, pads and belts.'],
]

export default function Account() {
  const [mode, setMode] = useState('signin')

  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title={mode === 'signin' ? 'Welcome back' : 'Create an account'}
        intro="Keep your bike details, service dates and warranty papers in one place."
      />

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-14 md:grid-cols-[1fr_1fr] md:px-10 md:py-20 md:gap-20">
          <form
            key={mode}
            onSubmit={(event) => event.preventDefault()}
            className="card-in max-w-md"
            aria-label={mode === 'signin' ? 'Sign in' : 'Create account'}
          >
            <label className="block">
              <span className="eyebrow text-white/40">Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="your@email.com"
                className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-[14px] text-white transition-colors placeholder:text-white/25 focus:border-gold focus:outline-none"
              />
            </label>

            <label className="mt-8 block">
              <span className="eyebrow text-white/40">Password</span>
              <input
                type="password"
                name="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                required
                placeholder="••••••••"
                className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-[14px] text-white transition-colors placeholder:text-white/25 focus:border-gold focus:outline-none"
              />
            </label>

            {mode === 'signup' && (
              <label className="card-in mt-8 block">
                <span className="eyebrow text-white/40">Frame number</span>
                <input
                  type="text"
                  name="frame-number"
                  placeholder="ZYR-000-000"
                  className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-[14px] text-white transition-colors placeholder:text-white/25 focus:border-gold focus:outline-none"
                />
              </label>
            )}

            <button
              type="submit"
              className="shine group mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-gold-soft"
            >
              {mode === 'signin' ? 'Sign in' : 'Create account'}
              <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </button>

            <p className="mt-6 text-[12px] text-white/50">
              {mode === 'signin' ? 'New to ZYRO?' : 'Already have an account?'}{' '}
              <button
                type="button"
                onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                className="text-gold underline underline-offset-4 transition hover:text-gold-soft"
              >
                {mode === 'signin' ? 'Create an account' : 'Sign in'}
              </button>
            </p>
          </form>

          <div>
            <p data-anim="fade" className="eyebrow text-gold">With an account</p>
            <ul data-anim="stagger" className="mt-6 space-y-5">
              {benefits.map(([title, copy]) => (
                <li key={title} className="group border-t border-white/10 pt-4 transition hover:border-gold/60">
                  <p className="text-[13px] font-medium text-white/85 transition group-hover:text-gold">
                    {title}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/45">{copy}</p>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[12px] leading-relaxed text-white/50">
              Need help with an order? Write to{' '}
              <a href={`mailto:${brand.email}`} className="text-gold underline underline-offset-4">
                {brand.email}
              </a>{' '}
              or call {brand.phone}.
            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/55 transition hover:text-gold"
            >
              Book a test ride instead
              <Arrow className="h-3 w-3 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
