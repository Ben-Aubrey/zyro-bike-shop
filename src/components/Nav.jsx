import { Link, NavLink } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { brand } from '../lib/data'
import { Arrow } from './Arrow'
import Search from './Search'
import Logo from './Logo'

const links = [
  { to: '/bikes', label: 'Bikes' },
  { to: '/inspiration', label: 'Inspiration' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const barRef = useRef(null)
  const lastScroll = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      }
      if (Math.abs(y - lastScroll.current) > 6) {
        setHidden(y > 260 && y > lastScroll.current)
        lastScroll.current = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `relative transition hover:text-gold ${isActive ? 'text-gold' : 'text-white/70'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-md transition-transform duration-500 ${
        hidden && !open && !searchOpen ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-6 px-5 md:h-[72px] md:px-10"
      >
        <ul className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.24em] sm:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          className="group transition hover:opacity-80"
          aria-label={`${brand.name} home`}
        >
          <Logo markClass="h-7 w-7 md:h-8 md:w-8" textClass="text-lg md:text-xl" />
        </Link>

        <div className="flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.24em] text-white/70">
          <NavLink to="/account" className="hidden transition hover:text-gold sm:block">
            Account
          </NavLink>
          <Link
            to="/contact"
            className="shine group hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink transition hover:bg-gold-soft md:flex"
          >
            Contact us
            <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </Link>
          <div className="hidden xl:block">
            <Search />
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchOpen((value) => !value)
              setOpen(false)
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:text-gold xl:hidden"
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            aria-controls="nav-search"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen((value) => !value)
              setSearchOpen(false)
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:text-gold sm:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {searchOpen && (
        <div id="nav-search" className="border-t border-white/10 bg-ink/95 px-5 py-4 xl:hidden">
          <Search variant="bar" onNavigate={() => setSearchOpen(false)} />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-px bg-transparent">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-gold" />
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink/95 px-5 py-4 sm:hidden">
          <ul className="flex flex-col gap-3 text-[11px] uppercase tracking-[0.24em]">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} onClick={() => setOpen(false)} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/account" onClick={() => setOpen(false)} className={linkClass}>
                Account
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={() => setOpen(false)} className={linkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
