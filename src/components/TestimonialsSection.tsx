import { useState, type CSSProperties } from 'react'
import { Pause, Play, Quote } from 'lucide-react'
import { testimonials } from '../data/site'

// Repeat twice per marquee group so wide 1440px+ viewports stay seamlessly filled
const marqueeItems = [...testimonials, ...testimonials]

export default function TestimonialsSection() {
  const [paused, setPaused] = useState(false)

  const renderGroup = (groupKey: string, isDuplicate = false) => (
    <div
      key={groupKey}
      aria-hidden={isDuplicate || undefined}
      className="flex shrink-0 items-stretch gap-5 pr-5"
    >
      {marqueeItems.map((item, idx) => (
        <article
          key={`${groupKey}-${item.name}-${idx}`}
          className="flex w-[300px] shrink-0 flex-col justify-between rounded-[2rem] border border-[#dcebe2] bg-gradient-to-br from-white/95 via-[#f9fdfb]/95 to-[#eef7f1]/90 p-6 shadow-[0_22px_50px_-42px_rgba(24,59,50,0.4)] transition-transform duration-300 hover:-translate-y-1 sm:w-[385px]"
        >
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={item.photo}
                  alt={item.alt}
                  loading="lazy"
                  className="size-14 rounded-2xl border border-[#e3efe7] object-cover"
                />
                <div>
                  <p className="font-display text-sm font-bold text-[#1d4235]">
                    {item.name}
                  </p>
                  <span className="demo-pill mt-1">DEMO REVIEW</span>
                </div>
              </div>
              <Quote size={22} className="shrink-0 text-[#9fd1b8]" />
            </div>

            <p className="mt-5 text-sm leading-7 text-[#557063]">“{item.quote}”</p>
          </div>
        </article>
      ))}
    </div>
  )

  return (
    <section className="pb-24">
      <div className="page-container flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> PATIENT EXPERIENCES
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
            Words we hope to earn.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="demo-pill w-fit">DEMO REVIEWS · FICTIONAL</span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? 'Resume patient reviews scroll' : 'Pause patient reviews scroll'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e7dd] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#356b54] transition hover:border-[#9ecbb5] hover:bg-[#edf7f1]"
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            {paused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>

      {/* Calm infinite auto-scrolling horizontal marquee with soft edge fades */}
      <div className="marquee-viewport mt-10 py-2">
        <div
          className={`marquee-track gap-0 ${paused ? 'is-paused' : ''}`}
          style={{ '--marquee-duration': '46s' } as CSSProperties}
        >
          {renderGroup('primary', false)}
          {renderGroup('duplicate', true)}
        </div>
      </div>

      <p className="page-container mt-6 text-center text-xs text-[#8aa198]">
        Hover any card to pause · Fictional demo reviews with AI-generated portraits — no real patient data or ratings. Approved testimonials will replace these before launch.
      </p>
    </section>
  )
}
