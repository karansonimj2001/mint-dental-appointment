import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CheckSquare, Eraser, Info, X } from 'lucide-react'
import {
  ALL_TEETH,
  LOWER_TEETH,
  TEETH_BY_ID,
  UPPER_TEETH,
  sortToothIds,
} from '../../data/dentalTeeth'
import type { JawSelection, ToothData } from '../../types/consultation'
import Tooth from './Tooth'

interface JawSelectorProps {
  jawSelection: JawSelection
  onJawSelectionChange: (jaw: JawSelection) => void
  selectedTeeth: string[]
  onToggleTooth: (toothId: string) => void
  onSelectAllVisible: (visibleToothIds: string[]) => void
  onClearSelection: () => void
}

const JAW_TABS: { value: JawSelection; label: string }[] = [
  { value: 'upper', label: 'Upper Jaw' },
  { value: 'lower', label: 'Lower Jaw' },
  { value: 'both', label: 'Both Jaws' },
]

export default function JawSelector({
  jawSelection,
  onJawSelectionChange,
  selectedTeeth,
  onToggleTooth,
  onSelectAllVisible,
  onClearSelection,
}: JawSelectorProps) {
  const [hoveredTooth, setHoveredTooth] = useState<ToothData | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const selectedSet = useMemo(() => new Set(selectedTeeth), [selectedTeeth])
  const sortedSelected = useMemo(() => sortToothIds(selectedTeeth), [selectedTeeth])

  const visibleTeeth = useMemo(() => {
    if (jawSelection === 'upper') return UPPER_TEETH
    if (jawSelection === 'lower') return LOWER_TEETH
    return ALL_TEETH
  }, [jawSelection])

  const viewBox =
    jawSelection === 'upper'
      ? '0 10 540 246'
      : jawSelection === 'lower'
        ? '0 244 540 246'
        : '0 0 540 500'

  const showUpper = jawSelection === 'upper' || jawSelection === 'both'
  const showLower = jawSelection === 'lower' || jawSelection === 'both'

  const allVisibleSelected =
    visibleTeeth.length > 0 && visibleTeeth.every((t) => selectedSet.has(t.id))

  return (
    <div className="flex flex-col rounded-[1.85rem] border border-[#dcebe2] bg-white p-5 shadow-[0_24px_65px_-48px_rgba(24,59,50,0.38)] sm:p-7">
      {/* Header & jaw view toggle */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#5c947b]">
            <span className="size-1.5 rounded-full bg-[#63a991]" />
            Step 1 · FDI Dental Chart
          </span>
          <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#173b31] sm:text-xl">
            Tap the affected teeth
          </h3>
        </div>

        {/* Segmented Jaw Control */}
        <div
          role="tablist"
          aria-label="Jaw view selector"
          className="inline-flex w-full rounded-full border border-[#dcebe2] bg-[#f3faf5] p-1 sm:w-auto"
        >
          {JAW_TABS.map((tab) => {
            const active = jawSelection === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onJawSelectionChange(tab.value)}
                className={`flex-1 whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-bold transition-all duration-200 sm:flex-none sm:px-3.5 ${
                  active
                    ? 'bg-[#397b60] text-white shadow-[0_8px_18px_-10px_rgba(36,92,67,0.75)]'
                    : 'text-[#527366] hover:text-[#183b32]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Quick utility row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#eaf3ed] pb-3.5">
        <div className="flex items-center gap-3 text-[11px] font-semibold text-[#6c867b]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-full border border-[#bfd8ca] bg-gradient-to-br from-white to-[#e7f2eb]" />
            Unselected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-full border border-[#245e46] bg-gradient-to-br from-[#63a991] to-[#397b60]" />
            Selected ({selectedTeeth.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectAllVisible(visibleTeeth.map((t) => t.id))}
            disabled={allVisibleSelected}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e7dd] bg-[#f5fbf7] px-3 py-1.5 text-xs font-semibold text-[#316852] transition hover:border-[#9ecbb5] hover:bg-[#eaf6ee] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <CheckSquare size={13} />
            Select All
          </button>
          <button
            type="button"
            onClick={onClearSelection}
            disabled={selectedTeeth.length === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e3ece7] bg-white px-3 py-1.5 text-xs font-semibold text-[#607b70] transition hover:border-[#c8dcd0] hover:bg-[#f7fbf8] hover:text-[#183b32] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Eraser size={13} />
            Clear Selection
          </button>
        </div>
      </div>

      {/* Interactive Anatomical SVG Stage */}
      <div className="relative mt-4 overflow-hidden rounded-[1.5rem] border border-[#e5f1ea] bg-[radial-gradient(circle_at_50%_48%,#ffffff_0%,#f3faf6_68%,#eaf5ee_100%)] px-2 py-4 sm:px-4 sm:py-5">
        {/* Live Tooth Inspector Tooltip Bar */}
        <div
          aria-live="polite"
          className="mx-auto mb-2 flex min-h-[38px] max-w-md items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {hoveredTooth ? (
              <motion.div
                key={hoveredTooth.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#cde4d7] bg-white/95 px-3.5 py-1.5 text-xs shadow-[0_12px_24px_-16px_rgba(24,59,50,0.4)] backdrop-blur"
              >
                <span className="rounded-full bg-[#397b60] px-2 py-0.5 font-display text-[11px] font-extrabold text-white">
                  #{hoveredTooth.id}
                </span>
                <span className="font-semibold text-[#183b32]">{hoveredTooth.name}</span>
                <span className="hidden text-[#6a887c] sm:inline">
                  · {selectedSet.has(hoveredTooth.id) ? 'Selected' : 'Tap to select'}
                </span>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6e8a7f]"
              >
                <Info size={13} className="shrink-0 text-[#63a991]" />
                Hover or tap any tooth to view its FDI number &amp; position
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* SVG Dental Arch */}
        <div className="mx-auto w-full max-w-[490px]">
          <svg
            viewBox={viewBox}
            className="h-auto w-full select-none overflow-visible"
            role="group"
            aria-label="Interactive adult dental chart with FDI tooth numbering"
          >
            <defs>
              {/* Natural 3D ivory-enamel gradient */}
              <radialGradient id="toothDefaultGrad" cx="38%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="58%" stopColor="#f6fcf8" />
                <stop offset="100%" stopColor="#dcebe2" />
              </radialGradient>

              {/* Soft mint hover gradient */}
              <radialGradient id="toothHoverGrad" cx="38%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="48%" stopColor="#ddf3e7" />
                <stop offset="100%" stopColor="#a7d7bf" />
              </radialGradient>

              {/* Rich mint-green selected gradient */}
              <radialGradient id="toothSelectedGrad" cx="36%" cy="28%" r="76%">
                <stop offset="0%" stopColor="#77c3a3" />
                <stop offset="55%" stopColor="#458e71" />
                <stop offset="100%" stopColor="#2c674f" />
              </radialGradient>

              {/* Soft gingival arch backdrop */}
              <linearGradient id="gumArchUpper" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d8ede1" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#eaf6ef" stopOpacity="0.18" />
              </linearGradient>

              <linearGradient id="gumArchLower" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#d8ede1" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#eaf6ef" stopOpacity="0.18" />
              </linearGradient>

              {/* Subtle 3D shadows */}
              <filter id="toothSoftShadow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow
                  dx="0"
                  dy="2.2"
                  stdDeviation="2"
                  floodColor="#1e4d3b"
                  floodOpacity="0.16"
                />
              </filter>

              <filter id="toothSelectedShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow
                  dx="0"
                  dy="3"
                  stdDeviation="3.4"
                  floodColor="#2b7457"
                  floodOpacity="0.38"
                />
              </filter>
            </defs>

            {/* Patient Right / Left Orientation Cues */}
            <text
              x="22"
              y={jawSelection === 'lower' ? 270 : jawSelection === 'upper' ? 40 : 250}
              fontSize="10"
              fontWeight="800"
              letterSpacing="0.16em"
              fill="#84a395"
              dominantBaseline="central"
            >
              RIGHT
            </text>
            <text
              x="518"
              y={jawSelection === 'lower' ? 270 : jawSelection === 'upper' ? 40 : 250}
              textAnchor="end"
              fontSize="10"
              fontWeight="800"
              letterSpacing="0.16em"
              fill="#84a395"
              dominantBaseline="central"
            >
              LEFT
            </text>

            {/* Subtle vertical midline */}
            <line
              x1="270"
              y1={showUpper ? 34 : 262}
              x2="270"
              y2={showLower ? 466 : 238}
              stroke="#cde2d6"
              strokeWidth="1"
              strokeDasharray="3 4"
            />

            {/* Horizontal arch divider in Both Jaws mode */}
            {jawSelection === 'both' && (
              <g>
                <line
                  x1="78"
                  y1="250"
                  x2="462"
                  y2="250"
                  stroke="#cfe3d7"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <rect
                  x="226"
                  y="239"
                  width="88"
                  height="22"
                  rx="11"
                  fill="#ffffff"
                  stroke="#dcebe2"
                />
                <text
                  x="270"
                  y="250"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9"
                  fontWeight="800"
                  letterSpacing="0.14em"
                  fill="#5a8f77"
                >
                  FDI CHART
                </text>
              </g>
            )}

            {/* UPPER ARCH */}
            {showUpper && (
              <g>
                {/* Anatomical palatal / gingival horseshoe cushion */}
                <path
                  d="M 102 232 C 102 102, 166 56, 270 56 C 374 56, 438 102, 438 232 C 414 232, 404 226, 396 196 C 382 134, 342 96, 270 96 C 198 96, 158 134, 144 196 C 136 226, 126 232, 102 232 Z"
                  fill="url(#gumArchUpper)"
                  stroke="#cfe5d8"
                  strokeWidth="1.2"
                />

                {/* Upper arch interior label */}
                <text
                  x="270"
                  y="158"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="0.18em"
                  fill="#6e9a86"
                >
                  UPPER JAW
                </text>
                <text
                  x="270"
                  y="174"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill="#91afa1"
                >
                  Q1 (18–11) · Q2 (21–28)
                </text>

                {UPPER_TEETH.map((tooth) => (
                  <Tooth
                    key={tooth.id}
                    tooth={tooth}
                    isSelected={selectedSet.has(tooth.id)}
                    isHovered={hoveredTooth?.id === tooth.id}
                    onToggle={onToggleTooth}
                    onHover={setHoveredTooth}
                  />
                ))}
              </g>
            )}

            {/* LOWER ARCH */}
            {showLower && (
              <g>
                {/* Anatomical mandibular / gingival horseshoe cushion */}
                <path
                  d="M 105 268 C 105 398, 168 444, 270 444 C 372 444, 435 398, 435 268 C 412 268, 402 274, 394 304 C 380 366, 340 404, 270 404 C 200 404, 160 366, 146 304 C 138 274, 128 268, 105 268 Z"
                  fill="url(#gumArchLower)"
                  stroke="#cfe5d8"
                  strokeWidth="1.2"
                />

                {/* Lower arch interior label */}
                <text
                  x="270"
                  y="334"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="0.18em"
                  fill="#6e9a86"
                >
                  LOWER JAW
                </text>
                <text
                  x="270"
                  y="350"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill="#91afa1"
                >
                  Q4 (48–41) · Q3 (31–38)
                </text>

                {LOWER_TEETH.map((tooth) => (
                  <Tooth
                    key={tooth.id}
                    tooth={tooth}
                    isSelected={selectedSet.has(tooth.id)}
                    isHovered={hoveredTooth?.id === tooth.id}
                    onToggle={onToggleTooth}
                    onHover={setHoveredTooth}
                  />
                ))}
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Selected Teeth Summary Chips */}
      <div className="mt-4 rounded-2xl border border-[#e6f1ea] bg-[#f8fcf9] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4e7a67]">
            Selected Teeth ({sortedSelected.length})
          </span>
          {sortedSelected.length > 0 && (
            <span className="text-[11px] font-medium text-[#718d82]">
              Click any chip to remove
            </span>
          )}
        </div>

        {sortedSelected.length === 0 ? (
          <p className="mt-2 text-xs leading-6 text-[#779186]">
            No teeth selected yet. Tap individual teeth on the diagram above, or describe your symptoms on the right if you’re unsure of the exact tooth.
          </p>
        ) : (
          <div className="mt-2.5 flex flex-wrap gap-2">
            <AnimatePresence initial={false}>
              {sortedSelected.map((id) => {
                const tooth = TEETH_BY_ID[id]
                return (
                  <motion.button
                    key={id}
                    type="button"
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => onToggleTooth(id)}
                    aria-label={`Remove tooth ${id} (${tooth?.name ?? ''})`}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#b9dcc9] bg-[#e5f4ec] py-1 pl-2.5 pr-2 text-xs font-semibold text-[#1f4d3b] transition hover:border-[#89c3a7] hover:bg-[#d5ecdf]"
                  >
                    <span className="font-display font-extrabold text-[#2e6f54]">#{id}</span>
                    <span className="text-[#3a6152]">{tooth?.shortName}</span>
                    <span className="grid size-4 place-items-center rounded-full bg-white/80 text-[#3f7860] transition group-hover:bg-[#397b60] group-hover:text-white">
                      <X size={10} strokeWidth={2.5} />
                    </span>
                  </motion.button>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
