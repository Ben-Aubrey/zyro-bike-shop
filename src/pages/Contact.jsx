import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { Arrow } from '../components/Arrow'
import { brand, faqs } from '../lib/data'

export default function Contact() {
  return (
    <div>
      <PageHeader
        eyebrow="Come by"
        title="Talk to the workshop"
        intro="Book a test ride, ask about a size or bring a bike in for a check. A person answers, not a form robot."
      />

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-14 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-20 md:gap-16">
          <form
            onSubmit={(event) => event.preventDefault()}
            data-anim="stagger"
            className="max-w-lg"
            aria-label="Contact form"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow text-white/40">Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-[14px] text-white transition-colors placeholder:text-white/25 focus:border-gold focus:outline-none"
                />
              </label>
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
            </div>

            <label className="mt-8 block">
              <span className="eyebrow text-white/40">What is this about?</span>
              <select
                name="topic"
                className="mt-2 w-full border-b border-white/20 bg-ink pb-3 text-[14px] text-white transition-colors focus:border-gold focus:outline-none"
                defaultValue="test-ride"
              >
                <option value="test-ride">Book a test ride</option>
                <option value="order">An order</option>
                <option value="service">Service and repairs</option>
                <option value="press">Press and partners</option>
              </select>
            </label>

            <label className="mt-8 block">
              <span className="eyebrow text-white/40">Message</span>
              <textarea
                rows="4"
                name="message"
                placeholder="Which bike, which day?"
                className="mt-2 w-full resize-none border-b border-white/20 bg-transparent pb-3 text-[14px] text-white transition-colors placeholder:text-white/25 focus:border-gold focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="shine group mt-9 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-gold-soft"
            >
              Send message
              <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </button>
            <p className="mt-4 text-[11px] text-white/45">
              We answer within one working day. This preview does not send the message.
            </p>
          </form>

          <aside data-anim="stagger">
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-gold">Workshop</p>
              <p className="mt-3 text-[14px] leading-relaxed text-white/70">{brand.address}</p>
              <p className="mt-2 text-[13px] text-white/45">{brand.hours}</p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="eyebrow text-white/40">Direct</p>
              <a
                href={`mailto:${brand.email}`}
                className="mt-3 block text-[14px] text-gold underline underline-offset-4 transition hover:text-gold-soft"
              >
                {brand.email}
              </a>
              <p className="mt-2 text-[13px] text-white/45">{brand.phone}</p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="eyebrow text-white/40">Getting here</p>
              <p className="mt-3 text-[13px] leading-relaxed text-white/45">
                Metro D to Rijnhaven, then four minutes on foot. Bike parking at the door. Car
                parking in the garage on Piekstraat.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-sm border border-white/10 bg-ink-soft">
              <iframe
                title="Map: ZYRO workshop, Piekstraat 42, Rotterdam"
                src="https://www.openstreetmap.org/export/embed.html?bbox=4.4790%2C51.9005%2C4.4960%2C51.9115&layer=mapnik&marker=51.9059%2C4.4874"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[260px] w-full border-0 grayscale-[35%]"
              />
              <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                  {brand.address}
                </span>
                <div className="flex shrink-0 items-center gap-4">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=51.9059,4.4874"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold transition hover:text-gold-soft"
                  >
                    Directions
                    <Arrow className="h-3 w-3 transition group-hover:translate-x-1" />
                  </a>
                  <a
                    href="https://www.openstreetmap.org/?mlat=51.9059&mlon=4.4874#map=17/51.9059/4.4874"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] uppercase tracking-[0.22em] text-white/45 transition hover:text-gold"
                  >
                    Larger map
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-soft">
        <div className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20">
          <p data-anim="fade" className="eyebrow text-white/35">Before you write</p>
          <div data-anim="stagger" className="mt-8 grid gap-8 sm:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <div key={question} className="border-t border-white/10 pt-4">
                <h3 className="text-[13px] font-medium text-white/85">{question}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">{answer}</p>
              </div>
            ))}
          </div>
          <Link
            to="/bikes"
            data-anim="fade"
            className="group mt-12 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/55 transition hover:text-gold"
          >
            Or look at the range first
            <Arrow className="h-3 w-3 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  )
}
