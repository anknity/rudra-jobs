import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { COMPANY_INFO, NAV_LINKS } from '../data/siteData'
import { BrandLogo } from './BrandLogo'
import { CloseIcon, MenuIcon, PhoneIcon } from './Icons'
import { RollButton } from './RollButton'

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const closeDrawer = () => setDrawerOpen(false)

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="site-header">
        <div className="container header-inner">
          <BrandLogo ariaLabel="Rudra Jobss OPC Private Limited Home" />

          <nav className="nav-pill-group" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-pill${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={COMPANY_INFO.phoneHref}
              className="header-phone"
              aria-label={`Call ${COMPANY_INFO.contactPerson} at ${COMPANY_INFO.phoneDisplay}`}
            >
              <span className="header-phone-icon">
                <PhoneIcon size={18} />
              </span>
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <RollButton
              to="/contact"
              label="Hire Manpower"
              variant="dark"
              size="sm"
              withIcon={false}
              className="header-cta"
            />

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer-head">
          <BrandLogo onClick={closeDrawer} />
          <button
            type="button"
            className="menu-toggle"
            onClick={closeDrawer}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <div className="mobile-drawer-body">
          <nav className="mobile-nav" aria-label="Mobile Navigation Links">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.to}
                end={link.to === '/'}
                onClick={closeDrawer}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mobile-contact-box">
            <div className="mobile-call-row">
              <span className="header-phone-icon">
                <PhoneIcon size={20} />
              </span>
              <div className="mobile-call-meta">
                <span>
                  {COMPANY_INFO.contactPerson} · {COMPANY_INFO.officeHoursShort}
                </span>
                <strong>
                  <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phoneDisplay}</a>
                </strong>
              </div>
            </div>

            <RollButton
              to="/contact"
              label="Hire Manpower"
              variant="dark"
              size="lg"
              withIcon={false}
              fullWidth
              onClick={closeDrawer}
            />
          </div>
        </div>
      </div>
    </>
  )
}
