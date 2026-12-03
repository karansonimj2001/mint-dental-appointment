import type { ContactMethod } from '../types/consultation'

export interface SymptomOption {
  id: string
  label: string
}

export const DENTAL_SYMPTOMS: SymptomOption[] = [
  { id: 'tooth-pain', label: 'Tooth Pain' },
  { id: 'sensitivity', label: 'Sensitivity' },
  { id: 'cavity-black-spot', label: 'Cavity / Black Spot' },
  { id: 'broken-tooth', label: 'Broken Tooth' },
  { id: 'swelling', label: 'Swelling' },
  { id: 'bleeding-gums', label: 'Bleeding Gums' },
  { id: 'missing-tooth', label: 'Missing Tooth' },
  { id: 'loose-tooth', label: 'Loose Tooth' },
  { id: 'bad-breath', label: 'Bad Breath' },
  { id: 'discoloration', label: 'Discoloration' },
  { id: 'other', label: 'Other' },
]

export const DISCOMFORT_TRIGGERS: string[] = [
  'While eating',
  'While chewing',
  'With hot food or drinks',
  'With cold food or drinks',
  'At night',
  'Constant pain',
  'Occasionally',
]

export const SEVERITY_OPTIONS: string[] = [
  'Mild',
  'Moderate',
  'Severe',
  'No pain, just a concern',
]

export const PROBLEM_DURATION_OPTIONS: string[] = [
  'Today',
  '2–3 days ago',
  'Within a week',
  'More than a week ago',
  'Several months ago',
  'Not sure',
]

export const PREFERRED_TIME_SLOTS: string[] = [
  'Morning (9:30 AM – 12:00 PM)',
  'Midday (12:00 PM – 2:30 PM)',
  'Afternoon (2:30 PM – 5:00 PM)',
  'Evening (5:00 PM – 8:00 PM)',
]

export const CONTACT_METHODS: ContactMethod[] = ['Phone Call', 'WhatsApp', 'Email']
