import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Clock, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'

const points = [
  {
    number: '01',
    tag: 'STERILIZATION PROTOCOL',
    icon: ShieldCheck,
    title: 'Hygiene first',
    text: 'Sterilized instruments and strict clinical safety protocols maintained for every single visit.',
  },
  {
    number: '02',
    tag: 'CONTEMPORARY CARE',
    icon: Sparkles,
    title: 'Modern & gentle',
    text: 'Contemporary dental equipment and conservative techniques chosen specifically for comfort.',
  },
  {
    number: '03',
    tag: 'PATIENT-FIRST ROOMS',
    icon: HeartHandshake,
    title: 'Comfort-led care',
    text: 'Calm rooms, unhurried conversations and clear step-by-step explanations before treatment begins.',
  },
  {
    number: '04',
    tag: 'ZERO-RUSH VISITS',
    icon: Clock,
    title: 'Respect for time',
    text: 'Organised appointment scheduling that keeps waits short and makes every clinic visit smooth.',
  },
]

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  })

  // Editorial horizontal glide on desktop as the user scrolls past the section
  const desktopX = useTransform(smoothProgress, [0.12, 0.88], ['3%', '-16%'])
  const railScaleX = useTransform(smoothProgress, [0.12, 0.88], [0.18, 1])

  return (
    <section ref={sectionRef} className="pb-24">
      <div className="page-container flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> WHY MINT DENTAL
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
            Built around your comfort.
          </h2>
        </div>

        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6d9483]">
          <span className="hidden lg:inline">Scroll to glide</span>
          <span className="lg:hidden">Swipe horizontally</span>
          <ArrowRight size={14} />
        </p>
      </div>

      {/* Desktop: Editorial scroll-linked horizontal track (no static boxes) */}
      <div className="mt-10 hidden overflow-hidden border-y border-[#dcebe2] bg-gradient-to-r from-[#f1f9f4]/70 via-white/80 to-[#edf7f1]/70 py-10 lg:block">
        <motion.div
          style={prefersReducedMotion ? undefined : { x: desktopX }}
          className="flex w-[118%] items-stretch"
        >
          {points.map(({ number, tag, icon: Icon, title, text }) => (
            <article
              key={number}
              className="group relative flex min-w-[24%] flex-1 flex-col justify-between border-l border-[#d8eae0] px-8 py-3 first:border-l-0"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-6xl font-extrabold leading-none tracking-[-.06em] text-[#cde5d7] transition-colors duration-300 group-hover:text-[#78ba9c]">
                  {number}
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#e7f4ec] text-[#397b60] transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-[#397b60] group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
              </div>

              <div className="mt-8">
                <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#6d9a85]">
                  {tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1b4034]">
                  {title}
                </h3>
                <p className="mt-2.5 max-w-xs text-sm leading-7 text-[#678277]">{text}</p>
              </div>
            </article>
          ))}
        </motion.div>

        {/* Live scroll-linked progress rail */}
        <div className="page-container mt-8">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#dfeee5]">
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-[#4b9578] to-[#80c2a4]"
              style={{ scaleX: prefersReducedMotion ? 1 : railScaleX }}
            />
          </div>
        </div>
      </div>

      {/* Tablet & Mobile: Touch-friendly horizontal editorial swipe strip */}
      <div className="mt-8 lg:hidden">
        <div className="hide-scrollbar flex snap-x snap-mandatory gap-0 overflow-x-auto border-y border-[#dcebe2] bg-white/80 px-4 py-7">
          {points.map(({ number, tag, icon: Icon, title, text }) => (
            <article
              key={number}
              className="flex w-[80vw] max-w-[310px] shrink-0 snap-start flex-col justify-between border-l border-[#ddece3] px-5 py-1 first:border-l-0"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-5xl font-extrabold leading-none tracking-[-.06em] text-[#cde5d7]">
                  {number}
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#e7f4ec] text-[#397b60]">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
              </div>

              <div className="mt-6">
                <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#6d9a85]">
                  {tag}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#1b4034]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#678277]">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
