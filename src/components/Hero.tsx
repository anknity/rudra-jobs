import { COMPANY_INFO, HERO_MARQUEE_ITEMS } from '../data/siteData'
import { StarIcon } from './Icons'
import { RollButton } from './RollButton'

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span className="eyebrow-icon">
              <StarIcon size={12} />
            </span>
            <span>Rudra Regular Job Services OPC Pvt. Ltd.</span>
          </div>

          <h1 className="hero-title">
            Your Workforce.
            <br />
            Our Responsibility.
          </h1>

          <p className="hero-subheadline">
            Reliable Manpower &amp; Workforce Management Solutions for Growing Businesses.
          </p>

          <p className="hero-desc">
            Rudra Jobss OPC Pvt. Ltd. provides comprehensive manpower, recruitment, payroll and
            staff management solutions to help businesses build efficient and productive teams.
          </p>

          <div className="hero-cta-row">
            <RollButton to="/contact" label="Hire Manpower" variant="dark" />
            <RollButton to="/services" label="Explore Services" variant="outline" />
          </div>

          <div className="hero-quick-meta">
            <span>Office Hours: {COMPANY_INFO.officeHours}</span>
            <span className="dot" aria-hidden="true" />
            <span>
              Direct Contact: {COMPANY_INFO.contactPerson} — {COMPANY_INFO.phoneDisplay}
            </span>
            <span className="dot" aria-hidden="true" />
            <span>Pin Code: {COMPANY_INFO.pinCode}</span>
          </div>
        </div>
      </div>

      <div
        className="marquee-wrap"
        aria-label="Industries and workforce sectors supported by Rudra Jobss"
      >
        <div className="marquee-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="marquee-group"
              aria-hidden={dupIndex === 1 ? 'true' : undefined}
            >
              {HERO_MARQUEE_ITEMS.map((item, idx) => (
                <div key={`${dupIndex}-${item.id}`} className="marquee-card">
                  <img
                    src={item.image}
                    alt={dupIndex === 0 ? item.alt : ''}
                    loading={dupIndex === 0 && idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="marquee-caption">{item.caption}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
