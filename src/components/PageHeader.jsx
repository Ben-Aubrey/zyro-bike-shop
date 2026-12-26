import SplitText from './SplitText'

export default function PageHeader({ eyebrow, title, intro, children }) {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto max-w-[1500px] px-5 pt-32 pb-12 md:px-10 md:pt-40 md:pb-16">
        {eyebrow && (
          <p data-anim="fade" className="eyebrow mb-5 text-gold">
            {eyebrow}
          </p>
        )}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h1
            data-anim="chars"
            className="max-w-[16ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-[-0.02em] text-gold"
          >
            <SplitText text={title} />
          </h1>
          {intro && (
            <p
              data-anim="up"
              data-delay="0.25"
              className="max-w-[42ch] text-[14px] leading-relaxed text-white/55"
            >
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </header>
  )
}
