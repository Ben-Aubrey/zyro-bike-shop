import { brand } from '../lib/data'

function Mark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14.9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10.5 10.8h11L10.5 21.2h11"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

export default function Logo({ markClass = 'h-7 w-7', textClass = 'text-lg md:text-xl' }) {
  return (
    <span className="flex items-center gap-2.5 text-gold">
      <Mark className={`shrink-0 ${markClass}`} />
      <span className={`font-display tracking-[0.28em] ${textClass}`}>{brand.name}</span>
    </span>
  )
}
