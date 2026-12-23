import { COMPANY_INFO } from '../data/siteData'
import { Reveal } from './Reveal'

const VISION_VALUES = ['Trust', 'Integrity', 'Excellence']

export function Vision() {
  return (
    <section className="vision-wrap section-outer-margin" id="vision" style={{ marginBottom: 48 }}>
      <Reveal className="vision-banner">
        <img
          src="/assets/vision-banner.jpg"
          alt="Corporate leadership and workforce team collaborating in a modern meeting room"
          loading="lazy"
          decoding="async"
        />
        <div className="vision-scrim" aria-hidden="true" />
        <div className="vision-content">
          <span className="eyebrow-pill eyebrow-pill--glass">Our Vision</span>
          <h2 className="vision-heading">Building a Stronger Workforce for a Better Future</h2>
          <p className="vision-body">
            Our vision is to become a trusted and preferred manpower and workforce solutions
            partner, recognized for connecting the right people with the right opportunities. We
            aspire to contribute to business growth and employment generation by promoting
            dependable staffing practices, professional workforce management and long-term
            relationships built on trust, integrity and excellence.
          </p>
          <div className="vision-footer-row">
            <div className="vision-chips">
              {VISION_VALUES.map((val) => (
                <span key={val} className="vision-chip">
                  {val}
                </span>
              ))}
            </div>
            <span className="vision-entity">{COMPANY_INFO.coEntity}</span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
