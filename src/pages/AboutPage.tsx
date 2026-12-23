import { useEffect } from 'react'
import { About } from '../components/About'
import { CTABanner } from '../components/CTABanner'
import { PageHero } from '../components/PageHero'
import { Vision } from '../components/Vision'

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us & Vision | Rudra Jobss OPC Pvt. Ltd.'
  }, [])

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Trusted Partner for Manpower Solutions"
        subtitle="Learn who we are, how we support growing businesses, and the vision guiding our staffing practices."
        jumpLinks={[
          { label: 'Who We Are', href: '#about' },
          { label: 'Our Vision', href: '#vision' },
        ]}
      />
      <About />
      <Vision />
      <CTABanner />
    </>
  )
}

export default AboutPage
