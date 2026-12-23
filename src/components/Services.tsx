import { useNavigate } from 'react-router-dom'
import { SERVICES } from '../data/siteData'
import { ServiceIcon } from './Icons'
import { Reveal } from './Reveal'
import { RollButton } from './RollButton'

interface ServicesProps {
  limit?: number
  eyebrow?: string
  title?: string
  subtitle?: string
  ctaLabel?: string
  ctaHoverLabel?: string
  ctaTo?: string
  compactTop?: boolean
}

export function Services({
  limit,
  eyebrow = 'Our Services',
  title = 'Workforce & HR Services',
  subtitle = "Structured staffing, hiring, payroll, and operational support tailored to your organization's requirements.",
  ctaLabel = 'Request Manpower',
  ctaHoverLabel = 'Get a Quote',
  ctaTo = '/contact',
  compactTop = false,
}: ServicesProps) {
  const navigate = useNavigate()
  const displayedServices = limit ? SERVICES.slice(0, limit) : SERVICES

  const handleRequest = (serviceTitle: string) => {
    navigate(`/contact?service=${encodeURIComponent(serviceTitle)}`)
  }

  return (
    <section
      className={`section-space${compactTop ? ' section-space--compact-top' : ''}`}
      id="services"
    >
      <div className="container">
        <Reveal className="section-head-split">
          <div>
            <span className="eyebrow-pill">{eyebrow}</span>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <RollButton
            to={ctaTo}
            label={ctaLabel}
            hoverLabel={ctaHoverLabel}
            variant="dark"
            withIcon={false}
          />
        </Reveal>

        <div className="section-rule" />

        <div className="services-grid">
          {displayedServices.map((service, idx) => (
            <Reveal key={service.number} delayMs={(idx % 2) * 80} className="service-card">
              <div className="service-panel-left">
                <div>
                  <span className="service-num">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <div>
                  <RollButton
                    label="Request Service"
                    variant="dark"
                    onClick={() => handleRequest(service.title)}
                  />
                </div>
              </div>

              <div className="service-panel-right">
                <div>
                  <div className="service-icon-orb">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h4>{service.panelTitle}</h4>
                  <p>{service.panelDescription}</p>
                </div>
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="service-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
