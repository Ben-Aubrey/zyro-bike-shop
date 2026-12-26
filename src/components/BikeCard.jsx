import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { renderBikeImage } from '../lib/stills'
import { Arrow } from './Arrow'

export default function BikeCard({ bike }) {
  const image = useMemo(
    () => renderBikeImage({ frameColor: bike.frameColor, angle: bike.angle }),
    [bike.frameColor, bike.angle],
  )

  return (
    <Link
      to={`/bikes/${bike.id}`}
      className="group block transition-transform duration-500 hover:-translate-y-1"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm bg-[radial-gradient(circle_at_50%_45%,#2b2a1c_0%,#15150f_75%)]">
        <img
          src={image}
          alt={`${bike.name} electric bike`}
          className="h-full w-full object-contain p-2 transition duration-700 ease-out group-hover:scale-[1.06] group-hover:-rotate-1"
        />
        <span
          className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-gold text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          aria-hidden="true"
        >
          <Arrow className="h-3.5 w-3.5" />
        </span>
        {bike.tag && (
          <span className="absolute top-3 left-3 rounded-full border border-white/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white/60">
            {bike.tag}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-medium tracking-wide text-white/90">{bike.name}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/40">
            {bike.series} / {bike.year}
          </p>
        </div>
        <span className="text-[13px] text-gold">{bike.price}</span>
      </div>
    </Link>
  )
}
