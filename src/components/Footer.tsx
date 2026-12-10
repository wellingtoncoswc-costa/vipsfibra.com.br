import { Link } from 'react-router-dom'
import { CONTACTS, waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import WhatsAppIcon from './shared/WhatsAppIcon'

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img src="/logo-white.png" alt="Vip's Fibra" className="h-16 w-auto mb-2" />
              <p className="text-white/40 text-xs tracking-wide">A Internet da Sua Confiança</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              O provedor de internet que mais cresce no litoral sul da Bahia. Fibra óptica real para quem merece o melhor.
            </p>
            <div className="flex gap-3">
              <a
                href={CONTACTS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-green hover:text-brand-navy flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Navegação</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Internet Fibra', to: '/internet-fibra' },
                { label: 'Planos de Celular', to: '/movel' },
                { label: "Vips Mais", to: '/vips-mais' },
                { label: 'Internet Rural', to: '/internet-rural' },
                { label: 'Cobertura', to: '/cobertura' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-white/60 hover:text-brand-green text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Área do Cliente</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Central do Assinante', href: LINKS.sgpCentral },
                { label: 'Teste de Velocidade', href: LINKS.speedtest },
                { label: 'Portal do Colaborador', href: LINKS.colaborador },
                { label: "Vip's TV Play", href: LINKS.tvPlayWeb },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-brand-green text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={waLink(WA_MESSAGES.infoGeral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/60 hover:text-brand-green text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  (73) 98229-7576
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACTS.phone0800}`} className="flex items-center gap-2.5 text-white/60 hover:text-brand-green text-sm transition-colors">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {CONTACTS.phone0800Display}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACTS.email}`} className="flex items-center gap-2.5 text-white/60 hover:text-brand-green text-sm transition-colors">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {CONTACTS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/60 text-sm">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{CONTACTS.address.street}<br />{CONTACTS.address.district}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Vip's Fibra. Todos os direitos reservados.</p>
          <p className="text-white/30 text-xs">Itabela, Bahia — Brasil</p>
        </div>
      </div>
    </footer>
  )
}
