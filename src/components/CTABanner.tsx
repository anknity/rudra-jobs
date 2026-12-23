import { buildWhatsAppUrl } from '../data/siteData'
import { Reveal } from './Reveal'
import { RollButton } from './RollButton'

export function CTABanner() {
  const waUrl = buildWhatsAppUrl(
    'Hello Rudra Jobss, we would like to discuss our manpower requirements.',
  )

  return (
    <section className="section-outer-margin cta-wrap">
      <div className="container cta-container">
        <Reveal className="cta-card">
          <div className="cta-orb-1" aria-hidden="true" />
          <div className="cta-orb-2" aria-hidden="true" />
          <div className="cta-inner">
            <div>
              <span className="eyebrow-pill eyebrow-pill--accent">Get Started</span>
              <h2>Looking for Reliable Manpower?</h2>
              <p>
                Let us help you find the right workforce for your business. Share your requirements
                with our team and explore a staffing solution that fits your needs.
              </p>
            </div>
            <div className="cta-actions">
              <RollButton to="/contact" label="Request Manpower" variant="primary" size="lg" />
              <RollButton
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                label="WhatsApp Us"
                hoverLabel="Chat Now"
                variant="outline-light"
                size="lg"
                withIcon={false}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
