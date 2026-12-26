export default function Marquee({ items, className = '' }) {
  const row = [...items, ...items, ...items, ...items, ...items, ...items]

  return (
    <div
      className={`marquee overflow-hidden border-y border-white/10 bg-ink py-4 text-white ${className}`}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 pr-8 text-[11px] uppercase tracking-[0.32em] text-white/45"
          >
            {item}
            <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
          </span>
        ))}
      </div>
    </div>
  )
}
