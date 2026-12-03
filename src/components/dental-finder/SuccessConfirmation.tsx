import { CalendarCheck, CheckCircle2, Info, RotateCcw } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { SubmittedAppointmentRequest } from '../../types/consultation'
import ConsultationSummary, { hasConsultationDetails } from './ConsultationSummary'

interface SuccessConfirmationProps {
  submission: SubmittedAppointmentRequest
  onStartOver: () => void
  onEditConcern: () => void
}

function formatReadableDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function SuccessConfirmation({
  submission,
  onStartOver,
  onEditConcern,
}: SuccessConfirmationProps) {
  const prefersReducedMotion = useReducedMotion()
  const showConcernSummary = hasConsultationDetails(submission.consultation)

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      role="status"
      aria-live="polite"
      className="rounded-[1.75rem] border border-[#b7dcc8] bg-white p-6 shadow-[0_28px_70px_-48px_rgba(24,59,50,0.45)] sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#e3f4ea] text-[#2e7457]">
            <CheckCircle2 size={24} />
          </span>
          <div>
            <span className="demo-pill">REQUEST RECEIVED · DEMO PREVIEW</span>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#173b31]">
              Appointment Request Submitted
            </h3>
            <p className="mt-1 text-sm leading-6 text-[#587468]">
              Thank you, <strong className="text-[#183b32]">{submission.patient.fullName}</strong>. Your consultation details have been packaged for the clinic team to review.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#dcebe2] bg-[#f5fbf7] px-3.5 py-2 text-left sm:text-right">
          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#6d8d7f]">
            Reference ID
          </span>
          <span className="font-display text-sm font-extrabold text-[#1f4d3b]">
            {submission.referenceId}
          </span>
        </div>
      </div>

      {/* Clear non-confirmation & demo backend disclosure */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#cfe5d8] bg-[#f2f9f5] px-4 py-3 text-xs leading-5 text-[#426456]">
        <Info size={16} className="mt-0.5 shrink-0 text-[#397b60]" />
        <p>
          <strong>Appointment slot is pending clinic confirmation.</strong> This preview runs a frontend-only submission handler without a connected booking backend. In production, our team will contact you via{' '}
          <strong>{submission.patient.contactMethod}</strong> to confirm an exact appointment time.
        </p>
      </div>

      {/* Patient request recap */}
      <div className="mt-5 rounded-2xl border border-[#e3efe7] bg-[#fafdfb] p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#55846f]">
          <CalendarCheck size={14} />
          Requested Visit Details
        </div>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#739085]">
              Full Name
            </dt>
            <dd className="mt-0.5 font-semibold text-[#183b32]">
              {submission.patient.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#739085]">
              Phone Number
            </dt>
            <dd className="mt-0.5 font-semibold text-[#183b32]">
              {submission.patient.phone}
            </dd>
          </div>
          {submission.patient.email && (
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#739085]">
                Email
              </dt>
              <dd className="mt-0.5 font-semibold text-[#183b32]">
                {submission.patient.email}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#739085]">
              Preferred Contact
            </dt>
            <dd className="mt-0.5 font-semibold text-[#183b32]">
              {submission.patient.contactMethod}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#739085]">
              Preferred Date
            </dt>
            <dd className="mt-0.5 font-semibold text-[#183b32]">
              {formatReadableDate(submission.patient.preferredDate)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#739085]">
              Preferred Time
            </dt>
            <dd className="mt-0.5 font-semibold text-[#183b32]">
              {submission.patient.preferredTime}
            </dd>
          </div>
        </dl>
      </div>

      {showConcernSummary && (
        <div className="mt-4">
          <ConsultationSummary
            consultation={submission.consultation}
            hasTransferred
            onEditConcern={onEditConcern}
            onStartOver={onStartOver}
            compact
          />
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e7f1eb] pt-5">
        <p className="text-xs text-[#6d887d]">
          Need to change your concern or submit another request?
        </p>
        <button
          type="button"
          onClick={onStartOver}
          className="button-secondary min-h-[44px] px-5 text-xs"
        >
          <RotateCcw size={14} />
          Start Over
        </button>
      </div>
    </motion.div>
  )
}
