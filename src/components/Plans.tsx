import { useScrollReveal } from '../hooks/useScrollReveal'
import PlanCard from './shared/PlanCard'
import QuizTeaser from './quiz/QuizTeaser'
import { internetPlans, internetPlanWaLink } from '../data/internetPlans'

export default function Plans() {
  const titleRef = useScrollReveal()

  return (
    <section id="planos" className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Planos</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">
            Planos para todos os gostos
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Escolha o plano ideal para sua casa ou empresa. Todos incluem Wi-Fi, canais de TV e suporte técnico.
          </p>
        </div>

        <div className="mb-12">
          <QuizTeaser />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {internetPlans.map((plan, i) => (
            <PlanCard
              key={plan.name}
              name={plan.name}
              metricPrefix="até"
              metricValue={plan.speed >= 1000 ? '1G' : String(plan.speed)}
              metricUnit={plan.speed >= 1000 ? undefined : 'Mbps'}
              price={plan.price}
              features={plan.features}
              showDigiLivro
              popular={plan.popular}
              color={plan.color}
              waLink={internetPlanWaLink(plan)}
              index={i}
            />
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          * Preços sujeitos a alteração. Consulte disponibilidade na sua área.
        </p>
      </div>
    </section>
  )
}
