import { useLocation } from 'react-router-dom'
import { waLink, WA_MESSAGES } from '../data/contacts'
import WhatsAppIcon from './shared/WhatsAppIcon'

/** Mensagem já preenchida conforme a página em que a pessoa está. */
const MESSAGE_BY_PATH: Record<string, string> = {
  '/movel': WA_MESSAGES.movel,
  '/internet-fibra': WA_MESSAGES.conhecerPlanos,
  '/internet-rural': WA_MESSAGES.rural,
  '/cobertura': WA_MESSAGES.cobertura,
  '/vips-mais': WA_MESSAGES.apps,
  '/atendimento': WA_MESSAGES.atendimento,
}

export default function FloatingWhatsApp() {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const message = MESSAGE_BY_PATH[path] ?? WA_MESSAGES.infoGeral

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-4 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-black/30 motion-safe:hover:scale-110 motion-safe:transition-transform"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  )
}
