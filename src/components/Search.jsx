import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { searchSite } from '../lib/search'

export default function Search({ variant = 'inline', onNavigate }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const wrapRef = useRef(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const results = searchSite(query)
  const show = open && query.trim().length > 0

  useEffect(() => {
    if (!show) return
    const onDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [show])

  useEffect(() => {
    if (variant === 'bar') inputRef.current?.focus()
  }, [variant])

  const close = () => {
    setOpen(false)
    setQuery('')
    onNavigate?.()
  }

  const onChange = (event) => {
    setQuery(event.target.value)
    setActive(0)
    setOpen(true)
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      setOpen(false)
      return
    }
    if (!results.length) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => (index + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => (index - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const picked = results[Math.min(active, results.length - 1)]
      navigate(picked.path)
      close()
    }
  }

  const panel =
    variant === 'bar'
      ? 'left-0 right-0 w-full'
      : 'right-0 w-[360px]'

  return (
    <div ref={wrapRef} className={variant === 'bar' ? 'relative w-full' : 'relative w-44'}>
      <div className="flex items-center gap-2 rounded-full border border-white/20 px-3 transition focus-within:border-gold">
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0 text-white/45" aria-hidden="true">
          <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={onChange}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search"
          aria-label="Search bikes, journal stories and FAQs"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2 text-[12px] text-white placeholder:text-white/45 focus:outline-none"
        />
      </div>

      {show && (
        <div
          className={`absolute top-full z-50 mt-3 overflow-hidden rounded-md border border-white/15 bg-ink-soft shadow-2xl shadow-black/50 ${panel}`}
        >
          <p role="status" className="eyebrow border-b border-white/10 px-4 py-3 text-white/50">
            {results.length === 0
              ? 'No matches'
              : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
          </p>
          {results.length > 0 && (
            <ul className="max-h-[60vh] overflow-y-auto">
              {results.map((item, index) => (
                <li key={item.id} className="border-b border-white/5 last:border-b-0">
                  <Link
                    to={item.path}
                    onClick={close}
                    onMouseEnter={() => setActive(index)}
                    className={`flex items-baseline justify-between gap-4 px-4 py-3 transition ${
                      index === active ? 'bg-white/5 text-gold' : 'text-white/80 hover:bg-white/5'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[13px]">{item.title}</span>
                      <span className="mt-1 block truncate text-[11px] text-white/45">
                        {item.detail}
                      </span>
                    </span>
                    <span className="eyebrow shrink-0 text-white/35">{item.type}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
