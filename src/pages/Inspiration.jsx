import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Marquee from '../components/Marquee'
import SplitText from '../components/SplitText'
import { stories } from '../lib/data'

export default function Inspiration() {
  const [openId, setOpenId] = useState(stories[0].id)
  const featured = stories[0]

  return (
    <div>
      <PageHeader
        eyebrow="Journal"
        title="Inspiration"
        intro="Routes, technique and notes from the workshop. Written by the people who build and ride the bikes."
      />

      <section className="bg-ink">
        <div className="mx-auto max-w-[1500px] px-5 py-12 md:px-10 md:py-16">
          <article className="grid gap-8 border-b border-white/10 pb-12 md:grid-cols-[1.1fr_1fr] md:gap-14">
            <div
              data-anim="mask"
              className="relative flex min-h-[240px] items-end overflow-hidden rounded-sm bg-[linear-gradient(150deg,#2b2a1c_0%,#16160f_55%,#0c0c0a_100%)] p-8"
            >
              <div className="float-slow pointer-events-none absolute -top-10 -right-4 font-display text-[9rem] leading-none text-white/5 select-none">
                01
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,#ffd4001a_0%,transparent_60%)]" />
              <p className="eyebrow relative text-gold">Featured — {featured.category}</p>
            </div>
            <div>
              <p data-anim="fade" className="eyebrow text-white/35">
                {featured.date} — {featured.readTime}
              </p>
              <h2
                data-anim="chars"
                className="mt-4 max-w-[24ch] font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.05] text-white"
              >
                <SplitText text={featured.title} />
              </h2>
              <p data-anim="up" data-delay="0.15" className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-white/55">
                {featured.excerpt}
              </p>
              <p data-anim="up" data-delay="0.25" className="mt-4 max-w-[52ch] text-[13px] leading-relaxed text-white/40">
                {featured.body}
              </p>
            </div>
          </article>

          <div data-anim="stagger" className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {stories.slice(1).map((story) => (
              <article
                key={story.id}
                className="group border-t border-white/10 pt-5 transition hover:border-gold/60"
              >
                <p className="eyebrow text-white/45">
                  {story.category} — {story.readTime}
                </p>
                <h3 className="mt-3 font-display text-[1.15rem] leading-[1.2] text-white transition group-hover:text-gold">
                  {story.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-white/50">{story.excerpt}</p>
                <button
                  type="button"
                  onClick={() => setOpenId(openId === story.id ? '' : story.id)}
                  className="group/btn mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gold"
                >
                  {openId === story.id ? 'Close' : 'Read more'}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`h-3 w-3 transition-transform duration-300 ${openId === story.id ? 'rotate-180' : ''}`}
                  >
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {openId === story.id && (
                  <p className="card-in mt-3 border-l border-gold/40 pl-4 text-[12.5px] leading-relaxed text-white/45">
                    {story.body}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <Marquee
        items={['Routes', 'Technique', 'Workshop notes', 'City riding', 'Long weekends']}
      />

      <section className="bg-ink-soft">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
          <div data-anim="up">
            <p className="eyebrow text-gold">Newsletter</p>
            <h2 className="mt-3 max-w-[26ch] font-display text-[clamp(1.4rem,2.8vw,2.1rem)] leading-[1.1] text-white">
              One story a month. No offers.
            </h2>
          </div>
          <form
            onSubmit={(event) => event.preventDefault()}
            data-anim="fade"
            className="group flex w-full max-w-md items-center gap-3 border-b border-white/20 pb-2 transition focus-within:border-gold"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-white placeholder:text-white/25 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-gold transition group-focus-within:translate-x-1"
            >
              Sign up
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
