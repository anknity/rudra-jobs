export type ServiceIconKey =
  | 'users'
  | 'search'
  | 'payroll'
  | 'calendar'
  | 'briefcase'
  | 'building'

export type IndustryIconKey =
  | 'factory'
  | 'laptop'
  | 'retail'
  | 'hospitality'
  | 'healthcare'
  | 'construction'
  | 'logistics'
  | 'education'

export type LegalDocKey = 'privacy' | 'terms'

export interface NavLinkItem {
  id: string
  label: string
  to: string
}

export interface MarqueeCardItem {
  id: string
  image: string
  alt: string
  caption: string
}

export interface PillarItem {
  index: string
  title: string
  description: string
}

export interface ServiceItem {
  number: string
  title: string
  description: string
  panelTitle: string
  panelDescription: string
  tags: string[]
  icon: ServiceIconKey
}

export interface IndustryItem {
  code: string
  title: string
  description: string
  icon: IndustryIconKey
}

export interface ProcessStepItem {
  step: number
  title: string
  description: string
  image: string
  alt: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface EnquiryFormValues {
  name: string
  company: string
  mobile: string
  email: string
  service: string
  message: string
}

export interface LegalDoc {
  title: string
  intro: string
  bullets: string[]
  closing: string
}
