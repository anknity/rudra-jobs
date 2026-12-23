import { useEffect } from 'react'
import { CTABanner } from '../components/CTABanner'
import { Hero } from '../components/Hero'
import { Industries } from '../components/Industries'
import { Services } from '../components/Services'

export function HomePage() {
  useEffect(() => {
    document.title = 'Rudra Jobss OPC Pvt. Ltd. | Your Workforce. Our Responsibility.'
  }, [])

  return (
    <>
      <Hero />
      <Services
        limit={2}
        eyebrow="Featured Services"
        title="Workforce & HR Services"
        subtitle="Explore two of our core staffing solutions below — view the full suite of six services on our Services page."
        ctaLabel="View All Services"
        ctaHoverLabel="See All 6 Services"
        ctaTo="/services"
      />
      <Industries />
      <CTABanner />
    </>
  )
}
