export type JawSelection = 'upper' | 'lower' | 'both'

export type ToothCategory =
  | 'central-incisor'
  | 'lateral-incisor'
  | 'canine'
  | 'first-premolar'
  | 'second-premolar'
  | 'first-molar'
  | 'second-molar'
  | 'third-molar'

export type DentalQuadrant = 'upper-right' | 'upper-left' | 'lower-left' | 'lower-right'

export interface ToothData {
  /** FDI World Dental Federation two-digit notation (e.g. "16", "36") */
  id: string
  jaw: 'upper' | 'lower'
  side: 'right' | 'left'
  quadrant: DentalQuadrant
  quadrantLabel: string
  name: string
  shortName: string
  category: ToothCategory
  /** Center X in 540x500 SVG coordinate space */
  x: number
  /** Center Y in 540x500 SVG coordinate space */
  y: number
  /** Rotation angle in degrees to follow natural dental arch */
  rotation: number
  /** Anatomical scale multipliers */
  scaleX: number
  scaleY: number
  /** Outer radial label position for crisp FDI numbering */
  labelX: number
  labelY: number
}

export interface ConsultationData {
  selectedTeeth: string[]
  jawSelection: JawSelection
  symptoms: string[]
  discomfortTrigger: string
  severity: string
  problemDuration: string
  additionalNotes: string
}

export type ContactMethod = 'Phone Call' | 'WhatsApp' | 'Email'

export interface AppointmentFormValues {
  fullName: string
  phone: string
  email: string
  preferredDate: string
  preferredTime: string
  contactMethod: ContactMethod
}

export interface SubmittedAppointmentRequest {
  referenceId: string
  submittedAt: string
  patient: AppointmentFormValues
  consultation: ConsultationData
}

export const INITIAL_CONSULTATION_DATA: ConsultationData = {
  selectedTeeth: [],
  jawSelection: 'both',
  symptoms: [],
  discomfortTrigger: '',
  severity: '',
  problemDuration: '',
  additionalNotes: '',
}
