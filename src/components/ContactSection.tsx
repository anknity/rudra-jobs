import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  COMPANY_INFO,
  SERVICE_OPTIONS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/siteData'
import type { EnquiryFormValues } from '../types/site'
import { CheckIcon, ClockIcon, CopyIcon, MailIcon, MapPinIcon, PhoneIcon } from './Icons'
import { Reveal } from './Reveal'
import { RollButton } from './RollButton'

type FieldKey = keyof EnquiryFormValues
type FieldErrors = Partial<Record<FieldKey, string>>

const INITIAL_VALUES: EnquiryFormValues = {
  name: '',
  company: '',
  mobile: '',
  email: '',
  service: '',
  message: '',
}

const VALIDATORS: Record<FieldKey, { test: (v: string) => boolean; msg: string }> = {
  name: {
    test: (v) => v.trim().length >= 2,
    msg: 'Please enter your name.',
  },
  company: {
    test: (v) => v.trim().length >= 2,
    msg: 'Please enter your company name.',
  },
  mobile: {
    test: (v) => v.replace(/\D/g, '').length >= 10,
    msg: 'Please enter a valid 10-digit mobile number.',
  },
  email: {
    test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    msg: 'Please enter a valid email address.',
  },
  service: {
    test: (v) => v.trim().length > 0,
    msg: 'Please choose the service you need.',
  },
  message: {
    test: (v) => v.trim().length >= 10,
    msg: 'Please share a brief message about your requirement.',
  },
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const tmp = document.createElement('textarea')
      tmp.value = value
      document.body.appendChild(tmp)
      tmp.select()
      document.execCommand('copy')
      tmp.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      className={`copy-chip${copied ? ' is-copied' : ''}`}
      onClick={handleCopy}
    >
      <CopyIcon size={12} />
      <span>{copied ? 'Copied!' : label}</span>
    </button>
  )
}

export function ContactSection() {
  const [searchParams] = useSearchParams()
  const requestedService = searchParams.get('service') ?? ''
  const [values, setValues] = useState<EnquiryFormValues>(() => ({
    ...INITIAL_VALUES,
    service: SERVICE_OPTIONS.includes(requestedService) ? requestedService : '',
  }))
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState<EnquiryFormValues | null>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!requestedService || !SERVICE_OPTIONS.includes(requestedService)) return
    setValues((prev) => ({ ...prev, service: requestedService }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next.service
      return next
    })
    setSubmitted(null)
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true })
    }, 150)
    return () => window.clearTimeout(timer)
  }, [requestedService])

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const key = e.target.name as FieldKey
    const nextVal = e.target.value
    setValues((prev) => ({ ...prev, [key]: nextVal }))
    if (errors[key] !== undefined) {
      const rule = VALIDATORS[key]
      setErrors((prev) => {
        const next = { ...prev }
        if (rule.test(nextVal)) {
          delete next[key]
        } else {
          next[key] = rule.msg
        }
        return next
      })
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: FieldErrors = {}
    const cleaned = { ...values }
    ;(Object.keys(VALIDATORS) as FieldKey[]).forEach((key) => {
      const trimmed = values[key].trim()
      cleaned[key] = trimmed
      if (!VALIDATORS[key].test(trimmed)) {
        nextErrors[key] = VALIDATORS[key].msg
      }
    })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstKey = (Object.keys(VALIDATORS) as FieldKey[]).find((k) => nextErrors[k])
      if (firstKey) {
        const el = e.currentTarget.elements.namedItem(firstKey) as HTMLElement | null
        el?.focus()
      }
      return
    }

    setErrors({})
    setValues(cleaned)
    setSubmitted(cleaned)
  }

  const formattedSummary = submitted
    ? [
        'Employer Enquiry — Rudra Jobss OPC Pvt. Ltd.',
        `Name: ${submitted.name}`,
        `Company Name: ${submitted.company}`,
        `Mobile Number: ${submitted.mobile}`,
        `Email: ${submitted.email}`,
        `Required Service: ${submitted.service}`,
        `Message: ${submitted.message}`,
      ].join('\n')
    : ''

  const directWaUrl = buildWhatsAppUrl(
    'Hello Ravi Sir, I am reaching out regarding manpower services at Rudra Jobss.',
  )

  return (
    <section className="section-space section-space--compact-top" id="contact">
      <div className="container">
        <div className="contact-grid">
          <Reveal immediate>
            <div className="contact-info-card" style={{ marginTop: 0 }}>
              <div className="contact-row">
                <div className="contact-row-icon">
                  <PhoneIcon size={20} />
                </div>
                <div className="contact-row-body">
                  <div className="contact-label">Phone / Contact Person</div>
                  <div className="contact-value">
                    {COMPANY_INFO.contactPerson} —{' '}
                    <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phoneDisplay}</a>
                  </div>
                  <CopyButton value={COMPANY_INFO.phoneDisplay} label="Copy Number" />
                </div>
              </div>

              <div className="contact-rule" />

              <div className="contact-row">
                <div className="contact-row-icon">
                  <MailIcon size={20} />
                </div>
                <div className="contact-row-body">
                  <div className="contact-label">Official Email</div>
                  <div className="contact-value">
                    <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                  </div>
                  <CopyButton value={COMPANY_INFO.email} label="Copy Email" />
                </div>
              </div>

              <div className="contact-rule" />

              <div className="contact-row">
                <div className="contact-row-icon">
                  <ClockIcon size={20} />
                </div>
                <div className="contact-row-body">
                  <div className="contact-label">Office Timings</div>
                  <div className="contact-value">{COMPANY_INFO.officeHours}</div>
                </div>
              </div>

              <div className="contact-rule" />

              <div className="contact-row">
                <div className="contact-row-icon">
                  <MapPinIcon size={20} />
                </div>
                <div className="contact-row-body">
                  <div className="contact-label">Office Address</div>
                  <div className="contact-value">{COMPANY_INFO.address}</div>
                </div>
              </div>

              <div className="contact-rule" />

              <div className="contact-row-body">
                <div className="contact-label">Registered Units</div>
                <div className="contact-units-text">{COMPANY_INFO.registeredUnits}</div>
              </div>
            </div>

            <div className="contact-quick-btns">
              <RollButton
                href={COMPANY_INFO.phoneHref}
                label={`Call ${COMPANY_INFO.phoneDisplay}`}
                hoverLabel="Call Now"
                variant="dark"
                size="sm"
                withIcon={false}
              />
              <RollButton
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                label="Chat on WhatsApp"
                hoverLabel="Open WhatsApp"
                variant="wa"
                size="sm"
                withIcon={false}
              />
            </div>
          </Reveal>

          <Reveal immediate className="form-card">
            <div className="form-card-head">
              <h3>Employer Enquiry Form</h3>
              <p>
                Share your staffing requirement below. Once verified, you can send it straight to{' '}
                {COMPANY_INFO.contactPerson} via WhatsApp or Email.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className={`field${errors.name ? ' has-error' : ''}`}>
                    <label htmlFor="f-name">Name *</label>
                    <input
                      ref={nameInputRef}
                      id="f-name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      required
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className={`field${errors.company ? ' has-error' : ''}`}>
                    <label htmlFor="f-company">Company Name *</label>
                    <input
                      id="f-company"
                      name="company"
                      type="text"
                      placeholder="Your organization name"
                      autoComplete="organization"
                      value={values.company}
                      onChange={handleChange}
                      required
                    />
                    {errors.company && <span className="field-error">{errors.company}</span>}
                  </div>

                  <div className={`field${errors.mobile ? ' has-error' : ''}`}>
                    <label htmlFor="f-mobile">Mobile Number *</label>
                    <input
                      id="f-mobile"
                      name="mobile"
                      type="tel"
                      placeholder="10-digit mobile number"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.mobile}
                      onChange={handleChange}
                      required
                    />
                    {errors.mobile && <span className="field-error">{errors.mobile}</span>}
                  </div>

                  <div className={`field${errors.email ? ' has-error' : ''}`}>
                    <label htmlFor="f-email">Email *</label>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      required
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className={`field field-full${errors.service ? ' has-error' : ''}`}>
                    <label htmlFor="f-service">Required Service *</label>
                    <select
                      id="f-service"
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && <span className="field-error">{errors.service}</span>}
                  </div>

                  <div className={`field field-full${errors.message ? ' has-error' : ''}`}>
                    <label htmlFor="f-message">Message *</label>
                    <textarea
                      id="f-message"
                      name="message"
                      placeholder="Briefly describe required roles, approximate headcount, location, and timeline..."
                      value={values.message}
                      onChange={handleChange}
                      required
                    />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>
                </div>

                <div className="form-submit-row">
                  <p className="form-note">
                    Direct handoff: submits directly through WhatsApp or Email so no enquiry is
                    lost.
                  </p>
                  <RollButton
                    type="submit"
                    label="Prepare Enquiry"
                    hoverLabel="Send Enquiry"
                    variant="dark"
                    size="lg"
                  />
                </div>
              </form>
            ) : (
              <div className="form-success" role="status" aria-live="polite">
                <span className="form-success-badge">
                  <CheckIcon size={14} />
                  Ready to Send
                </span>
                <h4>Your enquiry summary is ready</h4>
                <p>
                  Choose WhatsApp or Email below to send these details directly to{' '}
                  {COMPANY_INFO.contactPerson} at Rudra Jobss (office hours:{' '}
                  {COMPANY_INFO.officeHoursShort}).
                </p>
                <div className="summary-box">{formattedSummary}</div>
                <div className="success-actions">
                  <RollButton
                    href={buildWhatsAppUrl(formattedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    label="Send via WhatsApp"
                    variant="wa"
                    withIcon={false}
                  />
                  <RollButton
                    href={buildMailtoUrl(
                      `Manpower Enquiry: ${submitted.service} — ${submitted.company}`,
                      formattedSummary,
                    )}
                    label="Send via Email"
                    variant="dark"
                    withIcon={false}
                  />
                  <RollButton
                    label="Edit Details"
                    variant="outline"
                    withIcon={false}
                    onClick={() => setSubmitted(null)}
                  />
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
