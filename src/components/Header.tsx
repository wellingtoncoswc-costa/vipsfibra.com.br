import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import BrandLogo from './shared/BrandLogo'

const PARA_VOCE = [
  { label: 'Internet Fibra', to: '/internet-fibra' },
  { label: 'Planos de Celular', to: '/movel' },
  { label: 'Vips Mais', to: '/vips-mais' },
  { label: 'Internet Rural', to: '/internet-rural' },
]

const ATENDIMENTO = [
  { label: 'Fale conosco', to: '/atendimento', external: false },
  { label: 'Central do Assinante', to: LINKS.sgpCentral, external: true },
  { label: '2ª via', to: LINKS.sgpCentral, external: true },
  { label: 'Teste de velocidade', to: LINKS.speedtest, external: true },
  { label: 'Portal do Colaborador', to: LINKS.colaborador, external: true },
]

function DropdownNav({ label, items }: { label: string; items: { label: string; to: string; external?: boolean }[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="text-white/80 hover:text-brand-green font-medium text-sm transition-colors flex items-center gap-1"
      >
        {label}
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all ${
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
        }`}
      >
        <div className="bg-white rounded-xl shadow-xl py-2 min-w-[220px]">
          {items.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-brand-navy hover:bg-brand-cream transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-brand-navy hover:bg-brand-cream transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  )
}

// Pages whose first section is dark, so the header can stay transparent over it at the top.
const DARK_TOP_ROUTES = ['/', '/internet-fibra', '/movel', '/internet-rural', '/cobertura']

export default function Header() {
  const { pathname } = useLocation()
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-navy shadow-lg shadow-brand-navy/30 py-2'
          : DARK_TOP_ROUTES.includes(normalizedPath)
            ? 'bg-transparent py-4'
            : 'bg-brand-navy py-4'
      }`}
    >
      <div
        className="header-shine absolute bottom-0 left-0 right-0 h-px opacity-60"
        style={{ backgroundImage: 'linear-gradient(90deg, transparent, #00D437 50%, transparent)' }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link to="/" className="hero-in flex items-center">
          <BrandLogo
            className={`transition-all duration-300 ${scrolled ? 'h-12 sm:h-14' : 'h-14 sm:h-[4.5rem]'}`}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-white/80 hover:text-brand-green font-medium text-sm transition-colors">
            Início
          </Link>
          <DropdownNav label="Para você" items={PARA_VOCE} />
          <Link to="/cobertura" className="text-white/80 hover:text-brand-green font-medium text-sm transition-colors">
            Cobertura
          </Link>
          <DropdownNav label="Atendimento" items={ATENDIMENTO} />
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={LINKS.sgpCentral}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-navy-mid text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Central do Assinante
          </a>
          <a
            href={waLink(WA_MESSAGES.assinar)}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-green text-brand-navy font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-brand-green/30"
          >
            Assine Já
          </a>
        </div>

        <button onClick={() => setMenuOpen(true)} className="md:hidden text-white p-2" aria-label="Abrir menu">
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white" />
        </button>
      </div>

      {/* Mobile side panel */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
        <nav
          className={`absolute top-0 right-0 h-full w-72 bg-brand-navy p-6 flex flex-col gap-1 transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button onClick={() => setMenuOpen(false)} className="self-end text-white p-2 mb-4" aria-label="Fechar menu">
            ✕
          </button>

          <Link to="/" onClick={() => setMenuOpen(false)} className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10">
            Início
          </Link>

          <span className="text-white/40 text-xs uppercase tracking-wider mt-3 px-3">Para você</span>
          {PARA_VOCE.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}

          <Link
            to="/cobertura"
            onClick={() => setMenuOpen(false)}
            className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10 mt-3"
          >
            Cobertura
          </Link>

          <span className="text-white/40 text-xs uppercase tracking-wider mt-3 px-3">Atendimento</span>
          {ATENDIMENTO.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10"
              >
                {item.label}
              </Link>
            )
          )}

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2">
            <a
              href={LINKS.sgpCentral}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-navy-mid text-white font-semibold text-sm px-5 py-3 rounded-full text-center"
            >
              Central do Assinante
            </a>
            <a
              href={waLink(WA_MESSAGES.assinar)}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-green text-brand-navy font-semibold text-sm px-5 py-3 rounded-full text-center"
            >
              Assine Já
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
