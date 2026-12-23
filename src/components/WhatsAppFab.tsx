import { buildWhatsAppUrl } from '../data/siteData'
import { WhatsAppIcon } from './Icons'

export function WhatsAppFab() {
  const url = buildWhatsAppUrl(
    'Hello Ravi Sir, I would like to enquire about manpower services at Rudra Jobss.',
  )

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label="Chat with Rudra Jobss on WhatsApp"
    >
      <WhatsAppIcon size={24} />
      <span className="wa-fab-label">WhatsApp</span>
    </a>
  )
}
