import { Link } from 'react-router-dom'
import { brand } from '../lib/data'
import Logo from './Logo'

const columns = [
  {
    title: 'Ride',
    links: [
      ['All bikes', '/bikes'],
      ['City', '/bikes'],
      ['Road', '/bikes'],
      ['Gravel', '/bikes'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About ZYRO', '/about'],
      ['Inspiration', '/inspiration'],
      ['Gallery', '/gallery'],
    ],
  },
  {
    title: 'Service',
    links: [
      ['Contact', '/contact'],
      ['Account', '/account'],
      ['Book a test ride', '/contact'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20">
        <div data-anim="stagger" className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo markClass="h-9 w-9" textClass="text-2xl tracking-[0.24em]" />
            <p className="mt-4 max-w-[34ch] text-[13px] leading-relaxed text-white/55">
              Electric bikes built in {brand.city}. Quiet power, standard parts and a frame that
              lasts ten years.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-white/35">
              {brand.address}
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow text-white/35">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-white/60">
                {column.links.map(([label, to]) => (
                  <li key={label + to}>
                    <Link
                      to={to}
                      className="inline-block transition hover:translate-x-1 hover:text-gold"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          data-anim="fade"
          className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.22em] text-white/50 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>© 2026 {brand.name} Bikes — {brand.tagline}</span>
          <span>Designed in {brand.city}</span>
        </div>
      </div>
    </footer>
  )
}
