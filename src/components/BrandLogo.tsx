import { Link } from 'react-router-dom'
import { COMPANY_INFO } from '../data/siteData'

interface BrandLogoProps {
  light?: boolean
  subtitle?: string
  onClick?: () => void
  ariaLabel?: string
}

export function BrandLogo({
  light = false,
  subtitle = COMPANY_INFO.subtitle,
  onClick,
  ariaLabel = 'Rudra Jobss OPC Private Limited Home',
}: BrandLogoProps) {
  if (light) {
    return (
      <Link to="/" className="brand-logo brand-logo--footer" onClick={onClick} aria-label={ariaLabel}>
        <img
          src="/assets/rudra-logo-full-white.png"
          alt="Rudra Jobss"
          className="brand-logo-full-img"
        />
        <span className="brand-sub brand-sub--light">{subtitle}</span>
      </Link>
    )
  }

  return (
    <Link to="/" className="brand-logo brand-logo--header" onClick={onClick} aria-label={ariaLabel}>
      <img
        src="/assets/rudra-logo-mark.png"
        alt=""
        className="brand-logo-mark-img"
        aria-hidden="true"
      />
      <span className="brand-logo-text">
        <span className="brand-wordmark brand-wordmark--official">
          RUDRA JOBSS
        </span>
        <span className="brand-sub">{subtitle}</span>
      </span>
    </Link>
  )
}
