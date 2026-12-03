import { Check, ChevronDown, X } from 'lucide-react'
import {
  DENTAL_SYMPTOMS,
  DISCOMFORT_TRIGGERS,
  SEVERITY_OPTIONS,
} from '../../data/dentalSymptoms'

interface SymptomSelectorProps {
  selectedSymptoms: string[]
  onToggleSymptom: (symptomLabel: string) => void
  onClearSymptoms: () => void
  discomfortTrigger: string
  onDiscomfortTriggerChange: (value: string) => void
  severity: string
  onSeverityChange: (value: string) => void
}

export default function SymptomSelector({
  selectedSymptoms,
  onToggleSymptom,
  onClearSymptoms,
  discomfortTrigger,
  onDiscomfortTriggerChange,
  severity,
  onSeverityChange,
}: SymptomSelectorProps) {
  const selectedSet = new Set(selectedSymptoms)

  return (
    <div className="rounded-[1.85rem] border border-[#dcebe2] bg-white p-5 shadow-[0_24px_65px_-48px_rgba(24,59,50,0.38)] sm:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#5c947b]">
            <span className="size-1.5 rounded-full bg-[#63a991]" />
            Step 2 · Symptoms &amp; Comfort
          </span>
          <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#173b31] sm:text-xl">
            What problems are you experiencing?
          </h3>
          <p className="mt-1 text-xs leading-6 text-[#6e887d]">
            Select all that apply so your dentist can prepare for your consultation.
          </p>
        </div>

        {selectedSymptoms.length > 0 && (
          <button
            type="button"
            onClick={onClearSymptoms}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dceae1] bg-[#f7fbf8] px-3 py-1.5 text-xs font-semibold text-[#5a796c] transition hover:border-[#b7d8c6] hover:bg-[#edf7f1] hover:text-[#183b32]"
          >
            <X size={12} />
            Clear symptoms ({selectedSymptoms.length})
          </button>
        )}
      </div>

      {/* Multi-select symptom pills */}
      <div
        role="group"
        aria-label="Dental symptoms"
        className="mt-5 flex flex-wrap gap-2.5"
      >
        {DENTAL_SYMPTOMS.map((symptom) => {
          const isSelected = selectedSet.has(symptom.label)
          return (
            <button
              key={symptom.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggleSymptom(symptom.label)}
              className={`group inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                isSelected
                  ? 'border-[#317257] bg-[#397b60] text-white shadow-[0_10px_22px_-12px_rgba(39,102,75,0.8)] hover:-translate-y-0.5 hover:bg-[#2f6c53]'
                  : 'border-[#dceae2] bg-[#f7fbf8] text-[#355a4c] hover:-translate-y-0.5 hover:border-[#9ecbb5] hover:bg-[#eaf6ef] hover:text-[#183b32]'
              }`}
            >
              <span
                className={`grid size-4 place-items-center rounded-full transition-colors ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'border border-[#c5ddd0] bg-white text-transparent group-hover:border-[#8dc2a8]'
                }`}
              >
                <Check size={10} strokeWidth={3} />
              </span>
              {symptom.label}
            </button>
          )
        })}
      </div>

      {/* Dropdowns: Discomfort Trigger & Severity */}
      <div className="mt-6 grid gap-4 border-t border-[#ebf3ee] pt-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="discomfort-trigger"
            className="block text-xs font-bold tracking-[0.01em] text-[#284e40]"
          >
            When do you experience discomfort?
          </label>
          <div className="relative mt-2">
            <select
              id="discomfort-trigger"
              value={discomfortTrigger}
              onChange={(event) => onDiscomfortTriggerChange(event.target.value)}
              className="dental-select w-full appearance-none rounded-2xl border border-[#d6e7dd] bg-[#f8fcf9] py-3 pl-4 pr-10 text-sm font-medium text-[#183b32] transition hover:border-[#a7d1bc] focus:border-[#397b60] focus:bg-white focus:outline-none"
            >
              <option value="">Select an option (optional)</option>
              {DISCOMFORT_TRIGGERS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5e8a77]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="discomfort-severity"
            className="block text-xs font-bold tracking-[0.01em] text-[#284e40]"
          >
            How severe is the discomfort?
          </label>
          <div className="relative mt-2">
            <select
              id="discomfort-severity"
              value={severity}
              onChange={(event) => onSeverityChange(event.target.value)}
              className="dental-select w-full appearance-none rounded-2xl border border-[#d6e7dd] bg-[#f8fcf9] py-3 pl-4 pr-10 text-sm font-medium text-[#183b32] transition hover:border-[#a7d1bc] focus:border-[#397b60] focus:bg-white focus:outline-none"
            >
              <option value="">Select severity (optional)</option>
              {SEVERITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5e8a77]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
