import { useScrollReveal } from '../hooks/useScrollReveal'
import PlanCard from '../components/shared/PlanCard'
import { mobilePlans, mobilePlanWaLink } from '../data/mobilePlans'
import { waLink, WA_MESSAGES } from '../data/contacts'
import WhatsAppIcon from '../components/shared/WhatsAppIcon'

export default function Movel() {
  const heroRef = useScrollReveal()
  const titleRef = useScrollReveal()

  return (
    <>
      <section className="gradient-hero pt-28 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
        <div ref={heroRef as React.RefObject<HTMLDivElement>} className="section-reveal max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green motion-safe:animate-pulse" />
            <span className="text-brand-green text-sm font-medium">Novidade Vip's</span>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight mb-6 max-w-2xl mx-auto">
            Vip's Móvel: planos de celular a partir de R$ 39,99
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            A mesma confiança da fibra óptica, agora no seu celular. Escolha a franquia ideal para você.
          </p>
          <a
            href={waLink(WA_MESSAGES.movel)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gradient-green text-white font-semibold px-8 py-4 rounded-full text-lg shadow-xl shadow-brand-green/30 hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Falar no WhatsApp
          </a>
        </div>
      </section>

      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
            <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Planos de Celular</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">Vip's Móvel</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Franquias de dados para todo tipo de uso. Consulte condições com nosso time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {mobilePlans.map((plan, i) => (
              <PlanCard
                key={plan.name}
                name={plan.name}
                metricValue={String(plan.data)}
                metricUnit="GB"
                price={plan.price}
                popular={plan.popular}
                color={plan.color}
                waLink={mobilePlanWaLink(plan)}
                index={i}
              />
            ))}
          </div>

          <p className="text-center text-sm text-gray-400 mt-8">
            * Franquia de dados móveis. Condições e disponibilidade sujeitas a consulta.
          </p>
        </div>
      </section>
    </>
  )
}
