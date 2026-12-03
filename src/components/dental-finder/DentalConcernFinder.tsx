import { useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Check,
  MousePointerClick,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import Reveal from '../Reveal'
import { sortToothIds } from '../../data/dentalTeeth'
import type { ConsultationData, JawSelection } from '../../types/consultation'
import AdditionalDetails from './AdditionalDetails'
import JawSelector from './JawSelector'
import SymptomSelector from './SymptomSelector'

interface DentalConcernFinderProps {
  consultation: ConsultationData
  hasTransferred: boolean
  onChange: (next: ConsultationData) => void
  onContinueToAppointment: () => void
  onStartOver: () => void
}

export default function DentalConcernFinder({
  consultation,
  hasTransferred,
  onChange,
  onContinueToAppointment,
  onStartOver,
}: DentalConcernFinderProps) {
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleJawChange = (jaw: JawSelection) => {
    onChange({ ...consultation, jawSelection: jaw })
  }

  const handleToggleTooth = (toothId: string) => {
    const exists = consultation.selectedTeeth.includes(toothId)
    const nextTeeth = exists
      ? consultation.selectedTeeth.filter((id) => id !== toothId)
      : sortToothIds([...consultation.selectedTeeth, toothId])

    onChange({ ...consultation, selectedTeeth: nextTeeth })
    if (validationError && nextTeeth.length > 0) setValidationError(null)
  }

  const handleSelectAllVisible = (visibleIds: string[]) => {
    const merged = new Set([...consultation.selectedTeeth, ...visibleIds])
    onChange({ ...consultation, selectedTeeth: sortToothIds(Array.from(merged)) })
    if (validationError) setValidationError(null)
  }

  const handleClearTeeth = () => {
    onChange({ ...consultation, selectedTeeth: [] })
  }

  const handleToggleSymptom = (symptomLabel: string) => {
    const exists = consultation.symptoms.includes(symptomLabel)
    const nextSymptoms = exists
      ? consultation.symptoms.filter((item) => item !== symptomLabel)
      : [...consultation.symptoms, symptomLabel]

    onChange({ ...consultation, symptoms: nextSymptoms })
    if (validationError && nextSymptoms.length > 0) setValidationError(null)
  }

  const handleClearSymptoms = () => {
    onChange({ ...consultation, symptoms: [] })
  }

  const handleContinueClick = () => {
    if (consultation.selectedTeeth.length === 0 && consultation.symptoms.length === 0) {
      setValidationError(
        'Please select at least one tooth on the dental chart or choose at least one symptom before continuing to the appointment form.',
      )
      return
    }
    setValidationError(null)
    onContinueToAppointment()
  }

  const handleReset = () => {
    setValidationError(null)
    onStartOver()
  }

  const hasTeeth = consultation.selectedTeeth.length > 0
  const hasSymptoms = consultation.symptoms.length > 0
  const hasAnyInput =
    hasTeeth ||
    hasSymptoms ||
    Boolean(consultation.discomfortTrigger) ||
    Boolean(consultation.severity) ||
    Boolean(consultation.problemDuration) ||
    Boolean(consultation.additionalNotes.trim())

  const steps = [
    { number: 1, label: 'Select Teeth', completed: hasTeeth },
    { number: 2, label: 'Describe Symptoms', completed: hasSymptoms },
    { number: 3, label: 'Request Appointment', completed: hasTransferred },
  ]

  return (
    <section
      id="concern-finder"
      className="page-container scroll-mt-24 pb-24"
      aria-labelledby="concern-finder-heading"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.25rem] border border-[#dcebe2] bg-gradient-to-b from-white/95 via-[#f6fbf8]/95 to-[#eef7f2]/95 p-5 shadow-[0_32px_90px_-60px_rgba(24,59,50,0.4)] backdrop-blur-sm sm:p-8 lg:p-10">
          {/* Subtle decorative mint orb */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(181,226,202,0.45),transparent_70%)]"
          />

          {/* Section Heading + Progress Steps */}
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                INTERACTIVE CONSULTATION PREP
              </div>
              <h2
                id="concern-finder-heading"
                className="mt-4 font-display text-3xl font-semibold tracking-[-.045em] text-[#173b31] sm:text-5xl"
              >
                Show Us Where It Hurts
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#627d72] sm:text-base">
                Select the teeth causing discomfort and tell us what you&apos;re experiencing. We&apos;ll help you request the right dental consultation.
              </p>
            </div>

            {/* Section Progress Indicators */}
            <ol
              aria-label="Consultation steps"
              className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              {steps.map((step) => (
                <li
                  key={step.number}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    step.completed
                      ? 'border-[#8ec5aa] bg-[#e3f4ea] text-[#225a43]'
                      : 'border-[#dcebe2] bg-white/90 text-[#5d7b6f]'
                  }`}
                >
                  <span
                    className={`grid size-5 place-items-center rounded-full text-[11px] font-extrabold ${
                      step.completed
                        ? 'bg-[#397b60] text-white'
                        : 'bg-[#ebf5ef] text-[#4e7f6b]'
                    }`}
                  >
                    {step.completed ? <Check size={11} strokeWidth={3} /> : step.number}
                  </span>
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Interactive Guide Banner — invites visitors to start here before browsing or filling forms */}
          <div className="relative mt-6 grid gap-3 rounded-[1.5rem] border border-[#cde4d7] bg-white/90 p-4 sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e6f4ec] text-[#35755a]">
                <MousePointerClick size={17} />
              </span>
              <div>
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#285e48]">
                  Start here first
                </p>
                <p className="mt-1 text-xs leading-5 text-[#617d72]">
                  Not sure which treatment fits? Simply point to the tooth bothering you — no dental terms required.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#e7f1eb] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e6f4ec] text-[#35755a]">
                <Sparkles size={17} />
              </span>
              <div>
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#285e48]">
                  Interactive &amp; under 30 sec
                </p>
                <p className="mt-1 text-xs leading-5 text-[#617d72]">
                  Tap teeth on the jaw map, pick what you feel, and add when it happens in a few quick clicks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#e7f1eb] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e6f4ec] text-[#35755a]">
                <ArrowRight size={17} />
              </span>
              <div>
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#285e48]">
                  Auto-fills your booking
                </p>
                <p className="mt-1 text-xs leading-5 text-[#617d72]">
                  Hit Continue and your selected teeth &amp; notes carry straight into the appointment form below.
                </p>
              </div>
            </div>
          </div>

          {/* Main Interactive 2-Column Layout (Desktop: Jaw left, Symptoms right; Mobile: Jaw first, Symptoms below) */}
          <div className="relative mt-8 grid items-start gap-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-7">
            <JawSelector
              jawSelection={consultation.jawSelection}
              onJawSelectionChange={handleJawChange}
              selectedTeeth={consultation.selectedTeeth}
              onToggleTooth={handleToggleTooth}
              onSelectAllVisible={handleSelectAllVisible}
              onClearSelection={handleClearTeeth}
            />

            <div className="flex flex-col gap-6">
              <SymptomSelector
                selectedSymptoms={consultation.symptoms}
                onToggleSymptom={handleToggleSymptom}
                onClearSymptoms={handleClearSymptoms}
                discomfortTrigger={consultation.discomfortTrigger}
                onDiscomfortTriggerChange={(discomfortTrigger) =>
                  onChange({ ...consultation, discomfortTrigger })
                }
                severity={consultation.severity}
                onSeverityChange={(severity) => onChange({ ...consultation, severity })}
              />

              <AdditionalDetails
                problemDuration={consultation.problemDuration}
                onProblemDurationChange={(problemDuration) =>
                  onChange({ ...consultation, problemDuration })
                }
                additionalNotes={consultation.additionalNotes}
                onAdditionalNotesChange={(additionalNotes) =>
                  onChange({ ...consultation, additionalNotes })
                }
              />
            </div>
          </div>

          {/* Validation message */}
          {validationError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#e7b5b0] bg-[#fff5f4] px-4 py-3.5 text-sm font-medium text-[#9f382f]"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Action Footer Bar */}
          <div className="mt-7 flex flex-col gap-4 rounded-[1.5rem] border border-[#dcebe2] bg-white/95 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
            <div className="text-xs leading-6 text-[#58766a]">
              <p className="font-semibold text-[#1c4236]">
                {hasTeeth || hasSymptoms ? (
                  <>
                    Ready to attach{' '}
                    <span className="text-[#2f7156]">
                      {consultation.selectedTeeth.length}{' '}
                      {consultation.selectedTeeth.length === 1 ? 'tooth' : 'teeth'}
                    </span>{' '}
                    and{' '}
                    <span className="text-[#2f7156]">
                      {consultation.symptoms.length}{' '}
                      {consultation.symptoms.length === 1 ? 'symptom' : 'symptoms'}
                    </span>{' '}
                    to your appointment request.
                  </>
                ) : (
                  'Select at least one tooth or symptom to continue to the appointment form.'
                )}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#6d887d]">
                <Stethoscope size={13} className="shrink-0 text-[#59987e]" />
                Symptom collection only — your dentist will examine and advise during your visit.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleReset}
                disabled={!hasAnyInput && !hasTransferred}
                className="button-secondary min-h-[48px] px-5 text-xs disabled:cursor-not-allowed disabled:opacity-45"
              >
                <RotateCcw size={14} />
                Start Over
              </button>

              <button
                type="button"
                onClick={handleContinueClick}
                className="button-primary min-h-[50px] px-6 text-sm"
              >
                Continue to Appointment
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* Medical Disclaimer & Emergency Notice */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#efd7c7] bg-[#fffaf6] px-4 py-3.5 text-xs leading-6 text-[#774a32]">
            <ShieldAlert size={17} className="mt-0.5 shrink-0 text-[#c96f3b]" />
            <p>
              <strong>Important Notice:</strong> This tool collects your dental concerns to help our team prepare for your consultation and does not provide a medical diagnosis or treatment recommendation. If you are experiencing{' '}
              <strong>
                severe facial or jaw swelling, uncontrolled bleeding, or difficulty breathing or swallowing
              </strong>
              , please seek urgent emergency medical care immediately rather than waiting for an online appointment.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
