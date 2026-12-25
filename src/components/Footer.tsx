import { Link } from 'react-router-dom'
import { COMPANY_INFO } from '../data/siteData'
import type { LegalDocKey } from '../types/site'
import { BrandLogo } from './BrandLogo'

interface FooterProps {
  onOpenLegal: (docKey: LegalDocKey) => void
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <BrandLogo light subtitle={COMPANY_INFO.legalUnitLine} />
            <p className="footer-tagline">{COMPANY_INFO.footerTagline}</p>
            <span className="footer-entity-pill">{COMPANY_INFO.coEntity}</span>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h4>Pages</h4>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/services">Services</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li>
                  <Link to="/about#vision">Our Vision</Link>
                </li>
                <li>
                  <Link to="/services#industries">Industries We Serve</Link>
                </li>
                <li>
                  <Link to="/services#why-us">Why Choose Us</Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => onOpenLegal('privacy')}
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => onOpenLegal('terms')}
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-col footer-col--address">
              <h4>Address &amp; Contact</h4>
              <ul>
                <li className="footer-contact-line">
                  <strong>Direct Contact:</strong> {COMPANY_INFO.contactPerson} —{' '}
                  <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phoneDisplay}</a>
                </li>
                <li className="footer-contact-line">
                  <strong>Email:</strong>{' '}
                  <a className="footer-email" href={`mailto:${COMPANY_INFO.email}`}>
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="footer-contact-line">
                  <strong>Office Hours:</strong> {COMPANY_INFO.officeHours}
                </li>
                <li className="footer-contact-line">
                  <strong>Address:</strong> {COMPANY_INFO.address}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{COMPANY_INFO.copyright}</p>
          <div className="footer-legal-links">
            <button type="button" onClick={() => onOpenLegal('privacy')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onOpenLegal('terms')}>
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
