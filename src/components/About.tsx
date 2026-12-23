import { VALUE_PILLARS } from '../data/siteData'
import { Reveal } from './Reveal'
import { RollButton } from './RollButton'

export function About() {
  return (
    <section className="about-section section-outer-margin" id="about" style={{ marginTop: 24 }}>
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <span className="eyebrow-pill eyebrow-pill--white">Who We Are</span>
          </Reveal>

          <Reveal>
            <h2 className="about-heading">Connecting Businesses with Dependable Talent</h2>
            <p className="about-body">
              Rudra Jobss OPC Pvt. Ltd. is a workforce solutions company dedicated to connecting
              businesses with the right talent. We help organizations simplify their workforce
              requirements through professional recruitment, manpower outsourcing, payroll
              management and employee administration services. Our focus is to deliver reliable
              staffing solutions while helping businesses concentrate on their core operations.
            </p>
            <div className="about-cta">
              <RollButton to="/services" label="Explore Services" variant="dark" size="lg" />
            </div>
          </Reveal>
        </div>

        <div className="pillars-grid">
          {VALUE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delayMs={idx * 80} className="pillar-item">
              <div className="pillar-index">
                {pillar.index}
                <span>.</span>
              </div>
              <div className="pillar-rule" />
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
