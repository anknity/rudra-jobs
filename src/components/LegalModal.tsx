import { useEffect } from 'react'
import { LEGAL_DOCS } from '../data/siteData'
import type { LegalDocKey } from '../types/site'
import { CloseIcon } from './Icons'

interface LegalModalProps {
  docKey: LegalDocKey | null
  onClose: () => void
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [docKey, onClose])

  if (!docKey) return null
  const doc = LEGAL_DOCS[docKey]

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <CloseIcon size={20} />
        </button>
        <h3 id="legal-modal-title">{doc.title}</h3>
        <p>{doc.intro}</p>
        <ul>
          {doc.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p>{doc.closing}</p>
      </div>
    </div>
  )
}
