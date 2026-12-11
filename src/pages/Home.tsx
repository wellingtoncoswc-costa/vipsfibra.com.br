import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { homeOffer } from '../data/homeOffer'
import { coverageLocations } from '../data/coverage'
import { CONTACTS, waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import ServiceCard from '../components/shared/ServiceCard'
import ShortcutCard from '../components/shared/ShortcutCard'
import PromoBlock from '../components/shared/PromoBlock'
import FiberGraphic from '../components/shared/FiberGraphic'
import HeroBackdrop from '../components/shared/HeroBackdrop'
import HeroEmblem from '../components/shared/HeroEmblem'
import WhatsAppIcon from '../components/shared/WhatsAppIcon'
import HomePlans from '../components/home/HomePlans'
import Testimonials from '../components/home/Testimonials'
import Faq from '../components/home/Faq'
import CoverageCheck from '../components/CoverageCheck'

const SERVICES = [
  {
    title: 'Internet Fibra',
    to: '/internet-fibra',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Planos de Celular',
    to: '/movel',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4h10a1 1 0 011 1v14a1 1 0 01-1 1H7a1 1 0 01-1-1V5a1 1 0 011-1zM11 18h2" />
      </svg>
    ),
  },
  {
    title: 'Vips Mais',
    to: '/vips-mais',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Internet Rural',
    to: '/internet-rural',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
]

export default function Home() {
  const coverageRef = useScrollReveal()

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero min-h-[70vh] lg:min-h-[80vh] flex items-center relative overflow-hidden pt-28 pb-16">
        <HeroBackdrop />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full grid lg:grid-cols-[1fr_auto] items-center gap-10">
          <div className="max-w-2xl">
            <span className="hero-in inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-1.5 mb-6 text-brand-green text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-green motion-safe:animate-pulse" />
              {homeOffer.eyebrow}
            </span>
            <h1
              className="hero-in font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6"
              style={{ animationDelay: '0.12s' }}
            >
              {homeOffer.title}
            </h1>
            <p className="hero-in text-white/70 text-lg mb-8 max-w-xl leading-relaxed" style={{ animationDelay: '0.24s' }}>
              {homeOffer.subtitle}
            </p>
            <div className="hero-in flex flex-wrap gap-3" style={{ animationDelay: '0.36s' }}>
              {homeOffer.ctas.map((cta) => (
                <Link
                  key={cta.to}
                  to={cta.to}
                  className="gradient-green text-brand-navy font-semibold px-6 py-3 rounded-full hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-lg shadow-brand-green/30"
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          </div>
          <HeroEmblem className="hero-in hidden lg:block w-[22rem] xl:w-[26rem]" />
        </div>
      </section>

      <HomePlans />

      {/* Serviços mais procurados */}
      <section className="py-16 gradient-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white text-center mb-10">Serviços mais procurados</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s) => (
              <ServiceCard key={s.to} icon={s.icon} title={s.title} to={s.to} />
            ))}
          </div>
        </div>
      </section>

      <PromoBlock
        eyebrow="Vips Mais"
        title="+40 apps inclusos no seu plano"
        description="Streaming, música, saúde, segurança e muito mais na plataforma PlayHub, sem custo extra."
        cta={{ label: 'Conhecer o Vips Mais', to: '/vips-mais' }}
        graphic={<FiberGraphic />}
      />

      <PromoBlock
        eyebrow="Entretenimento"
        title="90+ canais no Vip's TV Play"
        description="TV ao vivo em qualquer tela — celular, tablet, smart TV ou navegador."
        cta={{ label: 'Ver canais e apps', to: '/vips-mais' }}
        graphic={<FiberGraphic />}
        reverse
      />

      <PromoBlock
        eyebrow="Internet Rural"
        title="Internet onde a fibra não chega"
        description="Tecnologia wireless ponto-a-ponto para fazendas, sítios e comunidades rurais do extremo sul da Bahia."
        cta={{ label: 'Consultar disponibilidade', to: '/internet-rural' }}
        graphic={<FiberGraphic />}
      />

      {/* Cobertura teaser */}
      <section className="py-16 gradient-navy">
        <div ref={coverageRef as React.RefObject<HTMLDivElement>} className="section-reveal max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">Tem Vip's Fibra na sua rua?</h2>
          <p className="text-white/60 mb-8">Digite sua cidade, bairro ou CEP e veja na hora.</p>
          <div className="mb-10">
            <CoverageCheck />
          </div>
          <p className="text-white/50 text-sm mb-4">Onde a Vip's Fibra chega</p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {coverageLocations.map((city) => (
              <span key={city.name} className="bg-white/10 border border-white/20 text-white text-sm px-4 py-2 rounded-full">
                {city.name}
              </span>
            ))}
          </div>
          <Link
            to="/cobertura"
            className="inline-flex items-center gap-2 bg-white text-brand-navy font-semibold px-7 py-3.5 rounded-full hover:bg-brand-cream transition-colors"
          >
            Ver cobertura completa
          </Link>
        </div>
      </section>

      <Testimonials />

      <Faq />

      {/* Já é cliente */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy text-center mb-10">Já é cliente? Resolva rápido</h2>
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            <ShortcutCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              title="Central / 2ª via"
              subtitle="Acesse sua conta"
              href={LINKS.sgpCentral}
            />
            <ShortcutCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              title="Teste de Velocidade"
              subtitle="Veja sua conexão"
              href={LINKS.speedtest}
            />
            <ShortcutCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
              title="Vip's TV Play"
              subtitle="Assista agora"
              href={LINKS.tvPlayWeb}
            />
            <ShortcutCard
              icon={<WhatsAppIcon className="w-5 h-5" />}
              title="Suporte"
              subtitle="Falar no WhatsApp"
              href={waLink(WA_MESSAGES.atendimento)}
            />
          </div>
        </div>
      </section>

      {/* Precisa de ajuda para contratar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy text-center mb-10">Precisa de ajuda para contratar?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href={waLink(WA_MESSAGES.assinar)} target="_blank" rel="noopener noreferrer" className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <WhatsAppIcon className="w-7 h-7 text-brand-green" />
              <span className="font-display font-semibold text-brand-navy">WhatsApp</span>
            </a>
            <a href={`tel:${CONTACTS.phone0800}`} className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <span className="font-display font-semibold text-brand-navy">Ligar 0800</span>
            </a>
            <a href={`mailto:${CONTACTS.email}`} className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span className="font-display font-semibold text-brand-navy">E-mail</span>
            </a>
            <Link to="/atendimento" className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span className="font-display font-semibold text-brand-navy">Visite-nos</span>
            </Link>
          </div>
        </div>
      </section>

      <PromoBlock
        title="Estamos aqui para ajudar você"
        description="Nossa equipe de atendimento está pronta para resolver o que você precisa, do jeito mais rápido possível."
        cta={{ label: 'Fale conosco', to: '/atendimento' }}
        graphic={<FiberGraphic />}
      />
    </>
  )
}
