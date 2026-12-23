import { Suspense, lazy, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { LegalModal } from './components/LegalModal'
import { ScrollToTop } from './components/ScrollToTop'
import { WhatsAppFab } from './components/WhatsAppFab'
import { HomePage } from './pages/HomePage'
import type { LegalDocKey } from './types/site'

// Code-split secondary pages so the Home route stays lightweight
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

function PageFallback() {
  return (
    <div className="page-loading" role="status" aria-live="polite">
      <span className="page-loading-dot" aria-hidden="true" />
      <span>Loading...</span>
    </div>
  )
}

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null)

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <WhatsAppFab />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  )
}

export default App
