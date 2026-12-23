import { INDUSTRIES } from '../data/siteData'
import { IndustryIcon } from './Icons'
import { Reveal } from './Reveal'
import { RollButton } from './RollButton'

export function Industries() {
  return (
    <section className="industries-section section-outer-margin" id="industries">
      <div className="container">
        <Reveal className="section-head-split">
          <div>
            <span className="eyebrow-pill eyebrow-pill--white">Industries We Serve</span>
            <h2 className="section-title">Supporting Workforce Across Sectors</h2>
            <p className="section-subtitle">
              We aim to support workforce requirements across a range of sectors, including:
            </p>
          </div>
          <RollButton
            to="/contact"
            label="Discuss Your Sector"
            hoverLabel="Contact Our Team"
            variant="outline"
            withIcon={false}
          />
        </Reveal>

        <div className="industries-grid" style={{ marginTop: 12 }}>
          {INDUSTRIES.map((industry, idx) => (
            <Reveal key={industry.code} delayMs={(idx % 4) * 50} className="industry-card">
              <div className="industry-top">
                <div className="industry-icon">
                  <IndustryIcon name={industry.icon} />
                </div>
                <span className="industry-code">{industry.code}</span>
              </div>
              <div>
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
