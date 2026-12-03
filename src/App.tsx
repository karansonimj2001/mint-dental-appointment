import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowRight, MessageCircle, Pause, Phone, Play, ShieldCheck, Sparkles, Star } from 'lucide-react'
import Navbar from './components/Navbar'
import SharedDentalScene from './three/SharedDentalScene'
import DoctorsSection from './components/DoctorsSection'
import WhyChooseUs from './components/WhyChooseUs'
import GallerySection from './components/GallerySection'
import TestimonialsSection from './components/TestimonialsSection'
import FaqSection from './components/FaqSection'
import DentalServices, { SupportingTreatments } from './components/DentalServices'
import Preloader from './components/Preloader'
import DentalConcernFinder from './components/dental-finder/DentalConcernFinder'
import AppointmentForm from './components/dental-finder/AppointmentForm'
import { assetUrl, IMAGES } from './data/site'
import { loadDentalAsset } from './three/assetCache'
import {
  INITIAL_CONSULTATION_DATA,
  type ConsultationData,
  type SubmittedAppointmentRequest,
} from './types/consultation'

const trustPoints = [
  { icon: ShieldCheck, label: 'Patient-first care' },
  { icon: Sparkles, label: 'Modern treatments' },
  { icon: Star, label: 'Comfort-focused visits' },
]

const introPillars = [
  ['01', 'Care built around you', 'A welcoming experience with clear guidance at every step.'],
  ['02', 'Modern by design', 'Thoughtful treatment options supported by modern dental technology.'],
  ['03', 'Comfort comes first', 'A calm, friendly environment designed around patient comfort.'],
] as const

const introMarqueeItems = [...introPillars, ...introPillars]

const ASSET_URLS = [
  assetUrl('models/stethoscope.glb'),
  assetUrl('models/tooth.glb'),
  assetUrl('models/dental-handpiece.glb'),
]

type BootPhase = 'loading' | 'revealing' | 'ready'

/**
 * Boot sequence: downloads the three GLB assets through the shared
 * three.js GLTF cache (so the Canvas never downloads them twice),
 * keeps the loader up for a minimum beat, then reveals the page.
 * The handpiece (largest asset) never blocks the reveal for more than 9s.
 */
function useBootSequence() {
  const [phase, setPhase] = useState<BootPhase>('loading')
  const [progress, setProgress] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const startedAt = performance.now()
    const MIN_LOADER_MS = 1400
    const MAX_GATE_MS = 9000
    let completed = 0

    const settle = () => {
      if (cancelled) return
      const wait = Math.max(0, MIN_LOADER_MS - (performance.now() - startedAt))
      window.setTimeout(() => {
        if (cancelled) return
        setProgress(1)
        setPhase('revealing')
        window.setTimeout(() => {
          if (!cancelled) setPhase('ready')
        }, 950)
      }, wait)
    }

    const warm = async (url: string) => {
      try {
        // Shared promise cache — the Canvas consumes the exact same parse.
        await loadDentalAsset(url)
      } catch {
        if (!cancelled) setFailed(true)
      } finally {
        completed += 1
        if (!cancelled) setProgress(completed / ASSET_URLS.length)
      }
    }

    const tasks = ASSET_URLS.map((url) => warm(url))
    const critical = Promise.all(tasks.slice(0, 2))
    const maxGate = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MAX_GATE_MS)
    })

    Promise.race([critical, maxGate]).then(settle)

    return () => {
      cancelled = true
    }
  }, [])

  return { phase, progress, failed }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [introPaused, setIntroPaused] = useState(false)
  const { phase, progress, failed } = useBootSequence()
  const [consultation, setConsultation] = useState<ConsultationData>(INITIAL_CONSULTATION_DATA)
  const [hasTransferredConcern, setHasTransferredConcern] = useState(false)
  const [appointmentSubmission, setAppointmentSubmission] =
    useState<SubmittedAppointmentRequest | null>(null)

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }, [])

  const handleContinueToAppointment = useCallback(() => {
    setHasTransferredConcern(true)
    setAppointmentSubmission(null)
    scrollToSection('appointment')
  }, [scrollToSection])

  const handleEditConcern = useCallback(() => {
    scrollToSection('concern-finder')
  }, [scrollToSection])

  const handleStartOver = useCallback(() => {
    setConsultation(INITIAL_CONSULTATION_DATA)
    setHasTransferredConcern(false)
    setAppointmentSubmission(null)
  }, [])

  return (
    <>
      {phase !== 'ready' && (
        <Preloader progress={progress} leaving={phase === 'revealing'} failed={failed} />
      )}

      <div className="relative isolate min-h-screen overflow-hidden bg-[#f7fbf8] text-[#183b32]">
        {/* One shared Canvas for every 3D model on the page. */}
        <SharedDentalScene />

        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <div className={`app-reveal ${phase !== 'loading' ? 'is-in' : ''}`}>
          <main className="relative z-10">
            <section id="home" className="hero-shell relative isolate">
              <div aria-hidden="true" className="hero-orb hero-orb-one" />
              <div aria-hidden="true" className="hero-orb hero-orb-two" />

              <div className="page-container relative z-10 grid min-h-[640px] items-center gap-6 pb-16 pt-8 sm:gap-10 sm:pt-12 lg:grid-cols-[1.04fr_.96fr] lg:gap-12 lg:pb-28 lg:pt-16">
                <div className="hero-copy max-w-[650px]">
                  <div className="eyebrow hero-item mb-6 sm:mb-7" style={{ animationDelay: '.05s' }}>
                    <span className="eyebrow-dot" />
                    DENTAL CARE, REIMAGINED
                  </div>

                  <h1
                    className="hero-item max-w-[66%] font-display text-[clamp(2.45rem,7vw,6.6rem)] font-semibold leading-[.99] tracking-[-.075em] text-[#173b31] sm:max-w-[70%] lg:max-w-none"
                    style={{ animationDelay: '.12s' }}
                  >
                    A healthier
                    <br />
                    smile starts
                    <br />
                    <span className="text-[#63a991]">with you.</span>
                  </h1>

                  <p
                    className="hero-item mt-6 max-w-[490px] text-[.95rem] leading-7 text-[#688078] sm:mt-7 sm:text-lg sm:leading-8"
                    style={{ animationDelay: '.2s' }}
                  >
                    Thoughtful dental care, modern technology and a team that puts
                    your comfort first. Your next confident smile starts here.
                  </p>

                  <div
                    className="hero-item mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
                    style={{ animationDelay: '.28s' }}
                  >
                    <a className="button-primary" href="#concern-finder">
                      Show us where it hurts <ArrowRight size={17} />
                    </a>
                    <a className="button-secondary" href="#appointment">
                      Book an appointment
                    </a>
                  </div>

                  <div
                    className="hero-trust hero-item mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#dce9e1] pt-6 sm:mt-12 sm:pt-7"
                    style={{ animationDelay: '.36s' }}
                  >
                    {trustPoints.map(({ icon: Icon, label }) => (
                      <div className="flex items-center gap-2.5 text-sm font-medium text-[#557168]" key={label}>
                        <span className="grid size-8 place-items-center rounded-full bg-[#e5f2eb] text-[#4e947b]">
                          <Icon size={16} strokeWidth={1.8} />
                        </span>
                        {label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transparent stage — the live stethoscope model floats behind it. */}
                <div
                  className="hero-stage-col hero-item relative mx-auto w-full max-w-[560px]"
                  style={{ animationDelay: '.22s' }}
                >
                  <div className="hero-stage relative w-full">
                    <div aria-hidden="true" className="hero-stage-halo" />
                    <div aria-hidden="true" className="hero-stage-ring" />

                    <span className="hero-stage-live">
                      <span className="hero-stage-dot" aria-hidden="true" /> LIVE 3D
                    </span>

                    <div className="hero-float hero-float-rating">
                      <div className="flex items-center gap-1 text-[#d99b42]">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} size={11} fill="currentColor" strokeWidth={1} />
                        ))}
                      </div>
                      <p>A brighter experience</p>
                    </div>

                    <div className="hero-float hero-float-note">
                      <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[.08em] text-[#4b8c73]">
                        <span className="size-2 rounded-full bg-[#73b99a]" />
                        YOUR SMILE, OUR PRIORITY
                      </div>
                      <p>Care that feels different.</p>
                    </div>

                    <div className="hero-portrait">
                      <img
                        src={IMAGES.dentistFemale}
                        alt="AI-generated fictional portrait of a dental surgeon — demo visual"
                      />
                    </div>

                    <p className="hero-stage-caption">Stethoscope model · scroll to explore</p>
                  </div>
                </div>
              </div>

              <a
                href="#intro"
                className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[11px] font-semibold uppercase tracking-[.2em] text-[#7e9b8e] md:flex"
              >
                Scroll to explore <ArrowDown size={14} />
              </a>
            </section>

            <section id="intro" className="scroll-mt-24 py-16 sm:py-24">
              <div className="page-container mb-5 flex items-center justify-between gap-3">
                <div className="eyebrow">
                  <span className="eyebrow-dot" /> OUR CARE PHILOSOPHY
                </div>
                <button
                  type="button"
                  onClick={() => setIntroPaused((p) => !p)}
                  aria-pressed={introPaused}
                  aria-label={introPaused ? 'Resume care pillars scroll' : 'Pause care pillars scroll'}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e7dd] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#356b54] transition hover:border-[#9ecbb5] hover:bg-[#edf7f1]"
                >
                  {introPaused ? <Play size={12} /> : <Pause size={12} />}
                  {introPaused ? 'Resume' : 'Pause'}
                </button>
              </div>

              <div className="marquee-viewport py-2">
                <div
                  className={`marquee-track ${introPaused ? 'is-paused' : ''}`}
                  style={{ '--marquee-duration': '36s' } as CSSProperties}
                >
                  {(['primary', 'duplicate'] as const).map((groupKey) => (
                    <div
                      key={groupKey}
                      aria-hidden={groupKey === 'duplicate' || undefined}
                      className="flex shrink-0 items-stretch gap-5 pr-5"
                    >
                      {introMarqueeItems.map(([number, title, description], idx) => (
                        <article
                          key={`${groupKey}-${number}-${idx}`}
                          className="flex w-[290px] shrink-0 flex-col justify-between rounded-[1.85rem] border border-[#dcebe2] bg-white/95 p-6 shadow-[0_20px_60px_-48px_rgba(33,79,59,.35)] transition-transform duration-300 hover:-translate-y-1 sm:w-[360px] sm:p-7"
                        >
                          <span className="text-xs font-bold tracking-[.18em] text-[#72a990]">
                            {number}
                          </span>
                          <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#173b31]">
                            {title}
                          </h2>
                          <p className="mt-2 text-sm leading-7 text-[#71877e]">{description}</p>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <DentalConcernFinder
              consultation={consultation}
              hasTransferred={hasTransferredConcern}
              onChange={(next) => {
                setConsultation(next)
                if (appointmentSubmission) setAppointmentSubmission(null)
              }}
              onContinueToAppointment={handleContinueToAppointment}
              onStartOver={handleStartOver}
            />

            <SupportingTreatments />

            <section id="treatments" className="page-container scroll-mt-24 pb-24">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-dot" /> PERSONALIZED DENTAL SOLUTIONS
                  </div>
                  <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
                    Care for every smile.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-7 text-[#71877e]">
                  Three signature services, one calm plan — supported by the full range of everyday dental care.
                </p>
              </div>

              <DentalServices />
            </section>

            <DoctorsSection />

            <WhyChooseUs />

            <GallerySection />

            <TestimonialsSection />

            <section id="appointment" className="page-container scroll-mt-24 pb-24">
              <div className="grid items-start gap-8 rounded-[2rem] bg-[#dff0e5] p-6 sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:p-12">
                <div className="flex flex-col">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" /> YOUR NEXT STEP
                  </div>
                  <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-[-.05em] sm:text-5xl">
                    Let’s make room for your smile.
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-[#54705f]">
                    Book a visit and our team takes it from there — a calm room, a
                    clear plan and care that fits your day.
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      title="Demo placeholder — phone number will be connected before launch"
                      className="button-secondary min-h-[46px] px-5 text-xs"
                    >
                      Call the clinic <Phone size={15} />
                    </button>
                    <button
                      type="button"
                      title="Demo placeholder — WhatsApp will be connected before launch"
                      className="button-secondary min-h-[46px] px-5 text-xs"
                    >
                      WhatsApp <MessageCircle size={15} />
                    </button>
                  </div>

                  <p className="mt-4 max-w-md text-xs leading-6 text-[#668276]">
                    Demo placeholders — phone, WhatsApp and clinic address will be connected with verified details before launch.
                  </p>

                  <div className="relative mt-7 hidden lg:block">
                    <img
                      src={IMAGES.teethModel}
                      alt="Demo render of a dental teeth model with a mouth mirror"
                      loading="lazy"
                      className="aspect-[4/3] w-full max-w-[360px] rounded-[1.75rem] border border-white/70 object-cover shadow-[0_30px_80px_-50px_rgba(33,79,59,.5)]"
                    />
                    <span className="demo-pill absolute left-4 top-4">DEMO VISUAL</span>
                  </div>
                </div>

                <AppointmentForm
                  consultation={consultation}
                  hasTransferred={hasTransferredConcern}
                  submission={appointmentSubmission}
                  onSubmissionComplete={setAppointmentSubmission}
                  onEditConcern={handleEditConcern}
                  onStartOver={handleStartOver}
                />
              </div>
            </section>

            <FaqSection />
          </main>

          <footer className="border-t border-[#e4eee7] bg-[#f1f7f2]">
            <div className="page-container flex flex-col gap-3 py-8 text-xs text-[#7b9186] sm:flex-row sm:items-center sm:justify-between">
              <span className="font-display text-base font-bold tracking-tight text-[#24483b]">
                mint<span className="text-[#70a98f]">.</span>dental
              </span>
              <span>
                Demo concept · All people shown are fictional AI-generated demo assets. Replace with verified clinic details before launch.
              </span>
              <span>© {new Date().getFullYear()} Mint Dental</span>
            </div>
          </footer>
        </div>
      </div>
    </>
  )
}
