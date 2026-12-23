import { useEffect } from 'react'
import { ContactSection } from '../components/ContactSection'
import { FAQ } from '../components/FAQ'
import { PageHero } from '../components/PageHero'

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us | Rudra Jobss OPC Pvt. Ltd.'
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Connect and Grow Together."
        subtitle="Contact us for manpower requirements, recruitment, payroll and workforce management services."
      />
      <ContactSection />
      <FAQ />
    </>
  )
}

export default ContactPage
