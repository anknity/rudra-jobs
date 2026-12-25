import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { LegalModal } from './components/LegalModal'
import { ScrollToTop } from './components/ScrollToTop'
import { WhatsAppFab } from './components/WhatsAppFab'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import type { LegalDocKey } from './types/site'

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null)

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <WhatsAppFab />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  )
}

export default App
