import { useScrollReveal } from '../hooks/useScrollReveal'
import { waLink, WA_MESSAGES } from '../data/contacts'
import { featuredApps, appCategories } from '../data/apps'
import WhatsAppIcon from './shared/WhatsAppIcon'

export default function PlayHubApps() {
  const titleRef = useScrollReveal()
  const gridRef = useScrollReveal()
  const ctaRef = useScrollReveal()

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <img src="/apps/playhub-logo.png" alt="PlayHub" className="h-5 w-auto" />
            <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Plataforma PlayHub</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mb-4">+40 apps e serviços inclusos</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Assinantes Vip's Fibra têm acesso exclusivo à plataforma PlayHub — streaming, música, saúde, segurança e muito mais num só lugar.
          </p>
        </div>

        <div ref={gridRef as React.RefObject<HTMLDivElement>} className="section-reveal flex flex-wrap justify-center gap-6 sm:gap-8 mb-10">
          {featuredApps.map((app) => (
            <div key={app.name} className="flex flex-col items-center gap-2">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 overflow-hidden shadow-lg border border-black/5 ${app.rounded ? 'rounded-2xl' : 'rounded-xl bg-white'}`}>
                <img src={app.icon} alt={app.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-gray-500 font-medium">{app.name}</span>
            </div>
          ))}

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl gradient-navy flex items-center justify-center shadow-lg">
              <span className="text-brand-green font-display font-bold text-lg leading-none text-center">
                +35<br />
                <span className="text-white/60 text-xs font-normal">apps</span>
              </span>
            </div>
            <span className="text-xs text-gray-500 font-medium">e muito mais</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {appCategories.map((cat) => (
            <span key={cat} className="bg-brand-cream text-brand-navy text-xs font-medium px-3 py-1.5 rounded-full border border-brand-navy/10">
              {cat}
            </span>
          ))}
        </div>

        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className="section-reveal bg-gradient-to-r from-brand-navy to-brand-navy-mid rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div>
            <p className="font-display font-bold text-white text-xl mb-1">Quer saber quais apps estão no seu plano?</p>
            <p className="text-white/60 text-sm">Consulte disponibilidade e condições com nosso time via WhatsApp.</p>
          </div>
          <a
            href={waLink(WA_MESSAGES.apps)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 gradient-green text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-brand-green/30 whitespace-nowrap flex items-center gap-2"
          >
            <WhatsAppIcon />
            Consultar agora
          </a>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          * Apps disponíveis mediante contratação. Condições e disponibilidade sujeitas ao plano contratado. Preços sob consulta.
        </p>
      </div>
    </section>
  )
}
