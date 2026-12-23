import type {
  FaqItem,
  IndustryItem,
  LegalDoc,
  LegalDocKey,
  MarqueeCardItem,
  NavLinkItem,
  PillarItem,
  ProcessStepItem,
  ServiceItem,
} from '../types/site'

export const COMPANY_INFO = {
  brandFirst: 'Rudra',
  brandSecond: 'Jobss',
  subtitle: 'OPC Private Limited',
  legalUnitLine: 'A unit of Rudra Regular Job Services OPC Pvt. Ltd.',
  coEntity: 'Rudra Jobss & Geogravity Services Pvt. Ltd.',
  registeredUnits:
    'Rudra Jobss (A unit of Rudra Regular Job Services OPC Pvt. Ltd.) & Geogravity Services Pvt. Ltd.',
  contactPerson: 'Ravi Sir',
  phoneDisplay: '9835604441',
  phoneHref: 'tel:+919835604441',
  whatsappNumber: '919835604441',
  email: 'hr.rudrajobss@gmail.com',
  officeHours: '12:00 PM to 4:00 PM',
  officeHoursShort: '12:00 PM – 4:00 PM',
  pinCode: '800023',
  address:
    'Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin Code – 800023',
  addressShort:
    'Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin – 800023',
  footerTagline:
    'RUDRA JOBSS OPC PRIVATE LIMITED — Your Trusted Partner for Manpower, Recruitment & Workforce Management Solutions.',
  copyright: 'Copyright © 2026 Rudra Jobss OPC Pvt. Ltd. All Rights Reserved.',
} as const

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About Us', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'contact', label: 'Contact', to: '/contact' },
]

export const HERO_MARQUEE_ITEMS: MarqueeCardItem[] = [
  {
    id: 'corporate',
    image: '/assets/hero-corporate.jpg',
    alt: 'Modern corporate office team collaborating on laptops',
    caption: 'Corporate & IT',
  },
  {
    id: 'industrial',
    image: '/assets/hero-industrial.jpg',
    alt: 'Skilled Indian manufacturing worker in a modern production facility',
    caption: 'Manufacturing',
  },
  {
    id: 'logistics',
    image: '/assets/hero-logistics.jpg',
    alt: 'Warehouse staff coordinating inventory along storage racks',
    caption: 'Logistics',
  },
  {
    id: 'hospitality',
    image: '/assets/hero-hospitality.jpg',
    alt: 'Welcoming hotel reception staff at a hospitality front desk',
    caption: 'Hospitality',
  },
  {
    id: 'warehousing',
    image: '/assets/hero-infrastructure.jpg',
    alt: 'Industrial facility aisle with forklift operator managing cargo',
    caption: 'Warehousing',
  },
  {
    id: 'healthcare',
    image: '/assets/hero-healthcare.jpg',
    alt: 'Healthcare professional reviewing patient charts in a hospital corridor',
    caption: 'Healthcare',
  },
]

export const VALUE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Right Talent, Right Opportunity',
    description: 'Sourcing suitable candidates based on business requirements.',
  },
  {
    index: '02',
    title: 'Flexible Staffing',
    description: 'Permanent, temporary and contractual workforce options.',
  },
  {
    index: '03',
    title: 'Simplified Payroll',
    description: 'Support for salary processing and payroll administration.',
  },
  {
    index: '04',
    title: 'Reliable Support',
    description: 'Workforce coordination and assistance based on agreed service scope.',
  },
]

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Manpower Supply',
    description:
      'Providing skilled, semi-skilled and unskilled workforce according to business requirements.',
    panelTitle: 'Workforce Categories',
    panelDescription:
      'Aligned deployment across technical, operational, and general support functions.',
    tags: ['Skilled', 'Semi-Skilled', 'Unskilled'],
    icon: 'users',
  },
  {
    number: '02',
    title: 'Recruitment & Placement',
    description:
      'Candidate sourcing, screening, interview coordination and hiring support for suitable roles.',
    panelTitle: 'Hiring Support',
    panelDescription:
      'Structured candidate shortlisting so your team interviews only relevant applicants.',
    tags: ['Sourcing', 'Screening', 'Interviews'],
    icon: 'search',
  },
  {
    number: '03',
    title: 'Payroll Management',
    description: 'Salary processing, payslip preparation and payroll administration.',
    panelTitle: 'Payroll Administration',
    panelDescription:
      'Consistent monthly disbursement support with clear payslips and records.',
    tags: ['Salaries', 'Payslips', 'Admin'],
    icon: 'payroll',
  },
  {
    number: '04',
    title: 'Staff Management',
    description:
      'Employee records, attendance coordination, leave administration and workforce support.',
    panelTitle: 'Employee Coordination',
    panelDescription:
      'Organized documentation, attendance tracking, and day-to-day HR assistance.',
    tags: ['Records', 'Attendance', 'Leave Admin'],
    icon: 'calendar',
  },
  {
    number: '05',
    title: 'Contract Staffing',
    description:
      'Temporary and contractual workforce solutions for project-based and ongoing requirements.',
    panelTitle: 'Agile Workforce',
    panelDescription:
      'Flexible staffing arrangements that scale cleanly with project timelines.',
    tags: ['Temporary', 'Project-Based', 'Ongoing'],
    icon: 'briefcase',
  },
  {
    number: '06',
    title: 'Facility Management',
    description:
      'Housekeeping and operational support staff for offices and business facilities.',
    panelTitle: 'Facility Support',
    panelDescription:
      'Dependable on-site support personnel keeping commercial spaces running smoothly.',
    tags: ['Housekeeping', 'Support Staff', 'Operations'],
    icon: 'building',
  },
]

export const SERVICE_OPTIONS: string[] = [
  ...SERVICES.map((s) => s.title),
  'General Workforce Enquiry',
]

export const INDUSTRIES: IndustryItem[] = [
  {
    code: '01',
    title: 'Manufacturing & Industrial',
    description: 'Skilled, semi-skilled, and floor operational teams.',
    icon: 'factory',
  },
  {
    code: '02',
    title: 'Corporate & IT Companies',
    description: 'Office staffing, recruitment, and payroll support.',
    icon: 'laptop',
  },
  {
    code: '03',
    title: 'Retail & E-commerce',
    description: 'Store associates, fulfillment, and backend teams.',
    icon: 'retail',
  },
  {
    code: '04',
    title: 'Hotels & Hospitality',
    description: 'Guest-facing, housekeeping, and support personnel.',
    icon: 'hospitality',
  },
  {
    code: '05',
    title: 'Healthcare & Hospitals',
    description: 'Administrative, front-desk, and facility staff.',
    icon: 'healthcare',
  },
  {
    code: '06',
    title: 'Construction & Infrastructure',
    description: 'Project-based manpower and site support crews.',
    icon: 'construction',
  },
  {
    code: '07',
    title: 'Logistics & Warehousing',
    description: 'Dispatch, inventory, and warehouse workforce.',
    icon: 'logistics',
  },
  {
    code: '08',
    title: 'Educational Institutions',
    description: 'Campus operations, housekeeping, and admin staff.',
    icon: 'education',
  },
]

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: 1,
    title: 'Share Requirement',
    description:
      'Submit your role details, workforce type, and hiring timeline so we can align the right staffing option for your business.',
    image: '/assets/process-requirement.jpg',
    alt: 'Business professionals reviewing workforce documents together at an office desk',
  },
  {
    step: 2,
    title: 'Screen & Coordinate',
    description:
      'We source and screen suitable candidates and coordinate interviews based on your specified job scope and preferences.',
    image: '/assets/process-screening.jpg',
    alt: 'Recruiter interviewing a job candidate across an office desk',
  },
  {
    step: 3,
    title: 'Deploy & Support',
    description:
      'Structured onboarding followed by attendance coordination, payroll administration, and ongoing workforce support.',
    image: '/assets/process-deployment.jpg',
    alt: 'Manager welcoming a newly selected candidate with a handshake in an office',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services does Rudra Jobss provide?',
    answer:
      'We provide Manpower Supply (skilled, semi-skilled, and unskilled), Recruitment & Placement, Payroll Management, Staff Management, Contract Staffing, and Facility Management services based on agreed business requirements.',
  },
  {
    question: 'What staffing models are available for employers?',
    answer:
      'We offer flexible permanent, temporary, and contractual workforce options tailored for both project-based and ongoing operational needs.',
  },
  {
    question: 'Which industries do you support?',
    answer:
      'We aim to support Manufacturing & Industrial, Corporate & IT Companies, Retail & E-commerce, Hotels & Hospitality, Healthcare & Hospitals, Construction & Infrastructure, Logistics & Warehousing, and Educational Institutions.',
  },
  {
    question: 'How can I request manpower or contact your office?',
    answer:
      'Fill out the Employer Enquiry Form above to prepare and send your requirement directly via WhatsApp or Email, or contact Ravi Sir directly on 9835604441 or hr.rudrajobss@gmail.com.',
  },
  {
    question: 'What are your office hours and address?',
    answer:
      'Our office hours are 12:00 PM to 4:00 PM. You can visit us at Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin Code – 800023.',
  },
]

export const LEGAL_DOCS: Record<LegalDocKey, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'Rudra Jobss (A unit of Rudra Regular Job Services OPC Pvt. Ltd.) respects your privacy. This website is an informational website designed to help employers connect with our team.',
    bullets: [
      'Information entered in the Employer Enquiry Form stays in your browser and is not stored on any external database by this webpage.',
      'When you choose to send an enquiry via WhatsApp or Email, the details are transmitted directly through those respective platforms to our official contact details (9835604441 or hr.rudrajobss@gmail.com).',
      'Please do not share sensitive personal identity documents, bank details, or confidential data through the initial enquiry form.',
    ],
    closing:
      'For privacy-related questions, please reach out to us during office hours (12:00 PM to 4:00 PM) at hr.rudrajobss@gmail.com.',
  },
  terms: {
    title: 'Terms & Conditions',
    intro:
      'Welcome to the official website for Rudra Jobss OPC Pvt. Ltd. (a unit of Rudra Regular Job Services OPC Pvt. Ltd.) and Geogravity Services Pvt. Ltd.',
    bullets: [
      'Service scope, staffing models (permanent, temporary, or contractual), timelines, and commercial terms are finalized through formal mutual agreement and applicable employment regulations.',
      'All content displayed on this website is for general business enquiry purposes.',
      'Official communication occurs only via verified channels: phone 9835604441 (Ravi Sir), email hr.rudrajobss@gmail.com, or our office at Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin Code – 800023 (12:00 PM to 4:00 PM).',
    ],
    closing: 'Copyright © 2026 Rudra Jobss OPC Pvt. Ltd. All Rights Reserved.',
  },
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
