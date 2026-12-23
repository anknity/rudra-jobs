import { useEffect } from 'react'
import { CTABanner } from '../components/CTABanner'
import { Industries } from '../components/Industries'
import { PageHero } from '../components/PageHero'
import { ProcessAndWhyUs } from '../components/ProcessAndWhyUs'
import { Services } from '../components/Services'

export function ServicesPage() {
  useEffect(() => {
    document.title = 'Services & Industries | Rudra Jobss OPC Pvt. Ltd.'
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Services & Industries"
        title="Comprehensive Workforce Solutions"
        subtitle="Explore our six core workforce services, the eight sectors we support, and our structured three-step staffing process."
        jumpLinks={[
          { label: 'Our Services', href: '#services' },
          { label: 'Industries We Serve', href: '#industries' },
          { label: 'Why Choose Us', href: '#why-us' },
        ]}
      />
      <Services compactTop />
      <Industries />
      <ProcessAndWhyUs />
      <CTABanner />
    </>
  )
}

export default ServicesPage
