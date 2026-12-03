import { ArrowUp, ClipboardList, RotateCcw, Stethoscope } from 'lucide-react'
import { TEETH_BY_ID, sortToothIds } from '../../data/dentalTeeth'
import type { ConsultationData } from '../../types/consultation'

interface ConsultationSummaryProps {
  consultation: ConsultationData
  hasTransferred: boolean
  onEditConcern: () => void
  onStartOver: () => void
  compact?: boolean
}

export function hasConsultationDetails(data: ConsultationData): boolean {
  return (
    data.selectedTeeth.length > 0 ||
    data.symptoms.length > 0 ||
    Boolean(data.discomfortTrigger) ||
    Boolean(data.severity) ||
    Boolean(data.problemDuration) ||
    Boolean(data.additionalNotes.trim())
  )
}

export default function ConsultationSummary({
  consultation,
  hasTransferred,
  onEditConcern,
  onStartOver,
  compact = false,
}: ConsultationSummaryProps) {
  const hasDetails = hasConsultationDetails(consultation)
  const sortedTeeth = sortToothIds(consultation.selectedTeeth)

  if (!hasDetails) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-[#bdd9c9] bg-[#f4faf6] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#e3f2ea] text-[#397b60]">
              <ClipboardList size={18} />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-[#183b32]">
                Your Dental Concern
              </h3>
              <p className="mt-0.5 text-xs leading-5 text-[#617e72]">
                No teeth or symptoms attached yet. You can still submit a request below, or select affected teeth above first.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onEditConcern}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#c6e1d2] bg-white px-4 py-2 text-xs font-bold text-[#2f6e54] transition hover:border-[#8ec5aa] hover:bg-[#edf7f1]"
          >
            <ArrowUp size={13} />
            Show where it hurts
          </button>
        </div>
      </div>
    )
  }

  const jawLabel =
    consultation.jawSelection === 'upper'
      ? 'Upper Jaw'
      : consultation.jawSelection === 'lower'
        ? 'Lower Jaw'
        : 'Both Jaws'

  return (
    <div
      className={`rounded-[1.5rem] border ${
        hasTransferred
          ? 'border-[#8bc5a9] bg-[#eef8f2] shadow-[0_18px_40px_-32px_rgba(33,89,64,0.55)]'
          : 'border-[#cde4d6] bg-[#f4faf6]'
      } p-5 transition-colors`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d6eadf] pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-[#397b60] text-white">
            <ClipboardList size={16} />
          </span>
          <div>
            <h3 className="font-display text-base font-bold tracking-tight text-[#173b31]">
              Your Dental Concern
            </h3>
            <p className="text-[11px] font-medium text-[#587b6c]">
              Attached automatically to your appointment request · View: {jawLabel}
            </p>
          </div>
        </div>

        {!compact && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onEditConcern}
              className="inline-flex items-center gap-1 rounded-full border border-[#c6e1d2] bg-white px-3 py-1.5 text-xs font-semibold text-[#2d6950] transition hover:border-[#8bc5a9] hover:bg-[#f7fbf8]"
            >
              <ArrowUp size={12} />
              Edit
            </button>
            <button
              type="button"
              onClick={onStartOver}
              className="inline-flex items-center gap-1 rounded-full border border-[#d6e7dd] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#607b70] transition hover:border-[#b7d6c5] hover:text-[#183b32]"
            >
              <RotateCcw size={12} />
              Start Over
            </button>
          </div>
        )}
      </div>

      <dl className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
        <div className="rounded-xl bg-white/85 px-3.5 py-2.5 sm:col-span-2">
          <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#638878]">
            Selected teeth
          </dt>
          <dd className="mt-1 font-semibold text-[#183b32]">
            {sortedTeeth.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span>{sortedTeeth.join(', ')}</span>
                <span className="text-xs font-normal text-[#688479]">
                  ({sortedTeeth.length} {sortedTeeth.length === 1 ? 'tooth' : 'teeth'} · FDI)
                </span>
              </div>
            ) : (
              <span className="font-normal text-[#6d877c]">Not specified</span>
            )}
          </dd>
          {sortedTeeth.length > 0 && sortedTeeth.length <= 6 && (
            <p className="mt-1 text-[11px] leading-5 text-[#6b867b]">
              {sortedTeeth.map((id) => `#${id} ${TEETH_BY_ID[id]?.name ?? ''}`).join(' · ')}
            </p>
          )}
        </div>

        <div className="rounded-xl bg-white/85 px-3.5 py-2.5 sm:col-span-2">
          <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#638878]">
            Symptoms
          </dt>
          <dd className="mt-1 font-semibold text-[#183b32]">
            {consultation.symptoms.length > 0 ? (
              consultation.symptoms.join(', ')
            ) : (
              <span className="font-normal text-[#6d877c]">Not specified</span>
            )}
          </dd>
        </div>

        {consultation.discomfortTrigger && (
          <div className="rounded-xl bg-white/85 px-3.5 py-2.5">
            <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#638878]">
              Discomfort
            </dt>
            <dd className="mt-1 font-semibold text-[#183b32]">
              {consultation.discomfortTrigger}
            </dd>
          </div>
        )}

        {consultation.severity && (
          <div className="rounded-xl bg-white/85 px-3.5 py-2.5">
            <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#638878]">
              Severity
            </dt>
            <dd className="mt-1 font-semibold text-[#183b32]">{consultation.severity}</dd>
          </div>
        )}

        {consultation.problemDuration && (
          <div className="rounded-xl bg-white/85 px-3.5 py-2.5">
            <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#638878]">
              Duration
            </dt>
            <dd className="mt-1 font-semibold text-[#183b32]">
              {consultation.problemDuration}
            </dd>
          </div>
        )}

        {consultation.additionalNotes.trim() && (
          <div className="rounded-xl bg-white/85 px-3.5 py-2.5 sm:col-span-2">
            <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#638878]">
              Additional notes
            </dt>
            <dd className="mt-1 whitespace-pre-wrap text-sm font-medium leading-6 text-[#23483b]">
              {consultation.additionalNotes.trim()}
            </dd>
          </div>
        )}
      </dl>

      <p className="mt-3.5 flex items-start gap-2 text-[11px] leading-5 text-[#5b7a6c]">
        <Stethoscope size={14} className="mt-0.5 shrink-0 text-[#4e947b]" />
        <span>
          This summary helps our dental team prepare for your visit and is not a diagnosis. Your dentist will clinically assess your concern during the consultation.
        </span>
      </p>
    </div>
  )
}
