import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react'
import { CONTACT_METHODS, PREFERRED_TIME_SLOTS } from '../../data/dentalSymptoms'
import type {
  AppointmentFormValues,
  ConsultationData,
  ContactMethod,
  SubmittedAppointmentRequest,
} from '../../types/consultation'
import ConsultationSummary from './ConsultationSummary'
import SuccessConfirmation from './SuccessConfirmation'

interface AppointmentFormProps {
  consultation: ConsultationData
  hasTransferred: boolean
  submission: SubmittedAppointmentRequest | null
  onSubmissionComplete: (result: SubmittedAppointmentRequest) => void
  onEditConcern: () => void
  onStartOver: () => void
}

type FormErrors = Partial<Record<keyof AppointmentFormValues, string>>

const INITIAL_FORM_VALUES: AppointmentFormValues = {
  fullName: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  contactMethod: 'Phone Call',
}

function getTodayIsoDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Validates standard Indian 10-digit mobile numbers.
 * Accepts optional +91, 91, or leading 0 prefix and ignores spaces/hyphens/parentheses.
 */
function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, '')
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned)
}

function formatIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  const tenDigits = digits.length >= 10 ? digits.slice(-10) : digits
  if (tenDigits.length !== 10) return raw.trim()
  return `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim())
}

/**
 * FRONTEND-ONLY DEMO SUBMISSION HANDLER
 * -------------------------------------------------------------------------
 * Backend Integration Point:
 * Replace the simulated delay below with a real API call to your clinic's
 * scheduling/CRM backend, for example:
 *
 *   const res = await fetch('/api/appointments/request', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ patient, consultation }),
 *   })
 *   if (!res.ok) throw new Error('Unable to submit appointment request')
 *   return await res.json()
 *
 * Do NOT mark an appointment as "confirmed" in the UI until a real backend
 * booking service returns a confirmed slot.
 */
async function submitAppointmentRequestDemo(
  patient: AppointmentFormValues,
  consultation: ConsultationData,
): Promise<SubmittedAppointmentRequest> {
  await new Promise((resolve) => window.setTimeout(resolve, 850))

  const randomSuffix = Math.floor(1000 + Math.random() * 9000)
  return {
    referenceId: `MINT-${randomSuffix}`,
    submittedAt: new Date().toISOString(),
    patient: {
      ...patient,
      fullName: patient.fullName.trim(),
      phone: formatIndianPhone(patient.phone),
      email: patient.email.trim(),
    },
    consultation: {
      ...consultation,
      selectedTeeth: [...consultation.selectedTeeth],
      symptoms: [...consultation.symptoms],
      additionalNotes: consultation.additionalNotes.trim(),
    },
  }
}

export default function AppointmentForm({
  consultation,
  hasTransferred,
  submission,
  onSubmissionComplete,
  onEditConcern,
  onStartOver,
}: AppointmentFormProps) {
  const [values, setValues] = useState<AppointmentFormValues>(INITIAL_FORM_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const minDate = getTodayIsoDate()

  const validate = (form: AppointmentFormValues): FormErrors => {
    const nextErrors: FormErrors = {}

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }

    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your mobile number.'
    } else if (!isValidIndianPhone(form.phone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number (e.g., 98765 43210 or +91 98765 43210).'
    }

    if (form.email.trim() && !isValidEmail(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    } else if (form.contactMethod === 'Email' && !form.email.trim()) {
      nextErrors.email = 'Please provide your email address since Email is your preferred contact method.'
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.'
    } else if (form.preferredDate < minDate) {
      nextErrors.preferredDate = 'Please select today or a future date.'
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.'
    }

    return nextErrors
  }

  const updateField = <K extends keyof AppointmentFormValues>(
    field: K,
    value: AppointmentFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const copy = { ...prev }
      delete copy[field]
      return copy
    })
    setSubmitError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0]
      document.getElementById(`appointment-${firstErrorField}`)?.focus()
      return
    }

    setSubmitting(true)
    setSubmitError(null)

    try {
      const result = await submitAppointmentRequestDemo(values, consultation)
      onSubmissionComplete(result)
    } catch {
      setSubmitError('Something went wrong while preparing your request. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleFullReset = () => {
    setValues(INITIAL_FORM_VALUES)
    setErrors({})
    setSubmitError(null)
    onStartOver()
  }

  if (submission) {
    return (
      <SuccessConfirmation
        submission={submission}
        onStartOver={handleFullReset}
        onEditConcern={onEditConcern}
      />
    )
  }

  const contactIcon = (method: ContactMethod) => {
    if (method === 'Phone Call') return <Phone size={14} />
    if (method === 'WhatsApp') return <MessageCircle size={14} />
    return <Mail size={14} />
  }

  return (
    <div className="rounded-[1.75rem] border border-white/80 bg-white p-5 shadow-[0_28px_70px_-48px_rgba(24,59,50,0.45)] sm:p-7">
      {/* Consultation Summary from Concern Finder */}
      <ConsultationSummary
        consultation={consultation}
        hasTransferred={hasTransferred}
        onEditConcern={onEditConcern}
        onStartOver={handleFullReset}
      />

      {/* Patient Contact & Booking Preferences Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#5c947b]">
              <span className="size-1.5 rounded-full bg-[#63a991]" />
              Step 3 · Request Consultation
            </span>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#173b31]">
              Your Appointment Details
            </h3>
          </div>
          <span className="text-[11px] font-medium text-[#708b80]">
            Fields marked * are required
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Full Name */}
          <div className="sm:col-span-2">
            <label
              htmlFor="appointment-fullName"
              className="block text-xs font-bold text-[#254b3d]"
            >
              Full Name *
            </label>
            <input
              id="appointment-fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g., Aarav Sharma"
              value={values.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm text-[#183b32] placeholder:text-[#89a297] transition focus:bg-white focus:outline-none ${
                errors.fullName
                  ? 'border-[#d16056] bg-[#fff8f7] focus:border-[#c24b41]'
                  : 'border-[#d6e7dd] bg-[#f8fcf9] hover:border-[#a7d1bc] focus:border-[#397b60]'
              }`}
            />
            {errors.fullName && (
              <p
                id="error-fullName"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b54238]"
              >
                <AlertCircle size={13} className="shrink-0" />
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Indian Phone Number */}
          <div>
            <label
              htmlFor="appointment-phone"
              className="block text-xs font-bold text-[#254b3d]"
            >
              Phone Number (India) *
            </label>
            <input
              id="appointment-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : 'hint-phone'}
              className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm text-[#183b32] placeholder:text-[#89a297] transition focus:bg-white focus:outline-none ${
                errors.phone
                  ? 'border-[#d16056] bg-[#fff8f7] focus:border-[#c24b41]'
                  : 'border-[#d6e7dd] bg-[#f8fcf9] hover:border-[#a7d1bc] focus:border-[#397b60]'
              }`}
            />
            {errors.phone ? (
              <p
                id="error-phone"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#b54238]"
              >
                <AlertCircle size={13} className="mt-0.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            ) : (
              <p id="hint-phone" className="mt-1 text-[11px] text-[#7c978c]">
                10-digit Indian mobile number (+91 optional)
              </p>
            )}
          </div>

          {/* Email (Optional) */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="appointment-email"
                className="block text-xs font-bold text-[#254b3d]"
              >
                Email {values.contactMethod === 'Email' ? '*' : ''}
              </label>
              {values.contactMethod !== 'Email' && (
                <span className="text-[11px] font-medium text-[#7f9a8f]">Optional</span>
              )}
            </div>
            <input
              id="appointment-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm text-[#183b32] placeholder:text-[#89a297] transition focus:bg-white focus:outline-none ${
                errors.email
                  ? 'border-[#d16056] bg-[#fff8f7] focus:border-[#c24b41]'
                  : 'border-[#d6e7dd] bg-[#f8fcf9] hover:border-[#a7d1bc] focus:border-[#397b60]'
              }`}
            />
            {errors.email && (
              <p
                id="error-email"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#b54238]"
              >
                <AlertCircle size={13} className="mt-0.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Preferred Date */}
          <div>
            <label
              htmlFor="appointment-preferredDate"
              className="block text-xs font-bold text-[#254b3d]"
            >
              Preferred Appointment Date *
            </label>
            <input
              id="appointment-preferredDate"
              type="date"
              min={minDate}
              value={values.preferredDate}
              onChange={(e) => updateField('preferredDate', e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
              className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm text-[#183b32] transition focus:bg-white focus:outline-none ${
                errors.preferredDate
                  ? 'border-[#d16056] bg-[#fff8f7] focus:border-[#c24b41]'
                  : 'border-[#d6e7dd] bg-[#f8fcf9] hover:border-[#a7d1bc] focus:border-[#397b60]'
              }`}
            />
            {errors.preferredDate && (
              <p
                id="error-preferredDate"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b54238]"
              >
                <AlertCircle size={13} className="shrink-0" />
                {errors.preferredDate}
              </p>
            )}
          </div>

          {/* Preferred Time */}
          <div>
            <label
              htmlFor="appointment-preferredTime"
              className="block text-xs font-bold text-[#254b3d]"
            >
              Preferred Time *
            </label>
            <div className="relative mt-1.5">
              <select
                id="appointment-preferredTime"
                value={values.preferredTime}
                onChange={(e) => updateField('preferredTime', e.target.value)}
                aria-invalid={Boolean(errors.preferredTime)}
                aria-describedby={errors.preferredTime ? 'error-preferredTime' : undefined}
                className={`dental-select w-full appearance-none rounded-2xl border py-3 pl-4 pr-10 text-sm font-medium text-[#183b32] transition focus:bg-white focus:outline-none ${
                  errors.preferredTime
                    ? 'border-[#d16056] bg-[#fff8f7] focus:border-[#c24b41]'
                    : 'border-[#d6e7dd] bg-[#f8fcf9] hover:border-[#a7d1bc] focus:border-[#397b60]'
                }`}
              >
                <option value="">Choose a time window</option>
                {PREFERRED_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5e8a77]"
              />
            </div>
            {errors.preferredTime && (
              <p
                id="error-preferredTime"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b54238]"
              >
                <AlertCircle size={13} className="shrink-0" />
                {errors.preferredTime}
              </p>
            )}
          </div>

          {/* Preferred Contact Method */}
          <div className="sm:col-span-2">
            <span className="block text-xs font-bold text-[#254b3d]">
              Preferred Contact Method *
            </span>
            <div
              role="radiogroup"
              aria-label="Preferred contact method"
              className="mt-2 flex flex-wrap gap-2 sm:grid sm:grid-cols-3"
            >
              {CONTACT_METHODS.map((method) => {
                const active = values.contactMethod === method
                return (
                  <button
                    key={method}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => updateField('contactMethod', method)}
                    className={`flex min-h-[44px] flex-1 min-w-[105px] items-center justify-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-bold transition-all sm:min-w-0 sm:text-[13px] ${
                      active
                        ? 'border-[#317257] bg-[#397b60] text-white shadow-[0_10px_22px_-12px_rgba(39,102,75,0.75)]'
                        : 'border-[#dceae2] bg-[#f7fbf8] text-[#3a5f51] hover:border-[#a7d1bc] hover:bg-[#edf7f1]'
                    }`}
                  >
                    {contactIcon(method)}
                    <span className="whitespace-nowrap">{method}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-2xl border border-[#e8b4af] bg-[#fff5f4] px-4 py-3 text-xs font-semibold text-[#a53b32]"
          >
            <AlertCircle size={15} className="shrink-0" />
            {submitError}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="button-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-75"
          >
            {submitting ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Sending Consultation Request...
              </>
            ) : (
              <>
                Request Dental Consultation
                <ArrowRight size={17} />
              </>
            )}
          </button>
          <p className="mt-2.5 text-center text-[11px] leading-5 text-[#698479]">
            Submitting sends a consultation request (demo preview). Your dentist will review your concern and the clinic will contact you to confirm an appointment slot.
          </p>
        </div>

        {/* Emergency Notice */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#f0d8c8] bg-[#fffaf6] px-3.5 py-3 text-[11px] leading-5 text-[#7a4b32]">
          <ShieldAlert size={15} className="mt-0.5 shrink-0 text-[#c96f3b]" />
          <p>
            <strong>Urgent care notice:</strong> If you have severe facial swelling, uncontrolled bleeding, or difficulty breathing or swallowing, please seek immediate emergency medical care instead of waiting for an online appointment.
          </p>
        </div>
      </form>
    </div>
  )
}
