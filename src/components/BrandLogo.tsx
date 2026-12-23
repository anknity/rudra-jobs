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
  ariaLabel,
}: BrandLogoProps) {
  return (
    <Link to="/" className="brand-logo" onClick={onClick} aria-label={ariaLabel}>
      <span className={`brand-wordmark${light ? ' brand-wordmark--light' : ''}`}>
        <span className="brand-accent">{COMPANY_INFO.brandFirst}</span>&nbsp;
        {COMPANY_INFO.brandSecond}
        <span className="brand-dot" aria-hidden="true" />
      </span>
      <span className={`brand-sub${light ? ' brand-sub--light' : ''}`}>{subtitle}</span>
    </Link>
  )
}
