import { ChevronDown } from 'lucide-react'
import { PROBLEM_DURATION_OPTIONS } from '../../data/dentalSymptoms'

interface AdditionalDetailsProps {
  problemDuration: string
  onProblemDurationChange: (value: string) => void
  additionalNotes: string
  onAdditionalNotesChange: (value: string) => void
}

export default function AdditionalDetails({
  problemDuration,
  onProblemDurationChange,
  additionalNotes,
  onAdditionalNotesChange,
}: AdditionalDetailsProps) {
  return (
    <div className="rounded-[1.85rem] border border-[#dcebe2] bg-white p-5 shadow-[0_24px_65px_-48px_rgba(24,59,50,0.38)] sm:p-7">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#5c947b]">
        <span className="size-1.5 rounded-full bg-[#63a991]" />
        Optional Context
      </span>
      <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#173b31]">
        Additional details for your dentist
      </h3>

      <div className="mt-4 space-y-4">
        {/* Problem duration dropdown */}
        <div>
          <label
            htmlFor="problem-duration"
            className="block text-xs font-bold tracking-[0.01em] text-[#284e40]"
          >
            When did this problem start?
          </label>
          <div className="relative mt-2">
            <select
              id="problem-duration"
              value={problemDuration}
              onChange={(event) => onProblemDurationChange(event.target.value)}
              className="dental-select w-full appearance-none rounded-2xl border border-[#d6e7dd] bg-[#f8fcf9] py-3 pl-4 pr-10 text-sm font-medium text-[#183b32] transition hover:border-[#a7d1bc] focus:border-[#397b60] focus:bg-white focus:outline-none"
            >
              <option value="">Select timeframe (optional)</option>
              {PROBLEM_DURATION_OPTIONS.map((option) => (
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

        {/* Optional textarea */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="additional-notes"
              className="block text-xs font-bold tracking-[0.01em] text-[#284e40]"
            >
              Tell us more about your concern
            </label>
            <span className="text-[11px] font-medium text-[#7b948a]">Optional</span>
          </div>
          <textarea
            id="additional-notes"
            rows={3}
            maxLength={600}
            value={additionalNotes}
            onChange={(event) => onAdditionalNotesChange(event.target.value)}
            placeholder="Describe your symptoms or anything else you would like the dentist to know..."
            className="mt-2 w-full resize-y rounded-2xl border border-[#d6e7dd] bg-[#f8fcf9] px-4 py-3 text-sm leading-6 text-[#183b32] placeholder:text-[#86a095] transition hover:border-[#a7d1bc] focus:border-[#397b60] focus:bg-white focus:outline-none"
          />
          <div className="mt-1 flex justify-end text-[11px] text-[#839d92]">
            {additionalNotes.length}/600
          </div>
        </div>
      </div>
    </div>
  )
}
