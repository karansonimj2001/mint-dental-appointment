import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { galleryImages } from '../data/site'

export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [isDragging, setIsDragging] = useState(false)

  const reelRef = useRef<HTMLDivElement>(null)
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  })

  useEffect(() => {
    const node = reelRef.current
    if (!node) return

    const syncScrollState = () => {
      const maxScroll = Math.max(0, node.scrollWidth - node.clientWidth)
      const current = node.scrollLeft
      setCanPrev(current > 12)
      setCanNext(current < maxScroll - 12)
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 1)
    }

    syncScrollState()
    node.addEventListener('scroll', syncScrollState, { passive: true })
    window.addEventListener('resize', syncScrollState)
    return () => {
      node.removeEventListener('scroll', syncScrollState)
      window.removeEventListener('resize', syncScrollState)
    }
  }, [])

  useEffect(() => {
    if (openIndex === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null)
      if (event.key === 'ArrowRight') {
        setOpenIndex((current) =>
          current === null ? null : (current + 1) % galleryImages.length,
        )
      }
      if (event.key === 'ArrowLeft') {
        setOpenIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryImages.length) % galleryImages.length,
        )
      }
    }

    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openIndex])

  const scrollReelBy = (direction: -1 | 1) => {
    const node = reelRef.current
    if (!node) return
    const step = Math.max(300, Math.round(node.clientWidth * 0.65))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    const node = reelRef.current
    if (!node) return
    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: node.scrollLeft,
      moved: false,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return
    const node = reelRef.current
    if (!node) return
    const delta = event.clientX - dragState.current.startX
    if (Math.abs(delta) > 6) {
      dragState.current.moved = true
    }
    node.scrollLeft = dragState.current.startScrollLeft - delta
  }

  const handlePointerEnd = () => {
    dragState.current.active = false
    setIsDragging(false)
  }

  const active = openIndex === null ? null : galleryImages[openIndex]

  return (
    <section id="gallery" className="scroll-mt-24 pb-24">
      <div className="page-container flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> INSIDE THE CLINIC
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
            A calm, modern space.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="demo-pill w-fit">DEMO VISUALS · AI-GENERATED</span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollReelBy(-1)}
              disabled={!canPrev}
              aria-label="Scroll clinic gallery left"
              className="grid size-10 place-items-center rounded-full border border-[#d6e7dd] bg-white text-[#2f6b53] transition hover:border-[#8ec5aa] hover:bg-[#edf7f1] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollReelBy(1)}
              disabled={!canNext}
              aria-label="Scroll clinic gallery right"
              className="grid size-10 place-items-center rounded-full border border-[#d6e7dd] bg-white text-[#2f6b53] transition hover:border-[#8ec5aa] hover:bg-[#edf7f1] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Filmstrip Showcase */}
      <div className="mt-10">
        <div
          ref={reelRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,calc((100%-1240px)/2))] pb-3 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
          role="region"
          aria-label="Inside the clinic horizontal photo filmstrip"
        >
          {galleryImages.map((image, index) => {
            const isFeature = index < 2
            return (
              <button
                type="button"
                key={image.src}
                onClick={() => {
                  if (dragState.current.moved) {
                    dragState.current.moved = false
                    return
                  }
                  setOpenIndex(index)
                }}
                aria-label={`View larger: ${image.caption}`}
                className={`group relative h-[290px] shrink-0 snap-start overflow-hidden rounded-[1.85rem] border border-[#dcebe2] bg-white text-left shadow-[0_24px_55px_-42px_rgba(24,59,50,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:h-[340px] lg:h-[385px] ${
                  isFeature
                    ? 'w-[82vw] max-w-[460px] sm:w-[460px] lg:w-[540px]'
                    : 'w-[74vw] max-w-[340px] sm:w-[320px] lg:w-[360px]'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Soft bottom editorial vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#123127]/65 via-[#123127]/20 to-transparent"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 font-display text-[11px] font-extrabold tracking-[0.14em] text-[#2b644d] backdrop-blur">
                  0{index + 1}
                </span>

                <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/85 text-[#2b644d] opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                  <Expand size={15} />
                </span>

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/92 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#1f4d3b] uppercase backdrop-blur">
                    {image.caption}
                  </span>
                  <span className="text-[11px] font-semibold text-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Click to inspect
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Filmstrip scroll progress bar */}
        <div className="page-container mt-4 flex items-center justify-between gap-4">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#e2efe7]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#397b60] to-[#77be9e] transition-[width] duration-150"
              style={{ width: `${Math.max(18, Math.round(scrollProgress * 100))}%` }}
            />
          </div>
          <span className="shrink-0 text-[11px] font-semibold text-[#749085]">
            Drag, swipe or use arrows · Click any frame to zoom
          </span>
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0e2a1f]/90 p-4 backdrop-blur-sm"
          onClick={() => setOpenIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Close viewer"
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setOpenIndex((current) =>
                current === null
                  ? null
                  : (current - 1 + galleryImages.length) % galleryImages.length,
              )
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft size={20} />
          </button>

          <figure className="max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-[1.5rem] object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm font-semibold text-white/85">
              {active.caption} · Demo visual
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setOpenIndex((current) =>
                current === null ? null : (current + 1) % galleryImages.length,
              )
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-6"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </section>
  )
}
