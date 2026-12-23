import { PROCESS_STEPS, VALUE_PILLARS } from '../data/siteData'
import { Reveal } from './Reveal'

export function ProcessAndWhyUs() {
  return (
    <section className="process-section section-outer-margin" id="why-us">
      <div className="container">
        <Reveal className="process-header">
          <span className="eyebrow-pill eyebrow-pill--white">Why Choose Us</span>
          <h2 className="section-title section-title--light">Seamless Staffing Process</h2>
          <p>
            From understanding your requirement to ongoing payroll and employee coordination —
            structured for clarity and dependability.
          </p>
        </Reveal>

        <div className="process-grid">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 120} className="process-step">
              <span className="step-badge">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="process-img-wrap">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="why-divider" />

        <div className="why-grid">
          {VALUE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delayMs={idx * 80} className="why-item">
              <div className="why-dot" aria-hidden="true" />
              <h4>{pillar.title}</h4>
              <p>{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
